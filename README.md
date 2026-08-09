# The Board - Campus/Community Lost & Found

A full-stack web app for reporting and reuniting lost items on a campus or in a community, without logins or friction: post a notice, search/filter the board, and mark it resolved once claimed.

## Stack

- **Backend:** Node.js + Express
- **Frontend:** Vanilla HTML/CSS/JS (no build step — loads instantly, easy to demo)
- **Storage:** A single JSON file (`lostfound.json`), read/written with plain `fs` - no database engine, no native modules, no compiler toolchain required. This was a deliberate choice after an earlier version using `better-sqlite3` failed to install on Windows machines without Visual Studio's C++ build tools; this version installs cleanly everywhere `npm install` works. Photos are stored as base64 strings in the same file, so there's no separate uploads folder to configure.

## Features

- Post a **Lost** or **Found** notice with title, category, location, date, description, optional photo, and contact info
- Browse the board with tabs (Lost / Found / All), free-text search, category filter, and status filter (still looking / reunited / all)
- Click any notice to see full details and contact info
- Mark a notice **Reunited** once the item is claimed - it leaves the "still looking" view but stays in the record
- Live stats in the hero (active notices, reunited, total posted)
- Fully responsive (mobile → desktop), keyboard-navigable cards, visible focus states

## Run it locally

```bash
npm install
npm start
```

Then open **http://localhost:3000**

The data file (`lostfound.json`) is created automatically on first run - no manual setup needed.

## Project structure

```
lost-found/
├── server.js          # Express app + REST API
├── db.js              # JSON-file storage layer (read/write lostfound.json)
├── package.json
└── public/
    ├── index.html      # Markup
    ├── styles.css      # Design system (notice-board visual identity)
    └── app.js          # Frontend logic (fetch calls, rendering, filters, modals)
```

## API

| Method | Route                   | Description                                |
| ------ | ----------------------- | ------------------------------------------ |
| GET    | `/api/items`            | List items (`?type=&category=&status=&q=`) |
| GET    | `/api/items/:id`        | Get one item                               |
| POST   | `/api/items`            | Create a lost/found notice                 |
| PATCH  | `/api/items/:id/status` | Update status (`open` / `resolved`)        |
| DELETE | `/api/items/:id`        | Remove a notice                            |
| GET    | `/api/stats`            | Totals for the board header                |

## Seed sample data (for a demo/screenshots)

```bash
npm run seed
```

This adds 6 realistic lost/found notices (mixed categories, one already marked "reunited") so the board doesn't look empty when judges open it. Safe to run once before your demo; delete `lostfound.json` first if you want to start from a clean slate.

## Deploy a public URL (optional, ~5 minutes)

Only needed if judges will open the app themselves rather than watching you demo locally.

**Render (recommended - free, no card required):**

1. Push this folder to a GitHub repo.
2. Go to [render.com](https://render.com) → New → Web Service → connect your repo.
3. Render will auto-detect `render.yaml` in this project and fill in the build/start commands (`npm install` / `npm start`) for you.
4. Click Create Web Service. First deploy takes 1-2 minutes. You'll get a public `https://your-app.onrender.com` URL.
5. Optional: open a shell on Render (or SSH) and run `npm run seed` once so the live board isn't empty — or just post a couple of items through the UI yourself.

**Note:** Render's free tier spins down after inactivity, so the first load after idling can take ~30-60 seconds. If you're demoing live, open the URL a minute before judges look at it to "wake it up."

**Railway / Heroku-style hosts:** a `Procfile` (`web: npm start`) is included, so these should also auto-detect and deploy without extra config.

## Notes for judges / demo

- No auth by design — mirrors how a physical noticeboard actually works, and keeps the demo frictionless. A natural next step would be lightweight verification (e.g. OTP) before marking an item resolved, to prevent false claims.
- All data persists in `lostfound.json` — restarting the server does not wipe the board.
- To reset the board for a clean demo, stop the server, delete `lostfound.json`, then restart.
