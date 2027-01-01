# Gaffer

A football manager game in the browser: real 2026/27 squads of 15 leagues (Europe's top five with their second divisions, Portugal, the Netherlands, Belgium, Turkey, and V.League 1), a season lived day by day, English and Vietnamese. Models: Football Manager for depth, EA FC 26 career mode for the calendar. It has to stay easy for new players.

## Run and test

- Play: open `index.html`. There is no build step, and only accounts need a server; it also has to work from `file://`.
- Play with accounts (Node 22 or later, MySQL 8.0): `cd server && npm ci`, copy `.env.example` to `.env` and fill it in, `npm run setup` (makes the tables, can be run again at any time), `npm start`.
- Every test at once, with a table at the end: `cd server && npm run test:all`. GitHub does the same in three jobs on every pull request and merge (`.github/workflows/deploy.yml`). After a merge to `main` the owner presses a button there to update the server.
- Rules without a browser (15 to 40 seconds each): `node tests/logic.js [seed]`, for the board `node tests/lineup.js [seed]`, for the club `node tests/club.js [seed]` (books, milestones, loans, staff, friendlies), for the team and the board `node tests/leading.js [seed]` (contracts, talks, promises, substitutions, other managers), and for the leagues `node tests/leagues.js new [seed]` and `node tests/leagues.js old [seed]` (a career from before the second divisions). They can run at the same time.
- The match beside real football (goals, when they fall, tiredness, substitutes): `node tests/engine.js [seed]`, a few seconds. Run it after every change to the engine. The same for the years (ageing, new talents, size of the world, the foot of the table): `node tests/years.js [seed]`, half a minute.
- Sentences that the game puts together, in Vietnamese: `node tests/words.js`. A new kind of sentence belongs in its list.
- In a browser, without a server: `node tests/phone.js [word]` (dialogs, phones held sideways, careers side by side, search; the word picks one part), `node tests/offline.js` (without a network), `node tests/signings.js` (a new man, from the talks into the team), `node tests/swaps.js` (substitutions, taken back). With `DB_*` as for `login.js`: `node tests/together.js` (ranking, friends, notes), `node tests/careers.js` (one account on two devices).
- Every page in WebKit, two phone sizes and computer, both languages: `cd tests && npm install && npx playwright install webkit && node pages.js`
- The board with a mouse, a finger and the keyboard, in WebKit and Chromium: `cd tests && npx playwright install webkit chromium && node drag.js`
- Accounts, saves and sync without a browser: `cd server && npm test`, or one file: `npm test -- test/saves.test.js`
- Accounts in WebKit and Chromium: `cd tests && npx playwright install webkit chromium && node login.js`. By itself it needs `DB_HOST`, `DB_PORT`, `DB_USER` and `DB_PASSWORD`.
- `npm test` and `test:all` start a MySQL of their own and remove it (MySQL 8.0 has to be installed, not running), unless `DB_HOST` or `DB_PORT` is set. Tests only write to databases that begin with `gaffer_test`.

## Never lose the career

The owner plays from this folder while it is being changed.

- The career is in localStorage under `arcade.gaffer.save`. The `arcade.` prefix is historical: never rename a key.
- Only add fields to the saved world. Old careers lack them, so every reader needs a fallback. Never rename or reuse a field.
- `gaffer/save.js` checks everything that comes from a file. New fields need a check there (or in their own `clean`, see `annals.js`).
- Work on a branch in a git worktree, not in this folder. Test, have the change reviewed, open a pull request, and bring this folder up to date after the merge. No backup folders: git has every version.

## How the code is laid out

Plain classic scripts sharing one object, `Gaffer` (`G`). No modules, no libraries, no `fetch` outside `gaffer/account.js`: only that file talks to the server. `index.html` sets the order. **Everything before `gaffer/ui.js` is logic and must not touch the page**; `tests/logic.js`, `tests/lineup.js` and `tests/leagues.js` rely on that. `gaffer/data.js` (the players) is loaded by `main.js`.

| Part | Files in `gaffer/` |
|---|---|
| World, saving | `world` `squads` `save` `shelf` (the other careers) `data` `faces` |
| Match engine | `weather` (follows from country, month and round, nothing is saved; both sides carry it as `sky`, whoever builds sides to ask for odds has to call `Weather.on`) `tactics` `shadow` (one man follows a star, also from the first minute when the manager says so in the report on the opponent) `referee` `flow` (how the other manager answers, what a change has done, remarks from the bench) `relief` (the changes of the assistant when the manager skips or does not look) `match` |
| Season and time | `season` `renewal` (who fades, who stops, gifted boys, weak sides buy) `growth` (new leagues join an older career) `origins` (country and name of a new boy) `nations` (World Cup, European Championship and Copa América in the summers) `selector` (the manager leads a country there, page in `nation`) `caps` (their matches in the two weeks of the season without a league) `weekly` (the best eleven of a matchday) `cups` `days` `ailing` (what somebody has who is injured, who breaks easily, how he comes back) `moments` |
| Transfers, club, people | `fans` (the supporters: mood, how many come, what that is worth) `market` `stature` (how big a club is, apart from how good its team is today: who can pay what, who steps down) `stance` `deals` `settle` (new men need time: country, language, a teacher; who came lately is not sold again) `clause` (release clauses: who has one, what it costs, who pays it) `signed` (contracts that run out) `ledger` (books, comings and goings) `club` `staff` `people` (own training, loans, the right to buy) `friendly` `youth` `assistant` `fame` (offers from other clubs) `lineup` (what a change on the board is worth, where a man may stand) `captain` (armband, shirt numbers) `foresight` (what the bench does at a certain score) `stories` (questions that grow out of the manager's own team) `speech` (talks to the team, promises) `dugout` (managers of the other clubs come and go) `ultimatum` (the board asks for points before it lets a manager go) |
| What is remembered | `honours` (records, awards), `annals` (numbers of every season), `medals` (30 milestones), `globe` (dearest transfers of two seasons, best player in the world), `halted` (a match that was cut short) `relay` (the same match on another device) |
| Accounts | `account` (server and sync, never touches the page) `locker` (the shelf and earlier states in the account) `prefs` (language, sound and relaxed careers go along) `login` (its dialogs) `keeper` (password, name, leaving) `ranking` `friends` `duels` (the league of a table, friendly matches between managers) `feed` (what friends have done) `letter` (a note to us) |
| Pages | `ui` (shell, actions) `title` `home` `finale` (end of a season) `place` (where a refresh leads back to) `screens` `profiles` `stats` `talks` `renew` (contracts, one tap) `datebook` `comps` `rounds` `leaders` `purse` `cabinet` `bench` (staff) `roster` `versus` `armband` (number and captain on the page of a player) `manager` (the page of another manager) `invite` `find` `papers` `postcard` (pictures to share) `install` `back` (the back button) `guide` and others |
| The board with the players | `board` (draws it, compares, taps) `drag` (mouse and finger) `team` (squad page, undo) `shapes` (formations) |
| Live match on screen | `live` `play` `swaps` (substitutions, taken back until the match goes on) `setpieces` `pitch` `touchline` `replay` `breaks` |

| Part | Files in `server/`, plain Node without a framework |
|---|---|
| Starting, settings | `index` `setup` `db` (reads `.env`) `schema.sql` |
| Requests | `app` (routes, cookie, limits, security headers) `files` (hands out the game) `limiter` `refusal` |
| What is kept | `accounts` (names, passwords, sessions) `saves` (careers and their versions) `outline` (checks JSON) `together` (all steps or none) `settings` `catalogue` (clubs and players that a new career begins with) `players` (the command that changes one) `rules` (loads the rules of the game into a process) `facts` and `reader` (read a stored career with those rules, in a thread) `sync` (writes only the rows that differ) `profile` (the page of a manager) `stars` (best players of everybody) `live` (the match a manager is in the middle of) `cache` `ranking` `circles` (tables of friends) `league` (their matches: one round every evening, and friendly ones) `arena` (the open matches of everybody in the ranking, and their levels) `feed` (what friends have done: signings from 25 million, trophies, seasons, wins by five) `duel` (a match between two careers, with the engine of the game) `thread` (the thread of `reader`: careers and matches, one after the other) `records` (the best of a table) `against` (all matches of a manager against one club) `notes` (read them with `npm run notes`) `again` (tries once more when two requests lock each other) |

- `G.W` is the saved world: `season`, `step` (place in `cal`), `day`, `me` (club id), `clubs`, `players`, `log` (reports of this season), `annals` (yearbook of the manager's team).
- A player: `st` = this season `[matches, goals, assists, sum of marks]`, `leg` = earlier clubs this season, `past` = finished seasons, `ls` = real 2025/26. `Annals.close()` must run at the start of `rollover()`, before anybody moves.
- Players change clubs only through `G.move()`; it keeps the numbers of the season with the right club.
- The board on the squad page and the one during a match are the same code. What differs is their desk, `G.Team.desk` and `G.LiveBoard.desk`: `men()` who stands where, `may()` why a change is not possible, `swap()`, `place()`, `chance()` the odds of winning after a change. The odds shown before a change must be the odds after it: `tests/drag.js` checks that. They also have to be true: `REACT` in `tactics.js` counts in what the other bench will do, and `tests/engine.js` plays 1,200 matches against it. Whoever changes the match engine has to look at both.
- The other clubs trade about 170 times a season for 3 to 5 billion euros, as in real life (`trade()` in `market.js`): a club looks where it is weak compared with what is usual in that position. `tests/leading.js` checks the numbers.
- What the manager sees on the pitch is what plays. `Squads.hold()` keeps every man in his place for this match (`W.force`), stand-ins too, so that a change moves nobody else. `tests/lineup.js` tries thousands.
- A substitution stops the match, and until the next `step()` it can be taken back (`X.open()`, `X.back()`) or given to another man for nothing. All of them go through `G.Swaps.bring()`.
- What cannot be undone takes two taps: `if (!U.sure(el, 'Tap again to ...')) return;` at the start of the action.
- Mentality has five steps, saved as 0 defensive, 1 balanced, 2 attacking, 3 all-out attack, 4 everyone back. Never compare the numbers: `T.MOODS` has their order, `T.bold(m)` goes from -2 to 2.
- Tiredness counts: what a man has left at the end of a match (`p.fit - tired * 4`) is what he starts the next day with. `M.suppose(tac)` says what an instruction would do without giving it; it must be what `M.retune(tac)` then does.
- Undo on the squad page is in memory only, 20 steps, and ends when anything else has changed the team.
- Money of the manager's club goes only through `G.Ledger.pay()`, and whoever comes or goes is noted with `G.Ledger.moved()`: `tests/club.js` adds it up.
- The world keeps its mixture of countries: `origins.js` gives a new boy the country that has lost most men since 2026/27. In the summers of 2028, 2030 and so on the national teams play (`nations.js`, results in `W.nats`); who went far recovers more slowly until November (`p.tour`). A tournament is plain data and goes on round by round (`N.advance`): one may wait for the manager in `W.nation`, and his matches run in a small world of their own (`inside()` in `selector.js`), so nothing of them touches the career.
- Nobody goes through his release clause to a rival or over a derby (`G.Clause.loyal`).
- Fields that older careers lack, all checked by `clean()` of their own file: `script` (foresight) `dry` (stories: matches without a goal) `books` `moves` (ledger), `fees` (globe), `fans`, `medals`, `mates` (friendlies), `staff`, `wooed` (fame), `id`, `done` (annals: the matches of the last season); `capt` (id of the captain); `mark` (whom one of ours follows in one match: season, place in the calendar, club, player); a club: `boss` (its new manager); `spoke` (tones of the last talks); `warn` (what the board has asked for: `left` `got` `need`, or `out`); a player: `caps` (matches and goals for his country), `vow` (matches left to keep a promised start), `opt` (price of the right to buy), `bye` (he stops in the summer), `set` (points he still misses until he has settled in) `far` (without the language) `les` (has a teacher) `came` (season in which he came), `ail` (kind and weeks of his injury), `cl` (release clause: `[sum, club, ct]`, only valid for that club and that contract; `clauses` in the world says that they have been written), `no` (shirt number, only for the manager's men and gone when he leaves).
- `G.plain()` makes a name findable without accents.
- Buttons carry `data-do="name:value"` and call `U.actions[name]`; fields carry `data-in`.
- A refresh leads back to the same page: `place.js` keeps the keys of `U.state` named in its `KEPT` in sessionStorage. A page that remembers something belongs in that list, with a string or a number.
- `Save.pack()` leaves out what is usual (`USUAL` in `save.js`) and keeps two decimals. Everything that reads a career goes through `Save.read()`, which puts it back. A career has about 2.7 MB in the first season and 4 MB after ten; Safari stops at 5.2, and only when the text goes through `slim()`; without it at 2.6. Node and Chromium do not show that: `tests/pages.js` checks it in WebKit.

## Phones, no network, several careers

- `sw.js` keeps a copy of every file that `index.html` names, all or nothing. The network always comes first. A file that the page does not name belongs in its `UNNAMED`.
- A match in progress is in localStorage under `arcade.gaffer.live` and goes on after a refresh (`halted.js`). With an account it is also in `live_matches`, sent once a minute and when the page is left (`relay.js`), and goes on on another device when the career there is at the same match.
- Other careers are in IndexedDB (`shelf.js`, eight at most). Only the present one is in localStorage and in the account.
- The translation is laid over the page in a microtask: whatever is measured after drawing has to run in `queueMicrotask`.

## Leagues

- `G.LEAGUES` in `world.js` has them all: first divisions under the country (`ENG`), second ones with a 2 (`ENG2`). `ctry` is the country, `below` the division under it, `down` how many clubs change places. `G.leagues()` are the ones that this career plays.
- A career from before December 2026 has no `W.leagues` and plays the first five until its next summer. Then `G.Growth.join()` brings in the rest, in `rollover()` after the year went up. To add a league later: new clubs and players at the **end** of `data.js`, a line in `LEAGUES`, and `join()` does it for all careers. Never change the order in `data.js`: careers know clubs by their place.
- `club.lg` is null only outside the played leagues (tier 3, or tier 2 without a second division). A manager who goes down stays when `G.divisionOf(ctry, tier)` is a league.
- A league may have 14, 18, 20, 22 or 24 clubs. Another number needs a line in `OFF` (free weekends) in `season.js`; more than 38 rounds also play on `WEDNESDAYS`.
- National cups have 32 clubs, or 16 where a country has fewer: then `rounds[0]` is empty and `Cups.tree().first` is 1. Clubs with `own` are reserve sides and never go up.
- Players grow once a week, only on `L` steps without `mid`.
- The strengths of players without a known market value (most of the second divisions and the V.League) are estimates.

## Accounts

- They are optional. Guests play as before, and from `file://` or a host without `/api` nothing of accounts shows.
- The career in the browser stays the first place; the account has a copy. `arcade.gaffer.cloud` in localStorage says which version of whose career this browser has.
- The browser sends the career at most every 45 seconds (`SPACE` in `account.js`), and at once when the page is left.
- Every save names the version it replaces, 0 for the first. If the account has another one by now, the server answers 409 and stores nothing. When both have changed the player chooses, and the other career becomes a safety copy.
- Other careers (`shelf`, twelve at most) and earlier states (`save_history`, the newest four, and after a month only two) are in the database too, at most 8 MB of each for one account: the disk of the server is small. A career that is replaced in `saves` goes to `shelf` by itself, and leaves it when it is played again. The shelf of the browser stays the first place; only careers with an `id` go along, and never those that were laid down under another account.
- The clubs and players of a new career are in the tables `clubs` and `players`. `npm run setup` fills them from `gaffer/data.js` whenever that file has changed, and the server hands out `/gaffer/data.js` made from the tables, or the file itself when they are empty. `npm run players -- saka` looks somebody up, `npm run players -- 12 value=90000` changes him for careers that begin later; such a row is `edited`, and setup leaves it alone. Careers carry their own players. The number of a club or player never changes.
- After a save the server reads the career itself (`facts.js`): seasons, moves, the team, the matches, and the numbers for the ranking, which replace what the browser claimed. Whoever makes it read more has to raise `EDITION` there, then every career is read once more. `results` keeps earlier seasons, which the career itself forgets. `W.done` has the matches of the season before, so that none is lost when the next one begins at once.
- Team, matches and transfers of a manager are only shown to others when he has agreed (`settings.shows`): whoever joined the ranking or a table when less was shown decides for himself. Anything more that others are to see needs the same question. It uses the files that `index.html` names before `gaffer/ui.js`, one career after the other, in a thread that ends after ten seconds without work. The thread is asked to go and never cut off while it works, unless it hangs: `terminate()` in the middle of its work can crash all of Node. Only when a match has been played, at most once a minute for one account; `career_now.facts` is 0 while a career waits for it, so a restart forgets nothing.
- The page of a manager (`/api/manager`) is only for managers in the ranking, members of the same table of friends, and himself. The answer for anybody else is the same as for a name that does not exist.
- What the server keeps in memory (`cache.js`): sessions for 30 seconds, the ranking for 20, pages of managers for a minute, files until they change. Whatever changes one of them has to drop it: signing out and a new password end a session at once. The version of a save is never kept: a wrong one could cost a career. All of this is for one server; with two it would have to move out of the process.
- The page names its files with a version (`ui.js?v=...`, made by `files.js`), and browsers keep those for a year. Only the page itself is asked for every time.
- The session is the cookie `iam_token`: `HttpOnly`, `SameSite=Strict`, only for `/api`, 90 days from signing in and never extended. The database has only its SHA-256, and passwords as Argon2id. There is no CSRF token: `SameSite` protects, and signing in and joining only take `application/json`.
- Limits for one address (IPv6: its first 64 bits): 10 wrong passwords for a name and 50 for all names in 15 minutes, 10 new accounts an hour. For one account: 90 saves in 5 minutes, 20 sessions (the oldest go). All but the sessions are in memory, a restart forgets them.
- A career may have 6 MB as sent, 12 MB unpacked, 100 levels and 750,000 arrays and objects; a real one has 3 MB, 8 levels and 59,000 after ten seasons. `outline.js` checks that without `JSON.parse`, which a small parcel can keep busy for seconds.
- Behind a proxy: `TRUST_PROXY=true`, or all players share the limits of one address, and `HOST=127.0.0.1` when it runs on the same computer, or anybody can go around it and invent addresses. Without a proxy `TRUST_PROXY` stays `false`. With https: `COOKIE_SECURE=true`.
- `/api/me` sends the number of the account, `id`. The link in the browser keeps it: a name can be deleted and taken by somebody else.
- The ranking shows only who has agreed (`managers.open`); friends see each other in tables that one enters with a code (`?friends=CODE`). A new code is made when somebody is sent away.
- The league of friends: every evening at 13:00 UTC (20:00 in Vietnam) the server plays one round in every table with the teams of those who show theirs (`settings.shows`), and a new month begins from nothing. `teams` has the eleven, the bench and the instructions of every career; before a match they are read again when the career is newer. Both play with what their managers have set (`own` in `match.js`), on neutral ground, everybody rested. A match takes half a millisecond. An evening on which the server was off is not made up for. `duels` are kept for 95 days.
- The news of friends (`feed.js`) come from what `facts.js` finds in a career. Every line is written once (`feed_once_key`), and what a career has done before it was read for the first time goes in with `quiet`: nobody hears of it. Only managers with `settings.shows` are in it.
- The open matches (`arena.js`): on the same evening everybody in the ranking (`managers.open`) who shows his team meets a neighbour by level whom he has not met for four evenings. `managers.level` begins at 1000 and moves like an Elo number. They are the rows of `duels` without a `circle_id`; `arena` keeps the last evening.
- `files.js` hands out `index.html`, `sw.js`, `manifest.webmanifest`, `.js` and `.css` in `gaffer/`, `.js` in `js/` and `.png` in `icons/`, nothing else. Whoever comes second gets Brotli, the first one gzip. Another kind of file has to be allowed there, another source in the security headers of `app.js`.
- `setup` leaves tables that exist as they are. A new column needs a step of its own in `setup.js`, as `gmail` has.

## The server on AWS

- The game with accounts: https://gaffer.io.vn, and the same at https://16.4.158.21 (Mumbai, `ap-south-1`). Caddy gets the certificates for both and renews them. For a browser they are two places: a career without an account is only at the one where it was played.
- Who came in: Caddy writes every request with its address to `/var/log/caddy/access.log` on the machine (JSON, `client_ip`, UTC in `ts`), for at most 14 days. Cookies are blanked there. The setting is only in the Caddyfile on the machine, not in this repository. Node itself logs only errors, without addresses.
- One small Ubuntu machine runs all of it: Caddy (https) → Node on `127.0.0.1:3000` → MySQL 8.0 on `127.0.0.1:3306`, database `gaffer`, tables `clubs`, `players`, `catalogue`, `users`, `sessions`, `saves`, `career_now`, `save_history`, `shelf`, `seasons`, `moves`, `squads`, `results`, `live_matches`, `settings`, `managers`, `notes`, `circles`, `circle_members`, `teams`, `duels`, `arena`, `feed` and `yearbook` (what every man of the team did in every season). MySQL is on that machine, so the RDS page of AWS shows nothing.
- On the machine: the game in `/var/www/gaffer`, the service `gaffer`, `/usr/local/bin/gaffer-update` (newest `main`, packages, tables, restart), `/etc/caddy/Caddyfile`. The password of the database is only in `/var/www/gaffer/server/.env` there.
- Only through the AWS CLI, profile `gaffer-free`, always with `--region ap-south-1`: other regions are blocked. There is no SSH; commands go through SSM (`aws ssm send-command`).
- GitHub borrows the role `gaffer-deploy` and may only run the SSM document `gaffer-update`. Its secrets are `AWS_REGION`, `AWS_ROLE_ARN` and `EC2_INSTANCE_ID`.
- This repository is public: account numbers and ids are in `CLAUDE.local.md`, which stays on the owner's computer. Keys and passwords go in neither file.

## Two languages

The code and the save are written in English. `js/lang.js` lays the translations in `js/vi-gaffer-*.js` over the page.

- Every new text on screen needs an entry there (new ones in `vi-gaffer-8.js`, leagues in `vi-gaffer-5.js`): `"English": "Vietnamese"`. `{}` is a gap, `{#}` a number, `{1} {2}` change the order, `th@P` applies inside `th` only.
- Use `Lang.date` and `Lang.num` for dates and numbers.

## Rules for pages

- The look (December 2026): ink `#11161d`, white full-width sections, Barlow and Barlow Condensed, underlined tabs, no boxes in boxes. **One yellow button**: it is always the next step. On phones it stands at the foot of the screen, above the six tabs. Club colours are only in the match block and in the header.
- A page shows what the manager needs now; the rest waits behind a tab or a line that opens. New things go into a tab or a `details`, not at the end of a page.
- Styles: `style.css` (colours, shell, shared parts), `home.css`, `squad.css`, `pages.css`, `sheets.css`, `match.css`.
- Must fit at 320, 390 and 1280 pixels. Touch targets at least 44px, text at least 13px, fields 16px.
- Put every name through `U.esc()`. No `alert`, `confirm` or `prompt`: use `U.sheet` and `U.toast`.
- Faces are cartoons and crests are invented. Keep the credits on the Club page (Wikipedia CC BY-SA 4.0, transfermarkt-datasets CC0).
- Stars of big clubs and rivals must stay very hard or impossible to buy.
- Files up to about 400 lines, a first line that says what the file is for, no `console.log`.

## Online copy

Artifact "Gaffer": https://claude.ai/artifact/QuWZR8SGpo5AuwmWo2fZsG. It holds the same files, without `server/`, `tests/`, `.github/` and this file, so it has no accounts. Only the owner can share it, from its page.
