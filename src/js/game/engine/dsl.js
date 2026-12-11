// The Cute Devil game: tiny helpers that build step objects, so episode files read like a script.
// They only return plain objects; see ../README.md for every step and its fields.
export const walk = (who, to, o = {}) => ({ do: 'walk', who, to, ...o });
export const tp = (who, to, o = {}) => ({ do: 'tp', who, to, ...o });
export const face = (who, dir) => ({ do: 'face', who, dir });
export const pose = (who, p, o = {}) => ({ do: 'pose', who, pose: p, ...o });
export const mood = (who, m) => ({ do: 'pose', who, mood: m });
export const say = (who, text, o = {}) => ({ do: 'say', who, text, ...o });
export const emote = (who, icon, o = {}) => ({ do: 'say', who, icon, ...o });
export const sfx = (cue, caption) => ({ do: 'sfx', cue, caption });
export const wait = (ms) => ({ do: 'wait', ms });
export const cam = (to, ms) => ({ do: 'cam', to, ms });
export const follow = () => ({ do: 'cam', follow: true });
export const meter = (by) => ({ do: 'meter', by });
export const flag = (set) => ({ do: 'flag', set });
export const moment = (id) => ({ do: 'moment', id });
export const choice = (id, prompt, options) => ({ do: 'choice', id, prompt, options });
export const opt = (id, icon, label, steps) => ({ id, icon, label, steps });
export const when = (flagName, eq, then, otherwise = []) => ({ do: 'if', flag: flagName, eq, then, else: otherwise });
export const all = (...steps) => ({ do: 'all', steps });
export const bg = (...steps) => ({ do: 'bg', steps });
export const show = (id) => ({ do: 'show', id });
export const hide = (id) => ({ do: 'hide', id });
export const set = (id, opts) => ({ do: 'set', id, opts });
export const swap = (id, key) => ({ do: 'swap', id, key });
export const spawn = (def) => ({ do: 'spawn', def });
export const remove = (id) => ({ do: 'remove', id });
export const z = (id, zz) => ({ do: 'z', id, z: zz });
export const lift = (id, y) => ({ do: 'lift', id, y });
export const cls = (id, add, ms) => ({ do: 'cls', id, add, ms });
export const uncls = (id, rm) => ({ do: 'cls', id, remove: rm });
export const move = (id, to, o = {}) => ({ do: 'move', id, to, ...o });
export const carry = (id, who, dx = 0, dy = 0) => ({ do: 'carry', id, who, dx, dy });
export const drop = (id) => ({ do: 'drop', id });
export const detach = (who = 'shadow') => ({ do: 'detach', who });
export const attach = (who = 'shadow') => ({ do: 'attach', who });
export const ritual = (perfume = 'secret', o = {}) => ({ do: 'ritual', perfume, ...o });
export const panel = (kind, items, caption, ms) => ({ do: 'panel', kind, items, caption, ms });
export const stamp = (at, text, o = {}) => ({ do: 'stamp', at, text, ...o });
export const sign = (id, at, text, o = {}) => ({ do: 'sign', id, at, text, ...o });
export const cloud = (at, kind, o = {}) => ({ do: 'cloud', at, kind, ...o });
export const fx = (kind) => ({ do: 'fx', kind });
export const dark = (level, ms) => ({ do: 'dark', level, ms });
export const light = (id, at, r, y) => ({ do: 'light', id, at, r, y });
export const notify = (text, o = {}) => ({ do: 'notify', text, ...o });
export const count = (id, from, to, ms, o = {}) => ({ do: 'count', id, from, to, ms, ...o });
export const theme = (name) => ({ do: 'theme', name });
/** the hero relative to himself: { who: 'devil', dx } */
export const near = (who, dx = 0) => ({ who, dx });
/** wrapper data-state for prop states drawn by ART (on | off | open | denied | ok | jackpot); null clears */
export const state = (id, value) => ({ do: 'state', id, value });

/* ---- talking + Style Inferno segments (kit/steps.js) */
export const line = (who, text, o = {}) => ({ do: 'line', who, text, ...o });
export const meow = (text, o = {}) => ({ do: 'meow', text, ...o });
export const segment = (title, sub, o = {}) => ({ do: 'segment', title, sub, ...o });
export const outfit = (id, def) => ({ do: 'outfit', id, ...def });
export const pick5 = (id, def) => ({ do: 'pick5', id, ...def });
export const reacts = (id, def) => ({ do: 'reacts', id, ...def });
export const court = (id, def) => ({ do: 'court', id, ...def });
export const buyit = (product, def = {}) => ({ do: 'buyit', product, ...def });
