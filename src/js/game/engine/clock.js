// The Cute Devil game: one game clock. Every wait, tween and walk runs on it, so pause, "hurry"
// (hold Enter/Space/tap during a scene) and fast-forward (resume) affect everything the same way.
import { easeInOut } from './util.js';

export function createClock() {
  let t = 0;
  const waits = new Set();
  const tweens = new Set();
  const tickers = new Set();
  const clock = {
    paused: false,
    scale: 1,
    ff: false,
    get t() { return t; },
    wait(ms) {
      if (clock.ff || !(ms > 0)) return Promise.resolve();
      return new Promise((r) => waits.add({ at: t + ms, r }));
    },
    tween(ms, fn, ease = easeInOut) {
      if (clock.ff || !(ms > 0)) { fn(1); return Promise.resolve(); }
      fn(0);
      return new Promise((r) => tweens.add({ t0: t, ms, fn, ease, r }));
    },
    every(fn) { tickers.add(fn); return () => tickers.delete(fn); },
    tick(real) {
      if (clock.paused) return;
      const dtReal = Math.min(real, 60);
      const dt = dtReal * clock.scale;
      t += dt;
      tickers.forEach((f) => { try { f(dtReal, dt); } catch (err) { console.warn('[game]', err); } });
      tweens.forEach((tw) => {
        const p = Math.min(1, (t - tw.t0) / tw.ms);
        try { tw.fn(tw.ease(p)); } catch (err) { console.warn('[game]', err); }
        if (p >= 1) { tweens.delete(tw); tw.r(); }
      });
      waits.forEach((w) => { if (t >= w.at) { waits.delete(w); w.r(); } });
    },
    /** Finish everything pending now (used when a scene is torn down). */
    flush() {
      tweens.forEach((tw) => { try { tw.fn(1); } catch (err) { /* ignore */ } tw.r(); });
      tweens.clear();
      waits.forEach((w) => w.r());
      waits.clear();
    },
    clear() { tickers.clear(); tweens.clear(); waits.clear(); },
  };
  return clock;
}
