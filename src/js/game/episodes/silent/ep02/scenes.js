// The Cute Devil — Episode 2 "Small Change": pack art. Owner: this episode pack.
// One new scene (his rented room in Valladolid at 2 a.m.) and the small props only this episode needs,
// drawn with ART's helpers and palette (ink lines, cream paper, flat colours; red only for the hero's things,
// purple only in the Ex false-alarm frame). No words are drawn unless passed in through opts.
import { C, svgRoot, esc, logoHead } from '../../../art/util.js';

const FONT = 'Inter, system-ui, sans-serif';
const L = (w = 1.6, o = 1) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o < 1 ? ` stroke-opacity="${o}"` : ''}`;
const layer = (key, w, h, body, defs = '') => svgRoot({ cls: `g-scene-layer g-scene-layer--${key}`, vb: [0, 0, w, h], body, defs }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
/** a prop: viewBox in scene units, base at the bottom centre */
const prop = (key, w, h, body, defs = '') => svgRoot({ cls: `g-prop g-prop--${key}`, vb: [-w / 2, -h, w, h], body, defs });
const txt = (x, y, s, size, col = C.ink, weight = 900) => (s ? `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${col}" text-anchor="middle">${esc(s)}</text>` : '');

/* ============================================================== scene: valladolidRoom (2 a.m.) */
const W = 2200; const H = 450; const F = 390; const WALL = 330;
function roomBack(opts = {}) {
  let s = `<path d="M0 0 L${W} 0 L${W} ${WALL} L0 ${WALL} Z M700 90 L700 250 L900 250 L900 90 Z" fill="#D9D0C0" fill-rule="evenodd"/>`;
  // old plaster with a faint stone course near the floor
  for (let y = 260, k = 0; y < WALL; y += 24, k++) { s += `<path d="M0 ${y} L${W} ${y}" ${L(1, 0.14)}/>`; for (let x = (k % 2) * 50; x < W; x += 100) s += `<path d="M${x} ${y} L${x} ${y + 24}" ${L(1, 0.12)}/>`; }
  s += `<path d="M0 0 L${W} 0 L${W} 26 L0 26 Z" fill="#C8BFAE"/><path d="M0 26 L${W} 26" ${L(1.6)}/>`;
  // door (left)
  s += `<path d="M40 330 L40 110 L170 110 L170 330" fill="#8A6240" ${L(3)}/><rect x="54" y="124" width="102" height="206" fill="#A47A55" ${L(2)}/><circle cx="146" cy="230" r="5" fill="${C.mustard}"/>`;
  // coat hook with the red hoodie's twin? no: a plain scarf and a backpack
  s += `<path d="M210 140 l0 14 M250 140 l0 14" ${L(2.4)}/><path d="M196 154 q14 70 4 120 l22 0 q6 -60 -4 -120 z" fill="${C.teal}" ${L(1.6)}/><path d="M236 154 q-6 40 0 80 l34 0 q8 -40 0 -80 z" fill="${C.olive}" ${L(1.6)}/>`;
  // bed (left of the window): headboard, mattress, blanket, pillow
  s += `<g transform="translate(430 ${WALL})"><rect x="-170" y="-150" width="16" height="150" fill="${C.woodDark}" ${L(2)}/><rect x="-170" y="-150" width="60" height="16" fill="${C.woodDark}" ${L(1.6)}/>`
    + `<rect x="-160" y="-70" width="320" height="56" rx="8" fill="#F1ECE1" ${L(2)}/><path d="M-90 -76 Q20 -96 160 -74 L160 -18 L-90 -18 Z" fill="#6E86A6" ${L(2)}/><path d="M-60 -60 l200 6 M-40 -40 l190 4" stroke="#FFF" stroke-width="2" opacity=".4"/>`
    + `<ellipse cx="-122" cy="-80" rx="34" ry="16" fill="#FFF" ${L(2)}/><path d="M-160 -14 L-160 0 M160 -14 L160 0" ${L(3)}/></g>`;
  // window frame (night outside), radiator under it
  s += `<path d="M700 90 L700 250 L900 250 L900 90 Z" fill="none" stroke="${C.cream}" stroke-width="8"/><path d="M800 90 L800 250 M700 170 L900 170" ${L(2.4)}/><path d="M692 250 L908 250 L912 260 L688 260 Z" fill="${C.cream}" ${L(1.4)}/>`
    + `<path d="M690 86 Q680 170 696 252 L712 252 Q700 170 712 86 Z M910 86 Q920 170 904 252 L888 252 Q900 170 888 86 Z" fill="#B7A27E" ${L(1.4)}/><path d="M680 84 L920 84" ${L(3)}/>`;
  s += `<g transform="translate(800 ${WALL - 10})">${Array.from({ length: 8 }, (_, i) => `<rect x="${-84 + i * 21}" y="-46" width="16" height="46" rx="6" fill="#E6E1D8" ${L(1.4)}/>`).join('')}</g>`;
  // the desk area (props go here): a cork board with pinned notes and a small framed photo spot
  s += `<rect x="1060" y="96" width="240" height="120" fill="#C9A273" ${L(2.4)}/>${[[1090, 116, '#FFF4C2'], [1150, 126, '#DDEBF2'], [1230, 112, '#FFF4C2'], [1110, 166, '#F4E3E3'], [1200, 160, '#DDEBF2']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="44" height="34" fill="${c}" ${L(1.2)} transform="rotate(${(x % 7) - 3} ${x} ${y})"/><circle cx="${x + 22}" cy="${y + 4}" r="3.5" fill="${C.red}"/>`).join('')}<path d="M1100 186 l20 -10 l20 10 l20 -10" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".5"/>`;
  // shelf for GLITCH's speaker (right of the desk)
  s += `<path d="M1420 236 L1540 236 L1540 246 L1420 246 Z" fill="${C.wood}" ${L(1.6)}/><path d="M1432 246 l8 14 M1528 246 l-8 14" ${L(1.6)}/>`
    + `<rect x="1436" y="200" width="14" height="36" fill="${C.navy}" ${L(1.2)}/><rect x="1452" y="206" width="12" height="30" fill="${C.olive}" ${L(1.2)}/><rect x="1466" y="196" width="16" height="40" fill="#B0573E" ${L(1.2)}/>`;
  // kitchenette (right): counter, two cupboards, a tiny fridge
  s += `<g transform="translate(1800 ${WALL})"><rect x="-170" y="-92" width="300" height="92" fill="#E8E2D6" ${L(2)}/><rect x="-176" y="-100" width="312" height="10" fill="${C.greyLight}" ${L(1.6)}/><path d="M-20 -92 L-20 0 M-170 -46 L130 -46" ${L(1.2, 0.5)}/><circle cx="-34" cy="-70" r="3" fill="${C.ink}"/><circle cx="-6" cy="-70" r="3" fill="${C.ink}"/>`
    + `<rect x="-160" y="-250" width="130" height="80" fill="#E8E2D6" ${L(2)}/><rect x="-10" y="-250" width="130" height="80" fill="#E8E2D6" ${L(2)}/><path d="M-95 -250 L-95 -170 M55 -250 L55 -170" ${L(1.2, 0.5)}/>`
    + `<rect x="150" y="-150" width="80" height="150" rx="6" fill="#F4F2EC" ${L(2)}/><path d="M150 -104 L230 -104 M162 -140 l0 20 M162 -94 l0 24" ${L(1.6)}/></g>`;
  // bookshelf (far right)
  s += `<g transform="translate(2100 ${WALL})"><rect x="-60" y="-220" width="120" height="220" fill="${C.woodDark}" ${L(2)}/>${[-170, -110, -50].map((y) => `<path d="M-56 ${y} L56 ${y}" ${L(2)}/>`).join('')}${Array.from({ length: 12 }, (_, i) => { const row = Math.floor(i / 4); const x = -52 + (i % 4) * 26; const hh = 40 + ((i * 7) % 14); return `<rect x="${x}" y="${-170 + row * 60 - hh + 56}" width="20" height="${hh}" fill="${[C.teal, C.mustard, C.navy, '#B0573E', C.olive][i % 5]}" ${L(1)}/>`; }).join('')}</g>`;
  // skirting + floor (old wooden planks)
  s += `<path d="M0 ${WALL - 8} L${W} ${WALL - 8} L${W} ${WALL} L0 ${WALL} Z" fill="${C.cream}" ${L(1.2)}/>`;
  s += `<path d="M0 ${WALL} L${W} ${WALL} L${W} ${H} L0 ${H} Z" fill="#A58260"/><path d="M0 ${WALL} L${W} ${WALL}" ${L(2)}/>`;
  [348, 370, 396, 426].forEach((y, i) => { s += `<path d="M0 ${y} L${W} ${y}" ${L(1, 0.22)}/>`; for (let x = (i * 70) % 160; x < W; x += 160) s += `<path d="M${x} ${y} L${x} ${[370, 396, 426, 450][i]}" ${L(1, 0.18)}/>`; });
  // a small rug in front of the desk
  s += `<path d="M980 384 L1380 384 L1420 430 L940 430 Z" fill="#8E3B46" opacity=".55" ${L(1.4)}/><path d="M1000 392 L1360 392 L1392 424 L968 424 Z" fill="none" stroke="${C.cream}" stroke-width="2" stroke-dasharray="10 6" opacity=".7"/>`;
  // night vignette
  const defs = `<radialGradient id="e2room-vig" cx="50%" cy="55%" r="75%"><stop offset=".5" stop-color="#0D1630" stop-opacity="0"/><stop offset="1" stop-color="#0D1630" stop-opacity=".35"/></radialGradient>`;
  s += `<rect width="${W}" height="${H}" fill="url(#e2room-vig)"/>`;
  void opts;
  return layer('valladolidRoom', W, H, s, defs);
}
function roomOutside() {
  const defs = `<linearGradient id="e2out-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1630"/><stop offset="1" stop-color="#2D3E6B"/></linearGradient>`;
  let s = `<rect width="${W}" height="${H}" fill="url(#e2out-s)"/>`;
  s += Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 137) % W}" cy="${12 + ((i * 61) % 120)}" r="${i % 4 ? 1 : 1.8}" fill="${C.cream}" opacity=".7"/>`).join('');
  s += `<path d="M${W * 0.4} 60 A22 22 0 1 0 ${W * 0.4 + 22} 98 A16 16 0 0 1 ${W * 0.4} 60 Z" fill="${C.cream}"/>`;
  // snowy Castilian roofs, one lit window across the street, a generic bell-tower silhouette
  for (let i = 0; i < W / 90; i++) {
    const x = i * 90 + ((i * 37) % 30); const w = 60 + ((i * 53) % 50); const h = 30 + ((i * 29) % 60);
    s += `<rect x="${x}" y="${230 - h}" width="${w}" height="${h + 40}" fill="${['#2A3557', '#323E63', '#26304F'][i % 3]}" ${L(1, 0.4)}/><path d="M${x - 4} ${230 - h} L${x + w + 4} ${230 - h}" stroke="#EEF3F7" stroke-width="5"/>`;
    if (i % 5 === 2) s += `<rect x="${x + 14}" y="${244 - h}" width="12" height="14" fill="#FFE9A8" opacity=".85"/>`;
  }
  s += `<path d="M${W * 0.37} 230 L${W * 0.37} 130 L${W * 0.37 + 18} 108 L${W * 0.37 + 36} 130 L${W * 0.37 + 36} 230 Z" fill="#26304F" ${L(1, 0.5)}/><path d="M${W * 0.37 - 2} 130 L${W * 0.37 + 18} 106 L${W * 0.37 + 38} 130" fill="none" stroke="#EEF3F7" stroke-width="4"/>`;
  s += `<rect y="230" width="${W}" height="${H - 230}" fill="#1B2440"/>`;
  s += Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 89) % W}" cy="${40 + ((i * 53) % 190)}" r="2.2" fill="#FFF" opacity=".8"/>`).join('');
  return layer('valladolidRoom-out', W, H, s, defs);
}
const roomMeta = {
  key: 'valladolidRoom', width: W, height: H, floorY: F, wallY: WALL,
  spots: { door: 105, coatHook: 230, bed: 430, window: 800, radiator: 800, desk: 1180, laptop: 1150, phoneStand: 1240, corkBoard: 1180, speaker: { x: 1480, bottomY: 236 }, kitchen: 1760, kettle: 1700, fridge: 1990, bookshelf: 2100 },
};
function valladolidRoom(opts = {}) { return { ...roomMeta, layers: [{ depth: 0.3, svg: roomOutside() }, { depth: 1, svg: roomBack(opts) }] }; }
Object.assign(valladolidRoom, roomMeta);

export const scenes = { valladolidRoom };

/* ============================================================== props */
// ice crown: the Secret spray froze in the Castilian cold and landed on his hair
function e2IceCrown() {
  const spikes = [-26, -13, 0, 13, 26].map((x, i) => `<path d="M${x - 7} -6 L${x} ${-26 - (i % 2 ? 0 : 8)} L${x + 7} -6 Z" fill="#E8FAFC" ${L(1.6)}/>`).join('');
  return prop('e2IceCrown', 70, 40, `<path d="M-32 -2 Q0 -12 32 -2 L30 -10 Q0 -20 -30 -10 Z" fill="#CFEFF5" ${L(1.6)}/>${spikes}<path d="M-18 -16 l4 -6 M6 -20 l3 -5" stroke="#FFF" stroke-width="2"/><path d="M-30 -2 l0 6 M-10 -6 l0 8 M14 -6 l0 5 M30 -2 l0 7" stroke="#9ED8E4" stroke-width="2" stroke-linecap="round"/>`);
}
// the old power strip on the floor: every student's charger is in it (state "off" = dead)
function e2PowerStrip(opts = {}) {
  const on = opts.off ? '#4A4F5A' : '#47C26B';
  const cables = [-36, -12, 12, 36].map((x, i) => `<path d="M${x} -12 C${x + 6} -40 ${x - 20 + i * 12} -60 ${x - 40 + i * 30} -${70 + (i % 2) * 12}" fill="none" stroke="${C.ink}" stroke-width="3"/>`).join('');
  const yank = opts.yanked ? `<path d="M50 -12 C70 -24 90 -6 104 -14" fill="none" stroke="${C.ink}" stroke-width="3"/><rect x="100" y="-22" width="12" height="12" rx="2" fill="${C.greyLight}" ${L(1.4)}/>` : `<path d="M48 -12 C54 -40 70 -60 90 -76" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
  return prop('e2PowerStrip', 120, 80, `${cables}${yank}<rect x="-56" y="-14" width="112" height="14" rx="4" fill="${C.greyLight}" ${L(1.8)}/>${[-36, -12, 12, 36].map((x) => `<rect x="${x - 6}" y="-12" width="12" height="9" rx="2" fill="#FFF" ${L(1)}/>`).join('')}<circle cx="48" cy="-7" r="3.5" fill="${on}" ${L(1)}/>`);
}
// the cold radiator under the window of the lecture hall
function e2Radiator() {
  return prop('e2Radiator', 150, 62, `${Array.from({ length: 7 }, (_, i) => `<rect x="${-70 + i * 20}" y="-58" width="16" height="54" rx="6" fill="#E6E1D8" ${L(1.6)}/>`).join('')}<path d="M-72 -10 L72 -10" ${L(1.6)}/><path d="M-60 -2 l0 2 M60 -2 l0 2" ${L(3)}/><path d="M-40 -66 q4 -8 0 -14 M0 -66 q4 -8 0 -14 M40 -66 q4 -8 0 -14" fill="none" stroke="#9ED8E4" stroke-width="2.4" stroke-linecap="round" opacity=".9"/>`);
}
// the staff badge reader at the hall door (the photo with horns from Episode 1 lives on his badge)
function e2BadgeReader(opts = {}) {
  const led = opts.state === 'ok' ? '#47C26B' : opts.state === 'denied' ? C.red : C.mustard;
  return prop('e2BadgeReader', 34, 150, `<path d="M0 0 L0 -96" stroke="${C.steel}" stroke-width="6"/><path d="M0 0 L0 -96" ${L(1.4)} fill="none"/><rect x="-16" y="-150" width="32" height="54" rx="5" fill="${C.greyDark}" ${L(2)}/><rect x="-10" y="-140" width="20" height="16" rx="2" fill="#1E2738"/><circle cx="0" cy="-110" r="5" fill="${led}" ${L(1)}/><path d="M-12 4 L12 4" ${L(3)}/>`);
}
// a digital clock (digits only, no words)
function e2Clock(opts = {}) {
  const tm = String(opts.time ?? '02:00');
  return prop('e2Clock', 46, 24, `<rect x="-22" y="-23" width="44" height="22" rx="4" fill="${C.ink}" ${L(1.4)}/>${txt(0, -7, tm, 13, '#FF6B81', 800)}<path d="M-16 -1 l0 1 M16 -1 l0 1" ${L(2)}/>`);
}
// the biscuit (one. then none.)
function e2Biscuit(opts = {}) {
  const bite = opts.bitten ? `<circle cx="9" cy="-14" r="6" fill="#FFF4E6" opacity="0"/>` : '';
  const shape = opts.bitten ? 'M-10 -2 A10 10 0 1 1 6 -18 A5 5 0 0 0 9 -9 A5 5 0 0 0 10 -4 A10 10 0 0 1 -10 -2 Z' : 'M0 -1 A10 10 0 1 0 0 -21 A10 10 0 1 0 0 -1 Z';
  return prop('e2Biscuit', 22, 22, `<path d="${shape}" fill="#D9A45A" ${L(1.4)}/><circle cx="-4" cy="-13" r="1.4" fill="${C.woodDark}"/><circle cx="3" cy="-8" r="1.4" fill="${C.woodDark}"/><circle cx="-2" cy="-6" r="1.2" fill="${C.woodDark}"/>${bite}`);
}
// the biscuit tin on the kitchen counter
function e2Tin() {
  return prop('e2Tin', 34, 26, `<rect x="-16" y="-22" width="32" height="22" rx="3" fill="${C.navy}" ${L(1.6)}/><rect x="-17" y="-26" width="34" height="6" rx="2" fill="${C.teal}" ${L(1.4)}/><circle cx="0" cy="-11" r="5" fill="${C.mustard}"/>`);
}
// the kettle
function e2Kettle(opts = {}) {
  const steam = opts.on ? `<path d="M10 -44 q6 -8 0 -16 q-6 -8 0 -16 M18 -40 q5 -6 0 -12" fill="none" stroke="#FFF" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>` : '';
  return prop('e2Kettle', 44, 70, `${steam}<path d="M-14 -2 L-16 -26 Q-14 -36 0 -36 Q14 -36 16 -26 L14 -2 Z" fill="${C.greyLight}" ${L(1.8)}/><path d="M14 -26 L24 -32 L22 -24 L15 -18" fill="${C.greyLight}" ${L(1.6)}/><path d="M-12 -30 Q-24 -24 -14 -10" fill="none" ${L(2.4)}/><path d="M-5 -38 L5 -38" ${L(3)}/><rect x="-18" y="-3" width="36" height="4" rx="2" fill="${C.greyDark}"/>`);
}
// a small framed photo of Fitna (she stayed in Málaga with Lucía's café downstairs)
function e2Frame() {
  return prop('e2Frame', 26, 30, `<rect x="-12" y="-28" width="24" height="26" fill="${C.wood}" ${L(1.6)}/><rect x="-8" y="-24" width="16" height="18" fill="#F3E6CF"/><path d="M-6 -6 Q-6 -16 0 -16 Q6 -16 6 -6 Z" fill="${C.ink}"/><path d="M-5 -15 l1 -5 l3 3 M5 -15 l-1 -5 l-3 3" fill="${C.ink}"/><circle cx="-2" cy="-12" r=".9" fill="${C.mustard}"/><circle cx="2" cy="-12" r=".9" fill="${C.mustard}"/><path d="M-6 -2 L6 -2 L4 0 L-4 0 Z" fill="${C.woodDark}"/>`);
}
// one earbud (a tiny red horn on it): opts.side l|r just mirrors it
function e2Earbud() {
  return prop('e2Earbud', 14, 16, `<path d="M-4 -2 L-4 -9 Q-6 -15 0 -15 Q6 -15 4 -9 L4 -2 Z" fill="#FFF" ${L(1.3)}/><path transform="translate(-1 -14) scale(.18)" d="M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z" fill="${C.red}"/>`);
}

// the hero asleep under the blanket: a hump, two tiny horns of the hood, one red sock and one cream sock sticking out
function e2Lump(opts = {}) {
  if (opts.flat) return prop('e2Lump', 230, 70, `<path d="M-110 0 Q-100 -16 -50 -18 Q0 -24 40 -18 Q90 -16 104 0 Z" fill="#6E86A6" ${L(2)}/><path d="M-90 -6 Q0 -16 90 -6" fill="none" stroke="#FFF" stroke-width="2" opacity=".4"/>`);
  return prop('e2Lump', 230, 70, `<path d="M-110 0 Q-100 -40 -50 -46 Q0 -64 40 -44 Q90 -40 104 0 Z" fill="#6E86A6" ${L(2)}/><path d="M-70 -30 Q0 -44 70 -28" fill="none" stroke="#FFF" stroke-width="2" opacity=".4"/>`
    + `<path transform="translate(-30 -54) rotate(-18) scale(.5)" d="M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z" fill="${C.red}" ${L(2.4)}/><path transform="translate(-10 -58) rotate(18) scale(-.5 .5)" d="M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z" fill="${C.red}" ${L(2.4)}/>`
    + `<path d="M100 -8 L118 -10 Q126 -6 120 0 L100 0 Z" fill="${C.red}" ${L(1.6)}/><path d="M98 -20 L114 -24 Q122 -20 116 -14 L98 -12 Z" fill="${C.cream}" ${L(1.6)}/>`
    + `<path d="M-100 -50 l6 -10 l6 10 M-86 -58 l6 -10 l6 10" fill="none" stroke="${C.ink}" stroke-width="1.6" opacity=".55"/>`);
}

// Mr Rashid's incense burner (a generic carved burner with smoke; no brand, no text)
function e2Incense() {
  return prop('e2Incense', 40, 70, `<path d="M-4 -40 q-8 -8 0 -16 q8 -8 0 -16 M6 -38 q6 -6 0 -12" fill="none" stroke="${C.grey}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M-12 -40 L12 -40 L8 -30 L-8 -30 Z" fill="${C.mustard}" ${L(1.6)}/><path d="M-10 -30 L10 -30 L14 -14 L-14 -14 Z" fill="${C.woodDark}" ${L(1.6)}/><path d="M-6 -24 l4 4 l4 -4 l4 4" fill="none" stroke="${C.mustard}" stroke-width="1.4"/><path d="M-6 -14 L6 -14 L4 -6 L-4 -6 Z" fill="${C.woodDark}" ${L(1.4)}/><path d="M-14 -6 L14 -6 L12 0 L-12 0 Z" fill="${C.wood}" ${L(1.6)}/><circle cx="0" cy="-41" r="2.2" fill="${C.red}" opacity=".7"/>`);
}

/* ---- close-up panel art (raw SVG strings used as { svg } in panel cells) */
const panelSvg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`;
/** the client's logo on the laptop: s = scale of the mark (1 = original) */
export const logoCard = (s = 1, nudge = 0) => panelSvg(120, 90, `<rect x="2" y="2" width="116" height="86" rx="6" fill="#FFF" ${L(2.4)}/><path d="M2 16 L118 16" ${L(1.6)}/><circle cx="10" cy="9" r="2.4" fill="${C.red}"/><circle cx="18" cy="9" r="2.4" fill="${C.mustard}"/><circle cx="26" cy="9" r="2.4" fill="${C.green}"/><g transform="translate(${60 + nudge} 54) scale(${s})"><path d="M-22 14 L0 -22 L22 14 Z" fill="${C.teal}" ${L(2)}/><circle cx="0" cy="2" r="7" fill="${C.mustard}" ${L(1.6)}/></g>`);
/** Mr Rashid's "small" pinch: gap = space between finger and thumb */
export const pinch = (gap = 30) => panelSvg(120, 90, `<path d="M20 86 Q24 56 46 48 L70 44" fill="#FFF" ${L(2.4)}/><path d="M40 56 Q60 ${46 - gap / 2} 92 ${44 - gap / 2}" fill="none" ${L(6)}/><path d="M40 56 Q60 ${46 - gap / 2} 92 ${44 - gap / 2}" fill="none" stroke="#C99872" stroke-width="3.4" stroke-linecap="round"/><path d="M42 62 Q62 ${62 + gap / 4} 90 ${50 + gap / 2}" fill="none" ${L(6)}/><path d="M42 62 Q62 ${62 + gap / 4} 90 ${50 + gap / 2}" fill="none" stroke="#C99872" stroke-width="3.4" stroke-linecap="round"/><path d="M16 90 Q20 60 40 56 L44 66 Q30 74 30 90 Z" fill="#FFF" ${L(2)}/>${gap > 0 ? `<path d="M100 ${44 - gap / 2} L100 ${50 + gap / 2}" stroke="${C.red}" stroke-width="1.6" stroke-dasharray="3 2"/>` : `<path d="M96 38 l6 -6 M100 46 l8 0 M96 54 l6 6" stroke="${C.mustard}" stroke-width="2.4" stroke-linecap="round"/>`}`);
/** Tante Soad's golden folder, open on HIS page: his photo and a red circle around 34 */
export const folderPage = () => panelSvg(120, 90, `<path d="M6 10 L58 6 L60 86 L8 86 Z" fill="${C.mustard}" ${L(2.2)}/><path d="M60 6 L114 10 L112 86 L60 86 Z" fill="#FFF8E6" ${L(2.2)}/><rect x="14" y="16" width="38" height="46" fill="#F3E6CF" ${L(1.4)}/>${logoHead(33, 40, 34, C.ink)}<path d="M70 24 l32 0 M70 34 l26 0 M70 66 l32 0 M70 74 l20 0" stroke="${C.ink}" stroke-width="2.4" opacity=".45"/><text x="86" y="56" font-family="${FONT}" font-size="16" font-weight="900" fill="${C.ink}" text-anchor="middle">34</text><ellipse cx="86" cy="50" rx="16" ry="11" fill="none" stroke="${C.red}" stroke-width="3" transform="rotate(-8 86 50)"/>`);
/** the incoming call at 2 a.m., purple (Ex false alarm) and the reveal: Mama's new photo, purple flowers */
export const purpleCall = (reveal = false) => panelSvg(70, 110, `<rect x="4" y="2" width="62" height="106" rx="10" fill="${C.ink}"/><rect x="8" y="10" width="54" height="88" rx="4" fill="${reveal ? '#EADCF7' : C.purpleDark}"/>${reveal
  ? `${[[18, 30], [50, 26], [22, 74], [50, 78], [35, 88]].map(([x, y]) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5" rx="3.4" ry="5.5" fill="${C.purpleLight}" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="${C.mustard}"/></g>`).join('')}<circle cx="35" cy="52" r="15" fill="${C.cream}" ${L(1.4)}/><path d="M22 52 Q22 34 35 34 Q48 34 48 52 Q46 44 35 44 Q24 44 22 52 Z" fill="#EFE7D6" ${L(1.2)}/><circle cx="30" cy="54" r="1.6" fill="${C.ink}"/><circle cx="40" cy="54" r="1.6" fill="${C.ink}"/><path d="M31 60 q4 3 8 0" fill="none" ${L(1.4)}/>`
  : `<circle cx="35" cy="48" r="16" fill="${C.purple}"/><path d="M22 40 Q35 30 48 40 L46 46 L24 46 Z" fill="${C.ink}"/><rect x="23" y="43" width="10" height="6" rx="2" fill="${C.ink}"/><rect x="37" y="43" width="10" height="6" rx="2" fill="${C.ink}"/><path d="M35 70 l0 0" ${L(2)}/>`}<circle cx="35" cy="102" r="0" fill="none"/>`);
/** the human circuit: 30 students hand in hand (a snake of 3 rows), from the lamp ring to Omar at the end */
export const circuit = (lit = false) => {
  let s = '';
  const hand = lit ? C.mustard : C.ink;
  // the lamp (top left) and its touch ring
  s += `${lit ? '<circle cx="16" cy="12" r="13" fill="#FFF3C4" opacity=".75"/>' : ''}<path d="M8 6 L24 6 L20 15 L12 15 Z" fill="${lit ? '#FFF3C4' : '#FFF'}" ${L(1.4)}/><path d="M16 15 Q12 22 16 28" fill="none" ${L(1.6)}/><ellipse cx="16" cy="29" rx="8" ry="2.4" fill="${C.greyLight}" stroke="${lit ? C.mustard : C.ink}" stroke-width="1.6"/>`;
  const pts = [];
  for (let i = 0; i < 30; i++) {
    const row = Math.floor(i / 10); const k = i % 10;
    const x = row % 2 ? 108 - k * 10 : 22 + k * 10;
    pts.push([x, 44 + row * 26]);
  }
  pts.forEach(([x, y], i) => {
    if (i < 29) { const [nx, ny] = pts[i + 1]; s += `<path d="M${x} ${y - 4} L${nx} ${ny - 4}" stroke="${hand}" stroke-width="${lit ? 2.2 : 1.2}"/>`; }
  });
  s += `<path d="M16 30 L${pts[0][0]} ${pts[0][1] - 4}" stroke="${hand}" stroke-width="${lit ? 2.2 : 1.2}"/>`;
  pts.forEach(([x, y], i) => {
    const omar = i === 29;
    s += `<circle cx="${x}" cy="${y - 11}" r="3.4" fill="${omar ? C.greyDark : ['#5C6270', '#7A6A58', '#4E6A8A', '#8D5B3E', '#6E5B45'][i % 5]}"/><path d="M${x - 3} ${y + 5} L${x - 3} ${y - 7} L${x + 3} ${y - 7} L${x + 3} ${y + 5} Z" fill="${omar ? C.grey : ['#8FA79A', '#C9B79A', '#3D4250', C.teal, C.mustard][i % 5]}"/>`;
  });
  if (!lit) { const [ox, oy] = pts[29]; s += `<rect x="${ox + 5}" y="${oy - 9}" width="5" height="8" rx="1" fill="${C.ink}"/>`; }
  return panelSvg(124, 112, s);
};

export const props = { e2IceCrown, e2PowerStrip, e2Radiator, e2BadgeReader, e2Clock, e2Biscuit, e2Tin, e2Kettle, e2Frame, e2Earbud, e2Incense, e2Lump };
