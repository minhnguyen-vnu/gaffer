# Gaffer

A football manager game in the browser: real 2026/27 squads of Europe's top five leagues, a season lived day by day, English and Vietnamese. Models: Football Manager for depth, EA FC 26 career mode for the calendar. It has to stay easy for new players.

## Run and test

- Play: open `index.html`. There is no build step, and only accounts need a server; it also has to work from `file://`.
- Play with accounts (Node 22 or later, MySQL 8.0): `cd server && npm ci`, copy `.env.example` to `.env` and fill it in, `npm run setup` (makes the tables, can be run again at any time), `npm start`.
- Every test at once, with a table at the end: `cd server && npm run test:all`. GitHub does the same on every pull request and merge (`.github/workflows/deploy.yml`). After a merge to `main` the owner presses a button there to update the server.
- Rules without a browser (about 15 seconds): `node tests/logic.js [seed]`
- Every page in WebKit, two phone sizes and computer, both languages: `cd tests && npm install && npx playwright install webkit && node pages.js`
- Accounts, saves and sync without a browser: `cd server && npm test`, or one file: `npm test -- test/saves.test.js`
- Accounts in WebKit and Chromium: `cd tests && npx playwright install webkit chromium && node login.js`. By itself it needs `DB_HOST`, `DB_PORT`, `DB_USER` and `DB_PASSWORD`.
- `npm test` and `test:all` start a MySQL of their own and remove it (MySQL 8.0 has to be installed, not running), unless `DB_HOST` or `DB_PORT` is set. Tests only write to databases that begin with `gaffer_test`.

## Never lose the career

The owner plays from this folder while it is being changed.

- The career is in localStorage under `arcade.gaffer.save`. The `arcade.` prefix is historical: never rename a key.
- Only add fields to the saved world. Old careers lack them, so every reader needs a fallback. Never rename or reuse a field.
- `gaffer/save.js` checks everything that comes from a file. New fields need a check there (or in their own `clean`, see `annals.js`).
- Work in a copy of the folder, test, have the change reviewed, put a backup next to the project, then replace the files: new files first, `index.html` last.

## How the code is laid out

Plain classic scripts sharing one object, `Gaffer` (`G`). No modules, no libraries, no `fetch` outside `gaffer/account.js`: only that file talks to the server. `index.html` sets the order. **Everything before `gaffer/ui.js` is logic and must not touch the page**; `tests/logic.js` relies on that. `gaffer/data.js` (the players) is loaded by `main.js`.

| Part | Files in `gaffer/` |
|---|---|
| World, saving | `world` `squads` `save` `data` `faces` |
| Match engine | `tactics` `referee` `match` |
| Season and time | `season` `cups` `days` `moments` |
| Transfers, club, people | `market` `stance` `deals` `club` `people` `youth` `assistant` |
| What is remembered | `honours` (records, awards), `annals` (numbers of every season) |
| Accounts | `account` (server and sync, never touches the page) `login` (its dialogs) |
| Pages | `ui` (shell, actions) `title` `screens` `board` `profiles` `stats` `talks` `datebook` `comps` `leaders` `guide` and others |
| Live match on screen | `live` `play` `setpieces` `pitch` `touchline` `replay` `breaks` |

| Part | Files in `server/`, plain Node without a framework |
|---|---|
| Starting, settings | `index` `setup` `db` (reads `.env`) `schema.sql` |
| Requests | `app` (routes, cookie, limits, security headers) `files` (hands out the game) `limiter` `refusal` |
| What is kept | `accounts` (names, passwords, sessions) `saves` (careers and their versions) `outline` (checks JSON) |

- `G.W` is the saved world: `season`, `step` (place in `cal`), `day`, `me` (club id), `clubs`, `players`, `log` (reports of this season), `annals` (yearbook of the manager's team).
- A player: `st` = this season `[matches, goals, assists, sum of marks]`, `leg` = earlier clubs this season, `past` = finished seasons, `ls` = real 2025/26. `Annals.close()` must run at the start of `rollover()`, before anybody moves.
- Players change clubs only through `G.move()`; it keeps the numbers of the season with the right club.
- Buttons carry `data-do="name:value"` and call `U.actions[name]`; fields carry `data-in`.

## Accounts

- They are optional. Guests play as before, and from `file://` or a host without `/api` nothing of accounts shows.
- The career in the browser stays the first place; the account has a copy. `arcade.gaffer.cloud` in localStorage says which version of whose career this browser has.
- Every save names the version it replaces, 0 for the first. If the account has another one by now, the server answers 409 and stores nothing. When both have changed the player chooses, and the other career becomes a safety copy.
- The session is the cookie `iam_token`: `HttpOnly`, `SameSite=Strict`, only for `/api`, 90 days from signing in and never extended. The database has only its SHA-256, and passwords as Argon2id. There is no CSRF token: `SameSite` protects, and signing in and joining only take `application/json`.
- Limits for one address (IPv6: its first 64 bits): 10 wrong passwords for a name and 50 for all names in 15 minutes, 10 new accounts an hour. For one account: 90 saves in 5 minutes, 20 sessions (the oldest go). All but the sessions are in memory, a restart forgets them.
- A career may have 6 MB as sent, 12 MB unpacked, 100 levels and 750,000 arrays and objects; a real one has 3 MB, 8 levels and 59,000 after ten seasons. `outline.js` checks that without `JSON.parse`, which a small parcel can keep busy for seconds.
- Behind a proxy: `TRUST_PROXY=true`, or all players share the limits of one address, and `HOST=127.0.0.1` when it runs on the same computer, or anybody can go around it and invent addresses. Without a proxy `TRUST_PROXY` stays `false`. With https: `COOKIE_SECURE=true`.
- `files.js` hands out `index.html`, `.js` and `.css` in `gaffer/` and `.js` in `js/`, nothing else. Another kind of file has to be allowed there, another source in the security headers of `app.js`.
- `setup` leaves tables that exist as they are. A new column needs a step of its own in `setup.js`, as `gmail` has.

## The server on AWS

- The game with accounts: https://16.4.158.21 (Mumbai, `ap-south-1`). There is no domain; Caddy gets the certificate for the address itself and renews it.
- One small Ubuntu machine runs all of it: Caddy (https) → Node on `127.0.0.1:3000` → MySQL 8.0 on `127.0.0.1:3306`, database `gaffer`, tables `users`, `sessions` and `saves`. MySQL is on that machine, so the RDS page of AWS shows nothing.
- On the machine: the game in `/var/www/gaffer`, the service `gaffer`, `/usr/local/bin/gaffer-update` (newest `main`, packages, tables, restart), `/etc/caddy/Caddyfile`. The password of the database is only in `/var/www/gaffer/server/.env` there.
- Only through the AWS CLI, profile `gaffer-free`, always with `--region ap-south-1`: other regions are blocked. There is no SSH; commands go through SSM (`aws ssm send-command`).
- GitHub borrows the role `gaffer-deploy` and may only run the SSM document `gaffer-update`. Its secrets are `AWS_REGION`, `AWS_ROLE_ARN` and `EC2_INSTANCE_ID`.
- This repository is public: account numbers and ids are in `CLAUDE.local.md`, which stays on the owner's computer. Keys and passwords go in neither file.

## Two languages

The code and the save are written in English. `js/lang.js` lays the translations in `js/vi-gaffer-*.js` over the page.

- Every new text on screen needs an entry there: `"English": "Vietnamese"`. `{}` is a gap, `{#}` a number, `{1} {2}` change the order, `th@P` applies inside `th` only.
- Use `Lang.date` and `Lang.num` for dates and numbers.

## Rules for pages

- Must fit at 320, 390 and 1280 pixels. Touch targets at least 44px, text at least 13px, fields 16px.
- Put every name through `U.esc()`. No `alert`, `confirm` or `prompt`: use `U.sheet` and `U.toast`.
- Faces are cartoons and crests are invented. Keep the credits on the Club page (Wikipedia CC BY-SA 4.0, transfermarkt-datasets CC0).
- Stars of big clubs and rivals must stay very hard or impossible to buy.
- Files up to about 400 lines, a first line that says what the file is for, no `console.log`.

## Online copy

Artifact "Gaffer": https://claude.ai/artifact/QuWZR8SGpo5AuwmWo2fZsG. It holds the same files, without `server/`, `tests/`, `.github/` and this file, so it has no accounts. Only the owner can share it, from its page.
