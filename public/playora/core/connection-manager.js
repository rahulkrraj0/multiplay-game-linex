(function () {
  "use strict";

  const DB_NAME = "playora-recovery";
  const DB_STORE = "identity";
  const DB_KEY = "guest";
  let recoveryCallback = null;
  let retryTimer = 0;
  let retryAttempt = 0;
  let stopped = false;

  function randomHex(bytes) {
    const values = crypto.getRandomValues(new Uint8Array(bytes));
    return Array.from(values, (value) => value.toString(16).padStart(2, "0")).join("");
  }

  function openIdentityDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return resolve(null);
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async function readIdentity() {
    let db = null;
    try {
      db = await openIdentityDb();
      if (!db) return null;
      return await new Promise((resolve, reject) => {
        const request = db.transaction(DB_STORE, "readonly").objectStore(DB_STORE).get(DB_KEY);
        request.onsuccess = () => resolve(request.result || null);
        request.onerror = () => reject(request.error);
      });
    } catch (error) {
      console.warn("[playora] Could not read IndexedDB guest identity.", error);
      return null;
    } finally {
      if (db) db.close();
    }
  }

  async function writeIdentity(identity) {
    let db = null;
    try {
      db = await openIdentityDb();
      if (!db) return false;
      await new Promise((resolve, reject) => {
        const transaction = db.transaction(DB_STORE, "readwrite");
        transaction.objectStore(DB_STORE).put(identity, DB_KEY);
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
      });
      return true;
    } catch (error) {
      console.warn("[playora] Could not persist IndexedDB guest identity.", error);
      return false;
    } finally {
      if (db) db.close();
    }
  }

  async function rotateReconnectToken() {
    const identity = await readIdentity();
    if (!identity?.playerId) return null;
    identity.reconnectToken = randomHex(32);
    await writeIdentity(identity);
    return identity.reconnectToken;
  }

  async function guestIdentity() {
    let identity = await readIdentity();
    if (!identity?.playerId || !/^[a-f0-9]{16}$/i.test(identity.playerId) ||
        !identity.reconnectToken || !/^[a-f0-9]{64}$/i.test(identity.reconnectToken)) {
      identity = { playerId: randomHex(8), reconnectToken: randomHex(32), createdAt: Date.now() };
      await writeIdentity(identity);
    }
    try {
      localStorage.setItem("playora.player-key.v1", identity.playerId);
    } catch {}
    return identity;
  }

  function setRecoveryCallback(callback) {
    recoveryCallback = typeof callback === "function" ? callback : null;
  }

  function stop() {
    stopped = true;
    clearTimeout(retryTimer);
    retryTimer = 0;
  }

  function start() {
    stopped = false;
  }

  function scheduleRecovery(delayOverride) {
    if (stopped || !recoveryCallback) return;
    clearTimeout(retryTimer);
    retryAttempt++;
    const base = typeof delayOverride === "number"
      ? delayOverride
      : Math.min(1000 * Math.pow(2, Math.min(retryAttempt - 1, 3)), 5000);
    const jitter = base * (0.2 + Math.random() * 0.1);
    const delay = Math.max(250, Math.min(5500, Math.round(base + jitter)));
    retryTimer = setTimeout(() => {
      retryTimer = 0;
      if (!navigator.onLine) {
        scheduleRecovery(1000);
        return;
      }
      try {
        const result = recoveryCallback();
        if (result && typeof result.then === "function") {
          result.catch(() => scheduleRecovery());
        } else {
          retryAttempt = 0;
        }
      } catch {
        scheduleRecovery();
      }
    }, delay);
  }

  function onRecoverySuccess() {
    clearTimeout(retryTimer);
    retryTimer = 0;
    retryAttempt = 0;
  }

  function triggerRecovery() {
    if (document.visibilityState && document.visibilityState !== "visible") return;
    scheduleRecovery(500);
  }

  window.addEventListener("offline", () => scheduleRecovery(1000));
  window.addEventListener("online", triggerRecovery);
  window.addEventListener("pageshow", triggerRecovery);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) triggerRecovery();
  });

  window.PlayoraConnectionManager = {
    guestIdentity,
    rotateReconnectToken,
    setRecoveryCallback,
    scheduleRecovery,
    onRecoverySuccess,
    triggerRecovery,
    stop,
    start,
  };
})();
