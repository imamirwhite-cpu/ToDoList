# Pact

Pact is a shared team to-do board with a small Node.js server, a bilingual English and Persian interface, and light and dark themes. It has no runtime dependencies.

## Run locally

Requires Node.js 20 or newer.

```powershell
node server.js
```

Open `http://localhost:3000`.

On Windows you can also run `start.cmd`. The server listens on `0.0.0.0` by default so other devices on the same network can open it.

Environment variables:

- `PORT`: server port, default `3000`
- `HOST`: bind address, default `0.0.0.0`
- `DATA_FILE`: data file path, default `data/db.json`

## Data

The server creates `data/db.json` on first save. It stores users, tasks, and session records. That folder is ignored by Git, so a fresh clone starts empty. Do not commit it if you want to keep local names, tasks, or sessions private.

## Test

```powershell
node test/api-test.mjs
```

## Project layout

- `server.js`: HTTP server, JSON API, and static file serving
- `public/`: interface, styles, fonts, and client logic
- `test/api-test.mjs`: API checks using a temporary data file
- `DESIGN.md`: visual direction, palette, type, and interaction notes
- `start.cmd`: Windows launcher

Fonts are served locally. Persian display uses Aban, Persian UI uses Vazirmatn, and Latin display uses Boulder.
