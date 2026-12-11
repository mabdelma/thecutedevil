// The Cute Devil game: small shared helpers. Owner: game.
export const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, p) => a + (b - a) * p;
export const easeInOut = (p) => (p < 0.5 ? 2 * p * p : 1 - ((-2 * p + 2) ** 2) / 2);
export const easeOut = (p) => 1 - (1 - p) ** 3;
export const linear = (p) => p;

/** viewBox of the first <svg> in a string → { x, y, w, h } (falls back to width/height attributes). */
export function viewBoxOf(svg) {
  const m = /viewBox\s*=\s*"([^"]+)"/i.exec(String(svg || ''));
  if (m) {
    const [x, y, w, h] = m[1].trim().split(/[\s,]+/).map(Number);
    if ([x, y, w, h].every(Number.isFinite)) return { x, y, w, h };
  }
  const w = Number((/\swidth\s*=\s*"([\d.]+)"/.exec(svg || '') || [])[1]) || 100;
  const h = Number((/\sheight\s*=\s*"([\d.]+)"/.exec(svg || '') || [])[1]) || 100;
  return { x: 0, y: 0, w, h };
}

/** Give every id inside an svg string a unique suffix so the same art can be on the page many times. */
let uid = 0;
export function scopeIds(svg) {
  if (!/\sid="/.test(svg)) return svg;
  uid += 1;
  const sfx = `-u${uid}`;
  const ids = new Set();
  svg.replace(/\sid="([^"]+)"/g, (m, id) => { ids.add(id); return m; });
  let out = svg;
  ids.forEach((id) => {
    const safe = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out
      .replace(new RegExp(`id="${safe}"`, 'g'), `id="${id}${sfx}"`)
      .replace(new RegExp(`url\\(#${safe}\\)`, 'g'), `url(#${id}${sfx})`)
      .replace(new RegExp(`href="#${safe}"`, 'g'), `href="#${id}${sfx}"`);
  });
  return out;
}

export const reducedMotion = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return false; }
};

/** el('div', { class: 'x', 'data-a': 1 }, 'html') */
export function el(tag, attrs = {}, html = '') {
  const n = document.createElement(tag);
  Object.keys(attrs).forEach((k) => { if (attrs[k] !== undefined && attrs[k] !== null && attrs[k] !== false) n.setAttribute(k, attrs[k] === true ? '' : attrs[k]); });
  if (html) n.innerHTML = html;
  return n;
}
