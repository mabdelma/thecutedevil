// The Cute Devil game: progress in localStorage (key `tcd:game`). Never throws.
// Shape: { v:1, sound:false, moments:{ 'ep01.campfire': 1733900000000 }, eps:{ ep01:{ done:{a:true}, next:'b',
//          cur:{ part:'b', log:[{ b:2, picks:['folder'] } | { s:'plant', picks:[] }] } } } }
const KEY = 'tcd:game';
const blank = () => ({ v: 1, sound: false, moments: {}, eps: {} });

export function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && raw.v === 1) return { ...blank(), ...raw };
  } catch (err) { /* private mode or bad data */ }
  return blank();
}
export function save(data) {
  try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (err) { /* private mode */ }
}
export function ep(data, id) {
  if (!data.eps[id]) data.eps[id] = { done: {}, next: null, cur: null };
  return data.eps[id];
}
