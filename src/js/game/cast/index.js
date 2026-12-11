// The Cute Devil game: the shared cast for both series. Owner: game.
// - PROFILES: every speaking character: name key (src/i18n), voice profile for speechSynthesis,
//   the drawing used as portrait/in-world art, and flags (offscreen = never drawn).
// - characters: drawings for cast members ART has not drawn yet. They are ART's crowd rig recoloured
//   (same parts, poses and moods), so they animate exactly like ART's cast. When ART draws a real
//   version under the same key, ART's wins automatically (engine/art.js lookup order).
import { characters as art } from '../art/index.js';
import { C } from '../art/util.js';

/** Recolour one of ART's crowd variants: swaps exact colours of that variant's palette. */
function recast(key, variant, swaps) {
  return (opts = {}) => {
    let svg = art.crowd({ ...opts, variant });
    Object.keys(swaps).forEach((from) => { svg = svg.split(from).join(swaps[from]); });
    return svg.replace(/g-char--crowd g-char--crowd-\d+"/, `g-char--crowd g-char--${key}"`);
  };
}

// crowd palettes (art/characters.js CROWD): v0 navy/short+glasses+phone · v1 mustard/curly+bag ·
// v2 teal/cap+phone · v3 beige/flatcap+newspaper · v4 sage/pony+folder
export const characters = {
  omar: recast('omar', 2, { [C.teal]: '#7C8798', '#4E6A8A': '#2B2F38' }),
  brad: recast('brad', 0, { [C.navy]: '#D8C3A0', '#5C6270': '#CBB58E', '#3A2E28': '#E9DCC4', '#C98E66': '#F0CDAE', '#1F1F24': '#B08850' }),
  vali: recast('vali', 4, { '#8FA79A': '#F2A65A', '#3D4250': '#FFFFFF', '#2A1E18': '#3B2418' }),
  dash: recast('dash', 2, { [C.teal]: '#2F6F4F', [C.greyDark]: '#2F6F4F', '#4E6A8A': '#2B2F38' }),
  mama: recast('mama', 1, { [C.mustard]: '#2F6F6A', [C.olive]: '#2F6F6A', '#6A4A33': '#2A1E18' }),
  tanteSoad: recast('tanteSoad', 1, { [C.mustard]: '#D97706', [C.olive]: '#7C2D12', '#6A4A33': '#4A2A18' }),
  karim: recast('karim', 0, { [C.navy]: '#FACC15', '#5C6270': '#111827' }),
  rashid: recast('rashid', 0, { [C.navy]: '#F3F1EA', '#5C6270': '#F3F1EA', '#3A2E28': '#8A6240' }),
};

// voice: pitch 0..2, rate 0.1..10 (speechSynthesis), gender 'm'|'f' hint, age 'young'|'adult'|'older'
export const PROFILES = {
  devil: { name: 'game.name.devil', art: 'devil', voice: { pitch: 1.0, rate: 1.02, gender: 'm', age: 'adult' } },
  shadow: { name: 'game.name.shadow', art: 'shadow', voice: { pitch: 0.55, rate: 1.18, gender: 'm', age: 'adult' }, style: 'shadow' },
  glitch: { name: 'game.name.glitch', art: 'glitch', voice: { pitch: 1.1, rate: 0.92, gender: 'f', age: 'adult' }, style: 'glitch' },
  fitna: { name: 'game.name.fitna', art: 'fitna', voice: { pitch: 1.8, rate: 1.1, gender: 'f', age: 'young' } },
  mama: { name: 'game.name.mama', art: 'mama', voice: { pitch: 1.05, rate: 0.95, gender: 'f', age: 'older' } },
  soad: { name: 'game.name.soad', art: 'tanteSoad', voice: { pitch: 1.25, rate: 1.1, gender: 'f', age: 'older' } },
  omar: { name: 'game.name.omar', art: 'omar', voice: { pitch: 0.95, rate: 0.9, gender: 'm', age: 'young' } },
  lucia: { name: 'game.name.lucia', art: 'lucia', voice: { pitch: 1.0, rate: 0.95, gender: 'f', age: 'adult' } },
  karim: { name: 'game.name.karim', art: 'karim', voice: { pitch: 1.05, rate: 1.15, gender: 'm', age: 'adult' } },
  rashid: { name: 'game.name.rashid', art: 'rashid', voice: { pitch: 0.85, rate: 0.85, gender: 'm', age: 'older' } },
  clerk: { name: 'game.name.clerk', art: 'clerk', voice: { pitch: 0.8, rate: 0.8, gender: 'm', age: 'older' } },
  brad: { name: 'game.name.brad', art: 'brad', voice: { pitch: 0.95, rate: 0.85, gender: 'm', age: 'young' } },
  vali: { name: 'game.name.vali', art: 'vali', voice: { pitch: 1.2, rate: 1.15, gender: 'f', age: 'young' } },
  dash: { name: 'game.name.dash', art: 'dash', voice: { pitch: 0.9, rate: 0.9, gender: 'm', age: 'young' } },
  // Brie is 16: voice and text only, NEVER drawn, never rated (BRIEF-SEASON.md)
  brie: { name: 'game.name.brie', art: null, offscreen: true, voice: { pitch: 1.3, rate: 1.05, gender: 'f', age: 'young' } },
};
