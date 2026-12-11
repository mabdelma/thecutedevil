// Style Inferno ep. 1 — new scene: the laundry room of Brad's building (Málaga), in ART's style
// (ink lines, cream paper, flat colours; built with ART's shared helpers). Owner: this episode pack.
import { C, svgRoot } from '../../../art/util.js';

const W = 1800; const H = 450; const F = 390; const WALL = 328;
const INK = `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"`;

function washer(x, door = C.sky) {
  return `<g transform="translate(${x} ${WALL})"><rect x="-62" y="-150" width="124" height="150" rx="8" fill="#F7F5EF" ${INK}/><rect x="-62" y="-150" width="124" height="28" rx="8" fill="${C.greyLight}" ${INK}/><circle cx="-40" cy="-136" r="5" fill="${C.ink}"/><circle cx="-22" cy="-136" r="5" fill="${C.teal}"/><circle cx="0" cy="-66" r="42" fill="${C.greyLight}" ${INK}/><circle cx="0" cy="-66" r="32" fill="${door}" ${INK}/><path d="M-20 -78q20-12 40 0" stroke="#FFF" stroke-width="4" fill="none" opacity=".7"/></g>`;
}
function room(opts = {}) {
  const word = typeof opts.t === 'function' ? opts.t('game.si1.sign.laundry') : '';
  let s = `<rect width="${W}" height="${WALL}" fill="#EAF1EE"/><rect y="${WALL}" width="${W}" height="${H - WALL}" fill="#C9C3BA"/>`;
  for (let x = 0; x < W; x += 60) s += `<path d="M${x} ${WALL}v${H - WALL}" stroke="${C.ink}" stroke-width="1" opacity=".15"/>`;
  for (let y = 40; y < WALL; y += 48) s += `<path d="M0 ${y}h${W}" stroke="${C.ink}" stroke-width="1" opacity=".08"/>`;
  s += `<path d="M0 ${WALL}h${W}" stroke="${C.ink}" stroke-width="4"/>`;
  // door (left), sign, washers, dryer, folding table, laundry line with beige clothes, window (right)
  s += `<rect x="80" y="110" width="120" height="${WALL - 110}" fill="${C.greyLight}" ${INK}/><circle cx="182" cy="230" r="5" fill="${C.ink}"/>`;
  s += `<g transform="translate(700 64)"><rect x="-150" y="-22" width="300" height="44" rx="6" fill="${C.navy}" ${INK}/><path d="M-130 0h22M-119 -11v22" stroke="${C.cream}" stroke-width="4"/>${word ? `<text x="10" y="8" font-family="Inter, sans-serif" font-size="20" font-weight="900" fill="${C.cream}" text-anchor="middle">${String(word).replace(/[<&>]/g, '')}</text>` : ''}</g>`;
  s += washer(560) + washer(700, '#E9DCC4') + washer(840);
  s += `<g transform="translate(1000 ${WALL})"><rect x="-70" y="-170" width="140" height="170" rx="8" fill="#F7F5EF" ${INK}/><rect x="-46" y="-140" width="92" height="70" rx="6" fill="${C.greyDark}" ${INK}/><path d="M-30 -40h60" ${INK}/></g>`;
  s += `<g transform="translate(1250 ${WALL})"><rect x="-120" y="-80" width="240" height="14" fill="${C.wood}" ${INK}/><path d="M-110 -66v66M110 -66v66" ${INK}/></g>`;
  s += `<path d="M380 120 Q700 150 1020 120" stroke="${C.ink}" stroke-width="2" fill="none"/>`;
  [[430, '#E5D3B3'], [520, '#D8C3A0'], [610, '#E9DCC4'], [880, '#D8C3A0'], [960, '#CBB58E']].forEach(([x, c]) => { s += `<path d="M${x - 26} 128h52l-6 54h-40z" fill="${c}" ${INK}/>`; });
  s += `<rect x="1440" y="90" width="220" height="150" fill="${C.sky}" ${INK}/><path d="M1550 90v150M1440 165h220" stroke="${C.cream}" stroke-width="6"/><circle cx="1610" cy="125" r="18" fill="${C.mustard}"/>`;
  return svgRoot({ cls: 'g-scene-layer g-scene-layer--laundry', vb: [0, 0, W, H], body: s }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
}
function outside() {
  return svgRoot({ cls: 'g-scene-layer g-scene-layer--laundry-out', vb: [0, 0, W, H], body: `<rect width="${W}" height="${H}" fill="${C.sky}"/>` }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
}

const meta = { key: 'laundry', width: W, height: H, floorY: F, wallY: WALL, spots: { laundryDoor: 140, washerA: 560, washerB: 700, washerC: 840, dryer: 1000, table: 1250, laundryWindow: 1550 } };
function laundry(opts = {}) { return { ...meta, layers: [{ depth: 0.35, svg: outside() }, { depth: 1, svg: room(opts) }] }; }
Object.assign(laundry, meta);

export const scenes = { laundry };
