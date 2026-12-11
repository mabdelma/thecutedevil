// The Cute Devil — Episode 3 "Candidate No. 7" (Alexandria). Pack art, drawn with ART's shared helpers so it
// matches the set (ink lines, cream paper, flat colours; red only for the hoodie/horns, purple only for Ex alarms).
// Owner: this episode pack. Nothing here changes ART's files.
//   scenes.alexFriday  the family flat (ART's alexFlat room, reused as is) + the service stairs wall + a café on the
//                      Corniche, as one wide strip, so the escape is one walk and the camera can cut back home.
//   props              nylon-covered sofa, the see-through nylon sheet, the neighbours' laundry, Tante Soad's
//                      candidate cards (a number and a heart only, no faces), towel basket, the hoodie-and-towels
//                      decoy, a purple umbrella, lunch dishes, the family photo.
import { C, svgRoot, esc, horns } from '../../../art/util.js';
import { alexFlat } from '../../../art/scenes2.js';

const FONT = 'Inter, system-ui, sans-serif';
const L = (w = 1.6, o = 1) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o < 1 ? ` stroke-opacity="${o}"` : ''}`;
const layer = (key, W, H, body, defs = '') => svgRoot({ cls: `g-scene-layer g-scene-layer--${key}`, vb: [0, 0, W, H], body, defs }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
/** a prop: viewBox [-w/2, -h, w, h], base at the bottom centre (0, 0), drawn in scene units */
const prop = (key, w, h, body, defs = '') => svgRoot({ cls: `g-prop g-prop--${key}`, vb: [-w / 2, -h, w, h], body, defs });
const num = (x, y, s, size, col = C.ink) => `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="900" fill="${col}" text-anchor="middle">${esc(s)}</text>`;
const heart = (x, y, s = 1, col = C.red) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8 C-14 -4 -10 -16 0 -9 C10 -16 14 -4 0 8 Z" fill="${col}" ${L(1.2 / s)}/>`;

/* ================================================================ scene: Friday lunch → Corniche */
const W = 3900; const H = 450; const F = 390; const WALL = 330;

function outsideSea() {
  const defs = `<linearGradient id="e3-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FD0E4"/><stop offset=".8" stop-color="#EAF2EE"/><stop offset="1" stop-color="#FFF0D8"/></linearGradient>`;
  let s = `<rect width="${W}" height="${H}" fill="url(#e3-sky)"/><circle cx="1500" cy="70" r="34" fill="#FFF7D6"/><circle cx="1500" cy="70" r="64" fill="#FFF7D6" opacity=".35"/>`;
  // a far curve of pale Corniche buildings on the left, then open sea
  for (let i = 0; i < 16; i++) {
    const x = i * 46; const h = 18 + ((i * 29) % 26);
    s += `<rect x="${x}" y="${172 - h}" width="40" height="${h}" fill="${['#F6EFE2', '#EFE3CC', '#E8EEF0'][i % 3]}" ${L(0.8, 0.4)}/>`;
  }
  s += `<path d="M0 172 L${W} 172 L${W} ${H} L0 ${H} Z" fill="#5FA7BF"/><path d="M0 172 L${W} 172" stroke="#FFF" stroke-width="2" opacity=".7"/>`;
  for (let i = 0; i < 40; i++) s += `<path d="M${(i * 173) % W} ${190 + ((i * 47) % 120)} h${30 + (i % 4) * 18}" stroke="#FFF" stroke-width="2.4" opacity=".7"/>`;
  // two small boats
  [[700, 205], [1800, 232]].forEach(([x, y]) => { s += `<path d="M${x - 26} ${y} L${x + 26} ${y} L${x + 18} ${y + 10} L${x - 18} ${y + 10} Z" fill="${C.cream}" ${L(1.2)}/><path d="M${x} ${y} L${x} ${y - 30} L${x + 18} ${y - 4} Z" fill="#FFF" ${L(1)}/>`; });
  // gulls
  [[1100, 110], [1160, 96], [2200, 120]].forEach(([x, y]) => { s += `<path d="M${x - 10} ${y} q5 -6 10 0 q5 -6 10 0" fill="none" ${L(1.4)}/>`; });
  return layer('e3-sea-outside', W, H, s, defs);
}

function corniche() {
  let s = '';
  // the end wall of the family's building (cut away), with the service door; beyond it: the Corniche
  s += `<path d="M2392 0 L2470 0 L2470 ${H} L2392 ${H} Z" fill="#E2CFAE" ${L(2.4)}/><path d="M2392 ${WALL} L2470 ${WALL}" ${L(1.4, 0.5)}/>`;
  for (let y = 30; y < WALL; y += 36) s += `<path d="M2392 ${y} L2470 ${y}" ${L(0.8, 0.25)}/>`;
  // promenade: sea wall + railing (sea shows behind it from the outside layer), stone pavement
  s += `<path d="M2470 290 L${W} 290 L${W} ${WALL} L2470 ${WALL} Z" fill="#D3C7B1" ${L(1.6)}/>`;
  for (let x = 2490; x < W; x += 60) s += `<path d="M${x} 290 L${x} ${WALL}" ${L(0.8, 0.3)}/>`;
  s += `<path d="M2470 250 L${W} 250" stroke="${C.cream}" stroke-width="7"/><path d="M2470 250 L${W} 250" ${L(1.4)}/>`;
  for (let x = 2500; x < W; x += 34) s += `<path d="M${x} 252 L${x} 290" stroke="${C.cream}" stroke-width="5"/><path d="M${x} 252 L${x} 290" ${L(0.9, 0.7)}/>`;
  s += `<path d="M2470 ${WALL} L${W} ${WALL} L${W} ${H} L2470 ${H} Z" fill="#E4DACA"/><path d="M2470 ${WALL} L${W} ${WALL}" ${L(2)}/>`;
  for (let i = 0; i < 40; i++) { const x0 = 2470 + i * 100; s += `<path d="M${x0} ${WALL} L${x0 + (x0 - 3200) * 0.3} ${H}" ${L(0.9, 0.16)}/>`; }
  [356, 388, 420].forEach((y) => { s += `<path d="M2470 ${y} L${W} ${y}" ${L(0.9, 0.16)}/>`; });
  // café awning on two poles, string lights
  s += `<path d="M2650 ${WALL} L2650 150 M3330 ${WALL} L3330 150" stroke="${C.woodDark}" stroke-width="7"/>`;
  s += `<path d="M2610 120 L3370 120 L3380 158 L2600 158 Z" fill="${C.cream}" ${L(2)}/>`;
  for (let x = 2610, k = 0; x < 3370; x += 38, k++) if (k % 2 === 0) s += `<path d="M${x} 120 L${x + 38} 120 L${x + 39} 158 L${x - 1} 158 Z" fill="${C.teal}"/>`;
  for (let x = 2600, k = 0; x < 3380; x += 39, k++) s += `<path d="M${x} 158 q19.5 16 39 0" fill="${k % 2 ? C.cream : C.teal}" ${L(1.2)}/>`;
  s += `<path d="M2610 120 L3370 120" ${L(2)}/>`;
  for (let i = 0; i < 18; i++) { const x = 2670 + i * 36; s += `<circle cx="${x}" cy="${186 + Math.sin(i / 2.8) * 6}" r="4.5" fill="#FFE9A8" ${L(1)}/>`; }
  s += `<path d="M2660 186 Q2990 206 3320 186" fill="none" ${L(1)}/>`;
  // lamp posts and a palm
  [2560, 3480].forEach((x) => { s += `<path d="M${x} ${WALL + 6} L${x} 110" stroke="${C.navy}" stroke-width="7"/><path d="M${x} 110 q0 -24 26 -24" fill="none" stroke="${C.navy}" stroke-width="6"/><path d="M${x + 16} 86 L${x + 38} 86 L${x + 34} 100 L${x + 20} 100 Z" fill="#FFE9A8" ${L(1.4)}/>`; });
  s += `<g transform="translate(3720 ${WALL + 4})"><path d="M0 0 C-6 -60 6 -130 0 -210" stroke="${C.woodDark}" stroke-width="10" fill="none"/>${[[-70, -10], [70, -6], [-50, -50], [56, -46], [0, -70]].map(([dx, dy]) => `<path d="M0 -210 Q${dx * 0.6} ${-230 + dy} ${dx} ${-190 + dy * 0.2}" stroke="${C.green}" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
  // a little sea-view bench at the end
  s += `<path d="M3540 ${WALL + 30} L3640 ${WALL + 30} M3546 ${WALL + 30} L3546 ${WALL + 50} M3634 ${WALL + 30} L3634 ${WALL + 50} M3540 ${WALL} L3640 ${WALL}" stroke="${C.wood}" stroke-width="7" stroke-linecap="round"/>`;
  return layer('e3-corniche', W, H, s);
}

const meta = {
  key: 'alexFriday', width: W, height: H, floorY: F, wallY: WALL,
  spots: {
    ...alexFlat.spots,
    wallEnd: 2430, street: 2560, cafeTable: 2860, waiter: 3020, no7Table: 3170, railing: 3560, palm: 3720, edge: 3820,
  },
};
function alexFriday(opts = {}) {
  let room = '';
  try { room = alexFlat({ t: opts.t }).layers.find((l) => l.depth === 1).svg; } catch (err) { room = ''; }
  return { ...meta, layers: [{ depth: 0.35, svg: outsideSea() }, { depth: 1, svg: room }, { depth: 1, svg: corniche() }] };
}
Object.assign(alexFriday, meta);

export const scenes = { alexFriday };

/* ================================================================ props */
// the family's high-backed salon sofa with its famous transparent nylon cover (front prop, seat height ≈ 45). Its tall
// carved back also hides the sofa drawn in ART's alexFlat background, so there is only ever one sofa.
function nylonSofa(o = {}) {
  let s = `<path d="M-156 -40 L-156 -138 Q-156 -150 -144 -152 Q-70 -176 0 -170 Q70 -176 144 -152 Q156 -150 156 -138 L156 -40 Z" fill="${C.woodDark}" ${L(2)}/>`
    + `<path d="M-136 -44 L-136 -132 Q-70 -158 0 -152 Q70 -158 136 -132 L136 -44 Z" fill="#C48F6A" ${L(1.6)}/>`
    + `<path d="M-120 -128 Q-60 -146 0 -140 Q60 -146 120 -128" fill="none" stroke="${C.mustard}" stroke-width="3"/><circle cx="0" cy="-160" r="5" fill="${C.mustard}" ${L(1)}/>`
    + `<path d="M-100 -110 l0 50 M-50 -116 l0 56 M0 -118 l0 58 M50 -116 l0 56 M100 -110 l0 50" ${L(0.9, 0.3)}/>`
    + `<path d="M-160 0 L-160 -66 Q-160 -80 -146 -80 Q-130 -80 -130 -66 L-130 0 Z M160 0 L160 -66 Q160 -80 146 -80 Q130 -80 130 -66 L130 0 Z" fill="#B57F5C" ${L(2)}/>`
    + `<path d="M-132 -46 L132 -46 L132 -6 L-132 -6 Z" fill="#D9A47E" ${L(2)}/><path d="M0 -46 L0 -6" ${L(1.2, 0.6)}/>`
    + `<path d="M-146 0 L-146 6 M146 0 L146 6" stroke="${C.woodDark}" stroke-width="6"/>`;
  if (!o.bare) {
    s += `<path d="M-164 4 L-162 -84 L-152 -86 L-152 -150 Q-70 -180 0 -174 Q70 -180 152 -150 L152 -86 L162 -84 L164 4 Z" fill="#E9F4F8" opacity=".42" ${L(1.2, 0.65)}/>`
      + `<path d="M-120 -146 L-70 -156 L-120 -40 Z M60 -150 L92 -146 L40 -40 Z M-30 -44 l18 0 l-24 34 Z" fill="#FFF" opacity=".55"/>`
      + `<path d="M-162 -20 q8 6 0 12 M162 -30 q-8 6 0 12 M-60 4 q6 -8 12 0 M70 4 q6 -8 12 0" fill="none" ${L(1, 0.5)}/>`;
  }
  return prop('nylonSofa', 330, 182, s);
}
// the nylon sheet, lifted off the sofa: he hides under it… and is perfectly visible
function nylonSheet() {
  const s = `<path d="M-74 0 C-80 -60 -66 -150 -30 -176 C-10 -190 14 -190 32 -176 C68 -150 82 -60 76 0 Q40 8 0 2 Q-40 8 -74 0 Z" fill="#E9F4F8" opacity=".34" ${L(1.4, 0.7)}/>`
    + `<path d="M-50 -150 C-60 -110 -62 -60 -58 -20 L-46 -24 C-50 -70 -46 -120 -36 -156 Z M30 -170 C46 -150 52 -130 54 -110 L46 -112 C42 -134 36 -150 24 -166 Z" fill="#FFF" opacity=".6"/>`
    + `<path d="M-74 0 q8 -10 16 0 q8 -10 16 0 M40 2 q8 -10 16 0 q8 -10 16 0 M-10 -186 q10 -6 20 0" fill="none" ${L(1, 0.5)}/>`;
  return prop('nylonSheet', 170, 194, s);
}
// the neighbours' laundry, seen through the window: a long purple coat (!), two round black socks, a towel, a shirt
function laundryLine(o = {}) {
  const coat = o.turned
    ? `<path d="M-30 -112 L10 -112 L18 -40 L-38 -40 Z" fill="${C.purple}" ${L(1.4)}/><path d="M-10 -112 L-10 -40" stroke="${C.purpleDark}" stroke-width="2"/>`
    : `<path d="M-34 -112 L14 -112 L26 -20 L-46 -20 Z" fill="${C.purple}" ${L(1.4)}/><path d="M-10 -112 L-12 -20 M-34 -112 L-22 -96 L-10 -112 L2 -96 L14 -112" fill="none" stroke="${C.purpleDark}" stroke-width="2"/><path d="M-40 -100 L-56 -60 M20 -100 L36 -60" stroke="${C.purple}" stroke-width="9" stroke-linecap="round"/>`;
  const s = `<path d="M-104 -132 Q0 -112 104 -132" fill="none" ${L(1.4)}/>`
    + `<path d="M-90 -128 L-56 -125 L-58 -80 L-92 -82 Z" fill="${C.teal}" ${L(1.2)}/><path d="M-88 -92 L-60 -90" stroke="${C.cream}" stroke-width="3"/>`
    + `<path d="M-10 -124 l0 -8" ${L(1.4)}/><path d="M-26 -114 Q-10 -128 6 -114" fill="none" ${L(1.6)}/>` + coat
    + `<g><circle cx="44" cy="-108" r="11" fill="${C.ink}"/><circle cx="70" cy="-110" r="11" fill="${C.ink}"/><path d="M55 -110 l4 0" ${L(2)}/><path d="M44 -121 l0 -4 M70 -123 l0 -4" stroke="${C.wood}" stroke-width="3"/></g>`
    + `<path d="M84 -130 L104 -131 L106 -96 L82 -96 Z" fill="#FFF" ${L(1.2)}/>`;
  return prop('laundryLine', 210, 140, s);
}
// Tante Soad's candidate card: gold, a heart and a big number. No faces, no names.
function candidateCard(o = {}) {
  const n = String(o.n ?? o.variant ?? 1);
  const s = `<rect x="-22" y="-62" width="44" height="62" rx="4" fill="${C.mustard}" ${L(1.6)}/><rect x="-17" y="-57" width="34" height="52" rx="2" fill="#FFF3C4" ${L(0.8, 0.5)}/>`
    + heart(0, -44, 0.8) + num(0, -14, n, n.length > 1 ? 18 : 22)
    + (o.circle || n === '34' ? `<ellipse cx="0" cy="-21" rx="15" ry="12" fill="none" stroke="${C.red}" stroke-width="2.6"/>` : '')
    + (o.yes ? `<g transform="rotate(-14 0 -30)"><rect x="-20" y="-38" width="40" height="16" rx="3" fill="none" stroke="${C.red}" stroke-width="2.6"/><path d="M-12 -30 l6 5 l12 -11" fill="none" stroke="${C.red}" stroke-width="3" stroke-linecap="round"/></g>` : '')
    + (o.note ? `<path d="M6 -62 L22 -62 L22 -46 L6 -46 Z" fill="#CFE6EE" ${L(0.9)}/><path d="M10 -54 l3 3 l6 -6" fill="none" stroke="${C.teal}" stroke-width="2"/>` : '');
  return prop('candidateCard', 46, 64, s);
}
// a basket of rolled towels (the raw material of a decoy)
function towelBasket() {
  const rolls = [[-18, -40, C.cream], [4, -44, C.teal], [24, -38, C.mustard], [-6, -54, '#FFF'], [16, -56, C.cream]];
  const s = rolls.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}" ${L(1.2)}/><path d="M${x - 5} ${y} a5 5 0 1 0 5 -5" fill="none" ${L(0.8, 0.6)}/>`).join('')
    + `<path d="M-34 -36 L34 -36 L28 0 L-28 0 Z" fill="#C9A26E" ${L(1.6)}/><path d="M-32 -24 L32 -24 M-30 -12 L30 -12 M-16 -36 L-14 0 M0 -36 L0 0 M16 -36 L14 0" ${L(0.9, 0.5)}/>`;
  return prop('towelBasket', 70, 68, s);
}
// the decoy: his red horned hoodie, hood up, stuffed with towels, sitting on a chair. variant: towel | smile | shades
function decoy(o = {}) {
  const v = o.variant || 'towel';
  let face = `<ellipse cx="0" cy="-122" rx="20" ry="22" fill="${C.cream}" ${L(1.4)}/><path d="M-12 -128 a10 10 0 1 0 12 -8 M-4 -114 q8 4 14 -4" fill="none" ${L(0.9, 0.5)}/>`;
  if (v === 'smile') face += `<circle cx="-7" cy="-126" r="2.4" fill="${C.ink}"/><circle cx="7" cy="-126" r="2.4" fill="${C.ink}"/><path d="M-9 -115 q9 8 18 0" fill="none" ${L(1.8)}/>`;
  if (v === 'shades') face += `<path d="M-17 -130 L-2 -130 L-4 -120 L-15 -120 Z M2 -130 L17 -130 L15 -120 L4 -120 Z" fill="${C.ink}"/><path d="M-2 -127 L2 -127" ${L(1.6)}/>`;
  const s = `<path d="M-26 -60 L-30 -2 L-18 -2 L-14 -50 Z M26 -60 L30 -2 L18 -2 L14 -50 Z" fill="${C.cream}" ${L(1.4)}/>`
    + `<path d="M-30 -4 l-6 4 l14 0 Z M30 -4 l6 4 l-14 0 Z" fill="${C.ink}"/>`
    + `<path d="M-30 -96 Q-34 -64 -32 -46 L32 -46 Q34 -64 30 -96 Q0 -106 -30 -96 Z" fill="${C.red}" ${L(1.8)}/>`
    + `<path d="M-30 -94 L-44 -60 L-36 -44 M30 -94 L44 -60 L36 -44" fill="none" stroke="${C.red}" stroke-width="11" stroke-linecap="round"/><path d="M-30 -94 L-44 -60 L-36 -44 M30 -94 L44 -60 L36 -44" fill="none" ${L(1.2, 0.6)}/>`
    + `<path d="M-6 -90 L-7 -70 M6 -90 L7 -70" stroke="${C.cream}" stroke-width="2.2" stroke-linecap="round"/>`
    + `<path d="M-30 -110 C-34 -150 34 -150 30 -110 C26 -96 -26 -96 -30 -110 Z" fill="${C.red}" ${L(1.8)}/>` + face
    + horns(-16, -142, 16, -142, 0.8, 18);
  return prop('decoy', 96, 152, s);
}
// a closed purple umbrella (Ex-purple: the café's false alarm)
function umbrella() {
  const s = `<path d="M0 -104 L0 -4" ${L(2)}/><path d="M0 -104 C-12 -80 -14 -40 -4 -14 L4 -14 C14 -40 12 -80 0 -104 Z" fill="${C.purple}" ${L(1.6)}/><path d="M0 -100 C-4 -70 -4 -40 -2 -16" stroke="${C.purpleDark}" stroke-width="2" fill="none"/><path d="M0 -104 l0 -8 M0 -4 q0 6 6 6 q6 0 6 -6" fill="none" ${L(2)}/>`;
  return prop('umbrella', 40, 116, s);
}
// lunch on the table: when full, ART's alexFlat background plates show (nothing is drawn here); when empty, the
// plates stand licked clean, tilted up, covering the food (the Shadow was here). Offsets match ART's plates.
function dishes(o = {}) {
  let s = `<rect x="-150" y="-40" width="300" height="40" fill="transparent"/>`;
  if (o.empty) {
    [-120, -50, 30, 100].forEach((x) => {
      s += `<ellipse cx="${x}" cy="-19" rx="30" ry="15" fill="#FFF" ${L(1.4)}/><ellipse cx="${x}" cy="-19" rx="19" ry="8" fill="none" ${L(0.9, 0.4)}/>`
        + `<path d="M${x + 12} -28 l6 -4 M${x + 16} -22 l7 0" ${L(1.2, 0.6)}/><circle cx="${x - 22}" cy="-3" r="1.6" fill="${C.green}"/><circle cx="${x + 20}" cy="-2" r="1.4" fill="#C26A3A"/>`;
    });
  }
  return prop('dishes', 320, 44, s);
}
// one plate of mahshi (icons, emotes)
function plate() {
  const s = `<ellipse cx="0" cy="-8" rx="28" ry="8" fill="#FFF" ${L(1.6)}/>` + [-14, -4, 6, 16].map((d, i) => `<rect x="${d - 5}" y="${-24 - (i % 2) * 4}" width="10" height="15" rx="4" fill="${C.green}" ${L(1.1)}/>`).join('');
  return prop('plate', 60, 36, s);
}
// six candidate cards in a fan, each stamped with a tick: the six yeses
function cardFan(o = {}) {
  let s = '';
  for (let i = 0; i < 6; i++) {
    const a = -30 + i * 12;
    s += `<g transform="rotate(${a} 0 0)"><rect x="-14" y="-74" width="28" height="40" rx="3" fill="${C.mustard}" ${L(1.3)}/><rect x="-10" y="-70" width="20" height="32" rx="2" fill="#FFF3C4"/>${heart(0, -62, 0.45)}${num(0, -42, String(i + 1), 13)}`
      + (o.yes !== false ? `<path d="M-8 -54 l5 4 l10 -10" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-linecap="round"/>` : '') + '</g>';
  }
  return prop('cardFan', 120, 84, s);
}
// the family photo: Mama, Tante Soad, the uncle, the little cousin… and him, hugging a towel in a hoodie
function familyPhoto(o = {}) {
  const person = (x, body, head, extra = '') => `<path d="M${x - 16} 0 Q${x - 16} -40 ${x} -42 Q${x + 16} -40 ${x + 16} 0 Z" fill="${body}" ${L(1.2)}/><circle cx="${x}" cy="-52" r="11" fill="${head}" ${L(1.2)}/>${extra}`;
  const hero = `<path d="M-18 0 Q-18 -38 0 -40 Q18 -38 18 0 Z" fill="${C.cream}" ${L(1.2)}/><circle cx="0" cy="-51" r="11" fill="${C.skin}" ${L(1.2)}/><path d="M-11 -54 q11 -14 22 0 q-4 -10 -11 -10 q-7 0 -11 10 Z" fill="#2A1E18"/><path d="M-8 -46 q8 8 16 0" fill="#2A1E18"/>`
    + `<g transform="translate(14 -14)"><path d="M-14 12 Q-16 -14 0 -16 Q16 -14 14 12 Z" fill="${C.red}" ${L(1.2)}/><ellipse cx="0" cy="-22" rx="9" ry="10" fill="${C.cream}" ${L(1)}/>${horns(-6, -30, 6, -30, 0.4, 18)}</g><path d="M-14 -24 Q4 -14 26 -12" fill="none" stroke="${C.skin}" stroke-width="5" stroke-linecap="round"/>`;
  const inner = person(-62, '#7FA89A', C.skin, `<path d="M-74 -54 C-76 -70 -48 -70 -50 -54 C-50 -44 -74 -44 -74 -54 Z" fill="${C.cream}" opacity=".9"/>`)
    + person(-30, '#C9B79A', '#E8B996', `<path d="M-41 -58 q11 -12 22 0 Z" fill="#7A6A58"/>`)
    + hero
    + person(40, C.teal, '#DDAA80', `<path d="M26 -52 C20 -76 60 -76 54 -52 C50 -62 30 -62 26 -52 Z" fill="#2A1E18"/>`)
    + `<path d="M58 0 Q58 -22 68 -24 Q78 -22 78 0 Z" fill="${C.teal}" ${L(1)}/><circle cx="68" cy="-31" r="8" fill="#8D5B3E" ${L(1)}/>`;
  const s = `<rect x="-98" y="-148" width="196" height="148" rx="4" fill="${C.wood}" ${L(2)}/><rect x="-88" y="-138" width="176" height="128" fill="#FFF3DD" ${L(1)}/>`
    + `<rect x="-88" y="-60" width="176" height="50" fill="#EAD9BD"/><g transform="translate(0 -14)">${inner}</g>`
    + (o.flash ? `<circle cx="70" cy="-120" r="12" fill="#FFF" opacity=".8"/>` : '');
  return prop('familyPhoto', 200, 150, s);
}

// close-up of the photo: him (no hoodie, cream tee) hugging the towel twin in his red horned hoodie
function photoZoom() {
  const s = `<rect x="-50" y="-100" width="100" height="100" fill="#FFF3DD" ${L(1.4)}/><rect x="-50" y="-40" width="100" height="40" fill="#EAD9BD"/>`
    + `<g transform="translate(-14 0) scale(1.5)"><path d="M-18 0 Q-18 -38 0 -40 Q18 -38 18 0 Z" fill="${C.cream}" ${L(1.2)}/><circle cx="0" cy="-51" r="11" fill="${C.skin}" ${L(1.2)}/><path d="M-11 -54 q11 -14 22 0 q-4 -10 -11 -10 q-7 0 -11 10 Z" fill="#2A1E18"/><path d="M-8 -46 q8 8 16 0" fill="#2A1E18"/><path d="M-5 -53 l0 2 M5 -53 l0 2" ${L(1.4)}/></g>`
    + `<g transform="translate(16 -12) scale(1.5)"><path d="M-14 12 Q-16 -14 0 -16 Q16 -14 14 12 Z" fill="${C.red}" ${L(1.2)}/><ellipse cx="0" cy="-22" rx="9" ry="10" fill="${C.cream}" ${L(1)}/><path d="M-4 -24 a4 4 0 1 0 5 -3" fill="none" ${L(0.7, 0.5)}/>${horns(-6, -30, 6, -30, 0.4, 18)}</g>`
    + `<path d="M-34 -40 Q-6 -22 30 -22" fill="none" stroke="${C.skin}" stroke-width="7" stroke-linecap="round"/><path d="M-34 -40 Q-6 -22 30 -22" fill="none" ${L(1, 0.5)}/>`;
  return prop('photoZoom', 100, 100, s);
}

export const props = { nylonSofa, nylonSheet, laundryLine, candidateCard, towelBasket, decoy, umbrella, dishes, plate, cardFan, familyPhoto, photoZoom };
