import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const root = process.cwd();
const manager = readFileSync(join(root, "public", "playora", "core", "connection-manager.js"), "utf8");
const room = readFileSync(join(root, "public", "playora", "core", "room.js"), "utf8");
const markup = readFileSync(join(root, "src", "playora", "markup.html"), "utf8");
const signaling = readFileSync(join(root, "src", "lib", "multiplayer", "signaling.server.ts"), "utf8");
const migration = readFileSync(join(root, "migrations", "0004_game_session_recovery.sql"), "utf8");

test("connection manager provides IndexedDB identity and bounded exponential recovery", () => {
  assert.match(manager, /indexedDB\.open\(DB_NAME, 1\)/);
  assert.match(manager, /reconnectToken = randomHex\(32\)/);
  assert.match(manager, /Math\.min\(1000 \* Math\.pow\(2, Math\.min\(retryAttempt - 1, 3\)\), 5000\)/);
  assert.match(manager, /window\.addEventListener\("offline"/);
  assert.match(manager, /window\.addEventListener\("online"/);
  assert.match(manager, /visibilitychange/);
});

test("room recovery is centralized and markup has no manual reconnect control", () => {
  assert.match(room, /PlayoraConnectionManager\?\.setRecoveryCallback/);
  assert.doesNotMatch(markup, /id="reconnect"/);
  assert.doesNotMatch(markup, /id="reconnectFromRecovery"/);
  assert.doesNotMatch(markup, /id="lastRoomRejoin"/);
});

test("server persists hashed reconnect tokens and versioned state snapshots", () => {
  assert.match(signaling, /createHash\("sha256"\)\.update\(msg\.token\)/);
  assert.match(signaling, /guest-restore/);
  assert.match(signaling, /guest-snapshot/);
  assert.match(signaling, /state_version <= \$5/);
  assert.match(migration, /reconnect_token_hash TEXT NOT NULL/);
  assert.match(migration, /state_version BIGINT NOT NULL/);
  assert.doesNotMatch(migration, /NOT NOT/);
});
