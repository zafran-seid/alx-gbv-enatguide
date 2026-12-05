CREATE TABLE IF NOT EXISTS ask_messages (
  id BIGSERIAL PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  language VARCHAR(12),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS approved_answers (
  id BIGSERIAL PRIMARY KEY,
  keywords TEXT[] NOT NULL,
  answer TEXT NOT NULL,
  source TEXT
);
