import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(join(process.cwd(), "public", "playora", "games", "chess.js"), "utf8");

function createChess(names = ["Alex", "Blair"], { online = false, seat = 0, canAct = () => true } = {}) {
  let game;
  const sandbox = {
    document: {
      readyState: "loading",
      addEventListener() {},
      getElementById() {
        return null;
      },
    },
    window: { matchMedia: () => ({ matches: true }) },
    canAct,
    seat,
    ids: online ? ["host", "guest"] : [],
    amHost: () => seat === 0,
    nm: (player) => names[player],
    act() {},
    registerGame: (registered) => {
      game = registered;
    },
    console,
  };
  vm.runInNewContext(source, sandbox, { filename: "chess.js" });
  return {
    game,
    get state() {
      return sandbox.S;
    },
    set state(value) {
      sandbox.S = value;
    },
  };
}

test("online Chess shows colour choices only to the host before play", () => {
  const host = createChess(["Alex", "Blair"], { online: true, seat: 0 });
  host.state = host.game.init();
  const hostMarkup = host.game.draw()[0];
  assert.match(hostMarkup, /data-hc="0"/);
  assert.match(hostMarkup, /data-hc="1"/);

  const guest = createChess(["Alex", "Blair"], { online: true, seat: 1, canAct: () => false });
  guest.state = guest.game.init();
  const guestMarkup = guest.game.draw()[0];
  assert.match(guestMarkup, /Waiting for the host/);
  assert.doesNotMatch(guestMarkup, /data-hc="[01]"/);

  host.game.apply({ pick: 1 });
  assert.equal(host.state.sw, 1);
  assert.equal(host.state.t, 1);
  assert.equal(host.state.ready, 1);
});

test("legal-move targets stay visible without zooming", () => {
  assert.match(source, /\.chess-board \.sq\.tg::after,\.chess-board \.sq\.cap::after\{[^}]*border-radius:50%;z-index:1\}/);
  assert.doesNotMatch(source, /\.chess-board \.sq\.tg::after,\.chess-board \.sq\.cap::after\{[^}]*animation:/);
  assert.doesNotMatch(source, /\.chess-board \.sq\.lm|#room\.chess-game \.lm/);
  assert.match(source, /#room\.chess-game \.chess-board \.sq\.mv\{box-shadow:none;animation:none;transform:none\}/);
  assert.match(source, /#room\.chess-game \.chess-board \.sq\.sel\{outline:none\}/);
});

test("Chess shows White to move first and updates the player marker after each move", () => {
  const chess = createChess();
  chess.state = chess.game.init();
  chess.state.ready = 1;

  let markup = chess.game.draw()[0];
  assert.match(markup, /class="chess-board"/);
  assert.match(markup, /class="sq [^"]* mv"/);
  assert.doesNotMatch(markup, /\blm\b/);
  assert.match(markup, /class="chess-player active"/);
  assert.doesNotMatch(source, /perspective:|preserve-3d|data-tilt|cb3-ctl/);
  assert.doesNotMatch(source, /\.cb(?:\s+\.|[:{])/);
  assert.match(
    markup,
    /class="chess-player active" aria-current="step"><b>White<\/b><span>Alex<\/span><small>to move<\/small>/,
  );
  assert.match(markup, /class="chess-player"><b>Black<\/b><span>Blair<\/span><\/span>/);
  assert.match(markup, /class="cb3-tools"><div class="chess-turns"/);

  chess.game.apply({ f: 52, t: 36 });
  markup = chess.game.draw()[0];
  assert.doesNotMatch(markup, /\blm\b/);
  assert.match(markup, /class="chess-player"><b>White<\/b><span>Alex<\/span><\/span>/);
  assert.match(
    markup,
    /class="chess-player active" aria-current="step"><b>Black<\/b><span>Blair<\/span><small>to move<\/small>/,
  );
});

test("Chess reports move, capture, and check sound events", () => {
  const chess = createChess();
  chess.state = chess.game.init();

  chess.game.apply({ f: 52, t: 36 });
  assert.equal(chess.game.soundEvent(), "move");
  chess.game.apply({ f: 11, t: 27 });
  chess.game.apply({ f: 36, t: 27 });
  assert.equal(chess.game.soundEvent(), "capture");

  chess.state = chess.game.init();
  chess.state.b = Array(64).fill(null);
  chess.state.b[4] = "k";
  chess.state.b[60] = "K";
  chess.state.b[52] = "R";
  chess.state.cs = "";
  chess.game.apply({ f: 52, t: 12 });
  assert.equal(chess.game.soundEvent(), "check");
});

test("the flat Chess board fits within narrow mobile viewports", () => {
  assert.match(source, /@media\(max-width:600px\)[\s\S]*?\.cb3\{--bs:min\(86vw,calc\(90dvh - 144px\),560px\)/);
  assert.match(source, /@media\(max-width:600px\)[\s\S]*?\.chess-board\{--bs:min\(86vw,calc\(90dvh - 144px\),560px\)/);
  assert.match(source, /\.cb3,\s*\.chess-board\{--bs:min\(84vh,560px,calc\(100vw - 440px\)\)\}/);
});

test("Chess hides the duplicate room status below its in-game player panel", () => {
  assert.match(source, /#room:has\(\.cb3w\) #lg,#room:has\(\.cb3w\) #st\{display:none\}/);
});

test("Chess prevents horizontal overflow from creating an unnecessary room scrollbar", () => {
  assert.match(source, /#room:has\(\.cb3w\)\{overflow-x:hidden\}/);
});
