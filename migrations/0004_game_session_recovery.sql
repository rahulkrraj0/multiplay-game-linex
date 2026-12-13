CREATE TABLE IF NOT EXISTS playora_guest_sessions (
  player_id TEXT PRIMARY KEY,
  reconnect_token_hash TEXT NOT NULL,
  room TEXT NOT NULL,
  seat INTEGER NOT NULL,
  game TEXT NOT NULL DEFAULT '',
  state_version BIGINT NOT NULL DEFAULT 0,
  state_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  player_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  disconnected_at TIMESTAMPTZ,
  expires_at TIMESTAMPTZ NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS playora_guest_sessions_room
  ON playora_guest_sessions (room);

CREATE INDEX IF NOT EXISTS playora_guest_sessions_expiry
  ON playora_guest_sessions (expires_at);
