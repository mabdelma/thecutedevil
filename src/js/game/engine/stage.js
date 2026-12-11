// The Cute Devil game: the stage. A wide side-scrolling scene made of parallax layers, a world plane
// (depth 1) where characters and props stand in scene units (1 unit ≈ 1 cm, floor at scene.floorY),
// an "over" plane for bubbles and hotspot buttons, a darkness overlay with light pools, and a camera.
import { charSVG, propSVG, iconSpec } from './art.js';
import { el, viewBoxOf, scopeIds, clamp } from './util.js';
import { gt as t } from './strings.js';

export function createStage(viewport, sc, { viewH = 560, minViewW = 760, floorPad = 46, heroH = 196 } = {}) {
  viewport.innerHTML = '';
  viewport.setAttribute('dir', 'ltr');
  const frame = el('div', { class: 'gm-frame' });
  viewport.appendChild(frame);
  const layers = [];
  const addLayer = (depth, cls, html = '') => {
    const n = el('div', { class: `gm-layer ${cls}`, 'data-depth': depth }, html);
    n.style.width = `${sc.width}px`;
    n.style.height = `${sc.height}px`;
    frame.appendChild(n);
    layers.push({ depth, n });
    return n;
  };
  const sorted = (sc.layers || []).slice().sort((a, b) => a.depth - b.depth);
  sorted.filter((l) => l.depth <= 1).forEach((l) => addLayer(l.depth, 'gm-layer--art', l.svg));
  const world = addLayer(1, 'gm-world');
  sorted.filter((l) => l.depth > 1).forEach((l) => addLayer(l.depth, 'gm-layer--art gm-layer--front', l.svg));
  const over = addLayer(1, 'gm-over');
  const darkSvg = 'http://www.w3.org/2000/svg';
  over.innerHTML = `<svg class="gm-dark" viewBox="0 0 ${sc.width} ${sc.height}" width="${sc.width}" height="${sc.height}" aria-hidden="true">
<defs><radialGradient id="gm-pool"><stop offset="0" stop-color="#000" stop-opacity="1"/><stop offset=".55" stop-color="#000" stop-opacity=".85"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<mask id="gm-darkmask" maskUnits="userSpaceOnUse" x="0" y="0" width="${sc.width}" height="${sc.height}"><rect width="${sc.width}" height="${sc.height}" fill="#fff"/><g class="gm-pools"></g></mask></defs>
<rect class="gm-dark__fill" width="${sc.width}" height="${sc.height}" mask="url(#gm-darkmask)"/></svg>`;
  const dark = over.querySelector('.gm-dark');
  const pools = over.querySelector('.gm-pools');
  const fx = el('div', { class: 'gm-fx' });
  over.appendChild(fx);

  const st = {
    viewport, frame, world, over, fx, scene: sc, viewH: Math.min(viewH, sc.height),
    scale: 1, camX: 0, camY: 0, visW: 0, vpW: 0, vpH: 0, offY: 0,
    ents: new Map(),
    lights: new Map(),
    darkLevel: 0,
  };

  st.resize = () => {
    const r = viewport.getBoundingClientRect();
    st.vpW = Math.max(1, r.width); st.vpH = Math.max(1, r.height);
    const portrait = st.vpH > st.vpW * 1.15;
    let s;
    if (portrait) {
      // phones upright: the hero gets at least ~27% of the screen height; keep ≥ 290 units of width visible
      const screenH = window.innerHeight || st.vpH;
      s = Math.min((0.27 * screenH) / heroH, st.vpW / 290, st.vpH / st.viewH, Math.max((0.25 * screenH) / heroH, (st.vpH - 250) / st.viewH));
    } else {
      s = Math.min(st.vpH / st.viewH, st.vpW / minViewW);
    }
    s = Math.max(s, st.vpW / sc.width); // never show past the scene's ends
    st.scale = s;
    st.visW = st.vpW / s;
    const frameH = st.viewH * s;
    const free = st.vpH - frameH;
    // upright: the scene sits near the top, the free band below holds the choices
    st.offY = free >= 0 ? Math.round(portrait ? Math.min(free * 0.06, 14) : free * 0.42) : Math.round(free);
    frame.style.top = `${st.offY}px`;
    frame.style.height = `${Math.min(frameH, st.vpH - st.offY)}px`;
    st.camY = clamp(sc.floorY + floorPad - st.viewH, 0, Math.max(0, sc.height - st.viewH));
    frame.style.setProperty('--s', String(s));
    viewport.style.setProperty('--s', String(s));
    st.cam(st.camX, true);
  };
  st.maxCam = () => Math.max(0, sc.width - st.visW);
  st.cam = (x, force = false) => {
    const nx = clamp(x, 0, st.maxCam());
    if (!force && Math.abs(nx - st.camX) < 0.01) return;
    st.camX = nx;
    const s = st.scale;
    layers.forEach(({ depth, n }) => {
      n.style.transform = `translate3d(${(-st.camX * depth * s).toFixed(2)}px, ${(-st.camY * s).toFixed(2)}px, 0) scale(${s})`;
    });
  };
  /** client coordinates → scene x */
  st.toSceneX = (clientX) => {
    const r = viewport.getBoundingClientRect();
    return st.camX + (clientX - r.left) / st.scale;
  };
  /** scene x → px inside the viewport (for edge arrows) */
  st.toScreenX = (x) => (x - st.camX) * st.scale;

  /* ---------------------------------------------------------------- darkness and light pools */
  st.setDark = (level) => {
    st.darkLevel = level;
    dark.style.opacity = String(level);
    viewport.dataset.dark = level >= 0.7 ? 'deep' : level > 0 ? 'dim' : 'off';
  };
  st.light = (id, x, y, r) => {
    let c = st.lights.get(id);
    if (r <= 0) { if (c) { c.remove(); st.lights.delete(id); } return; }
    if (!c) { c = document.createElementNS(darkSvg, 'circle'); c.setAttribute('fill', 'url(#gm-pool)'); pools.appendChild(c); st.lights.set(id, c); }
    c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r);
  };
  st.setDark(0);

  st.destroy = () => { viewport.innerHTML = ''; st.ents.clear(); };
  return st;
}

/* ------------------------------------------------------------------ entities */
export class Ent {
  constructor(stage, def) {
    this.stage = stage;
    this.id = def.id;
    this.kind = def.kind || 'prop';
    this.key = def.key || def.id;
    this.opts = { ...(def.opts || {}) };
    this.x = def.x || 0;
    this.y = def.y || 0;
    this.z = def.z != null ? def.z : (this.kind === 'char' ? 30 : 10);
    this.carry = null;
    this.follow = null;
    this.el = el('div', { class: `g-ent g-ent--${this.key} g-ent--${this.kind}`, 'data-id': this.id, 'data-pose': def.pose || 'idle', 'data-mood': def.mood || 'neutral', 'data-face': def.face || 'r' });
    this.art = el('div', { class: 'g-ent__art' });
    this.el.appendChild(this.art);
    this.tag = el('div', { class: 'gm-tag', 'data-for': this.id });
    stage.world.appendChild(this.el);
    stage.over.insertBefore(this.tag, stage.fx);
    if (def.cls) this.el.classList.add(...String(def.cls).split(' '));
    this.render();
    if (def.hidden) this.hide();
    stage.ents.set(this.id, this);
  }
  render() {
    let svg = '';
    const o = {};
    Object.keys(this.opts).forEach((k) => { const v = this.opts[k]; o[k] = typeof v === 'string' && v.startsWith('t:') ? t(v.slice(2)) : v; });
    if (this.kind === 'char') svg = charSVG(this.key, o);
    else if (this.kind === 'icon') svg = iconSpec(this.key);
    else svg = propSVG(this.key, o);
    const vb = viewBoxOf(svg);
    this.w = this.opts.w || vb.w; this.h = this.opts.h || vb.h;
    if (this.kind === 'icon') { this.w = this.opts.size || 24; this.h = this.opts.size || 24; }
    this.art.innerHTML = scopeIds(svg);
    const s = this.art.firstElementChild;
    if (s) { s.setAttribute('width', '100%'); s.setAttribute('height', '100%'); s.style.overflow = 'visible'; }
    this.el.style.width = `${this.w}px`;
    this.el.style.height = `${this.h}px`;
    this.el.style.zIndex = String(this.z);
    this.place();
  }
  set(opts) { Object.assign(this.opts, opts); this.render(); }
  swap(key) { this.key = key; this.el.className = this.el.className.replace(/g-ent--[\w-]+ g-ent--(char|prop|icon)/, `g-ent--${key} g-ent--${this.kind}`); this.render(); }
  get top() { return this.stage.scene.floorY - this.y - this.h; }
  place() {
    const fy = this.stage.scene.floorY;
    this.el.style.transform = `translate3d(${(this.x - this.w / 2).toFixed(1)}px, ${(fy - this.y - this.h).toFixed(1)}px, 0)`;
    this.tag.style.transform = `translate3d(${this.x.toFixed(1)}px, ${(fy - this.y - this.h).toFixed(1)}px, 0)`;
  }
  pose(p) { if (p) this.el.dataset.pose = p; return this.el.dataset.pose; }
  mood(m) { if (m) this.el.dataset.mood = m; return this.el.dataset.mood; }
  face(d) { if (d === 'l' || d === 'r') this.el.dataset.face = d; return this.el.dataset.face; }
  setZ(z) { this.z = z; this.el.style.zIndex = String(z); }
  hide() { this.el.hidden = true; this.tag.hidden = true; this.hidden = true; }
  show() { this.el.hidden = false; this.tag.hidden = false; this.hidden = false; }
  remove() { this.el.remove(); this.tag.remove(); this.stage.ents.delete(this.id); }
}
