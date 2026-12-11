// The Cute Devil game: one playable part (a scene + its beats). Walking, camera, hotspots, input,
// beats in order, optional side interactions, the Nervous meter, moments, save/resume by replay.
import { gt as t } from './strings.js';
import { createStage, Ent } from './stage.js';
import { createClock } from './clock.js';
import { createRunner } from './runner.js';
import { createUI } from './ui.js';
import { scene as sceneArt } from './art.js';
import { artHTML } from './ui.js';
import { el, esc, clamp } from './util.js';
import { makeAnchors } from './anchors.js';

const HERO_SPEED = 260; // units per second
const SHORT_LANDSCAPE = window.matchMedia('(max-height: 32em) and (orientation: landscape)');

export function playPart(opts) {
  const { root, episode, partId, audio, voice, settings = {}, reduced, store, log: resumeLog = [], onEnd, onPause, onSound, onVoice } = opts;
  const part = episode.parts[partId];
  const sc = sceneArt(part.scene);
  root.innerHTML = '';
  root.classList.add('gm-play');
  root.dataset.part = partId;
  const viewport = el('div', { class: 'gm-viewport', 'data-lenis-prevent': '' });
  root.appendChild(viewport);
  const ui = createUI(root, { onPause, onSound, onVoice, audio, talking: !!episode.talking, voiceOn: voice && voice.on, reduced });
  ui.setPart(episode.n, `game.ui.part${partId.toUpperCase()}`, part.title);
  ui.setSound(audio.on);

  const stage = createStage(viewport, sc, { viewH: part.viewH || 560, heroH: part.heroH || 196 });
  const clock = createClock();
  const flags = {};
  let meter = 0;
  const log = [];
  const doneSides = new Set();
  const found = new Set();
  let beatIdx = 0;
  let busy = true;
  let dead = false;
  let reachWatch = null;

  /* ---------------------------------------------------------------- cast + props */
  const anchors = makeAnchors(part, sc);
  [...(part.props || []).map((d) => ({ kind: 'prop', ...d })), ...(part.cast || []).map((d) => ({ kind: 'char', ...d }))].forEach((d) => {
    // eslint-disable-next-line no-new
    new Ent(stage, { ...d, ...placeOf(d) });
  });
  const hero = stage.ents.get('devil');
  const shadow = stage.ents.get('shadow');
  const shadowOffset = (h) => (h.face() === 'r' ? -16 : 16);
  if (shadow && hero) { shadow.follow = hero; shadow.setZ(hero.z - 1); shadow.x = hero.x + shadowOffset(hero); shadow.place(); }

  function resolveAnchor(v) { const x = anchors.x(v); return x == null ? 0 : x; }
  /** x and lift of an entity definition: y may be a number, '@spot±n' (that spot's lift + n) or absent (lift of the x spot) */
  function placeOf(d) {
    const x = resolveAnchor(d.x);
    let y = d.y;
    if (typeof y === 'string') { const p = anchors.parse(y); y = p ? p.y + (p.x - (anchors.parse(`@${p.name}`) || p).x) : 0; }
    else if (y == null) {
      y = anchors.y(d.x);
      // ART: floor-standing props look right a few units up (against the back wall)
      if (y === 0 && d.kind === 'prop' && sc.wallY) y = part.propLift != null ? part.propLift : 8;
    }
    return { x, y };
  }

  /* ---------------------------------------------------------------- runner context */
  const ctx = {
    stage, clock, ui, audio, part, episode, flags, reduced, hero, shadow, shadowOffset, anchors, placeOf,
    voice, settings, featured: new Set(),
    camFollow: true, picks: [], replay: [],
    get dead() { return dead; },
    meter(by) {
      meter = clamp(meter + by, 0, 100);
      ui.setMeter(meter);
      if (by > 0 && !clock.ff) ui.bumpMeter();
    },
    moment(id) {
      const m = (episode.moments || []).find((x) => x.id === id);
      if (!m) { console.warn('[game] unknown moment', id); return; }
      found.add(id);
      const key = `${episode.id}.${id}`;
      const data = store.data;
      if (!data.moments[key]) {
        data.moments[key] = Date.now();
        store.write();
        if (!clock.ff) { ui.toast(m); audio.cue('moment'); }
      }
      ui.setCount(countFound());
    },
    seen(choiceId, optId) {
      const data = store.data;
      data.seen = data.seen || {};
      const k = `${episode.id}.${choiceId}`;
      data.seen[k] = Array.from(new Set([...(data.seen[k] || []), optId]));
    },
    decorate() { hotDirty = true; },
    onSay(text) { ui.say(text); },
  };
  const countFound = () => (episode.moments || []).filter((m) => store.data.moments[`${episode.id}.${m.id}`]).length;
  ui.setCount(countFound());
  ui.setMeter(0);
  const runner = createRunner(ctx);

  /* ---------------------------------------------------------------- hotspots */
  let hotDirty = true;
  let near = null;
  let hovered = null;
  let tapTarget = null;
  let pendingHs = null;
  const buttons = new Map();

  const beat = () => part.beats[beatIdx];
  const beatDone = (id) => part.beats.findIndex((b) => b.id === id) < beatIdx;
  function activeHotspots() {
    const list = [];
    const b = beat();
    if (b && b.hotspot) list.push({ id: b.hotspot, main: true });
    (part.sides || []).forEach((s) => {
      if (doneSides.has(s.id)) return;
      if (s.after && !beatDone(s.after)) return;
      if (s.before && beatDone(s.before)) return;
      if (b && b.hotspot && part.hotspots[b.hotspot] && part.hotspots[s.hotspot] && part.hotspots[b.hotspot].target === part.hotspots[s.hotspot].target) return;
      list.push({ id: s.hotspot, side: s });
    });
    return list.filter((h) => part.hotspots[h.id] && stage.ents.get(part.hotspots[h.id].target));
  }
  let active = [];
  function refreshHotspots() {
    hotDirty = false;
    active = busy ? [] : activeHotspots();
    const ids = new Set(active.map((h) => h.id));
    buttons.forEach((b, id) => { if (!ids.has(id) || !b.isConnected) { b.remove(); buttons.delete(id); } });
    stage.ents.forEach((e) => { e.el.classList.remove('is-hs', 'is-goal', 'is-hot'); delete e.el.dataset.hs; });
    active.forEach((h) => {
      const hs = part.hotspots[h.id];
      const ent = stage.ents.get(hs.target);
      ent.el.classList.add('is-hs');
      ent.el.dataset.hs = h.id;
      if (h.main) ent.el.classList.add('is-goal');
      if (!buttons.has(h.id)) {
        const b = el('button', { type: 'button', class: `gm-hot${h.main ? ' gm-hot--goal' : ''}`, 'data-hs': h.id, 'aria-label': t(hs.label), 'data-gt-attr': `aria-label:${hs.label}` });
        b.innerHTML = `<span class="gm-hot__icon" aria-hidden="true">${artHTML(hs.icon || 'ui:hand')}</span><span class="gm-hot__label" data-gt="${esc(hs.label)}">${esc(t(hs.label))}</span>`;
        if (hs.tagY) b.style.marginBlockEnd = `${hs.tagY}px`;
        b.addEventListener('click', (e) => { e.stopPropagation(); goTo(h.id); });
        b.addEventListener('pointerenter', () => { hovered = h.id; });
        b.addEventListener('pointerleave', () => { if (hovered === h.id) hovered = null; });
        ent.tag.appendChild(b);
        buttons.set(h.id, b);
      }
    });
    const b = beat();
    ui.setGoal(!busy && b && b.goal ? b.goal : null);
  }
  function hsX(id) { const hs = part.hotspots[id]; const e = stage.ents.get(hs.target); return e ? e.x + (hs.dx || 0) : 0; }

  function goTo(id) {
    if (busy || ui.choiceOpen()) return;
    const hs = part.hotspots[id];
    if (!hs) return;
    if (Math.abs(hero.x - hsX(id)) <= (hs.range || 120)) { interact(id); return; }
    pendingHs = id;
    tapTarget = hsX(id) + (hero.x < hsX(id) ? -(hs.range || 120) * 0.6 : (hs.range || 120) * 0.6);
  }

  function standSteps(hs) {
    const tx = hsX(hs.id);
    const side = hs.stand != null ? hs.stand : (hero.x <= tx ? -(hs.dist || 80) : (hs.dist || 80));
    return [{ do: 'walk', who: 'devil', to: tx + side }, { do: 'face', who: 'devil', dir: hs.target }];
  }

  async function interact(id) {
    if (busy) return;
    const h = active.find((x) => x.id === id);
    if (!h) return;
    const hs = { id, ...part.hotspots[id] };
    setBusy(true);
    tapTarget = null; pendingHs = null;
    hero.pose('idle');
    ctx.picks = [];
    if (h.main) {
      const b = beat();
      await runner.run([...(b.stand === false ? [] : standSteps(hs)), ...b.steps]);
      if (dead) return;
      log.push({ b: beatIdx, picks: ctx.picks.slice(), x: Math.round(hero.x) });
      beatIdx += 1;
    } else {
      await runner.run([...(h.side.stand === false ? [] : standSteps(hs)), ...h.side.steps]);
      if (dead) return;
      doneSides.add(h.side.id);
      log.push({ s: h.side.id, picks: ctx.picks.slice(), x: Math.round(hero.x) });
    }
    persist();
    ctx.camFollow = true;
    startBeat();
  }

  async function runAuto(b) {
    setBusy(true);
    tapTarget = null; pendingHs = null;
    hero.pose('idle');
    ctx.picks = [];
    await runner.run(b.steps);
    if (dead) return;
    log.push({ b: beatIdx, picks: ctx.picks.slice(), x: Math.round(hero.x) });
    beatIdx += 1;
    persist();
    ctx.camFollow = true;
    startBeat();
  }

  function startBeat() {
    if (dead) return;
    const b = beat();
    reachWatch = null;
    if (!b) { finish(); return; }
    if (b.auto) { runAuto(b); return; }
    if (b.reach) reachWatch = b.reach;
    setBusy(false);
  }

  function setBusy(v) {
    busy = v;
    root.classList.toggle('is-busy', v);
    hotDirty = true;
    if (!v) { clock.scale = 1; ui.hint(matchMedia('(hover: hover) and (pointer: fine)').matches ? 'game.ui.hintKeys' : 'game.ui.hintTouch'); } else ui.hint(null);
  }

  function persist() {
    const e = store.ep(episode.id);
    e.cur = { part: partId, log: log.slice(), meter, at: Date.now() };
    store.write();
  }

  function finish() {
    if (dead) return;
    busy = true;
    const e = store.ep(episode.id);
    e.done[partId] = true;
    e.cur = null;
    const order = Object.keys(episode.parts);
    const next = order[order.indexOf(partId) + 1] || null;
    e.next = next;
    store.write();
    onEnd({ found: Array.from(found), next, featured: Array.from(ctx.featured) });
  }

  /* ---------------------------------------------------------------- input */
  const keys = new Set();
  let pointerHeld = false;
  const inGame = () => {
    const a = document.activeElement;
    return !a || a === document.body || root.contains(a);
  };
  const LEFT = ['ArrowLeft', 'a', 'A'];
  const RIGHT = ['ArrowRight', 'd', 'D'];
  function onKeyDown(e) {
    if (dead || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!inGame()) return;
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|SELECT|TEXTAREA/.test(tag)) return;
    if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { e.preventDefault(); onPause(); return; }
    if (clock.paused) return;
    if (LEFT.includes(e.key) || RIGHT.includes(e.key)) { e.preventDefault(); keys.add(LEFT.includes(e.key) ? 'L' : 'R'); tapTarget = null; pendingHs = null; return; }
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'e' || e.key === 'E') {
      const onButton = document.activeElement && document.activeElement !== document.body && /BUTTON|A/.test(document.activeElement.tagName);
      if (onButton && (e.key === 'Enter' || e.key === ' ')) return;
      e.preventDefault();
      keys.add('HURRY');
      if (!busy && near) interact(near);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { if (!busy && near && e.key === 'ArrowUp') { e.preventDefault(); interact(near); } }
  }
  function onKeyUp(e) {
    if (LEFT.includes(e.key)) keys.delete('L');
    if (RIGHT.includes(e.key)) keys.delete('R');
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'e' || e.key === 'E') keys.delete('HURRY');
  }
  function onPointerDown(e) {
    if (dead || clock.paused || e.button > 0) return;
    pointerHeld = true;
    if (ui.dlgOpen()) { ui.advance(); return; }
    if (busy || ui.choiceOpen()) return;
    const hsEl = e.target.closest && e.target.closest('[data-hs]');
    if (hsEl) { if (!hsEl.matches('button')) goTo(hsEl.dataset.hs); return; }
    const x = clamp(stage.toSceneX(e.clientX), ...bounds());
    tapTarget = x; pendingHs = null;
    marker(x);
  }
  const onPointerUp = () => { pointerHeld = false; };
  function marker(x) {
    const m = el('div', { class: 'gm-tapmark' });
    m.style.transform = `translate3d(${x}px, ${sc.floorY}px, 0)`;
    stage.fx.appendChild(m);
    setTimeout(() => m.remove(), 600);
  }
  const onBlur = () => { keys.clear(); pointerHeld = false; };
  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('keyup', onKeyUp);
  viewport.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('blur', onBlur);
  viewport.addEventListener('pointerover', (e) => { const h = e.target.closest && e.target.closest('.g-ent[data-hs]'); hovered = h ? h.dataset.hs : hovered; });
  viewport.addEventListener('pointerout', (e) => { const h = e.target.closest && e.target.closest('.g-ent[data-hs]'); if (h && hovered === h.dataset.hs) hovered = null; });
  // portrait touch pads (◀ act ▶) in the band under the scene
  root.querySelectorAll('[data-pad-key]').forEach((b) => {
    const k = b.dataset.padKey;
    const down = (e) => {
      e.preventDefault();
      if (dead || clock.paused) return;
      if (k === 'ACT') { if (busy) { pointerHeld = true; } else if (near) interact(near); return; }
      tapTarget = null; pendingHs = null; keys.add(k);
    };
    const up = () => { if (k !== 'ACT') keys.delete(k); pointerHeld = false; };
    b.addEventListener('pointerdown', down);
    b.addEventListener('pointerup', up);
    b.addEventListener('pointerleave', up);
    b.addEventListener('pointercancel', up);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  });
  const ro = new ResizeObserver(() => stage.resize());
  ro.observe(viewport);

  function bounds() {
    const b = beat();
    const bb = (b && b.bounds) || part.bounds || [40, sc.width - 40];
    return [resolveAnchor(bb[0]), resolveAnchor(bb[1])];
  }

  /* ---------------------------------------------------------------- frame loop */
  let raf = 0;
  let last = performance.now();
  let frames = 0;
  let worst = 0;
  function frame(now) {
    if (dead) return;
    const dt = now - last; last = now;
    frames += 1; if (dt > worst && frames > 10) worst = dt;
    if (!clock.paused) {
      clock.scale = busy && (keys.has('HURRY') || pointerHeld) ? 2.6 : 1;
      if (!busy && !ui.choiceOpen()) freeWalk(dt);
      clock.tick(dt);
      update(dt);
    }
    raf = requestAnimationFrame(frame);
  }
  function freeWalk(dt) {
    const dir = (keys.has('R') ? 1 : 0) - (keys.has('L') ? 1 : 0);
    const [lo, hi] = bounds();
    let moving = false;
    if (dir) {
      hero.x = clamp(hero.x + dir * HERO_SPEED * (dt / 1000), lo, hi);
      hero.face(dir > 0 ? 'r' : 'l');
      moving = true;
    } else if (tapTarget != null) {
      const d = tapTarget - hero.x;
      const stepX = HERO_SPEED * (dt / 1000);
      if (Math.abs(d) <= stepX) {
        hero.x = tapTarget; tapTarget = null;
        if (pendingHs) { const id = pendingHs; pendingHs = null; hero.place(); interact(id); return; }
      } else { hero.x += Math.sign(d) * stepX; hero.face(d > 0 ? 'r' : 'l'); moving = true; }
      hero.x = clamp(hero.x, lo, hi);
    }
    if (moving) { if (hero.pose() !== 'walk') hero.pose('walk'); hero.place(); } else if (hero.pose() === 'walk') hero.pose('idle');
    if (reachWatch && !busy) {
      const r = reachWatch;
      if ((r.gt != null && hero.x > resolveAnchor(r.gt)) || (r.lt != null && hero.x < resolveAnchor(r.lt))) { reachWatch = null; runAuto(beat()); }
    }
  }
  function update(dt) {
    stage.ents.forEach((e) => {
      if (e.follow) {
        const h = e.follow;
        const tx = h.x + shadowOffset(h);
        if (e.x !== tx || e.y !== h.y) { e.x = tx; e.y = h.y; e.place(); }
        if (e.el.dataset.pose !== h.el.dataset.pose) e.el.dataset.pose = h.el.dataset.pose;
        if (e.el.dataset.mood !== h.el.dataset.mood) e.el.dataset.mood = h.el.dataset.mood;
        if (e.el.dataset.face !== h.el.dataset.face) e.el.dataset.face = h.el.dataset.face;
        if (e.hidden !== !!h.hidden) { if (h.hidden) e.hide(); else e.show(); }
      }
      if (e.carry) {
        const w = stage.ents.get(e.carry.who);
        if (w) { const s = w.face() === 'r' ? 1 : -1; e.x = w.x + e.carry.dx * s; e.y = w.y + e.carry.dy; e.face(w.face()); e.place(); }
      }
    });
    if (ctx.camFollow) {
      const look = (hero.face() === 'r' ? 1 : -1) * stage.visW * 0.08;
      // short landscape screens: choices sit on the end side, so keep the hero on the start side
      const bias = ui.choiceOpen() && SHORT_LANDSCAPE.matches ? stage.visW * 0.22 : 0;
      const target = hero.x + look - stage.visW / 2 + bias;
      const k = 1 - Math.exp(-dt / 220);
      stage.cam(stage.camX + (clamp(target, 0, stage.maxCam()) - stage.camX) * k);
    }
    // short landscape: the choice column goes to the side where the hero is not
    if (SHORT_LANDSCAPE.matches && ui.choiceOpen()) {
      const side = stage.toScreenX(hero.x) > stage.vpW / 2 ? 'left' : 'right';
      if (root.dataset.dock !== side) root.dataset.dock = side;
    }
    if (hotDirty) refreshHotspots();
    // nearest hotspot
    let best = null; let bd = Infinity;
    if (!busy) {
      active.forEach((h) => {
        const hs = part.hotspots[h.id];
        const d = Math.abs(hero.x - hsX(h.id));
        if (d <= (hs.range || 120) && d < bd) { bd = d; best = h.id; }
      });
    }
    if (best !== near) near = best;
    buttons.forEach((b, id) => {
      const on = id === near || id === hovered;
      if (b.classList.contains('is-near') !== on) b.classList.toggle('is-near', on);
      const ent = stage.ents.get(part.hotspots[id].target);
      if (ent && ent.el.classList.contains('is-hot') !== on) ent.el.classList.toggle('is-hot', on);
    });
    // edge arrow towards the goal
    const b = beat();
    if (!busy && b && b.hotspot) {
      const sx = stage.toScreenX(hsX(b.hotspot));
      const dir = sx < -10 ? 'l' : sx > stage.vpW + 10 ? 'r' : null;
      ui.edge(dir); ui.setGoalDir(dir || (hsX(b.hotspot) < hero.x ? 'l' : 'r'));
    } else ui.edge(null);
  }

  /* ---------------------------------------------------------------- start / resume */
  async function start() {
    stage.resize();
    if (part.dark) stage.setDark(part.dark);
    audio.theme(part.theme || 'charming');
    if (resumeLog.length) {
      clock.ff = true;
      for (const entry of resumeLog) {
        if (dead) return;
        ctx.picks = [];
        ctx.replay = (entry.picks || []).slice();
        if (entry.b != null) {
          const b = part.beats[entry.b];
          if (!b) break;
          beatIdx = entry.b;
          const hs = b.hotspot ? { id: b.hotspot, ...part.hotspots[b.hotspot] } : null;
          // eslint-disable-next-line no-await-in-loop
          await runner.run([...(hs && b.stand !== false ? standSteps(hs) : []), ...b.steps]);
          beatIdx = entry.b + 1;
        } else if (entry.s) {
          const s = (part.sides || []).find((x) => x.id === entry.s);
          if (s) {
            const hs = { id: s.hotspot, ...part.hotspots[s.hotspot] };
            // eslint-disable-next-line no-await-in-loop
            await runner.run([...(s.stand === false ? [] : standSteps(hs)), ...s.steps]);
            doneSides.add(s.id);
          }
        }
        if (typeof entry.x === 'number') { hero.x = entry.x; hero.place(); }
        log.push(entry);
      }
      clock.ff = false;
      ctx.camFollow = true;
      stage.cam(hero.x - stage.visW / 2, true);
    } else {
      stage.cam(hero.x - stage.visW / 2, true);
      persist();
    }
    startBeat();
  }
  raf = requestAnimationFrame((n) => { last = n; frame(n); });
  start();

  return {
    pause(v) {
      clock.paused = v;
      root.classList.toggle('is-paused', v);
      keys.clear();
      if (v) { audio.suspend(); if (voice) voice.pause(); } else { audio.resume(); if (voice) voice.resume(); }
    },
    setSound(on) { ui.setSound(on); },
    setVoice(on) { ui.setVoice(on); },
    stats() { return { frames, worst: Math.round(worst), beat: beatIdx, busy, meter, log: log.length }; },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      clock.flush(); clock.clear();
      ui.destroy();
      if (voice) voice.cancel();
      ro.disconnect();
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onBlur);
      stage.destroy();
      root.classList.remove('gm-play', 'is-busy', 'is-paused', 'has-choice');
      root.innerHTML = '';
    },
  };
}
