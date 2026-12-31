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
  facts       INT UNSIGNED NOT NULL DEFAULT 0,  -- the version of the career that `seasons` and `signings` were read from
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

-- The dearest men the manager has bought in this career.
CREATE TABLE IF NOT EXISTS signings (
  user_id     BIGINT UNSIGNED NOT NULL,
  season      SMALLINT UNSIGNED NOT NULL,
  player      INT UNSIGNED NOT NULL,
  name        VARCHAR(80) CHARACTER SET utf8mb4 NOT NULL,
  fee         INT UNSIGNED NOT NULL,            -- thousands of euros
  PRIMARY KEY (user_id, season, player),
  KEY signings_player_idx (player),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- What a manager has chosen in the game: it goes with him to another device.
CREATE TABLE IF NOT EXISTS settings (
  user_id     BIGINT UNSIGNED PRIMARY KEY,
  lang        CHAR(2) CHARACTER SET ascii NULL,
  sound       BOOLEAN NULL,
  relaxed     BOOLEAN NULL,
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
) ENGINE=InnoDB;
