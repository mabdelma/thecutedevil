// The Cute Devil game: art lookup with a safe fallback. Owner: game.
// The active art (assets.js: placeholders now, ART's files later) wins; any key the active set lacks
// falls back to the placeholder, so a half-finished art set never breaks a scene.
import * as active from '../assets.js';
import * as ph from '../placeholders.js';
import { characters as castArt } from '../cast/index.js';

// the active episode pack may add or override art: { characters, props, scenes }
let packArt = {};
export function setPackArt(a) { packArt = a || {}; }
import { icons } from './icons.js';
import { gt as t } from './strings.js';

const pick = (group, key) => {
  if (packArt[group] && typeof packArt[group][key] === 'function') return packArt[group][key];
  if (active[group] && typeof active[group][key] === 'function') return active[group][key];
  if (group === 'characters' && typeof castArt[key] === 'function') return castArt[key];
  return ph[group][key];
};

export const charSVG = (key, opts = {}) => { const f = pick('characters', key); return f ? f(opts) : ''; };
export const propSVG = (key, opts = {}) => { const f = pick('props', key); return f ? f(opts) : ''; };
/** A scene: ART's are functions (opts) => scene that also carry the properties; signage words come from t. */
export const scene = (name) => {
  const sc = (packArt.scenes && packArt.scenes[name]) || (active.scenes && active.scenes[name]) || ph.scenes[name];
  if (typeof sc === 'function') { try { return sc({ t }); } catch (err) { console.warn('[game] scene', err); } }
  return sc;
};
export const hasChar = (key) => !!pick('characters', key);

/** HUD / button icon: ART's ui icon if it exists, else the engine's own set. */
export function uiIcon(name) {
  const f = active.ui && typeof active.ui[name] === 'function' ? active.ui[name] : null;
  if (f) { try { return f({}); } catch (err) { /* fall through */ } }
  return icons[name] || icons.dots;
}

const HORNS = '<svg viewBox="0 0 64 40" aria-hidden="true" focusable="false"><path d="M14 38C4 26 6 10 16 2c-2 12 4 22 16 28zM50 38c10-12 8-28-2-36 2 12-4 22-16 28z" fill="#E11D48"/></svg>';
/** Icon spec used in episode data: 'ui:hand' | 'prop:perfume:alibi' | 'prop:sock:red' | 'char:fitna' | 'text'. */
const PROP_OPT = { perfume: 'name', sock: 'color', phone: 'screen', smartLock: 'state', ticketStrip: 'last', queueScreen: 'number' };
export function iconSpec(spec) {
  if (!spec) return '';
  const [kind, key, arg] = String(spec).split(':');
  if (kind === 'ui') return uiIcon(key);
  if (kind === 'prop') return propSVG(key, arg ? { [PROP_OPT[key] || 'variant']: arg } : {});
  if (kind === 'char') return charSVG(key, arg ? { variant: Number(arg) } : {});
  if (kind === 'horns') return HORNS;
  return '';
}
