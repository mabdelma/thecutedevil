// The Cute Devil game: the beat runner. Runs a list of steps (plain objects, see ../README.md).
// Every step works in normal mode and in fast-forward mode (ctx.clock.ff), which is how a reload
// resumes a part: the log of what was played is replayed instantly, with the same choices.
import { gt as t } from './strings.js';
import { Ent } from './stage.js';
import { iconSpec } from './art.js';
import { el, esc, clamp, linear, easeOut } from './util.js';
import { kitSteps } from '../kit/steps.js';

export function createRunner(ctx) {
  const { stage, clock, ui, audio } = ctx;
  const get = (id) => {
    const e = stage.ents.get(id);
    if (!e) console.warn('[game] no entity', id);
    return e;
  };
  const X = (v, fallback = 0) => {
    if (typeof v === 'number') return v;
    if (v && typeof v === 'object' && v.who) { const e = get(v.who); return (e ? e.x : fallback) + (v.dx || 0); }
    if (typeof v === 'string') {
      const ax = ctx.anchors.x(v);
      if (ax != null) return ax;
      const m = /^@([A-Za-z_]\w*)\s*([+-]\s*\d+)?$/.exec(v);
      if (m && stage.ents.get(m[1])) return stage.ents.get(m[1]).x + (m[2] ? Number(m[2].replace(/\s/g, '')) : 0);
    }
    return fallback;
  };
  const motion = (ms) => (ctx.reduced ? ms * 0.6 : ms);
  const fast = () => clock.ff;

  function bubble(ent, s) {
    if (fast() || !ent) return Promise.resolve();
    const b = el('div', { class: `gm-bubble${s.kind ? ` gm-bubble--${s.kind}` : ''}${s.text ? '' : ' gm-bubble--icon'}`, role: 'img' });
    const label = s.text ? t(s.text) : (s.alt ? t(s.alt) : '');
    if (s.icon) b.insertAdjacentHTML('beforeend', `<span class="gm-bubble__icon">${iconSpec(s.icon)}</span>`);
    if (s.text) b.insertAdjacentHTML('beforeend', `<span class="gm-bubble__text" data-gt="${esc(s.text)}">${esc(label)}</span>`);
    b.setAttribute('aria-label', label || ' ');
    ent.tag.querySelectorAll('.gm-bubble').forEach((n) => n.remove());
    ent.tag.appendChild(b);
    if (s.text && ctx.onSay) ctx.onSay(label);
    const ms = s.ms || (1300 + (label ? label.length * 45 : 0));
    const done = clock.wait(ms).then(() => { b.classList.add('is-out'); return clock.wait(180); }).then(() => b.remove());
    return s.wait === false ? Promise.resolve() : done;
  }

  async function walk(ent, to, s = {}) {
    if (!ent) return;
    const from = ent.x;
    const dist = Math.abs(to - from);
    if (dist < 1) { if (s.face) ent.face(s.face); return; }
    ent.face(to > from ? 'r' : 'l');
    const speed = s.speed || (ent.id === 'shadow' ? 380 : 240);
    const before = s.pose || 'idle';
    ent.pose(s.run ? 'walk' : 'walk');
    await clock.tween((dist / speed) * 1000, (p) => { ent.x = from + (to - from) * p; ent.place(); }, linear);
    ent.pose(before);
    if (s.face) ent.face(s.face);
  }

  const STEPS = {
    async walk(s) { const e = get(s.who); if (e) await walk(e, X(s.to, e.x), s); },
    tp(s) { const e = get(s.who); if (!e) return; e.x = X(s.to, e.x); if (s.y != null) e.y = s.y; e.place(); if (s.face) e.face(s.face); },
    face(s) {
      const e = get(s.who); if (!e) return;
      if (s.dir === 'l' || s.dir === 'r') e.face(s.dir);
      else { const o = get(s.dir); if (o) e.face(o.x >= e.x ? 'r' : 'l'); }
    },
    async pose(s) {
      const e = get(s.who); if (!e) return;
      const prev = e.pose();
      if (s.pose) e.pose(s.pose);
      if (s.mood) e.mood(s.mood);
      if (s.ms) { await clock.wait(s.ms); if (s.pose) e.pose(s.back || (prev === s.pose ? 'idle' : prev)); }
    },
    async say(s) { await bubble(get(s.who), s); },
    async wait(s) { await clock.wait(s.ms || 600); },
    sfx(s) {
      if (fast()) return;
      audio.cue(s.cue);
      if (s.caption) ui.caption(s.caption);
    },
    async cam(s) {
      if (s.follow) { ctx.camFollow = true; return; }
      ctx.camFollow = false;
      const target = X(s.to, stage.camX + stage.visW / 2) - stage.visW / 2;
      const from = stage.camX;
      const to = clamp(target, 0, stage.maxCam());
      await clock.tween(motion(s.ms || 900), (p) => stage.cam(from + (to - from) * p));
    },
    meter(s) { ctx.meter(s.by || 0); },
    flag(s) { Object.assign(ctx.flags, s.set || {}); },
    moment(s) { ctx.moment(s.id); },
    async choice(s) {
      let idx = 0;
      if (fast()) {
        const want = ctx.replay.shift();
        idx = Math.max(0, s.options.findIndex((o) => o.id === want));
      } else {
        idx = await ui.choice({ prompt: s.prompt, options: s.options });
      }
      const opt = s.options[idx] || s.options[0];
      ctx.picks.push(opt.id);
      ctx.flags[`pick_${s.id}`] = opt.id;
      ctx.seen(s.id, opt.id);
      await run(opt.steps || []);
    },
    async if(s) {
      const v = typeof s.when === 'function' ? s.when(ctx.flags) : (s.eq !== undefined ? ctx.flags[s.flag] === s.eq : !!ctx.flags[s.flag]);
      await run(v ? (s.then || []) : (s.else || []));
    },
    async all(s) { await Promise.all((s.steps || []).map((x) => run(Array.isArray(x) ? x : [x]))); },
    bg(s) { run(s.steps || []); },
    show(s) { const e = get(s.id); if (e) e.show(); },
    hide(s) { const e = get(s.id); if (e) e.hide(); },
    set(s) { const e = get(s.id); if (e) e.set(s.opts || {}); },
    swap(s) { const e = get(s.id); if (e) e.swap(s.key); },
    spawn(s) {
      const old = stage.ents.get(s.def.id);
      if (old) old.remove();
      const pl = ctx.placeOf({ ...s.def, x: 0 });
      const e = new Ent(stage, { ...s.def, x: X(s.def.x, 0), y: s.def.y != null ? pl.y : 0 });
      ctx.decorate(e);
    },
    remove(s) { const e = stage.ents.get(s.id); if (e) e.remove(); },
    z(s) { const e = get(s.id); if (e) e.setZ(s.z); },
    state(s) { const e = get(s.id); if (!e) return; if (s.value == null) delete e.el.dataset.state; else e.el.dataset.state = s.value; },
    lift(s) { const e = get(s.id); if (e) { e.y = s.y; e.place(); } },
    cls(s) {
      const e = get(s.id); if (!e) return undefined;
      if (s.add) e.el.classList.add(...s.add.split(' '));
      if (s.remove) e.el.classList.remove(...s.remove.split(' '));
      if (s.ms && s.add) return clock.wait(s.ms).then(() => e.el.classList.remove(...s.add.split(' ')));
      return undefined;
    },
    async move(s) {
      const e = get(s.id); if (!e) return;
      const fx = e.x; const fy = e.y;
      const tx = s.to != null ? X(s.to, e.x) : fx; const ty = s.y == null ? fy : (typeof s.y === 'string' ? ctx.placeOf({ x: 0, y: s.y }).y : s.y);
      const arc = s.arc || 0;
      await clock.tween(motion(s.ms || 700), (p) => { e.x = fx + (tx - fx) * p; e.y = fy + (ty - fy) * p + arc * 4 * p * (1 - p); e.place(); }, s.ease === 'out' ? easeOut : undefined);
    },
    carry(s) { const e = get(s.id); if (e) e.carry = { who: s.who, dx: s.dx || 0, dy: s.dy || 0 }; },
    drop(s) { const e = get(s.id); if (e) e.carry = null; },
    detach(s) { const e = get(s.who || 'shadow'); if (e) { e.follow = null; e.el.classList.add('is-free'); } },
    async attach(s) {
      const e = get(s.who || 'shadow'); const h = ctx.hero;
      if (!e || !h) return;
      const tx = h.x + ctx.shadowOffset(h);
      if (Math.abs(tx - e.x) > 2) await walk(e, tx, { speed: 420 });
      e.y = 0; e.place();
      e.follow = h; e.el.classList.remove('is-free');
      e.pose(h.pose()); e.mood(h.mood());
    },
    async ritual(s) {
      // the hero's ritual: spray a perfume, smile at the camera… then it goes wrong
      const h = ctx.hero;
      h.face(s.face || h.face());
      await STEPS.pose({ who: h.id, pose: 'spray', mood: 'smug' });
      if (!fast()) { audio.cue('spray'); ui.caption('game.cap.spray'); }
      STEPS.cloud({ at: { who: h.id, dx: h.face() === 'r' ? 22 : -22 }, y: 120, kind: s.perfume || 'secret', ms: 1400, size: 90 });
      await clock.wait(900);
      h.pose('idle');
      if (!fast()) { audio.cue('sparkle'); }
      await STEPS.panel({ kind: 'face', ms: s.ms || 1500, mood: 'smug', items: [{ art: 'face', cls: 'gm-cell--sparkle' }], caption: 'game.cap.smile' });
      h.mood('smug');
    },
    async panel(s) { if (!fast()) await ui.panel(s, clock); },
    async stamp(s) {
      if (fast()) return;
      const x = X(s.at, 0);
      const n = el('div', { class: `gm-stamp${ctx.reduced ? ' is-still' : ''}` });
      n.innerHTML = `<span data-gt="${esc(s.text)}">${esc(t(s.text))}</span>`;
      n.style.transform = `translate3d(${x}px, ${stage.scene.floorY - (s.y || 200)}px, 0)`;
      stage.fx.appendChild(n);
      if (ctx.onSay) ctx.onSay(t(s.text));
      await clock.wait(s.ms || 2200);
      if (!s.keep) { n.classList.add('is-out'); clock.wait(300).then(() => n.remove()); }
    },
    async sign(s) {
      // a sign that stays in the world (RESIDENTS: 2) until removed by id
      const old = stage.fx.querySelector(`[data-sign="${s.id}"]`);
      if (old) old.remove();
      if (s.off) return;
      const x = X(s.at, 0);
      const n = el('div', { class: `gm-sign gm-sign--${s.kind || 'plain'}`, 'data-sign': s.id });
      n.innerHTML = `<span data-gt="${esc(s.text)}">${esc(t(s.text))}</span>`;
      n.style.transform = `translate3d(${x}px, ${stage.scene.floorY - (s.y || 200)}px, 0)`;
      stage.fx.appendChild(n);
      if (!fast() && ctx.onSay) ctx.onSay(t(s.text));
    },
    cloud(s) {
      if (fast()) return undefined;
      const x = X(s.at, 0);
      const n = el('div', { class: `gm-cloud gm-cloud--${s.kind || 'alibi'}${ctx.reduced ? ' is-still' : ''}` });
      const size = s.size || 160;
      n.style.width = `${size * 2}px`; n.style.height = `${size * 1.3}px`;
      n.style.transform = `translate3d(${x - size}px, ${stage.scene.floorY - (s.y || 100) - size * 0.65}px, 0)`;
      n.style.setProperty('--life', `${s.ms || 2400}ms`);
      stage.fx.appendChild(n);
      const done = clock.wait(s.ms || 2400).then(() => n.remove());
      return s.wait ? done : undefined;
    },
    async fx(s) {
      if (fast() || ctx.reduced) return;
      await ui.fx(s.kind, clock);
    },
    async dark(s) {
      const from = stage.darkLevel; const to = s.level || 0;
      await clock.tween(s.ms != null ? s.ms : 600, (p) => stage.setDark(from + (to - from) * p));
    },
    light(s) { stage.light(s.id, X(s.at, 0), stage.scene.floorY - (s.y || 120), s.r || 0); },
    async notify(s) { if (!fast()) await ui.notify(s, clock); },
    theme(s) { if (!fast()) audio.theme(s.name); },
    async count(s) {
      const e = get(s.id); if (!e) return;
      const key = s.key || 'number';
      let lastN = null;
      await clock.tween(s.ms || 1200, (p) => {
        const n = Math.round(s.from + (s.to - s.from) * p);
        if (n !== lastN) { lastN = n; e.set({ [key]: n }); if (!fast() && s.tick) audio.cue('blip'); }
      }, linear);
    },
    async call(s) { await s.fn(ctx); },
  };

  Object.assign(STEPS, kitSteps(ctx, (steps) => run(steps)));

  async function run(steps) {
    for (const s of steps || []) {
      if (ctx.dead) return;
      const f = STEPS[s.do];
      if (!f) { console.warn('[game] unknown step', s); continue; }
      // eslint-disable-next-line no-await-in-loop
      await f(s);
    }
  }
  return { run, X, walk };
}
