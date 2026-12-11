// The Cute Devil game art, round 2 scenes (both series). Owner: ART.
// Same contract as scenes.js: scenes.<key> is a function (opts) => { width, height, floorY, wallY, spots, layers }
// and also carries those as properties. Background only; props / characters are placed by GAME at `spots`.
// Places are evoked through light, colour and architecture only: no real logos, brands or literal landmarks.
import { C, uid, svgRoot, r, esc, tr, logoHead, horns } from './util.js';

const FONT = 'Inter, system-ui, sans-serif';
const H = 450;
const FLOOR = 390;
const layerSvg = (key, w, h, body, defs = '') => svgRoot({ cls: `g-scene-layer g-scene-layer--${key}`, vb: [0, 0, w, h], body, defs }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
const sign = (x, y, s, size, col = C.ink, weight = 900) => (s ? `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${col}" text-anchor="middle" letter-spacing=".5">${esc(s)}</text>` : '');
function makeScene(key, meta, build) {
  const m = { key, height: H, floorY: FLOOR, ...meta };
  const fn = (opts = {}) => ({ ...m, layers: build(opts, m) });
  Object.assign(fn, m);
  Object.defineProperty(fn, 'layers', { get: () => build({}, m), enumerable: true });
  return fn;
}
const L = (w = 1.6, o = 1) => `stroke="${C.ink}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${o < 1 ? ` stroke-opacity="${o}"` : ''}`;

// ---------------------------------------------------------------------------- building blocks
/** Back wall with rectangular/arched window holes (evenodd) + ceiling + optional wainscot + floor. */
function room(p, W, o) {
  const wallY = o.wallY ?? 330;
  const holes = (o.holes || []).map(([a, b, t = 86, bt = 250, arch]) => (arch
    ? `M${a} ${bt} L${a} ${t + (b - a) / 2} A${(b - a) / 2} ${(b - a) / 2} 0 0 1 ${b} ${t + (b - a) / 2} L${b} ${bt} Z`
    : `M${a} ${t} L${a} ${bt} L${b} ${bt} L${b} ${t} Z`)).join(' ');
  let s = `<path d="M0 0 L${W} 0 L${W} ${wallY} L0 ${wallY} Z ${holes}" fill="${o.wall}" fill-rule="evenodd"/>`;
  if (o.wallPattern === 'stone') {
    for (let y = 40, k = 0; y < wallY; y += 34, k++) {
      s += `<path d="M0 ${y} L${W} ${y}" ${L(1, 0.25)}/>`;
      for (let x = (k % 2) * 60; x < W; x += 120) s += `<path d="M${x} ${y} L${x} ${y + 34}" ${L(1, 0.22)}/>`;
    }
  } else if (o.wallPattern === 'paper') {
    for (let x = 30; x < W; x += 60) s += `<path d="M${x} 40 L${x} ${wallY - 60}" stroke="${o.paperCol ?? C.cream}" stroke-width="10" opacity=".5"/>`;
  } else if (o.wallPattern === 'glass') {
    for (let x = 0; x < W; x += 160) s += `<path d="M${x} 30 L${x} ${wallY}" ${L(2.2)}/>`;
  }
  // window frames
  (o.holes || []).forEach(([a, b, t = 86, bt = 250, arch]) => {
    const fr = arch ? `M${a} ${bt} L${a} ${t + (b - a) / 2} A${(b - a) / 2} ${(b - a) / 2} 0 0 1 ${b} ${t + (b - a) / 2} L${b} ${bt} Z` : `M${a} ${t} L${a} ${bt} L${b} ${bt} L${b} ${t} Z`;
    s += `<path d="${fr}" fill="none" stroke="${o.frame ?? C.cream}" stroke-width="7"/><path d="${fr} M${(a + b) / 2} ${arch ? t : t} L${(a + b) / 2} ${bt}" fill="none" ${L(2)}/>`;
    if (o.sills !== false) s += `<path d="M${a - 8} ${bt} L${b + 8} ${bt} L${b + 12} ${bt + 8} L${a - 12} ${bt + 8} Z" fill="${o.frame ?? C.cream}" ${L(1.4)}/>`;
    if (o.beams) s += `<path d="M${a} ${wallY} L${b} ${wallY} L${b + o.beams} ${H} L${a + o.beams} ${H} Z" fill="${o.beamCol ?? '#FFF4D2'}" opacity="${o.beamOp ?? 0.22}"/>`;
  });
  if (o.ceiling !== false) s += `<path d="M0 0 L${W} 0 L${W} 28 L0 28 Z" fill="${o.ceiling ?? '#E3DACB'}"/><path d="M0 28 L${W} 28" ${L(1.6)}/>`;
  if (o.wainscot) s += `<path d="M0 ${wallY - 64} L${W} ${wallY - 64} L${W} ${wallY} L0 ${wallY} Z" fill="${o.wainscot}"/><path d="M0 ${wallY - 64} L${W} ${wallY - 64}" ${L(1.6)}/>`;
  s += `<path d="M0 ${wallY - 8} L${W} ${wallY - 8} L${W} ${wallY} L0 ${wallY} Z" fill="${o.skirting ?? C.cream}" ${L(1.2)}/>`;
  // floor
  s += `<path d="M0 ${wallY} L${W} ${wallY} L${W} ${H} L0 ${H} Z" fill="${o.floor}"/><path d="M0 ${wallY} L${W} ${wallY}" ${L(2)}/>`;
  const fl = o.floorLines ?? 'tiles';
  if (fl === 'tiles' || fl === 'stone') {
    for (let i = -8; i <= W / 100 + 8; i++) { const x0 = i * (fl === 'stone' ? 140 : 100); s += `<path d="M${x0} ${wallY} L${x0 + (x0 - W / 2) * 0.35} ${H}" ${L(0.9, 0.16)}/>`; }
    [352, 380, 414].forEach((y) => { s += `<path d="M0 ${y} L${W} ${y}" ${L(0.9, 0.16)}/>`; });
  } else if (fl === 'planks') {
    [348, 370, 396, 426].forEach((y, i) => {
      s += `<path d="M0 ${y} L${W} ${y}" ${L(1, 0.22)}/>`;
      for (let x = (i * 70) % 160; x < W; x += 160) s += `<path d="M${x} ${y} L${x} ${[370, 396, 426, 450][i]}" ${L(1, 0.18)}/>`;
    });
  } else if (fl === 'stage') {
    s += `<path d="M0 ${wallY + 4} L${W} ${wallY + 4}" stroke="#FFF" stroke-width="2" opacity=".3"/>`;
    for (let x = 0; x < W; x += 90) s += `<path d="M${x} ${wallY} L${x - 30} ${H}" ${L(1, 0.2)}/>`;
  }
  return s + (o.extra ?? '');
}
const grad = (id, stops, vertical = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
const vignette = (p, W, col = '#0D1630', a = 0.3) => ({ defs: `<radialGradient id="${p}-vig" cx="50%" cy="55%" r="75%"><stop offset=".55" stop-color="${col}" stop-opacity="0"/><stop offset="1" stop-color="${col}" stop-opacity="${a}"/></radialGradient>`, body: `<rect width="${W}" height="${H}" fill="url(#${p}-vig)"/>` });

// outside views ---------------------------------------------------------------------------------
function outside(kind, W, p) {
  let defs = '';
  let s = '';
  const houses = (y, cols, n = W / 90, hmax = 70, win = C.sea) => {
    let out = '';
    for (let i = 0; i < n; i++) {
      const x = i * 90 + ((i * 37) % 30);
      const w = 60 + ((i * 53) % 50);
      const h = 30 + ((i * 29) % hmax);
      out += `<rect x="${x}" y="${y - h}" width="${w}" height="${h + 40}" fill="${cols[i % cols.length]}" ${L(1.1, 0.45)}/><path d="M${x + 12} ${y - h + 14} h10 M${x + 34} ${y - h + 14} h10 M${x + 12} ${y - h + 30} h10" stroke="${win}" stroke-width="5"/>`;
    }
    return out;
  };
  switch (kind) {
    case 'castile': // cold Castilian winter light, stone roofs, a bell-tower-like silhouette (generic)
      defs = grad(`${p}-s`, [[0, '#B8C7D3'], [1, '#E8E6DF']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><circle cx="${W * 0.7}" cy="80" r="30" fill="#F5F3EC" opacity=".8"/>${houses(230, ['#D9CDB5', '#CBBFA6', '#E2D8C4'], W / 90, 60, '#8A96A6')}<path d="M${W * 0.4} 230 L${W * 0.4} 120 L${W * 0.4 + 20} 96 L${W * 0.4 + 40} 120 L${W * 0.4 + 40} 230 Z" fill="#CBBFA6" ${L(1.1, 0.5)}/><rect y="230" width="${W}" height="${H - 230}" fill="#D3CBBB"/>`;
      break;
    case 'alex': // Mediterranean light, sea + promenade, pale buildings
      defs = grad(`${p}-s`, [[0, '#9FD0E4'], [0.75, '#EAF2EE'], [1, '#FFF0D8']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><circle cx="${W * 0.3}" cy="70" r="32" fill="#FFF7D6"/><path d="M0 170 L${W} 170 L${W} 215 L0 215 Z" fill="#5FA7BF"/><path d="M40 186 h90 M400 196 h140 M900 184 h80 M1400 194 h160 M2000 188 h100" stroke="#FFF" stroke-width="2.5" opacity=".8"/><path d="M0 215 L${W} 215 L${W} 232 L0 232 Z" fill="#E6DCC6" ${L(1.2, 0.5)}/>${houses(300, ['#F6EFE2', '#EFE3CC', '#E8EEF0', '#F2E6D6'], W / 90, 50)}<rect y="300" width="${W}" height="${H - 300}" fill="#E7DCC6"/>`;
      break;
    case 'gulfDay': // white-hot sky, haze, glass towers, palms
      defs = grad(`${p}-s`, [[0, '#F3E9D2'], [0.6, '#FBF4E4'], [1, '#FFE6B8']]);
      for (let i = 0; i < W / 110; i++) {
        const x = i * 110 + ((i * 41) % 40);
        const h = 120 + ((i * 67) % 150);
        s += `<path d="M${x} 300 L${x} ${300 - h} L${x + 34} ${300 - h - 20} L${x + 70} ${300 - h} L${x + 70} 300 Z" fill="${i % 2 ? '#BFD4DA' : '#D3E2E4'}" ${L(1.1, 0.4)}/><path d="M${x + 10} ${300 - h + 10} L${x + 10} 300 M${x + 35} ${300 - h} L${x + 35} 300 M${x + 60} ${300 - h + 10} L${x + 60} 300" stroke="#FFF" stroke-width="2" opacity=".6"/>`;
      }
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><circle cx="${W * 0.62}" cy="90" r="46" fill="#FFF9E6"/><circle cx="${W * 0.62}" cy="90" r="90" fill="#FFF3C4" opacity=".4"/>${s}<rect y="290" width="${W}" height="${H - 290}" fill="#EAD9B6"/><path d="M0 286 L${W} 286" stroke="#FFF" stroke-width="10" opacity=".35"/>`;
      break;
    case 'malagaNight':
      defs = grad(`${p}-s`, [[0, '#0D1630'], [1, '#2D3E6B']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/>${Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 131) % W}" cy="${10 + ((i * 71) % 150)}" r="${i % 4 ? 1 : 1.8}" fill="${C.cream}" opacity=".7"/>`).join('')}<path d="M${W * 0.8} 50 A24 24 0 1 0 ${W * 0.8 + 24} 90 A18 18 0 0 1 ${W * 0.8} 50 Z" fill="${C.cream}"/><path d="M0 210 L${W} 210 L${W} 250 L0 250 Z" fill="#16224A"/><rect y="250" width="${W}" height="${H - 250}" fill="#101833"/>`;
      break;
    case 'desert':
      defs = grad(`${p}-s`, [[0, '#F2A65A'], [0.55, '#F7CF8E'], [1, '#FCE3B4']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><circle cx="${W * 0.55}" cy="210" r="60" fill="#FFF1C9"/><circle cx="${W * 0.55}" cy="210" r="110" fill="#FFE7A8" opacity=".35"/><path d="M0 250 C${W * 0.15} 200 ${W * 0.3} 230 ${W * 0.45} 215 C${W * 0.6} 200 ${W * 0.8} 240 ${W} 220 L${W} ${H} L0 ${H} Z" fill="#E7B57A" ${L(1.4, 0.5)}/><path d="M0 290 C${W * 0.2} 260 ${W * 0.4} 300 ${W * 0.6} 275 C${W * 0.75} 260 ${W * 0.9} 290 ${W} 280 L${W} ${H} L0 ${H} Z" fill="#DDA366" ${L(1.4, 0.5)}/>`;
      break;
    case 'sunsetCoast':
      defs = grad(`${p}-s`, [[0, '#7C8FC4'], [0.45, '#F2A0A0'], [0.75, '#F7C98A'], [1, '#FCE3B4']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><circle cx="${W * 0.88}" cy="200" r="46" fill="#FFF1C9"/><path d="M0 220 L${W} 220 L${W} ${H} L0 ${H} Z" fill="#6E8FB8"/><path d="M${W * 0.8} 232 h140 M${W * 0.84} 246 h90 M${W * 0.76} 260 h160" stroke="#FFE1A8" stroke-width="4" opacity=".8"/><path d="M0 230 C300 170 600 200 900 160 C1200 120 1500 190 1800 170 L1800 300 L0 300 Z" fill="#8FA36E" opacity=".75" ${L(1.2, 0.4)}/>`;
      break;
    case 'apron':
      defs = grad(`${p}-s`, [[0, '#A9D3E6'], [1, '#EEF3EE']]);
      s = `<rect width="${W}" height="${H}" fill="url(#${p}-s)"/><rect y="250" width="${W}" height="${H - 250}" fill="#B6B9B4"/><path d="M0 270 L${W} 270" stroke="#FFF" stroke-width="4" stroke-dasharray="40 30"/>`
        + `<g transform="translate(${W * 0.55} 210)"><path d="M-260 0 C-260 -40 -220 -46 -160 -46 L220 -46 C260 -46 290 -30 300 0 C290 20 260 26 220 26 L-160 26 C-220 26 -260 20 -260 0 Z" fill="#F7F7F2" ${L(2)}/><path d="M-40 0 L-120 90 L-60 90 L60 0 Z M-200 -40 L-250 -110 L-210 -110 L-150 -46 Z" fill="#E1E4E0" ${L(2)}/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${-150 + i * 34}" cy="-16" r="6" fill="#8FB7C9"/>`).join('')}</g>`;
      break;
    default:
      s = `<rect width="${W}" height="${H}" fill="#EDE7DA"/>`;
  }
  return layerSvg(`${kind}-outside`, W, H, s, defs);
}

// small background furniture -------------------------------------------------------------------
const frame = (x, y, w, h, inner = '', col = C.cream) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${col}" ${L(2.4)}/>${inner}`;
const ceilingLamp = (x, on = false) => `<path d="M${x} 28 L${x} 54" ${L(1.4)}/><path d="M${x - 18} 54 L${x + 18} 54 L${x + 26} 70 L${x - 26} 70 Z" fill="${on ? '#FFF3C4' : C.cream}" ${L(2)}/>${on ? `<path d="M${x - 26} 70 L${x - 120} ${FLOOR} L${x + 120} ${FLOOR} L${x + 26} 70 Z" fill="#FFF3C4" opacity=".14"/>` : ''}`;
const lantern = (x, y, col) => `<path d="M${x} ${y - 30} L${x} ${y - 14}" ${L(1.2)}/><path d="M${x - 10} ${y - 14} L${x + 10} ${y - 14} L${x + 14} ${y} L${x} ${y + 22} L${x - 14} ${y} Z" fill="${col}" ${L(1.6)}/><path d="M${x - 6} ${y - 6} L${x + 6} ${y - 6}" stroke="#FFF7D6" stroke-width="3"/>`;
const bunting = (x0, x1, y, cols) => {
  let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 30} ${x1} ${y}" fill="none" ${L(1.4)}/>`;
  const n = Math.floor((x1 - x0) / 34);
  for (let i = 1; i < n; i++) {
    const t = i / n;
    const x = x0 + (x1 - x0) * t;
    const yy = y + 4 * 30 * t * (1 - t) * 0.5 * 2;
    s += `<path d="M${x - 10} ${yy} L${x + 10} ${yy} L${x} ${yy + 18} Z" fill="${cols[i % cols.length]}" ${L(1.1)}/>`;
  }
  return s;
};
const stringLights = (x0, x1, y) => {
  let s = `<path d="M${x0} ${y} Q${(x0 + x1) / 2} ${y + 36} ${x1} ${y}" fill="none" ${L(1.2)}/>`;
  for (let i = 1; i < (x1 - x0) / 40; i++) {
    const t = (i * 40) / (x1 - x0);
    s += `<circle cx="${x0 + i * 40}" cy="${y + 4 * 36 * t * (1 - t) * 0.5 * 2 + 6}" r="5" fill="#FFE9A8" ${L(1)}/>`;
  }
  return s;
};
const plasticSofa = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-130 0 L-130 -70 Q-130 -90 -110 -90 L110 -90 Q130 -90 130 -70 L130 0 Z" fill="#C48F6A" ${L(2)}/><path d="M-150 0 L-150 -50 Q-150 -62 -138 -62 Q-126 -62 -126 -50 L-126 0 Z M150 0 L150 -50 Q150 -62 138 -62 Q126 -62 126 -50 L126 0 Z" fill="#B57F5C" ${L(2)}/><path d="M-126 -40 L126 -40 L126 0 L-126 0 Z" fill="#D9A47E" ${L(2)}/><path d="M-152 4 L-150 -92 L152 -92 L154 4 Z" fill="#E9F4F8" opacity=".38" ${L(1.2, 0.6)}/><path d="M-120 -84 L-60 -84 L-120 -10 Z M60 -84 L90 -84 L40 -10 Z" fill="#FFF" opacity=".5"/></g>`;
const bench = (x, y, w, col = C.wood) => `<path d="M${x - w / 2} ${y} L${x + w / 2} ${y} L${x + w / 2} ${y + 10} L${x - w / 2} ${y + 10} Z" fill="${col}" ${L(1.6)}/><path d="M${x - w / 2} ${y - 36} L${x + w / 2} ${y - 36} L${x + w / 2} ${y - 22} L${x - w / 2} ${y - 22} Z" fill="${col}" ${L(1.6)}/>`;
const dashCrowd = (x0, x1, y, k = 0) => {
  let s = '';
  for (let x = x0, i = k; x < x1; x += 46, i++) s += `<circle cx="${x}" cy="${y - 22}" r="13" fill="${['#5C6270', '#7A6A58', '#4E6A8A', '#8D5B3E', '#6E5B45'][i % 5]}" ${L(1.2, 0.6)}/><path d="M${x - 20} ${y + 20} Q${x - 20} ${y - 8} ${x} ${y - 8} Q${x + 20} ${y - 8} ${x + 20} ${y + 20} Z" fill="${['#8FA79A', '#C9B79A', '#3D4250', C.teal, C.mustard][i % 5]}" ${L(1.2, 0.6)}/>`;
  return s;
};

// ============================================================================ scenes
// 1. Valladolid lecture hall: old stone, cold light, tiered benches, moody projector.
export const valladolidHall = makeScene('valladolidHall', {
  width: 2400, wallY: 330,
  spots: { entrance: 110, lectern: 640, projectorScreen: { x: 960, bottomY: 250 }, projector: { x: 1180, bottomY: 300 }, benchesFrom: 1300, benchesTo: 2150, omarSeat: 1520, window1: 360, window2: 1750, stoneStairs: 2290 },
}, (opts, m) => {
  const p = uid(opts, 'gvh');
  const W = m.width;
  let extra = `<path d="M30 330 L30 120 Q30 80 70 80 L150 80 Q190 80 190 120 L190 330 Z" fill="#8A6240" ${L(3)}/><path d="M110 80 L110 330" ${L(2)}/><circle cx="96" cy="220" r="5" fill="${C.mustard}"/><circle cx="124" cy="220" r="5" fill="${C.mustard}"/>`;
  extra += `<rect x="780" y="70" width="360" height="190" fill="#F5F3EC" ${L(3)}/><rect x="790" y="78" width="340" height="174" fill="#E9EEF2" opacity=".6"/><path d="M780 70 L1140 70" stroke="${C.ink}" stroke-width="8"/><path d="M820 120 l120 0 M820 150 l200 0 M820 180 l160 0" stroke="#8A96A6" stroke-width="6" opacity=".55"/><path d="M1040 110 l40 40 l-40 40" fill="none" stroke="${C.mustard}" stroke-width="6" opacity=".7"/>`;
  extra += `<rect x="460" y="150" width="200" height="110" fill="#2F4A3E" ${L(3)}/><path d="M480 180 q30 -20 60 0 t60 0 M480 220 l120 0" stroke="#FFF" stroke-width="3" opacity=".7"/>`;
  for (let i = 0; i < 4; i++) extra += bench(1720, 300 - i * 34, 880 - i * 80, '#9C7652');
  extra += `<path d="M2230 330 L2230 110 L2400 110" fill="none" ${L(3)}/>${Array.from({ length: 7 }, (_, i) => `<path d="M${2240 + i * 22} ${330 - i * 30} l22 0 l0 -30" fill="none" ${L(2)}/>`).join('')}`;
  extra += ceilingLamp(500) + ceilingLamp(1300) + ceilingLamp(1900);
  const v = vignette(p, W, '#1B2433', 0.28);
  return [
    { depth: 0.35, svg: outside('castile', W, p) },
    { depth: 1, svg: layerSvg('valladolidHall', W, H, room(p, W, { wall: '#CFC6B5', wallPattern: 'stone', ceiling: '#BDB3A1', floor: '#B9AD98', floorLines: 'stone', holes: [[290, 430, 70, 240, true], [1680, 1820, 70, 240, true]], frame: '#D9D2C2', beams: 140, beamCol: '#E7F0F7', beamOp: 0.3, extra }) + v.body, v.defs) },
  ];
});

// 2. Exam hall (Valladolid, "Silencio"): stone, rows of single desks, big clock.
export const examHall = makeScene('examHall', {
  width: 2400, wallY: 330,
  spots: { entrance: 110, proctorDesk: 360, clock: { x: 1200, y: 90 }, desksFrom: 600, desksTo: 2200, deskPitch: 160, omarDesk: 1240, emptyDesk: 1880 },
}, (opts, m) => {
  const p = uid(opts, 'gex');
  const W = m.width;
  let extra = `<path d="M30 330 L30 120 Q30 80 70 80 L150 80 Q190 80 190 120 L190 330 Z" fill="#8A6240" ${L(3)}/>`
    + `<g transform="translate(1200 90)"><circle r="34" fill="#FFF" ${L(3)}/><path d="M0 0 L0 -22 M0 0 L16 8" ${L(3)}/><circle r="3" fill="${C.ink}"/></g>`
    + `<g transform="translate(1200 150)"><rect x="-80" y="-14" width="160" height="28" rx="4" fill="${C.ink}"/><circle cx="-56" cy="0" r="7" fill="${C.cream}"/><path d="M-62 0 l12 0" stroke="${C.ink}" stroke-width="3"/>${sign(10, 6, tr(opts, 'game.sign.silence'), 15, C.cream)}</g>`;
  for (let x = 640; x < 2200; x += 160) extra += `<path d="M${x - 50} 300 L${x + 50} 300 L${x + 50} 306 L${x - 50} 306 Z M${x - 44} 306 L${x - 44} 330 M${x + 44} 306 L${x + 44} 330" fill="#B98A5E" ${L(1.4, 0.7)}/>`;
  extra += ceilingLamp(700, true) + ceilingLamp(1500, true) + ceilingLamp(2100, true);
  return [
    { depth: 0.35, svg: outside('castile', W, p) },
    { depth: 1, svg: layerSvg('examHall', W, H, room(p, W, { wall: '#D3CAB9', wallPattern: 'stone', ceiling: '#BDB3A1', floor: '#C2B7A3', floorLines: 'stone', holes: [[420, 540, 70, 230, true], [1520, 1640, 70, 230, true], [2000, 2120, 70, 230, true]], frame: '#D9D2C2', beams: 120, beamCol: '#E7F0F7', beamOp: 0.28, extra })) },
  ];
});

// 3. Family flat in Alexandria: crowded and warm, plastic on the sofa, Corniche air through the window.
function alexFlatBody(opts, W, festive = false) {
  let extra = `<path d="M40 330 L40 110 L160 110 L160 330" fill="#8A6240" ${L(3)}/><rect x="52" y="122" width="96" height="208" fill="#A47A55" ${L(2)}/><circle cx="140" cy="230" r="5" fill="${C.mustard}"/>`
    + `<rect x="180" y="250" width="90" height="80" fill="#A47A55" ${L(2)}/><path d="M180 278 L270 278 M180 304 L270 304" ${L(1.4)}/>${[0, 1, 2, 3].map((k) => `<path d="M${190 + k * 20} 270 q8 -10 16 0" fill="${['#3A2E28', C.teal, '#6E5B45', C.navy][k]}" ${L(1)}/>`).join('')}`
    + plasticSofa(620, 330)
    + `<g>${frame(470, 130, 70, 56, `<circle cx="458" cy="126" r="9" fill="${C.skin}"/><circle cx="482" cy="126" r="9" fill="${C.skin}"/><path d="M445 150 q13 -14 26 0 M469 150 q13 -14 26 0" fill="${C.teal}"/>`)}${frame(780, 120, 54, 70, `<circle cx="780" cy="112" r="12" fill="${C.skin}"/><path d="M762 150 q18 -24 36 0" fill="${C.mustard}"/>`)}${frame(640, 110, 120, 60, `<path d="M590 130 l24 -20 l20 12 l24 -24 l30 32" fill="none" stroke="${C.teal}" stroke-width="4"/>`)}</g>`
    + `<path d="M1000 330 L1000 250 L1300 250 L1300 330" fill="#A47A55" ${L(2)}/><path d="M960 250 L1340 250 L1340 240 L960 240 Z" fill="#FFF" ${L(1.6)}/><path d="M960 250 l30 30 l30 -30 l30 30 l30 -30 l30 30 l30 -30 l30 30 l30 -30 l30 30 l30 -30 l30 30 l30 -30" fill="none" stroke="${C.teal}" stroke-width="2" opacity=".6"/>`
    + `${[1030, 1100, 1180, 1250].map((x, i) => `<ellipse cx="${x}" cy="236" rx="26" ry="7" fill="#FFF" ${L(1.4)}/><path d="M${x - 16} 230 q16 -14 32 0" fill="${[C.green, C.mustard, '#C26A3A', C.green][i]}" ${L(1)}/>`).join('')}`
    + `<path d="M1540 90 Q1520 170 1560 250 L1580 250 Q1560 170 1585 90 Z M1740 90 Q1780 170 1745 250 L1765 250 Q1800 170 1760 90 Z" fill="#E8EEF0" ${L(1.6)}/><path d="M1530 84 L1790 84" ${L(3)}/>`
    + `<g transform="translate(1100 28)"><path d="M0 0 L0 24" ${L(1.6)}/><ellipse cx="0" cy="30" rx="14" ry="6" fill="${C.cream}" ${L(1.6)}/><path d="M-80 30 L80 30" stroke="#A47A55" stroke-width="8" stroke-linecap="round"/></g>`
    + `<path d="M1950 330 L1950 120 L2060 120 L2060 330" fill="#E9DFCC" ${L(3)}/><path d="M1960 330 L1960 130 L2050 130 L2050 330" fill="none" ${L(1.4, 0.5)}/>`
    + `<path d="M2200 330 L2200 100 L2400 100" fill="none" ${L(3)}/>${Array.from({ length: 6 }, (_, i) => `<path d="M${2210 + i * 26} ${330 - i * 34} l26 0 l0 -34" fill="none" ${L(2)}/>`).join('')}`
    + `<path d="M480 380 L900 380 L940 440 L440 440 Z" fill="#B0573E" opacity=".75" ${L(1.6)}/><path d="M500 390 L880 390 L912 430 L468 430 Z" fill="none" stroke="${C.mustard}" stroke-width="3" stroke-dasharray="12 6"/>`;
  if (festive) {
    extra += bunting(200, 1000, 40, [C.mustard, C.teal, C.cream, C.green]) + bunting(1100, 2100, 40, [C.teal, C.mustard, C.cream, C.green]);
    extra += lantern(300, 90, C.mustard) + lantern(900, 96, C.teal) + lantern(1450, 92, C.mustard) + lantern(1880, 96, C.green);
    extra += `<path d="M1830 60 A26 26 0 1 0 1856 104 A20 20 0 0 1 1830 60 Z" fill="${C.mustard}" ${L(1.6)}/><path d="M1880 70 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4 Z" fill="${C.mustard}"/>`;
  }
  return room(null, W, { wall: '#EAD9BD', wallPattern: 'paper', paperCol: '#F4E8D2', ceiling: '#DCCAA9', floor: '#C7A27C', floorLines: 'tiles', holes: [[1560, 1760, 90, 250]], frame: C.cream, beams: 110, beamCol: '#FFF3D6', beamOp: 0.25, wainscot: '#D9C29E', extra });
}
export const alexFlat = makeScene('alexFlat', {
  width: 2400, wallY: 330,
  spots: { door: 100, shoeRack: 225, sofa: 620, familyPhotos: 640, diningTable: 1150, window: 1660, kitchenDoor: 2005, serviceStairs: 2290, rug: 690 },
}, (opts, m) => [
  { depth: 0.35, svg: outside('alex', m.width, uid(opts, 'gaf')) },
  { depth: 1, svg: layerSvg('alexFlat', m.width, H, alexFlatBody(opts, m.width)) },
]);

// 4. Eid in Alexandria: the family flat dressed for Eid (lanterns, crescent, bunting, trays of kahk).
export const eidAlex = makeScene('eidAlex', {
  width: 2400, wallY: 330,
  spots: { door: 100, sofa: 620, diningTable: 1150, window: 1660, kitchenDoor: 2005, serviceStairs: 2290, kahkTable: 1150, tvCorner: 2140 },
}, (opts, m) => [
  { depth: 0.35, svg: outside('alex', m.width, uid(opts, 'gea')) },
  { depth: 1, svg: layerSvg('eidAlex', m.width, H, alexFlatBody(opts, m.width, true)) },
]);

// 5. Diablito interior: dashboard, GLITCH on the dash screen, the road ahead through the windscreen.
export const diablitoInterior = makeScene('diablitoInterior', {
  width: 1500, wallY: 300,
  spots: { driver: 520, passenger: 980, steeringWheel: { x: 520, y: 330 }, dashScreen: { x: 760, bottomY: 300 }, hornButton: { x: 520, y: 330 }, glove: 1050, mirror: { x: 750, y: 40 } },
}, (opts, m) => {
  const p = uid(opts, 'gdi');
  const W = m.width;
  const defs = grad(`${p}-sky`, [[0, '#A9D6E8'], [1, '#FFEFD2']]);
  const road = `<rect width="${W}" height="${H}" fill="url(#${p}-sky)"/><path d="M0 200 L${W} 200 L${W} ${H} L0 ${H} Z" fill="#9AA0AA"/><path d="M${W / 2 - 30} 200 L${W / 2 + 30} 200 L${W / 2 + 220} ${H} L${W / 2 - 220} ${H} Z" fill="#B6BAB4"/><path d="M${W / 2} 210 L${W / 2} 250 M${W / 2} 280 L${W / 2} 340 M${W / 2} 380 L${W / 2} 450" stroke="#FFF" stroke-width="8"/><path d="M0 200 C300 150 600 170 900 140 C1100 120 1300 160 ${W} 150 L${W} 200 L0 200 Z" fill="#8FA36E" ${L(1.2, 0.4)}/>`;
  let s = `<path d="M0 0 L${W} 0 L${W} ${H} L0 ${H} Z M120 40 Q${W / 2} 10 ${W - 120} 40 L${W - 160} 250 L160 250 Z" fill="#2A2C33" fill-rule="evenodd"/>`
    + `<path d="M0 0 L${W} 0 L${W} 26 Q${W / 2} -4 0 26 Z" fill="${C.red}" ${L(2)}/>${horns(W / 2 - 60, 18, W / 2 + 60, 18, 0.9, 8)}`
    + `<path d="M120 40 Q${W / 2} 10 ${W - 120} 40 L${W - 160} 250 L160 250 Z" fill="#FFF" opacity=".06"/><path d="M200 60 L260 60 L180 200 Z" fill="#FFF" opacity=".12"/>`
    + `<rect x="${W / 2 - 50}" y="34" width="100" height="26" rx="10" fill="${C.ink}"/><rect x="${W / 2 - 44}" y="38" width="88" height="18" rx="6" fill="#9FB7C4"/>`
    + `<path d="M0 260 Q${W / 2} 220 ${W} 260 L${W} ${H} L0 ${H} Z" fill="${C.cream}" ${L(3)}/><path d="M0 300 Q${W / 2} 270 ${W} 300" fill="none" ${L(1.4, 0.4)}/>`
    + `<path d="M640 270 L880 270 Q890 270 890 280 L890 380 Q890 390 880 390 L640 390 Q630 390 630 380 L630 280 Q630 270 640 270 Z" fill="${C.ink}" ${L(2)}/><rect x="640" y="280" width="240" height="100" rx="4" fill="#DFF7FA"/><path d="M650 290 l220 0 M650 300 l220 0 M650 310 l220 0 M650 320 l220 0 M650 330 l220 0 M650 340 l220 0 M650 350 l220 0 M650 360 l220 0" stroke="#FFF" stroke-width="2" opacity=".6"/>`
    + `<circle cx="520" cy="370" r="96" fill="none" stroke="${C.ink}" stroke-width="22"/><circle cx="520" cy="370" r="96" fill="none" stroke="${C.cream}" stroke-width="12"/><path d="M450 372 L590 372 L580 396 L460 396 Z" fill="${C.ink}"/><circle cx="520" cy="382" r="24" fill="${C.red}" ${L(3)}/>${sign(520, 388, opts.meep ?? '', 12, C.cream)}`
    + `<path d="M1000 300 L1300 300 L1290 330 L1010 330 Z" fill="#E6DCC8" ${L(2)}/><circle cx="1150" cy="316" r="6" fill="${C.ink}"/>`
    + `<g transform="translate(330 300)"><circle r="40" fill="#1E2738" ${L(2)}/><path d="M-26 10 A30 30 0 1 1 26 10" fill="none" stroke="#8FE3A6" stroke-width="6"/><path d="M0 0 L18 -20" stroke="${C.mustard}" stroke-width="5" stroke-linecap="round"/></g>`
    + `<path d="M1400 300 L1400 450" ${L(3)}/><path d="M100 300 L100 450" ${L(3)}/>`;
  return [
    { depth: 0.5, svg: layerSvg('diablito-road', W, H, road, defs) },
    { depth: 1, svg: layerSvg('diablitoInterior', W, H, s) },
  ];
});

// 6. Coast road with the only charger (Karim parked at it), goats on the hill, sunset viewpoint at the end.
export const road = makeScene('road', {
  width: 3000, wallY: 330, floorY: 400,
  spots: { start: 160, charger: 1150, chargerCar: 1000, goats: [1700, 1820, 1950], hill: 1850, mapSign: 600, viewpoint: 2720, bench: 2780 },
}, (opts, m) => {
  const p = uid(opts, 'grd');
  const W = m.width;
  let s = `<path d="M0 300 C400 270 800 290 1200 260 C1500 240 1700 210 1900 230 C2100 250 2300 300 ${W} 300 L${W} ${H} L0 ${H} Z" fill="#B5BE84" ${L(1.4, 0.5)}/>`
    + `<path d="M1500 300 C1600 200 1800 170 1980 200 C2100 220 2200 280 2260 300 Z" fill="#A3B074" ${L(1.6, 0.5)}/>`
    + `${[1580, 2080].map((x) => `<g transform="translate(${x} 270)"><path d="M0 0 C-4 -30 4 -60 0 -84" stroke="${C.woodDark}" stroke-width="6" fill="none"/><circle cx="0" cy="-90" r="26" fill="${C.green}" ${L(1.4)}/></g>`).join('')}`
    + `<path d="M0 340 L${W} 340 L${W} 420 L0 420 Z" fill="#6F7480"/><path d="M0 380 L${W} 380" stroke="#FFF" stroke-width="5" stroke-dasharray="40 30"/><path d="M0 340 L${W} 340 M0 420 L${W} 420" ${L(2)}/>`
    + `<path d="M0 334 L${W} 334" stroke="${C.steel}" stroke-width="6"/>${Array.from({ length: W / 80 }, (_, i) => `<path d="M${i * 80 + 20} 334 L${i * 80 + 20} 350" stroke="${C.steel}" stroke-width="5"/>`).join('')}`
    + `<g transform="translate(600 334)"><path d="M0 0 L0 -90" stroke="${C.steel}" stroke-width="6"/><rect x="-44" y="-150" width="88" height="66" rx="6" fill="${C.green}" ${L(2)}/><path d="M-26 -100 l20 -30 l16 16 l20 -24" fill="none" stroke="#FFF" stroke-width="5"/><circle cx="26" cy="-132" r="6" fill="${C.mustard}"/></g>`
    + `<g transform="translate(1150 334)"><rect x="-70" y="-20" width="140" height="20" fill="${C.greyDark}" ${L(2)}/><path d="M-100 -20 L100 -20 L80 -150 L-80 -150 Z" fill="#E8E8E2" opacity=".5" ${L(1.4)}/></g>`
    + `<g transform="translate(2720 334)"><path d="M-160 0 L160 0" ${L(3)}/><path d="M-150 0 L-150 -40 M150 0 L150 -40 M-150 -40 L150 -40 M-150 -20 L150 -20" ${L(3)}/><rect x="40" y="-80" width="10" height="80" fill="${C.wood}" ${L(1.4)}/><path d="M10 -120 l70 0 l-10 30 l-50 0 Z" fill="${C.teal}" ${L(1.6)}/><path d="M30 -104 l30 0" stroke="#FFF" stroke-width="3"/></g>`;
  return [
    { depth: 0.3, svg: outside('sunsetCoast', W, p) },
    { depth: 1, svg: layerSvg('road', W, H, s) },
  ];
});

// 7. Desert at sunset (finale): dunes, a lone road, long shadows.
export const desertSunset = makeScene('desertSunset', {
  width: 2800, wallY: 330, floorY: 400,
  spots: { start: 160, car: 600, dune: 1400, stopPoint: 1800, sunsetView: 2300 },
}, (opts, m) => {
  const W = m.width;
  const s = `<path d="M0 320 C500 300 900 330 1400 305 C1900 285 2300 325 ${W} 315 L${W} ${H} L0 ${H} Z" fill="#E4AE70" ${L(1.6, 0.5)}/><path d="M0 360 L${W} 360 L${W} 420 L0 420 Z" fill="#8B7B6A"/><path d="M0 390 L${W} 390" stroke="#F3E2B5" stroke-width="5" stroke-dasharray="50 40"/><path d="M0 420 L${W} 420 L${W} ${H} L0 ${H} Z" fill="#D9A064"/>`
    + `${[300, 1100, 2000, 2600].map((x) => `<g transform="translate(${x} 330)"><path d="M0 0 C-4 -20 4 -40 0 -54" stroke="#8A6240" stroke-width="5" fill="none"/><path d="M0 -54 C-20 -64 -36 -56 -44 -46 M0 -54 C20 -64 36 -56 44 -46 M0 -54 C-10 -72 -24 -78 -32 -74 M0 -54 C10 -72 24 -78 32 -74" fill="none" stroke="#5E7A4E" stroke-width="6" stroke-linecap="round"/></g>`).join('')}`
    + `<g transform="translate(1720 360)"><path d="M0 0 L0 -70" stroke="${C.woodDark}" stroke-width="6"/><path d="M-6 -70 L60 -70 L72 -58 L60 -46 L-6 -46 Z" fill="${C.cream}" ${L(2)}/><path d="M8 -58 l40 0" stroke="${C.ink}" stroke-width="3"/></g>`;
  return [
    { depth: 0.25, svg: outside('desert', W, uid(opts, 'gds')) },
    { depth: 1, svg: layerSvg('desertSunset', W, H, s) },
  ];
});

// 8. Alexandria airport: check-in with the scale, security scanner, gate seats; big windows on the apron.
export const alexAirport = makeScene('alexAirport', {
  width: 2700, wallY: 330,
  spots: { entrance: 110, checkIn: 520, scale: 640, checkInClerk: 520, queueRope: 380, security: 1320, scannerBelt: 1320, bodyScanner: 1560, gateSeats: 2050, gate: 2400, boardingDesk: 2400 },
}, (opts, m) => {
  const p = uid(opts, 'gap');
  const W = m.width;
  let extra = `<rect x="380" y="150" width="340" height="180" fill="#E4DDCF" ${L(2.4)}/><path d="M380 150 L720 150 L720 120 L380 120 Z" fill="${C.navy}" ${L(2)}/>${[0, 1, 2].map((k) => `<g transform="translate(${430 + k * 120} 136)"><rect x="-22" y="-10" width="44" height="20" rx="3" fill="${C.ink}"/>${sign(0, 6, String(k + 1), 14, C.mustard)}</g>`).join('')}`
    + `<path d="M300 380 L300 330 M440 380 L440 330 M300 340 Q370 360 440 340" fill="none" stroke="${C.steel}" stroke-width="4"/>`
    + `<g transform="translate(1320 60)"><rect x="-130" y="-20" width="260" height="40" rx="6" fill="${C.ink}"/><path d="M-100 0 l20 -12 l0 24 Z M-60 -8 l0 16 M-50 -8 l0 16 M-40 -8 l0 16" fill="${C.mustard}" stroke="${C.mustard}" stroke-width="4"/><circle cx="60" cy="0" r="10" fill="none" stroke="${C.cream}" stroke-width="3"/><path d="M66 6 l10 10" stroke="${C.cream}" stroke-width="3"/></g>`
    + `<g transform="translate(2400 70)"><rect x="-120" y="-24" width="240" height="48" rx="6" fill="${C.ink}"/><path d="M-90 4 l40 -16 l8 4 l-20 12 l26 0 l8 -6 l6 2 l-6 12 Z" fill="${C.cream}"/>${sign(50, 10, opts.gate ?? 'A7', 26, C.mustard)}</g>`
    + `${[1900, 2000, 2100, 2200].map((x) => `<path d="M${x - 40} 300 L${x + 40} 300 L${x + 36} 330 L${x - 36} 330 Z M${x - 40} 300 L${x - 36} 250 L${x + 36} 250 L${x + 40} 300" fill="#5E7C96" ${L(1.6)}/>`).join('')}`
    + `<g transform="translate(1000 110)"><rect x="-140" y="-40" width="280" height="80" rx="6" fill="#1E2738" ${L(2)}/>${[0, 1, 2].map((k) => `<path d="M-120 ${-18 + k * 20} l80 0 M-20 ${-18 + k * 20} l60 0" stroke="${C.mustard}" stroke-width="5" opacity=".8"/><circle cx="100" cy="${-18 + k * 20}" r="5" fill="${k === 1 ? C.mustard : '#8FE3A6'}"/>`).join('')}</g>`;
  return [
    { depth: 0.4, svg: outside('apron', W, p) },
    { depth: 1, svg: layerSvg('alexAirport', W, H, room(p, W, { wall: '#ECE8DE', wallPattern: 'glass', ceiling: '#DAD5C8', floor: '#D8D3C6', floorLines: 'tiles', holes: [[760, 1240, 40, 260], [1640, 2260, 40, 260]], frame: '#C9CFD3', beams: 160, beamOp: 0.18, sills: false, extra })) },
  ];
});

// 9. Abu Dhabi tower meeting room: glass, cold AC, white heat outside.
export const abuDhabiTower = makeScene('abuDhabiTower', {
  width: 2400, wallY: 330,
  spots: { door: 120, meetingTable: 1000, rashidSeat: 860, heroSeat: 1140, screen: { x: 1680, bottomY: 250 }, acVent: { x: 600, y: 40 }, coffeeTable: 2100, windowWall: [300, 2300] },
}, (opts, m) => {
  const p = uid(opts, 'gat');
  const W = m.width;
  let extra = `<path d="M40 330 L40 80 L200 80 L200 330" fill="#E7F2F4" opacity=".6" ${L(3)}/><path d="M120 80 L120 330" ${L(2)}/>`
    + `<path d="M600 34 L760 34 L760 52 L600 52 Z" fill="#F7FAFA" ${L(1.6)}/>${[620, 650, 680, 710, 740].map((x) => `<path d="M${x} 52 l0 6" ${L(1.4)}/>`).join('')}<path d="M620 66 q8 10 0 20 M660 66 q8 10 0 20 M700 66 q8 10 0 20 M740 66 q8 10 0 20" fill="none" stroke="#9FD6E4" stroke-width="3"/><path d="M640 92 l-8 -8 m8 8 l8 -8 m-8 8 l0 -14 M700 96 l-8 -8 m8 8 l8 -8 m-8 8 l0 -14" stroke="#9FD6E4" stroke-width="2.5"/>`
    + `<path d="M720 280 L1280 280 L1300 300 L700 300 Z" fill="#F7FAFA" ${L(2.4)}/><path d="M760 300 L760 330 M1240 300 L1240 330" ${L(4)}/>${[800, 940, 1080, 1200].map((x) => `<path d="M${x - 24} 280 L${x - 20} 236 L${x + 20} 236 L${x + 24} 280" fill="#2B2E36" ${L(1.6)}/>`).join('')}<ellipse cx="900" cy="276" rx="18" ry="5" fill="${C.cream}" ${L(1.2)}/><rect x="1060" y="266" width="40" height="12" rx="2" fill="${C.ink}"/>`
    + `<rect x="1540" y="110" width="280" height="140" rx="6" fill="${C.ink}"/><rect x="1552" y="120" width="256" height="120" rx="3" fill="#2B3340"/>`
    + `<g transform="translate(2100 330)"><path d="M-60 0 L-60 -60 L60 -60 L60 0" fill="#E6E2D8" ${L(2)}/><ellipse cx="-20" cy="-66" rx="16" ry="6" fill="${C.cream}" ${L(1.4)}/><path d="M10 -96 l30 0 l-4 30 l-22 0 Z" fill="${C.mustard}" ${L(1.4)}/></g>`
    + `<g transform="translate(2280 120)"><rect x="-26" y="-40" width="52" height="80" rx="8" fill="#FFF" ${L(2)}/><path d="M-6 -24 L-6 16 A12 12 0 1 0 6 16 L6 -24 Z" fill="#E7F2F4" ${L(2)}/><circle cx="0" cy="22" r="8" fill="#5FA7BF"/><path d="M14 -20 l6 0 M14 -6 l6 0 M14 8 l6 0" ${L(1.4)}/></g>`;
  return [
    { depth: 0.3, svg: outside('gulfDay', W, p) },
    { depth: 1, svg: layerSvg('abuDhabiTower', W, H, room(p, W, { wall: '#EEF3F4', wallPattern: 'glass', ceiling: '#E3E9EA', floor: '#D9DEDF', floorLines: 'tiles', holes: [[300, 1500, 40, 290], [1860, 2300, 40, 290]], frame: '#C9D4D8', beams: 160, beamCol: '#FFF3C4', beamOp: 0.25, sills: false, skirting: '#C9D4D8', extra })) },
  ];
});

// 10. Demo-day stage (Abu Dhabi): dark stage, big screen, spotlights, investors' row in the front.
export const demoStage = makeScene('demoStage', {
  width: 2600, wallY: 300, floorY: 380,
  spots: { wings: 140, podium: 760, stageScreen: { x: 1300, bottomY: 280 }, centreStage: 1300, karimBooth: 1900, investorsRow: [2150, 2500], rashidSeat: 2240, spotlight: { x: 1300, y: 20 } },
}, (opts, m) => {
  const p = uid(opts, 'gdm');
  const W = m.width;
  const defs = grad(`${p}-bg`, [[0, '#1B1F2E'], [1, '#2B3150']]) + `<radialGradient id="${p}-spot" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#FFF3C4" stop-opacity=".55"/><stop offset="1" stop-color="#FFF3C4" stop-opacity="0"/></radialGradient>`;
  let s = `<rect width="${W}" height="${H}" fill="url(#${p}-bg)"/>`;
  for (let x = 40; x < W; x += 120) s += `<path d="M${x} 30 L${x} 300" stroke="#FFF" stroke-width="1" opacity=".07"/>`;
  s += `<path d="M0 0 L${W} 0 L${W} 26 L0 26 Z" fill="#11131C"/>${[400, 900, 1300, 1700, 2200].map((x) => `<path d="M${x - 14} 26 L${x + 14} 26 L${x + 10} 44 L${x - 10} 44 Z" fill="${C.greyDark}" ${L(1.4)}/>`).join('')}`;
  s += `<path d="M1240 44 L1360 44 L1600 300 L1000 300 Z" fill="url(#${p}-spot)"/>`;
  s += `<path d="M0 300 L${W} 300 L${W} 340 L0 340 Z" fill="#3A3F52" ${L(2)}/><path d="M0 340 L${W} 340 L${W} ${H} L0 ${H} Z" fill="#232634"/><path d="M0 300 L${W} 300" stroke="${C.mustard}" stroke-width="3" opacity=".5"/>`;
  for (let x = 0; x < W; x += 90) s += `<path d="M${x} 300 L${x - 20} 340" stroke="#FFF" stroke-width="1" opacity=".12"/>`;
  s += `<path d="M0 0 L120 0 L100 300 L0 300 Z M${W - 120} 0 L${W} 0 L${W} 300 L${W - 100} 300 Z" fill="#14161F"/>`;
  s += `<g opacity=".95">${dashCrowd(2120, 2560, 420)}</g>`;
  return [{ depth: 1, svg: layerSvg('demoStage', W, H, s, defs) }];
});

// 11. Málaga at midnight: the street under the flat, Lucía's café terrace, his balcony, streetlamps.
export const malagaNight = makeScene('malagaNight', {
  width: 2800, wallY: 330,
  spots: { streetStart: 120, buildingDoor: 640, cafeTerrace: 1150, cafeDoor: 1300, cafeCounterWindow: 1450, balcony: { x: 1300, y: 160 }, streetlamps: [460, 1800, 2400], palm: 2100, seaEnd: 2650 },
}, (opts, m) => {
  const W = m.width;
  const dark = !!opts.blackout;
  const win = dark ? '#1C2340' : '#FFE9A8';
  let s = `<path d="M0 30 L2000 30 L2000 330 L0 330 Z" fill="#3B4466"/>`;
  for (let x = 60; x < 2000; x += 180) s += `<rect x="${x}" y="70" width="60" height="70" fill="${win}" opacity="${dark ? 1 : 0.85}" ${L(1.6)}/><path d="M${x - 10} 140 L${x + 70} 140" ${L(3)}/>`;
  s += `<path d="M1180 150 L1420 150 L1420 162 L1180 162 Z" fill="#2B3150" ${L(2)}/>${[1190, 1220, 1250, 1280, 1310, 1340, 1370, 1400].map((x) => `<path d="M${x} 162 L${x} 196" ${L(2)}/>`).join('')}<path d="M1180 196 L1420 196" ${L(3)}/><rect x="1250" y="80" width="100" height="70" fill="${win}" ${L(1.6)}/>`;
  s += `<path d="M560 330 L560 220 L720 220 L720 330 Z" fill="#6E4E36" ${L(2.4)}/>`;
  s += `<path d="M1000 330 L1000 210 L1620 210 L1620 330 Z" fill="#2B3150" ${L(2.4)}/><path d="M980 210 L1640 210 L1600 250 L1020 250 Z" fill="${C.cream}" ${L(2)}/>${Array.from({ length: 10 }, (_, i) => `<path d="M${1020 + i * 60} 210 L${1040 + i * 58} 250" stroke="${C.ink}" stroke-width="18" opacity=".85"/>`).join('')}${sign(1310, 200, tr(opts, 'game.sign.cafe'), 22, dark ? '#8A93B0' : '#FFE9A8')}<rect x="1060" y="262" width="200" height="68" fill="${dark ? '#1C2340' : '#FFE9A8'}" opacity=".85" ${L(1.6)}/><rect x="1380" y="262" width="200" height="68" fill="${dark ? '#1C2340' : '#FFE9A8'}" opacity=".85" ${L(1.6)}/><path d="M1290 330 L1290 262 L1350 262 L1350 330" fill="#4A3A30" ${L(2)}/>`;
  s += `<path d="M2000 330 L${W} 330 L${W} 340 L2000 340 Z" fill="${C.greyDark}"/>`;
  s += `<path d="M0 330 L${W} 330 L${W} ${H} L0 ${H} Z" fill="#4C5068"/><path d="M0 330 L${W} 330" ${L(2)}/><path d="M0 352 L${W} 352" stroke="#6A6F86" stroke-width="6"/>`;
  for (let x = 0; x < W; x += 40) s += `<path d="M${x} 360 L${x - 14} ${H}" stroke="#FFF" stroke-width="1" opacity=".08"/>`;
  [460, 1800, 2400].forEach((x) => { s += `<path d="M${x} 340 L${x} 120 Q${x} 100 ${x + 24} 100" fill="none" ${L(4)}/><path d="M${x + 14} 100 L${x + 44} 100 L${x + 38} 114 L${x + 20} 114 Z" fill="${C.greyDark}" ${L(1.6)}/>${dark ? '' : `<path d="M${x + 20} 114 L${x - 40} 340 L${x + 100} 340 L${x + 38} 114 Z" fill="#FFE9A8" opacity=".18"/><circle cx="${x + 29}" cy="112" r="6" fill="#FFE9A8"/>`}`; });
  s += `<g transform="translate(2100 340)"><path d="M0 0 C-6 -80 6 -160 0 -220" stroke="#5E4A36" stroke-width="10" fill="none"/><g fill="#2F4A3E"><path d="M0 -220 C-50 -250 -100 -230 -120 -200 C-80 -220 -40 -214 0 -220 Z"/><path d="M0 -220 C50 -250 100 -230 120 -200 C80 -220 40 -214 0 -220 Z"/><path d="M0 -220 C-30 -270 -70 -290 -90 -280 C-50 -264 -24 -244 0 -220 Z"/><path d="M0 -220 C30 -270 70 -290 90 -280 C50 -264 24 -244 0 -220 Z"/></g></g>`;
  return [
    { depth: 0.3, svg: outside('malagaNight', W, uid(opts, 'gmn')) },
    { depth: 1, svg: layerSvg('malagaNight', W, H, s) },
  ];
});

// 12. Café Lucía (inside + terrace door): counter, coffee machine, chalk menu with icons, tables.
export const cafeLucia = makeScene('cafeLucia', {
  width: 2300, wallY: 330,
  spots: { terraceDoor: 140, tables: [520, 820, 1100], counter: 1560, lucia: 1600, coffeeMachine: { x: 1700, bottomY: 250 }, menuBoard: { x: 1500, y: 110 }, cardMachine: { x: 1450, bottomY: 252 }, window: 400, backDoor: 2150 },
}, (opts, m) => {
  const p = uid(opts, 'gcl');
  const W = m.width;
  let extra = `<path d="M40 330 L40 90 L240 90 L240 330" fill="none" stroke="${C.cream}" stroke-width="8"/><path d="M40 90 L240 90 L240 330 L40 330 Z M140 90 L140 330" fill="#CFE6EE" opacity=".25" ${L(2.4)}/>`
    + `<path d="M1300 330 L1300 250 L1900 250 L1900 330" fill="${C.wood}" ${L(2.4)}/><path d="M1280 250 L1920 250 L1920 238 L1280 238 Z" fill="${C.cream}" ${L(2)}/>`
    + `<g transform="translate(1700 238)"><rect x="-70" y="-90" width="140" height="90" rx="8" fill="${C.greyLight}" ${L(2)}/><rect x="-56" y="-76" width="112" height="22" fill="${C.ink}"/><path d="M-30 -40 L-30 -20 M30 -40 L30 -20" ${L(4)}/><path d="M-40 -14 L-20 -14 L-22 0 L-38 0 Z M20 -14 L40 -14 L38 0 L22 0 Z" fill="#FFF" ${L(1.4)}/></g>`
    + `<g transform="translate(1500 110)"><rect x="-110" y="-60" width="220" height="120" fill="#2B2F2A" ${L(3)}/><path d="M-80 -30 q10 -14 20 0 q-10 14 -20 0 M-80 0 l24 0 l-4 16 l-16 0 Z M-80 28 q10 -10 20 0" fill="none" stroke="#FFF" stroke-width="2.4"/><path d="M-40 -30 l80 0 M-40 4 l60 0 M-40 32 l70 0" stroke="#FFF" stroke-width="2.4" stroke-dasharray="6 5"/>${sign(70, -24, '1€', 18, '#FFF', 700)}${sign(70, 12, '2€', 18, '#FFF', 700)}</g>`
    + `<path d="M1960 330 L1960 120 L2120 120 L2120 330" fill="#8A6240" ${L(2.4)}/>`
    + `${[600, 1000].map((x) => `<path d="M${x - 30} 70 L${x + 30} 70 L${x + 40} 90 L${x - 40} 90 Z" fill="${C.cream}" ${L(1.6)}/><path d="M${x} 28 L${x} 70" ${L(1.2)}/>`).join('')}`
    + `<path d="M300 200 C330 150 380 150 400 200" fill="none" stroke="${C.green}" stroke-width="6"/><circle cx="350" cy="160" r="6" fill="#FFF"/><circle cx="380" cy="176" r="6" fill="#FFF"/>`;
  return [
    { depth: 0.35, svg: outside('alex', W, p).replace(/g-scene-layer--alex-outside/, 'g-scene-layer--malaga-outside') },
    { depth: 1, svg: layerSvg('cafeLucia', W, H, room(p, W, { wall: '#EFE3CF', wallPattern: 'paper', paperCol: '#F6ECDC', ceiling: '#DCCDB3', floor: '#BF7A54', floorLines: 'tiles', holes: [[300, 760, 80, 250], [800, 1200, 80, 250]], frame: C.cream, beams: 120, beamOp: 0.2, wainscot: '#3F8F8B', extra })) },
  ];
});

// 13. Residency office (Abu Dhabi, modern; 44 °C outside): white + teal, number screens, quick counters.
export const residencyOffice = makeScene('residencyOffice', {
  width: 2600, wallY: 330,
  spots: { entrance: 120, heatSign: { x: 260, y: 110 }, ticketMachine: 420, waitingSeats: [700, 1000], numberScreen: { x: 850, bottomY: 150 }, counters: [1500, 1760, 2020], officerCounter: 1760, printShopDoor: 2360, photoCorner: 2480 },
}, (opts, m) => {
  const p = uid(opts, 'gro');
  const W = m.width;
  let extra = `<path d="M30 330 L30 80 L210 80 L210 330" fill="#E7F2F4" opacity=".55" ${L(3)}/><path d="M120 80 L120 330" ${L(2)}/>`
    + `<g transform="translate(260 110)"><rect x="-34" y="-50" width="68" height="100" rx="10" fill="#FFF" ${L(2)}/><path d="M-6 -34 L-6 14 A14 14 0 1 0 6 14 L6 -34 Z" fill="#FFE1D0" ${L(2)}/><circle cx="0" cy="22" r="10" fill="${C.mustard}"/><path d="M0 22 L0 -26" stroke="${C.mustard}" stroke-width="6"/>${sign(0, 44, '44°', 16, C.ink)}</g>`
    + `${[1500, 1760, 2020].map((x, i) => `<g transform="translate(${x} 0)"><rect x="-118" y="70" width="236" height="260" fill="#F6FBFA" ${L(2.4)}/><rect x="-100" y="100" width="200" height="140" fill="#E6F4F2" opacity=".7" ${L(1.6)}/><rect x="-28" y="78" width="56" height="20" rx="4" fill="${C.teal}"/>${sign(0, 94, String(i + 1), 15, '#FFF')}<path d="M-118 250 L118 250 L118 262 L-118 262 Z" fill="${C.teal}" ${L(1.6)}/></g>`).join('')}`
    + `<path d="M2280 330 L2280 120 L2440 120 L2440 330" fill="#DCE6E8" ${L(2.4)}/><rect x="2300" y="140" width="120" height="70" fill="#FFF" ${L(1.6)}/><path d="M2320 160 l80 0 M2320 180 l60 0" stroke="${C.ink}" stroke-width="3" opacity=".5"/><rect x="2330" y="96" width="60" height="18" rx="3" fill="${C.greyDark}"/><path d="M2342 105 l10 0 M2358 105 l20 0" stroke="${C.cream}" stroke-width="3"/>`
    + `<g opacity=".9">${[640, 1100].map((x) => `<path d="M${x} 330 L${x} 270" stroke="#7FA89A" stroke-width="5"/><path d="M${x} 280 C${x - 30} 260 ${x - 40} 230 ${x - 30} 210 M${x} 270 C${x + 30} 250 ${x + 40} 220 ${x + 30} 200" fill="none" stroke="${C.green}" stroke-width="9" stroke-linecap="round"/><path d="M${x - 20} 330 L${x + 20} 330 L${x + 16} 300 L${x - 16} 300 Z" fill="#E6E2D8" ${L(1.6)}/>`).join('')}</g>`;
  for (let x = 300; x < W; x += 400) extra += `<rect x="${x}" y="10" width="140" height="10" rx="3" fill="#FFF" ${L(1)}/>`;
  return [
    { depth: 0.3, svg: outside('gulfDay', W, p) },
    { depth: 1, svg: layerSvg('residencyOffice', W, H, room(p, W, { wall: '#F4F7F6', ceiling: '#E6ECEB', floor: '#E2E6E4', floorLines: 'tiles', holes: [[560, 1320, 60, 240]], frame: '#C9D4D8', beams: 150, beamCol: '#FFF3C4', beamOp: 0.3, sills: false, wainscot: '#CFE4E1', skirting: '#3F8F8B', extra })) },
  ];
});

// 14. El Infiernito: rooftop photo studio over Málaga roofs (paper backdrop, lights, rail, sea).
export const rooftopStudio = makeScene('rooftopStudio', {
  width: 2500, wallY: 330,
  spots: { stairsDoor: 130, backdrop: 900, modelMark: 900, camera: 620, softbox: [600, 1200], clothesRail: 1550, mirror: 1800, laundryLine: 2150, railing: [0, 2500] },
}, (opts, m) => {
  const W = m.width;
  let s = `<path d="M0 290 L${W} 290 L${W} ${H} L0 ${H} Z" fill="#D7C9AE"/><path d="M0 290 L${W} 290" ${L(2)}/>`;
  for (let x = 0; x < W; x += 60) s += `<path d="M${x} 290 L${x - 40} ${H}" ${L(1, 0.15)}/>`;
  s += `<path d="M0 230 L${W} 230 M0 250 L${W} 250" ${L(3)}/>${Array.from({ length: W / 40 }, (_, i) => `<path d="M${i * 40} 230 L${i * 40} 290" ${L(2)}/>`).join('')}`;
  s += `<path d="M60 290 L60 150 L200 150 L200 290" fill="#E6DCCA" ${L(2.4)}/><path d="M80 290 L80 170 L180 170 L180 290 Z" fill="#8A6240" ${L(2)}/>`;
  s += `<path d="M740 60 L1060 60 L1060 74 L740 74 Z" fill="${C.ink}"/><path d="M760 74 L1040 74 L1040 290 Q1040 330 1100 340 L700 340 Q760 330 760 290 Z" fill="#F7F1E8" ${L(2)}/><path d="M740 74 L740 340 M1060 74 L1060 340" stroke="${C.ink}" stroke-width="6"/>`;
  s += `<path d="M1950 120 L2450 150" ${L(1.6)}/>${[[2020, C.teal], [2120, '#E7D8BE'], [2240, C.mustard], [2350, C.cream]].map(([x, c]) => `<path d="M${x - 30} ${124 + (x - 1950) * 0.06} L${x + 30} ${126 + (x - 1950) * 0.06} L${x + 26} ${190 + (x - 1950) * 0.06} L${x - 26} ${188 + (x - 1950) * 0.06} Z" fill="${c}" ${L(1.6)}/>`).join('')}`;
  s += `<g transform="translate(1340 230)"><rect x="-50" y="-40" width="100" height="40" fill="#E6E2D8" ${L(2)}/><path d="M-30 -40 L-30 -70 L30 -70 L30 -40" fill="none" ${L(2)}/></g>`;
  return [
    { depth: 0.35, svg: outside('alex', W, uid(opts, 'grs')).replace(/g-scene-layer--alex-outside/, 'g-scene-layer--malaga-outside') },
    { depth: 1, svg: layerSvg('rooftopStudio', W, H, s) },
  ];
});

// 15. Style Inferno show set, in Casa Diablito: ring light, camera, rails of clothes, sign (word via t).
export const showSet = makeScene('showSet', {
  width: 2300, wallY: 328,
  spots: { host: 900, guest: 1180, ringLight: 620, camera: 1500, cameraBehind: 1500, clothesRail: 1820, mirror: 2120, speaker: { x: 300, bottomY: 334 }, sofa: 300, sign: { x: 1050, y: 90 }, door: 120 },
}, (opts, m) => {
  const p = uid(opts, 'gss');
  const W = m.width;
  const title = tr(opts, 'game.sign.showSet');
  let extra = `<g transform="translate(1050 90)"><rect x="-200" y="-40" width="400" height="80" rx="40" fill="${C.ink}" ${L(2)}/>${logoHead(-150, 0, 56, C.red)}${title ? sign(20, 10, title, 30, '#FFE9A8') : `<path d="M-90 0 l240 0" stroke="#FFE9A8" stroke-width="10" stroke-linecap="round" stroke-dasharray="40 16"/>`}</g>`
    + `<path d="M700 110 L1400 110 L1400 300 Q1400 330 1460 336 L640 336 Q700 330 700 300 Z" fill="#2A2C33" opacity=".92" ${L(2)}/><path d="M700 110 L1400 110" stroke="${C.ink}" stroke-width="8"/>`
    + `${[760, 900, 1040, 1180, 1320].map((x) => `<circle cx="${x}" cy="150" r="5" fill="#FFE9A8" opacity=".8"/>`).join('')}`
    + `<path d="M30 330 L30 110 L210 110 L210 330" fill="${C.red}" ${L(3)}/>${horns(108, 184, 132, 184, 0.9, 18)}`
    + `<path d="M1960 330 L1960 160 L2280 160 L2280 330" fill="#E9DFCC" opacity=".6" ${L(2)}/>`
    + `${[260, 1000, 1600, 2100].map((x) => `<circle cx="${x}" cy="14" r="5" fill="${C.ink}"/><circle cx="${x}" cy="14" r="2.2" fill="${C.holoGlow}"/>`).join('')}`;
  const v = vignette(p, W, '#1B1E2E', 0.22);
  return [
    { depth: 0.3, svg: outside('malagaNight', W, p) },
    { depth: 1, svg: layerSvg('showSet', W, H, room(p, W, { wallY: 328, wall: '#E9DFCF', ceiling: '#CFC2AC', floor: '#9C7352', floorLines: 'planks', holes: [[1460, 1640, 90, 240]], frame: C.cream, extra }) + v.body, v.defs) },
  ];
});

export const scenes2 = { valladolidHall, examHall, alexFlat, eidAlex, diablitoInterior, road, desertSunset, alexAirport, abuDhabiTower, demoStage, malagaNight, cafeLucia, residencyOffice, rooftopStudio, showSet };
