// The Cute Devil game: strings. Two layers, per key, active language first, then English:
//   1. the active episode pack's strings  (episodes/<series>/<id>/strings/<lang>.json, lazy per language)
//   2. the site dictionary                 (src/i18n/<lang>.json: shared game.* engine keys, nav.*)
// Game markup uses data-gt / data-gt-attr (not data-i18n) so the site's own re-translation never touches
// pack keys; applyGame(root) re-translates them after a language change.
import { t as siteT, getLang } from '../../i18n.js';

const loaders = import.meta.glob('../episodes/*/*/strings/*.json');
let pack = null;          // { base: './silent/ep01', en: {}, cur: {} }
const cache = {};

async function loadDict(base, lang) {
  const k = `${base}/strings/${lang}.json`;
  if (cache[k]) return cache[k];
  const loader = loaders[`../episodes/${base.replace(/^\.\//, '')}/strings/${lang}.json`];
  if (!loader) return null;
  try { const m = await loader(); cache[k] = (m && m.default) || m || {}; } catch (err) { console.warn('[game] strings', err); cache[k] = {}; }
  return cache[k];
}

/** Make an episode pack's strings active (English + the active language). base = 'silent/ep01'. */
export async function usePack(base) {
  const en = (await loadDict(base, 'en')) || {};
  const lang = getLang();
  const cur = lang === 'en' ? en : ((await loadDict(base, lang)) || {});
  pack = { base, en, cur };
  return pack;
}
/** Preload another pack's strings without activating it (episode select needs titles of every pack). */
export async function peekPack(base) { await loadDict(base, 'en'); const l = getLang(); if (l !== 'en') await loadDict(base, l); }
const fromCache = (base, key) => {
  const l = getLang();
  const c = cache[`${base}/strings/${l}.json`]; const e = cache[`${base}/strings/en.json`];
  if (c && typeof c[key] === 'string' && c[key] !== '') return c[key];
  if (e && typeof e[key] === 'string') return e[key];
  return null;
};
const known = new Set();
/** Register a pack whose keys may be shown on shared screens (select, end card). */
export function knowPack(base) { known.add(base); }

const fill = (text, vars) => text.replace(/\{([a-zA-Z0-9_]+)\}/g, (m, k) => (vars && k in vars ? String(vars[k]) : m));

/** Translate a game key: active pack → any known pack → site dictionary (which falls back to English). */
export function gt(key, vars) {
  if (pack) {
    const v = typeof pack.cur[key] === 'string' && pack.cur[key] !== '' ? pack.cur[key] : (typeof pack.en[key] === 'string' ? pack.en[key] : null);
    if (v != null) return fill(v, vars);
  }
  for (const b of known) { const v = fromCache(b, key); if (v != null) return fill(v, vars); }
  return siteT(key, vars);
}
export const has = (key) => gt(key) !== key;
export { getLang };

/** Re-translate every [data-gt] / [data-gt-attr] node inside root. */
export function applyGame(root) {
  if (!root) return;
  root.querySelectorAll('[data-gt]').forEach((n) => {
    const v = gt(n.getAttribute('data-gt'));
    if (n.children.length === 0) n.textContent = v;
  });
  root.querySelectorAll('[data-gt-attr]').forEach((n) => {
    n.getAttribute('data-gt-attr').split(';').forEach((pair) => {
      const at = pair.indexOf(':'); if (at < 1) return;
      n.setAttribute(pair.slice(0, at).trim(), gt(pair.slice(at + 1).trim()));
    });
  });
}
/** After a language change: reload the active pack (and known packs) in the new language. */
export async function reloadForLang() {
  const l = getLang();
  await Promise.all(Array.from(known).map((b) => loadDict(b, l)));
  if (pack) await usePack(pack.base);
}
