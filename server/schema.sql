-- Accounts, sessions and careers. MySQL 8.0.16 or later. `npm run setup` runs this file.
CREATE TABLE IF NOT EXISTS users (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_as_ci NOT NULL,
  password_hash VARCHAR(255) NOT NULL,          -- Argon2id
  gmail         VARCHAR(254) NULL,              -- optional, lower case, only kept for now
  created_at    DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  UNIQUE KEY users_username_key (username),     -- Minh = minh
  UNIQUE KEY users_gmail_key (gmail),
  CHECK (CHAR_LENGTH(username) >= 3)            -- accounts.js is stricter: 6 to 30
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sessions (
  token_hash  BINARY(32) PRIMARY KEY,           -- SHA-256 of the token (the cookie iam_token)
  user_id     BIGINT UNSIGNED NOT NULL,
  created_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  expires_at  DATETIME NOT NULL,
  KEY sessions_user_id_idx (user_id),
  KEY sessions_expires_at_idx (expires_at),     -- for clearing old sessions
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS saves (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  data        MEDIUMBLOB NOT NULL,              -- gzipped career JSON
  version     INT UNSIGNED NOT NULL DEFAULT 1,
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The results of managers, for the ranking and for tables of friends. Whoever is not here takes part in neither.
CREATE TABLE IF NOT EXISTS managers (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  club        SMALLINT UNSIGNED NOT NULL,       -- its place in gaffer/data.js
  season      SMALLINT UNSIGNED NOT NULL,       -- the year it began
  played      SMALLINT UNSIGNED NOT NULL,
  won         SMALLINT UNSIGNED NOT NULL,
  drawn       SMALLINT UNSIGNED NOT NULL,
  lost        SMALLINT UNSIGNED NOT NULL,
  trophies    VARCHAR(30) CHARACTER SET ascii NOT NULL, -- how many of each kind: see ranking.js
  points      INT UNSIGNED NOT NULL,
  level       SMALLINT UNSIGNED NOT NULL DEFAULT 1000, -- from the open matches of every evening: see arena.js
  duels       INT UNSIGNED NOT NULL DEFAULT 0,  -- how many of them
  open        BOOLEAN NOT NULL DEFAULT FALSE,   -- in the ranking that everybody sees
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  KEY managers_open_idx (open, points),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Tables of friends. Whoever has the code can join. The member who came first looks after it.
CREATE TABLE IF NOT EXISTS circles (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code        CHAR(6) CHARACTER SET ascii NOT NULL,
  name        VARCHAR(30) CHARACTER SET utf8mb4 NOT NULL,
  created_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  night       DATE NULL,                        -- the last evening of its league that has been played
  UNIQUE KEY circles_code_key (code)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS circle_members (
  circle_id   INT UNSIGNED NOT NULL,
  user_id     BIGINT UNSIGNED NOT NULL,
  joined_at   DATETIME(6) NOT NULL DEFAULT (UTC_TIMESTAMP(6)),
  PRIMARY KEY (circle_id, user_id),
  KEY circle_members_user_id_idx (user_id),
  FOREIGN KEY (circle_id) REFERENCES circles (id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Matches between two managers of a table, played by the server: see league.js. Kept for three months.
CREATE TABLE IF NOT EXISTS duels (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  circle_id   INT UNSIGNED NULL,                -- NULL for the open matches of everybody in the ranking: see arena.js
  night       DATE NULL,                        -- the evening of the league, NULL for a friendly match
  home        BIGINT UNSIGNED NOT NULL,
  away        BIGINT UNSIGNED NOT NULL,
  home_club   SMALLINT UNSIGNED NOT NULL,
  away_club   SMALLINT UNSIGNED NOT NULL,
  home_goals  TINYINT UNSIGNED NOT NULL,
  away_goals  TINYINT UNSIGNED NOT NULL,
  report      TEXT CHARACTER SET utf8mb4 NOT NULL, -- JSON: goals, shots, the best man
  played_at   DATETIME NOT NULL,
  UNIQUE KEY duels_night_key (circle_id, night, home),
  KEY duels_home_idx (home, played_at),
  KEY duels_away_idx (away),
  KEY duels_played_at_idx (played_at),
  FOREIGN KEY (circle_id) REFERENCES circles (id) ON DELETE CASCADE,
  FOREIGN KEY (home) REFERENCES users (id) ON DELETE CASCADE,
  FOREIGN KEY (away) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The last evening on which the open matches were played: a single row.
CREATE TABLE IF NOT EXISTS arena (
  id          TINYINT UNSIGNED PRIMARY KEY,
  night       DATE NOT NULL
) ENGINE=InnoDB;

-- What players write to us. A guest has no user_id. Whoever deletes his account takes his notes with him.
CREATE TABLE IF NOT EXISTS notes (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NULL,
  text        VARCHAR(1000) CHARACTER SET utf8mb4 NOT NULL,
  about       VARCHAR(120) CHARACTER SET utf8mb4 NOT NULL DEFAULT '', -- the page, the screen, the language
  created_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  KEY notes_user_id_idx (user_id),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- What the career in `saves` is, read off it when it is stored: so nobody has to unpack it to know. A row is missing for careers from before this table.
CREATE TABLE IF NOT EXISTS career_now (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  career      VARCHAR(16) CHARACTER SET ascii NULL, -- the name the game gives a career; older ones have none
  club        SMALLINT UNSIGNED NULL,
  season      SMALLINT UNSIGNED NULL,
  played      SMALLINT UNSIGNED NULL,
  facts       INT UNSIGNED NOT NULL DEFAULT 0,  -- the version of the career that `seasons`, `moves`, `squads` and `results` were read from
  edition     TINYINT UNSIGNED NOT NULL DEFAULT 0, -- what was read then: see EDITION in facts.js
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Earlier states of the career in `saves`: one for every half day of play, for every new season, and whenever another career takes its place. The newest few are kept.
CREATE TABLE IF NOT EXISTS save_history (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NOT NULL,
  club        SMALLINT UNSIGNED NULL,
  season      SMALLINT UNSIGNED NULL,
  played      SMALLINT UNSIGNED NULL,
  data        MEDIUMBLOB NOT NULL,              -- gzipped career JSON
  saved_at    DATETIME NOT NULL,                -- when this state was stored
  KEY save_history_user_id_idx (user_id, id),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The other careers of a manager, which wait on his shelf.
CREATE TABLE IF NOT EXISTS shelf (
  user_id     BIGINT UNSIGNED NOT NULL,
  career      VARCHAR(16) CHARACTER SET ascii NOT NULL,
  club        SMALLINT UNSIGNED NOT NULL,
  season      SMALLINT UNSIGNED NOT NULL,
  played      SMALLINT UNSIGNED NOT NULL,
  data        MEDIUMBLOB NOT NULL,              -- gzipped career JSON
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  PRIMARY KEY (user_id, career),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The match a manager is in the middle of: he can go on with it on another device.
CREATE TABLE IF NOT EXISTS live_matches (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  mark        VARCHAR(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_bin NOT NULL, -- which match of which career
  ticks       SMALLINT UNSIGNED NOT NULL,       -- minutes played, with the time added on
  data        MEDIUMBLOB NOT NULL,              -- gzipped JSON
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The team of a career, ready for a match against another manager: see duel.js.
CREATE TABLE IF NOT EXISTS teams (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  club        SMALLINT UNSIGNED NOT NULL,
  strength    DECIMAL(4,1) NOT NULL,            -- of the first eleven
  version     INT UNSIGNED NOT NULL,            -- of the career it was read from: when that is older, it is read again before a match
  side        TEXT CHARACTER SET utf8mb4 NOT NULL,                   -- JSON: instructions, the eleven and the bench with their strengths
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Finished seasons of the career in `saves`, for the page of a manager.
CREATE TABLE IF NOT EXISTS seasons (
  user_id     BIGINT UNSIGNED NOT NULL,
  season      SMALLINT UNSIGNED NOT NULL,       -- the year it began
  club        SMALLINT UNSIGNED NOT NULL,
  league      VARCHAR(8) CHARACTER SET ascii NOT NULL, -- its name in gaffer/world.js
  place       TINYINT UNSIGNED NOT NULL,
  teams       TINYINT UNSIGNED NOT NULL,
  played      SMALLINT UNSIGNED NOT NULL,
  won         SMALLINT UNSIGNED NOT NULL,
  drawn       SMALLINT UNSIGNED NOT NULL,
  lost        SMALLINT UNSIGNED NOT NULL,
  trophies    VARCHAR(30) CHARACTER SET ascii NOT NULL, -- how many of each kind: see ranking.js
  PRIMARY KEY (user_id, season),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Who came to the clubs of the manager and who left them, in the career in `saves`. The game keeps the newest 240.
CREATE TABLE IF NOT EXISTS moves (
  user_id     BIGINT UNSIGNED NOT NULL,
  n           SMALLINT UNSIGNED NOT NULL,       -- 0 is the oldest
  season      SMALLINT UNSIGNED NOT NULL,
  way         CHAR(1) CHARACTER SET ascii NOT NULL, -- i bought, o sold, ...: see WAYS in gaffer/ledger.js
  player      INT UNSIGNED NOT NULL,            -- his number in `players`; boys from an academy have one of their own
  name        VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  other       SMALLINT UNSIGNED NULL,           -- the club he came from or went to
  fee         INT UNSIGNED NOT NULL,            -- thousands of euros
  club        SMALLINT UNSIGNED NOT NULL,       -- the club of the manager
  PRIMARY KEY (user_id, n),
  KEY moves_way_idx (way, player),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- What every man of the manager's team did in every season: matches, goals, passes, mark (reader.js finds it in the yearbook of the career).
CREATE TABLE IF NOT EXISTS yearbook (
  user_id     BIGINT UNSIGNED NOT NULL,
  season      SMALLINT UNSIGNED NOT NULL,
  club        SMALLINT UNSIGNED NOT NULL,       -- the club of the manager in that season
  player      INT UNSIGNED NOT NULL,
  name        VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  position    CHAR(2) CHARACTER SET ascii NOT NULL,
  played      SMALLINT UNSIGNED NOT NULL,       -- all competitions
  goals       SMALLINT UNSIGNED NOT NULL,
  assists     SMALLINT UNSIGNED NOT NULL,
  rating      DECIMAL(4,2) NULL,                -- the average mark
  PRIMARY KEY (user_id, season, club, player),
  KEY yearbook_goals_idx (user_id, goals),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- What a manager has done that friends may hear of: see feed.js. Every line is written once.
CREATE TABLE IF NOT EXISTS feed (
  id          BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NOT NULL,
  career      VARCHAR(16) CHARACTER SET ascii NOT NULL,
  kind        VARCHAR(4) CHARACTER SET ascii NOT NULL, -- buy, top (his dearest), won, end (of a season without a trophy), rout, land (a national team), seen (this career has been read once)
  season      SMALLINT UNSIGNED NOT NULL,
  ref         INT UNSIGNED NOT NULL,            -- the player, the kind of trophy or the place in the calendar
  club        SMALLINT UNSIGNED NOT NULL,
  other       SMALLINT UNSIGNED NULL,           -- where the player came from, or who was beaten
  name        VARCHAR(80) CHARACTER SET utf8mb4 NULL, -- the player, the league, or country and tournament
  amount      INT UNSIGNED NOT NULL,            -- the fee, the place, the score (501 is 5-1), or how far the country came
  quiet       BOOLEAN NOT NULL,                 -- it was there already when the career was read for the first time
  at          DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  UNIQUE KEY feed_once_key (user_id, career, kind, season, ref),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The team of the manager as it is now, with what every man did for it this season.
CREATE TABLE IF NOT EXISTS squads (
  user_id     BIGINT UNSIGNED NOT NULL,
  player      INT UNSIGNED NOT NULL,
  name        VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  position    VARCHAR(3) CHARACTER SET ascii NOT NULL,
  age         TINYINT UNSIGNED NOT NULL,
  shirt       TINYINT UNSIGNED NULL,
  captain     BOOLEAN NOT NULL,
  overall     DECIMAL(4,1) NOT NULL,
  value       INT UNSIGNED NOT NULL,            -- thousands of euros
  played      SMALLINT UNSIGNED NOT NULL,
  goals       SMALLINT UNSIGNED NOT NULL,
  assists     SMALLINT UNSIGNED NOT NULL,
  rating      DECIMAL(4,2) NULL,                -- his average mark
  PRIMARY KEY (user_id, player),
  KEY squads_goals_idx (goals),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Every match of the career in `saves`. The game itself keeps only those of the present season; here the earlier ones stay.
CREATE TABLE IF NOT EXISTS results (
  user_id     BIGINT UNSIGNED NOT NULL,
  season      SMALLINT UNSIGNED NOT NULL,
  step        SMALLINT UNSIGNED NOT NULL,       -- its place in the calendar of that season
  career      VARCHAR(16) CHARACTER SET ascii NULL,
  day         DATE NOT NULL,
  competition CHAR(1) CHARACTER SET ascii NOT NULL, -- L league, C cup, E Europe, K knockout in Europe
  club        SMALLINT UNSIGNED NOT NULL,       -- the club of the manager
  opponent    SMALLINT UNSIGNED NOT NULL,
  home        BOOLEAN NOT NULL,
  scored      TINYINT UNSIGNED NOT NULL,
  conceded    TINYINT UNSIGNED NOT NULL,
  pens_for    TINYINT UNSIGNED NULL,            -- penalties after a draw
  pens_against TINYINT UNSIGNED NULL,
  PRIMARY KEY (user_id, season, step),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- What a manager has chosen in the game: it goes with him to another device.
CREATE TABLE IF NOT EXISTS settings (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  lang        CHAR(2) CHARACTER SET ascii NULL,
  sound       BOOLEAN NULL,
  relaxed     BOOLEAN NULL,
  shows       BOOLEAN NULL,                     -- others may see his team, his matches and his transfers too
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- The clubs and players every new career begins with. `npm run setup` fills them from gaffer/data.js, and the server makes the list for the browsers out of them. The number of a club or a player is his place there: careers know them by it, so it never changes.
CREATE TABLE IF NOT EXISTS clubs (
  id          SMALLINT UNSIGNED PRIMARY KEY,
  name        VARCHAR(60) CHARACTER SET utf8mb4 NOT NULL,
  country     CHAR(3) CHARACTER SET ascii NOT NULL,
  tier        TINYINT UNSIGNED NOT NULL,        -- 1 the first division, 3 none that is played
  shirt       CHAR(7) CHARACTER SET ascii NOT NULL, -- its two colours
  trim_colour CHAR(7) CHARACTER SET ascii NOT NULL,
  ground      VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  capacity    INT UNSIGNED NOT NULL,
  europe      TINYINT NOT NULL,                 -- 1 Champions League, 2 Europa League, -1 outside UEFA
  land        VARCHAR(40) CHARACTER SET utf8mb4 NULL,
  parent      VARCHAR(60) CHARACTER SET utf8mb4 NULL, -- the first team of a reserve side
  edited      BOOLEAN NOT NULL DEFAULT FALSE,   -- changed here: setup leaves it alone
  KEY clubs_name_idx (name)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS players (
  id          INT UNSIGNED PRIMARY KEY,
  name        VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  born        DATE NULL,
  age         TINYINT UNSIGNED NOT NULL,
  nation      CHAR(3) CHARACTER SET ascii NOT NULL,
  position    VARCHAR(3) CHARACTER SET ascii NOT NULL,
  club        SMALLINT UNSIGNED NOT NULL,
  value       INT UNSIGNED NOT NULL,            -- thousands of euros
  contract    SMALLINT UNSIGNED NOT NULL,       -- the year it ends
  foot        VARCHAR(5) CHARACTER SET ascii NOT NULL,
  height      TINYINT UNSIGNED NOT NULL,        -- 0 when nobody knows
  lent_by     SMALLINT UNSIGNED NULL,
  played      TINYINT UNSIGNED NULL,            -- last season
  goals       TINYINT UNSIGNED NULL,
  assists     TINYINT UNSIGNED NULL,
  overall     DECIMAL(4,1) NOT NULL,            -- how good he is in his position, worked out by the rules of the game
  potential   TINYINT UNSIGNED NOT NULL,
  strengths   VARCHAR(40) CHARACTER SET ascii NOT NULL, -- eight numbers: see ATTR and GK_ATTR in gaffer/world.js
  estimated   BOOLEAN NOT NULL,                 -- his value is a guess
  fix         DECIMAL(4,1) NOT NULL,            -- added to every strength
  fix_potential TINYINT NOT NULL,
  edited      BOOLEAN NOT NULL DEFAULT FALSE,
  KEY players_name_idx (name),
  KEY players_club_idx (club),
  FOREIGN KEY (club) REFERENCES clubs (id)
) ENGINE=InnoDB;

-- One row: which file the two tables come from, and a number that goes up with every change, so that the server knows when to make the list again.
CREATE TABLE IF NOT EXISTS catalogue (
  id          TINYINT UNSIGNED PRIMARY KEY,
  source      CHAR(43) CHARACTER SET ascii NOT NULL, -- SHA-256 of gaffer/data.js
  as_of       DATE NOT NULL,
  revision    INT UNSIGNED NOT NULL
) ENGINE=InnoDB;
