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

-- The ranking of managers. Whoever is not in it did not ask to be, or has left it.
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
  updated_at  DATETIME NOT NULL DEFAULT (UTC_TIMESTAMP()),
  KEY managers_points_idx (points),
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
