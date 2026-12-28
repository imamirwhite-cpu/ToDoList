import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createApp } from '../server.js';

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'pact-test-'));
const dataFile = path.join(tempDir, 'data.json');

function startServer() {
  const server = createApp({ dataFile });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, base: `http://127.0.0.1:${port}` });
    });
  });
}

function closeServer(server) {
  return new Promise((resolve) => server.close(resolve));
}

class Client {
  constructor(base) {
    this.base = base;
    this.cookie = '';
  }

  async request(pathname, { method = 'GET', body, headers = {} } = {}) {
    const requestHeaders = { ...headers };
    if (this.cookie) requestHeaders.Cookie = this.cookie;
    if (body !== undefined) requestHeaders['Content-Type'] = 'application/json';
    const response = await fetch(`${this.base}${pathname}`, {
      method,
      headers: requestHeaders,
      body: body === undefined ? undefined : JSON.stringify(body),
      redirect: 'manual',
    });
    const setCookie = response.headers.get('set-cookie');
    if (setCookie) {
      const pair = setCookie.split(';', 1)[0];
      this.cookie = pair.endsWith('=') ? '' : pair;
    }
    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
    return { status: response.status, headers: response.headers, text, json };
  }
}

const { server, base } = await startServer();
const mina = new Client(base);
const mary = new Client(base);

try {
  const home = await mina.request('/');
  assert.equal(home.status, 200);
  assert.match(home.headers.get('content-type'), /text\/html/);
  assert.ok(home.headers.get('content-security-policy'));
  assert.equal(home.headers.get('x-content-type-options'), 'nosniff');
  assert.match(home.text, /Pact/);

  const appJs = await mina.request('/app.js');
  assert.equal(appJs.status, 200);
  assert.match(appJs.headers.get('content-type'), /javascript/);

  const favicon = await mina.request('/favicon.svg');
  assert.equal(favicon.status, 200);
  assert.match(favicon.headers.get('content-type'), /image\/svg\+xml/);

  const font = await mina.request('/fonts/instrument-sans-latin.woff2');
  assert.equal(font.status, 200);
  assert.match(font.headers.get('cache-control'), /immutable/);

  const traversal = await mina.request('/..%2fserver.js');
  assert.equal(traversal.status, 404);

  const emptyRoster = await mina.request('/api/roster');
  assert.equal(emptyRoster.status, 200);
  assert.deepEqual(emptyRoster.json, { members: [] });

  const anonymousMe = await mina.request('/api/me');
  assert.equal(anonymousMe.status, 401);
  const anonymousTasks = await mina.request('/api/tasks');
  assert.equal(anonymousTasks.status, 401);

  const badName = await mina.request('/api/login', { method: 'POST', body: { name: ' ' } });
  assert.equal(badName.status, 400);
  assert.equal(badName.json.error, 'Enter your name to open the list.');

  const emojiName = await mina.request('/api/login', { method: 'POST', body: { name: 'Mina 😀' } });
  assert.equal(emojiName.status, 400);

  const login = await mina.request('/api/login', { method: 'POST', body: { name: '  Mina   Khan ' } });
  assert.equal(login.status, 200);
  assert.equal(login.json.user.name, 'Mina Khan');
  assert.equal(login.json.members.length, 1);
  assert.ok(mina.cookie.startsWith('pact_session='));
  assert.match(login.headers.get('set-cookie'), /HttpOnly/);
  assert.match(login.headers.get('set-cookie'), /SameSite=Lax/);

  const minaId = login.json.user.id;
  const me = await mina.request('/api/me');
  assert.equal(me.status, 200);
  assert.equal(me.json.user.id, minaId);

  const duplicateLogin = await new Client(base).request('/api/login', {
    method: 'POST',
    body: { name: 'mina khan' },
  });
  assert.equal(duplicateLogin.status, 200);
  assert.equal(duplicateLogin.json.user.id, minaId);
  assert.equal(duplicateLogin.json.members.length, 1);

  const createOpen = await mina.request('/api/tasks', {
    method: 'POST',
    body: { title: '  Draft   the   launch   note ', dueDate: '2030-01-15' },
  });
  assert.equal(createOpen.status, 201);
  assert.equal(createOpen.json.task.title, 'Draft the launch note');
  assert.equal(createOpen.json.task.status, 'todo');
  assert.equal(createOpen.json.task.assigneeId, null);
  assert.equal(createOpen.json.task.completedAt, null);
  assert.equal(createOpen.json.task.createdById, minaId);

  const createAssigned = await mina.request('/api/tasks', {
    method: 'POST',
    body: { title: 'Send the brief', notes: 'Attach the latest numbers.', assigneeId: minaId },
  });
  assert.equal(createAssigned.status, 201);
  assert.equal(createAssigned.json.task.assigneeId, minaId);
  assert.equal(createAssigned.json.task.notes, 'Attach the latest numbers.');

  const badTitle = await mina.request('/api/tasks', { method: 'POST', body: { title: '   ' } });
  assert.equal(badTitle.status, 400);
  const badDue = await mina.request('/api/tasks', {
    method: 'POST',
    body: { title: 'Bad date', dueDate: '2030-02-30' },
  });
  assert.equal(badDue.status, 400);
  const badAssignee = await mina.request('/api/tasks', {
    method: 'POST',
    body: { title: 'Bad assignee', assigneeId: 'nobody' },
  });
  assert.equal(badAssignee.status, 400);

  const list = await mina.request('/api/tasks');
  assert.equal(list.status, 200);
  assert.equal(list.json.tasks.length, 2);
  assert.equal(list.json.members.length, 1);

  const firstId = createOpen.json.task.id;
  const patched = await mina.request(`/api/tasks/${firstId}`, {
    method: 'PATCH',
    body: {
      title: 'Draft the launch note',
      notes: 'Cover pricing and dates.',
      dueDate: '2030-01-20',
      assigneeId: minaId,
      status: 'done',
    },
  });
  assert.equal(patched.status, 200);
  assert.equal(patched.json.task.status, 'done');
  assert.equal(patched.json.task.notes, 'Cover pricing and dates.');
  assert.ok(patched.json.task.completedAt);
  assert.equal(patched.json.task.dueDate, '2030-01-20');

  const doing = await mina.request(`/api/tasks/${firstId}`, {
    method: 'PATCH',
    body: { status: 'doing' },
  });
  assert.equal(doing.status, 200);
  assert.equal(doing.json.task.status, 'doing');
  assert.equal(doing.json.task.completedAt, null);

  const emptyPatch = await mina.request(`/api/tasks/${firstId}`, {
    method: 'PATCH',
    body: {},
  });
  assert.equal(emptyPatch.status, 400);
  const badStatus = await mina.request(`/api/tasks/${firstId}`, {
    method: 'PATCH',
    body: { status: 'blocked' },
  });
  assert.equal(badStatus.status, 400);
  const missing = await mina.request('/api/tasks/does-not-exist', {
    method: 'PATCH',
    body: { status: 'done' },
  });
  assert.equal(missing.status, 404);

  const maryLogin = await mary.request('/api/login', {
    method: 'POST',
    body: { name: "Mary-Jane O'Neil" },
  });
  assert.equal(maryLogin.status, 200);
  assert.equal(maryLogin.json.members.length, 2);
  const maryId = maryLogin.json.user.id;
  assert.notEqual(maryId, minaId);

  const sharedList = await mary.request('/api/tasks');
  assert.equal(sharedList.status, 200);
  assert.equal(sharedList.json.tasks.length, 2);
  assert.equal(sharedList.json.members.length, 2);

  const sharedEdit = await mary.request(`/api/tasks/${firstId}`, {
    method: 'PATCH',
    body: { assigneeId: maryId, status: 'done' },
  });
  assert.equal(sharedEdit.status, 200);
  assert.equal(sharedEdit.json.task.assigneeId, maryId);
  assert.ok(sharedEdit.json.task.completedAt);

  const roster = await mina.request('/api/roster');
  assert.equal(roster.json.members.length, 2);
  assert.ok(roster.json.members.every((member) => Object.keys(member).sort().join(',') === 'id,name'));

  const methodNotAllowed = await mina.request('/api/roster', { method: 'POST' });
  assert.equal(methodNotAllowed.status, 405);
  assert.equal(methodNotAllowed.headers.get('allow'), 'GET');

  const logoutMary = await mary.request('/api/logout', { method: 'POST' });
  assert.equal(logoutMary.status, 200);
  assert.equal((await mary.request('/api/me')).status, 401);
  assert.equal((await mary.request('/api/tasks')).status, 401);
  assert.equal((await mina.request('/api/me')).status, 200);

  const storedText = fs.readFileSync(dataFile, 'utf8');
  const stored = JSON.parse(storedText);
  assert.equal(stored.users.length, 2);
  assert.equal(stored.tasks.length, 2);
  assert.ok(!storedText.includes(mina.cookie.split('=')[1]));
  assert.ok(storedText.includes('Mina Khan'));

  await closeServer(server);
  const restarted = await startServer();
  const minaAgain = new Client(restarted.base);
  minaAgain.cookie = mina.cookie;
  const meAfterRestart = await minaAgain.request('/api/me');
  assert.equal(meAfterRestart.status, 200);
  assert.equal(meAfterRestart.json.user.id, minaId);

  const deleted = await minaAgain.request(`/api/tasks/${firstId}`, { method: 'DELETE' });
  assert.equal(deleted.status, 200);
  assert.deepEqual(deleted.json, { ok: true });
  const remaining = await minaAgain.request('/api/tasks');
  assert.equal(remaining.json.tasks.length, 1);
  const deleteAgain = await minaAgain.request(`/api/tasks/${firstId}`, { method: 'DELETE' });
  assert.equal(deleteAgain.status, 404);

  const head = await minaAgain.request('/app.js', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(head.text, '');

  await closeServer(restarted.server);
  console.log('API tests passed: 40 checks across auth, tasks, sharing, persistence, and static files.');
} finally {
  try {
    await closeServer(server);
  } catch {
    // Already closed by the restart test.
  }
  fs.rmSync(tempDir, { recursive: true, force: true });
}
