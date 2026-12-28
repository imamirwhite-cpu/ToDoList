import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { randomBytes, randomUUID, createHash } from 'node:crypto';

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DEFAULT_DATA_FILE = path.join(ROOT_DIR, 'data', 'db.json');
const SESSION_DAYS = 30;
const SESSION_MS = SESSION_DAYS * 24 * 60 * 60 * 1000;
const COOKIE_NAME = 'pact_session';
const STATUSES = new Set(['todo', 'doing', 'done']);
const MAX_BODY = 64 * 1024;
const MAX_TITLE = 140;
const MAX_NOTES = 600;
const MAX_NAME = 40;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
};

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function freshData() {
  return { users: [], tasks: [], sessions: {} };
}

class Store {
  constructor(file) {
    this.file = file;
    this.data = this.load();
  }

  load() {
    let raw;
    try {
      raw = fs.readFileSync(this.file, 'utf8');
    } catch (error) {
      if (error.code === 'ENOENT') return freshData();
      throw error;
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      throw new Error(
        `The data file at ${this.file} is not valid JSON. Repair it or point DATA_FILE at a new file.`,
      );
    }

    if (
      !data ||
      typeof data !== 'object' ||
      !Array.isArray(data.users) ||
      !Array.isArray(data.tasks) ||
      !data.sessions ||
      typeof data.sessions !== 'object'
    ) {
      throw new Error(
        `The data file at ${this.file} has an unexpected shape. Repair it or point DATA_FILE at a new file.`,
      );
    }

    return data;
  }

  save() {
    fs.mkdirSync(path.dirname(this.file), { recursive: true });
    const temp = `${this.file}.tmp`;
    fs.writeFileSync(temp, JSON.stringify(this.data, null, 2));
    fs.renameSync(temp, this.file);
  }
}

function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}

function parseCookies(header) {
  const cookies = {};
  if (!header) return cookies;
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 0) continue;
    const key = part.slice(0, index).trim();
    const value = part.slice(index + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(value);
    } catch {
      cookies[key] = value;
    }
  }
  return cookies;
}

function setSessionCookie(req, res, token) {
  const secure = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
  const parts = [
    `${COOKIE_NAME}=${token}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${SESSION_DAYS * 24 * 60 * 60}`,
  ];
  if (secure) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function clearSessionCookie(req, res) {
  const secure = req.socket.encrypted || req.headers['x-forwarded-proto'] === 'https';
  const parts = [`${COOKIE_NAME}=`, 'Path=/', 'HttpOnly', 'SameSite=Lax', 'Max-Age=0'];
  if (secure) parts.push('Secure');
  res.setHeader('Set-Cookie', parts.join('; '));
}

function sendJson(res, status, payload, extraHeaders = {}) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    ...SECURITY_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(body),
    ...extraHeaders,
  });
  res.end(body);
}

function sendError(res, status, message, extraHeaders = {}) {
  sendJson(res, status, { error: message }, extraHeaders);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const type = req.headers['content-type'] || '';
    if (!type.toLowerCase().startsWith('application/json')) {
      reject(new HttpError(415, 'Send the request as JSON.'));
      req.resume();
      return;
    }

    let size = 0;
    let tooLarge = false;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      if (!tooLarge) chunks.push(chunk);
    });
    req.on('end', () => {
      if (tooLarge) {
        reject(new HttpError(413, 'The request is too large.'));
        return;
      }
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        resolve({});
        return;
      }
      try {
        const body = JSON.parse(raw);
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
          reject(new HttpError(400, 'Send a JSON object.'));
          return;
        }
        resolve(body);
      } catch {
        reject(new HttpError(400, 'Send valid JSON.'));
      }
    });
    req.on('error', () => reject(new HttpError(400, 'The request could not be read.')));
  });
}

function cleanName(value) {
  if (typeof value !== 'string') return { error: 'Enter your name to open the list.' };
  const name = value
    .normalize('NFKC')
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
  if (!name) return { error: 'Enter your name to open the list.' };
  const length = Array.from(name).length;
  if (length < 2) return { error: 'Use at least 2 characters for your name.' };
  if (length > MAX_NAME) return { error: `Keep your name under ${MAX_NAME + 1} characters.` };
  if (!/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N}\u200c .'-]*$/u.test(name)) {
    return { error: 'Use letters, numbers, spaces, apostrophes, periods, or hyphens.' };
  }
  if (!/[\p{L}\p{N}]/u.test(name)) return { error: 'Include a letter or number in your name.' };
  return { name };
}

function cleanTitle(value) {
  if (typeof value !== 'string') return { error: 'Add a task title.' };
  const title = value.replace(/\s+/g, ' ').trim();
  if (!title) return { error: 'Add a task title.' };
  if (Array.from(title).length > MAX_TITLE) {
    return { error: `Keep the title under ${MAX_TITLE + 1} characters.` };
  }
  return { title };
}

function cleanNotes(value) {
  if (value === null || value === undefined) return { notes: '' };
  if (typeof value !== 'string') return { error: 'Notes must be text.' };
  const notes = value.replace(/\r\n?/g, '\n').trim();
  if (Array.from(notes).length > MAX_NOTES) {
    return { error: `Keep notes under ${MAX_NOTES + 1} characters.` };
  }
  return { notes };
}

function cleanDueDate(value) {
  if (value === null || value === undefined || value === '') return { dueDate: null };
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return { error: 'Use a valid due date.' };
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return { error: 'Use a valid due date.' };
  }
  return { dueDate: value };
}

function cleanStatus(value) {
  if (!STATUSES.has(value)) return { error: 'Choose To do, Doing, or Done.' };
  return { status: value };
}

function publicUser(user) {
  return { id: user.id, name: user.name };
}

function publicTask(task) {
  return {
    id: task.id,
    title: task.title,
    notes: task.notes,
    assigneeId: task.assigneeId,
    status: task.status,
    dueDate: task.dueDate,
    createdById: task.createdById,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt,
    completedAt: task.completedAt,
  };
}

function sortedMembers(data) {
  return data.users
    .map(publicUser)
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
}

function createHandler(store, publicDir) {
  const { data } = store;

  function pruneSessions() {
    const now = Date.now();
    let changed = false;
    for (const [key, session] of Object.entries(data.sessions)) {
      if (!session || typeof session.expiresAt !== 'number' || session.expiresAt <= now) {
        delete data.sessions[key];
        changed = true;
      }
    }
    return changed;
  }

  function authenticate(req) {
    const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
    if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
    const key = hashToken(token);
    const session = data.sessions[key];
    if (!session) return null;
    if (session.expiresAt <= Date.now()) {
      delete data.sessions[key];
      store.save();
      return null;
    }
    const user = data.users.find((candidate) => candidate.id === session.userId);
    if (!user) {
      delete data.sessions[key];
      store.save();
      return null;
    }
    return { user, key };
  }

  function requireAuth(req, res) {
    const auth = authenticate(req);
    if (!auth) {
      sendError(res, 401, 'Sign in with your name to open the list.');
      return null;
    }
    return auth;
  }

  function resolveAssignee(value) {
    if (value === null || value === undefined || value === '') return { assigneeId: null };
    if (typeof value !== 'string') return { error: 'Choose a teammate from the list.' };
    const user = data.users.find((candidate) => candidate.id === value);
    if (!user) return { error: 'That teammate is no longer on the list.' };
    return { assigneeId: user.id };
  }

  async function handleApi(req, res, url) {
    const { method } = req;
    const pathname = url.pathname;

    if (pathname === '/api/login') {
      if (method !== 'POST') {
        sendError(res, 405, 'Use POST to sign in.', { Allow: 'POST' });
        return;
      }
      const body = await readJsonBody(req);
      const cleaned = cleanName(body.name);
      if (cleaned.error) {
        sendError(res, 400, cleaned.error);
        return;
      }
      const nameKey = cleaned.name.toLowerCase();
      let user = data.users.find((candidate) => candidate.nameKey === nameKey);
      if (!user) {
        user = {
          id: randomUUID(),
          name: cleaned.name,
          nameKey,
          createdAt: new Date().toISOString(),
        };
        data.users.push(user);
      }
      const token = randomBytes(32).toString('hex');
      data.sessions[hashToken(token)] = {
        userId: user.id,
        expiresAt: Date.now() + SESSION_MS,
      };
      pruneSessions();
      store.save();
      setSessionCookie(req, res, token);
      sendJson(res, 200, { user: publicUser(user), members: sortedMembers(data) });
      return;
    }

    if (pathname === '/api/logout') {
      if (method !== 'POST') {
        sendError(res, 405, 'Use POST to sign out.', { Allow: 'POST' });
        return;
      }
      const token = parseCookies(req.headers.cookie)[COOKIE_NAME];
      if (token) {
        const key = hashToken(token);
        if (data.sessions[key]) {
          delete data.sessions[key];
          store.save();
        }
      }
      clearSessionCookie(req, res);
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/roster') {
      if (method !== 'GET') {
        sendError(res, 405, 'Use GET to read the roster.', { Allow: 'GET' });
        return;
      }
      sendJson(res, 200, { members: sortedMembers(data) });
      return;
    }

    if (pathname === '/api/me') {
      if (method !== 'GET') {
        sendError(res, 405, 'Use GET to read your session.', { Allow: 'GET' });
        return;
      }
      const auth = requireAuth(req, res);
      if (!auth) return;
      sendJson(res, 200, { user: publicUser(auth.user), members: sortedMembers(data) });
      return;
    }

    if (pathname === '/api/tasks') {
      const auth = requireAuth(req, res);
      if (!auth) return;

      if (method === 'GET') {
        sendJson(res, 200, {
          tasks: data.tasks.map(publicTask),
          members: sortedMembers(data),
        });
        return;
      }

      if (method === 'POST') {
        const body = await readJsonBody(req);
        const title = cleanTitle(body.title);
        if (title.error) {
          sendError(res, 400, title.error);
          return;
        }
        const notes = cleanNotes(body.notes);
        if (notes.error) {
          sendError(res, 400, notes.error);
          return;
        }
        const due = cleanDueDate(body.dueDate);
        if (due.error) {
          sendError(res, 400, due.error);
          return;
        }
        const assignee = resolveAssignee(body.assigneeId);
        if (assignee.error) {
          sendError(res, 400, assignee.error);
          return;
        }
        const status = body.status === undefined ? { status: 'todo' } : cleanStatus(body.status);
        if (status.error) {
          sendError(res, 400, status.error);
          return;
        }
        const now = new Date().toISOString();
        const task = {
          id: randomUUID(),
          title: title.title,
          notes: notes.notes,
          assigneeId: assignee.assigneeId,
          status: status.status,
          dueDate: due.dueDate,
          createdById: auth.user.id,
          createdAt: now,
          updatedAt: now,
          completedAt: status.status === 'done' ? now : null,
        };
        data.tasks.push(task);
        store.save();
        sendJson(res, 201, { task: publicTask(task) });
        return;
      }

      sendError(res, 405, 'Use GET or POST for tasks.', { Allow: 'GET, POST' });
      return;
    }

    if (pathname.startsWith('/api/tasks/')) {
      let id;
      try {
        id = decodeURIComponent(pathname.slice('/api/tasks/'.length));
      } catch {
        sendError(res, 404, 'That task was not found.');
        return;
      }
      if (!id || id.includes('/')) {
        sendError(res, 404, 'That task was not found.');
        return;
      }
      const auth = requireAuth(req, res);
      if (!auth) return;
      const index = data.tasks.findIndex((task) => task.id === id);
      if (index < 0) {
        sendError(res, 404, 'That task no longer exists. A teammate may have deleted it.');
        return;
      }

      if (method === 'PATCH') {
        const body = await readJsonBody(req);
        const task = data.tasks[index];
        const next = { ...task };
        let changes = 0;

        if (Object.hasOwn(body, 'title')) {
          const title = cleanTitle(body.title);
          if (title.error) {
            sendError(res, 400, title.error);
            return;
          }
          next.title = title.title;
          changes += 1;
        }
        if (Object.hasOwn(body, 'notes')) {
          const notes = cleanNotes(body.notes);
          if (notes.error) {
            sendError(res, 400, notes.error);
            return;
          }
          next.notes = notes.notes;
          changes += 1;
        }
        if (Object.hasOwn(body, 'dueDate')) {
          const due = cleanDueDate(body.dueDate);
          if (due.error) {
            sendError(res, 400, due.error);
            return;
          }
          next.dueDate = due.dueDate;
          changes += 1;
        }
        if (Object.hasOwn(body, 'assigneeId')) {
          const assignee = resolveAssignee(body.assigneeId);
          if (assignee.error) {
            sendError(res, 400, assignee.error);
            return;
          }
          next.assigneeId = assignee.assigneeId;
          changes += 1;
        }
        if (Object.hasOwn(body, 'status')) {
          const status = cleanStatus(body.status);
          if (status.error) {
            sendError(res, 400, status.error);
            return;
          }
          next.status = status.status;
          changes += 1;
        }
        if (!changes) {
          sendError(res, 400, 'Nothing to update.');
          return;
        }

        const now = new Date().toISOString();
        if (next.status === 'done' && task.status !== 'done') next.completedAt = now;
        if (next.status !== 'done') next.completedAt = null;
        next.updatedAt = now;
        data.tasks[index] = next;
        store.save();
        sendJson(res, 200, { task: publicTask(next) });
        return;
      }

      if (method === 'DELETE') {
        data.tasks.splice(index, 1);
        store.save();
        sendJson(res, 200, { ok: true });
        return;
      }

      sendError(res, 405, 'Use PATCH or DELETE for a task.', { Allow: 'PATCH, DELETE' });
      return;
    }

    sendError(res, 404, 'That API route was not found.');
  }

  function serveStatic(req, res, url) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      sendError(res, 405, 'Use GET for files.', { Allow: 'GET, HEAD' });
      return;
    }

    let pathname;
    try {
      pathname = decodeURIComponent(url.pathname);
    } catch {
      sendError(res, 400, 'That address is not valid.');
      return;
    }

    const relative = pathname === '/' ? '/index.html' : pathname;
    if (relative.includes('\0')) {
      sendError(res, 400, 'That address is not valid.');
      return;
    }

    const file = path.resolve(publicDir, `.${relative}`);
    const rootWithSep = publicDir.endsWith(path.sep) ? publicDir : `${publicDir}${path.sep}`;
    if (file !== publicDir && !file.startsWith(rootWithSep)) {
      sendError(res, 404, 'That page was not found.');
      return;
    }

    let stat;
    try {
      stat = fs.statSync(file);
    } catch {
      sendError(res, 404, 'That page was not found.');
      return;
    }
    if (!stat.isFile()) {
      sendError(res, 404, 'That page was not found.');
      return;
    }

    const ext = path.extname(file).toLowerCase();
    const contentType = MIME[ext] || 'application/octet-stream';
    const headers = {
      ...SECURITY_HEADERS,
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control':
        ext === '.woff2' ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(file)
      .on('error', () => {
        if (!res.headersSent) sendError(res, 500, 'That file could not be read.');
        else res.destroy();
      })
      .pipe(res);
  }

  return async function handler(req, res) {
    try {
      const url = new URL(req.url || '/', 'http://localhost');
      if (url.pathname.startsWith('/api/')) {
        await handleApi(req, res, url);
        return;
      }
      serveStatic(req, res, url);
    } catch (error) {
      if (error instanceof HttpError) {
        sendError(res, error.status, error.message);
        return;
      }
      console.error('Unexpected server error:', error);
      if (!res.headersSent) {
        sendError(res, 500, 'Something went wrong on the server. Try again.');
      } else {
        res.destroy();
      }
    }
  };
}

export function createApp({
  dataFile = process.env.DATA_FILE || DEFAULT_DATA_FILE,
  publicDir = PUBLIC_DIR,
} = {}) {
  const store = new Store(path.resolve(dataFile));
  const handler = createHandler(store, path.resolve(publicDir));
  const server = http.createServer(handler);
  server.requestTimeout = 30_000;
  server.headersTimeout = 15_000;
  return server;
}

const isMain =
  process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  const port = Number(process.env.PORT) || 3000;
  const host = process.env.HOST || '0.0.0.0';
  const server = createApp();
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      console.error(`Port ${port} is already in use. Stop the other process or set PORT.`);
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    console.log(`Pact is running at http://localhost:${port}`);
    console.log(`Data file: ${path.resolve(process.env.DATA_FILE || DEFAULT_DATA_FILE)}`);
  });
}
