// The Cute Devil game art: shared helpers + palette. Owner: ART.
// Every drawing is an SVG string made in code. Colours live here (art strings), not in CSS.

export const C = {
  ink: '#17181C',
  red: '#E11D48',
  redDeep: '#B3123A',
  cream: '#FFF4E6',
  paper: '#F4ECDD',
  white: '#FFFFFF',
  skin: '#E9B98F',
  skinShade: '#D39A6C',
  skinLine: '#B57F54',
  pants: '#C3C8D0',
  pantsShade: '#A6ACB7',
  grey: '#9AA0AA',
  greyLight: '#DCDFE3',
  greyDark: '#4A4F5A',
  steel: '#7E8794',
  wood: '#B98A5E',
  woodDark: '#8A6240',
  purple: '#6D28D9',
  purpleDark: '#3B1670',
  purpleLight: '#8B5CF6',
  holo: '#D3F4F8',
  holoFill: '#E8FAFC',
  holoLine: '#2E7487',
  holoGlow: '#7FE3F0',
  blonde: '#EBD58F',
  blondeShade: '#C9AE5E',
  mustard: '#E0B54A',
  teal: '#3F8F8B',
  navy: '#26324D',
  olive: '#7D8450',
  sky: '#CFE6EE',
  sea: '#7DB7C8',
  green: '#5E8C5A',
  greenDark: '#3E6740',
  stampInk: '#27408B',
  leaf: '#6FA36A',
};

let n = 0;
let seed = 0.2;
/** Unique id prefix for one SVG instance (opts.id wins). */
export function uid(opts = {}, base = 'ga') {
  if (opts && opts.id) return String(opts.id).replace(/[^\w-]/g, '_');
  n += 1;
  return `${base}${n}`;
}

/**
 * Wrap content so its CSS transform pivots at (x, y) of the current user space.
 * The animated element never carries a transform attribute (CSS would override it).
 */
export function pivot(cls, x, y, inner, attrs = '') {
  return `<g transform="translate(${x} ${y})"><g class="g-part ${cls}"${attrs}><g transform="translate(${-x} ${-y})">${inner}</g></g></g>`;
}

/** Mood/pose variant set: only one child shows at a time (see game-art.css). */
export const MOODS = ['neutral', 'smug', 'nervous', 'panic', 'happy', 'sad', 'closed', 'sneeze'];
export function vset(cls, map) {
  const out = MOODS.map((k) => `<g class="g-v v-${k}">${map[k] ?? map.neutral ?? ''}</g>`);
  Object.keys(map).filter((k) => !MOODS.includes(k)).forEach((k) => out.push(`<g class="g-v v-${k}">${map[k]}</g>`));
  return `<g class="g-vset ${cls}">${out.join('')}</g>`;
}

/** One root <svg>. vb = [x, y, w, h]. Feet / base at the bottom centre. */
export function svgRoot({ cls, vb, body, defs = '', style = '', label = '' }) {
  const [x, y, w, h] = vb;
  seed = (seed + 0.618034) % 1;
  const st = ` style="--g-seed:${seed.toFixed(3)};${style}"`;
  const aria = label ? ` role="img" aria-label="${esc(label)}"` : ' aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" viewBox="${r(x)} ${r(y)} ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" preserveAspectRatio="xMidYMax meet" overflow="visible" focusable="false"${aria}${st}>${defs ? `<defs>${defs}</defs>` : ''}${body}</svg>`;
}

export const r = (v) => Math.round(v * 100) / 100;
export function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

/** Translation helper for in-world signs: returns '' when no translation is available. */
export function tr(opts, key) {
  const t = opts && typeof opts.t === 'function' ? opts.t : null;
  if (!t) return '';
  const v = t(key);
  return v && v !== key ? String(v) : '';
}

// Common ink strokes
export const INK = `stroke="${C.ink}" stroke-linejoin="round" stroke-linecap="round"`;
export const ink = (w = 7) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

/** The tiny product horn (from the series boards). */
export const HORN = 'M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z';
export function horns(x1, y1, x2, y2, s = 1, rot = 15, fill = C.red, sw = 2.6) {
  const w = (sw / s).toFixed(2);
  return `<path transform="translate(${x1} ${y1}) rotate(${-rot}) scale(${s})" d="${HORN}" fill="${fill}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/>`
    + `<path transform="translate(${x2} ${y2}) rotate(${rot}) scale(${-s} ${s})" d="${HORN}" fill="${fill}" stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round"/>`;
}

/** The brand head silhouette (logo shadow shape: horns + head), drawn in 512 space. */
export const LOGO_HEAD = 'M160 140 C108 100 120 18 180 -14 C152 30 172 72 226 94 Z M352 140 C404 100 392 18 332 -14 C360 30 340 72 286 94 Z M128 252 C122 150 176 84 256 84 C336 84 390 150 384 252 L378 310 C378 396 330 470 256 470 C182 470 134 396 134 310 Z';
export function logoHead(cx, cy, size, fill = C.red) {
  // size = rendered height of the mark (512 space height ~ 484 incl. horns)
  const s = size / 484;
  return `<path transform="translate(${r(cx - 256 * s)} ${r(cy - 228 * s)}) scale(${r(s * 1000) / 1000})" d="${LOGO_HEAD}" fill="${fill}"/>`;
}
