# Gaffer

A football manager game in the browser: real 2026/27 squads of Europe's top five leagues, a season lived day by day, English and Vietnamese. Models: Football Manager for depth, EA FC 26 career mode for the calendar. It has to stay easy for new players.

## Run and test

- Play: open `index.html`. There is no build step and no server; it also has to work from `file://`.
- Rules without a browser (about 15 seconds): `node tests/logic.js [seed]`
- Every page in WebKit, two phone sizes and computer, both languages: `cd tests && npm install && npx playwright install webkit && node pages.js`

## Never lose the career

The owner plays from this folder while it is being changed.

- The career is in localStorage under `arcade.gaffer.save`. The `arcade.` prefix is historical: never rename a key.
- Only add fields to the saved world. Old careers lack them, so every reader needs a fallback. Never rename or reuse a field.
- `gaffer/save.js` checks everything that comes from a file. New fields need a check there (or in their own `clean`, see `annals.js`).
- Work in a copy of the folder, test, have the change reviewed, put a backup next to the project, then replace the files: new files first, `index.html` last.

## How the code is laid out

Plain classic scripts sharing one object, `Gaffer` (`G`). No modules, no `fetch`, no libraries. `index.html` sets the order. **Everything before `gaffer/ui.js` is logic and must not touch the page**; `tests/logic.js` relies on that. `gaffer/data.js` (the players) is loaded by `main.js`.

| Part | Files in `gaffer/` |
|---|---|
| World, saving | `world` `squads` `save` `data` `faces` |
| Match engine | `tactics` `referee` `match` |
| Season and time | `season` `cups` `days` `moments` |
| Transfers, club, people | `market` `stance` `deals` `club` `people` `youth` `assistant` |
| What is remembered | `honours` (records, awards), `annals` (numbers of every season) |
| Pages | `ui` (shell, actions) `title` `screens` `board` `profiles` `stats` `talks` `datebook` `comps` `leaders` `guide` and others |
| Live match on screen | `live` `play` `setpieces` `pitch` `touchline` `replay` `breaks` |

- `G.W` is the saved world: `season`, `step` (place in `cal`), `day`, `me` (club id), `clubs`, `players`, `log` (reports of this season), `annals` (yearbook of the manager's team).
- A player: `st` = this season `[matches, goals, assists, sum of marks]`, `leg` = earlier clubs this season, `past` = finished seasons, `ls` = real 2025/26. `Annals.close()` must run at the start of `rollover()`, before anybody moves.
- Players change clubs only through `G.move()`; it keeps the numbers of the season with the right club.
- Buttons carry `data-do="name:value"` and call `U.actions[name]`; fields carry `data-in`.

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

Artifact "Gaffer": https://claude.ai/artifact/QuWZR8SGpo5AuwmWo2fZsG. It holds the same files, without `tests/` and this file. Only the owner can share it, from its page.
