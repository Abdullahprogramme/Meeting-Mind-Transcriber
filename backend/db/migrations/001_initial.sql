CREATE TABLE IF NOT EXISTS meetings (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    title         TEXT NOT NULL,
    recorded_at   TEXT NOT NULL,          -- ISO 8601 timestamp
    duration_sec  INTEGER,
    transcript    TEXT,
    summary       TEXT,
    key_points    TEXT,                   -- JSON array of strings
    action_items  TEXT,                   -- JSON array of strings
    decisions     TEXT,                   -- JSON array of strings
    flashcards    TEXT,                   -- JSON array of {q, a} objects
    export_md_path  TEXT,
    export_pdf_path TEXT
);
