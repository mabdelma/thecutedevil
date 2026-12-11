// The Cute Devil game art: background scenes (no props, no characters). Owner: ART.
// Each scene is a function (opts) => { width, height, floorY, layers:[{depth, svg}], spots } that also
// carries width/height/floorY/spots/layers as properties, so both scenes.office.layers and
// scenes.office({ t }).layers work. Layers are drawn back to front; depth < 1 scrolls slower (parallax).
// Coordinates are scene units (the hero is ~170 tall). Characters' feet go on floorY.
import { C, uid, svgRoot, ink, r, esc, tr, logoHead } from './util.js';

const FONT = 'Inter, system-ui, sans-serif';
const layerSvg = (key, w, h, body, defs = '') => svgRoot({ cls: `g-scene-layer g-scene-layer--${key}`, vb: [0, 0, w, h], body, defs }).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMinYMin meet"');
const sign = (x, y, s, size, col = C.ink, anchor = 'middle', weight = 900) => (s ? `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${col}" text-anchor="${anchor}" letter-spacing=".5">${esc(s)}</text>` : '');

function makeScene(build, meta) {
  const fn = (opts = {}) => ({ ...meta, layers: build(opts) });
  Object.assign(fn, meta);
  Object.defineProperty(fn, 'layers', { get: () => build({}), enumerable: true });
  return fn;
}

// ======================================================================= OFFICE (Málaga)
const OW = 2400;
const OH = 450;
const OFLOOR = 390;
const OWALL = 330; // where the back wall meets the floor
const OWIN = [[930, 1130], [1580, 1740]]; // window holes (x ranges), y 86..250

const OFFICE_SPOTS = {
  entranceDoor: 95, // background: glass entrance, the hero walks in from here (start x ≈ 150)
  ticketMachine: 330,
  queueScreen: { x: 785, bottomY: 172 }, // prop bottom edge sits at y 172 (on the wall above the seats)
  firstChair: 480, // props.chair alone, left of row A (the Ex false-alarm: the shadow dives under it)
  chairRowA: 640, // props.chairRow({count:4}) centre
  chairRowB: 930,
  window1: 1030,
  vendingMachine: 1300,
  photoBooth: 1480,
  plant: 1580,
  window2: 1660,
  counter: 2080, // props.counter centre; the clerk stands at ≈ 2080 (behind it, draw the counter above him)
  customerSpot: 1950, // where the hero stands to talk to the clerk
  exit: 2340,
};

function officeOutside(opts) {
  const p = uid(opts, 'gso');
  const defs = `<linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D6E8"/><stop offset=".7" stop-color="#E8F1EC"/><stop offset="1" stop-color="#FFEFD2"/></linearGradient>`;
  let houses = '';
  for (let i = 0; i < 26; i++) {
    const x = i * 96 + ((i * 37) % 40);
    const w = 70 + ((i * 53) % 50);
    const h = 40 + ((i * 29) % 60);
    houses += `<rect x="${x}" y="${232 - h}" width="${w}" height="${h + 30}" fill="${i % 3 ? '#FBF5EA' : '#F2E3C9'}" stroke="${C.ink}" stroke-width="1.2" stroke-opacity=".45"/>`
      + `<path d="M${x + 12} ${246 - h} h10 M${x + 36} ${246 - h} h10 M${x + 12} ${262 - h} h10 M${x + 36} ${262 - h} h10" stroke="${C.sea}" stroke-width="5"/>`;
  }
  const palm = (x, s) => `<g transform="translate(${x} 250) scale(${s})"><path d="M0 0 C-4 -40 4 -80 0 -110" stroke="${C.woodDark}" stroke-width="7" fill="none"/><g fill="${C.greenDark}"><path d="M0 -110 C-30 -126 -56 -112 -70 -96 C-44 -106 -22 -104 0 -110 Z"/><path d="M0 -110 C30 -126 56 -112 70 -96 C44 -106 22 -104 0 -110 Z"/><path d="M0 -110 C-16 -136 -40 -146 -52 -140 C-30 -132 -14 -122 0 -110 Z"/><path d="M0 -110 C16 -136 40 -146 52 -140 C30 -132 14 -122 0 -110 Z"/></g></g>`;
  const body = `<rect width="${OW}" height="${OH}" fill="url(#${p}-sky)"/>`
    + `<circle cx="1180" cy="70" r="34" fill="#FFF7D6"/><circle cx="1180" cy="70" r="58" fill="#FFF7D6" opacity=".35"/>`
    + `<path d="M1400 170 C1480 120 1560 100 1640 110 C1700 118 1760 140 1820 170 Z" fill="#CBBE9C" stroke="${C.ink}" stroke-width="1.2" stroke-opacity=".5"/><path d="M1540 112 h24 v-14 h8 v14 h20 v-10 h8 v12 h24 v8 h-84 Z" fill="#E7D7B5" stroke="${C.ink}" stroke-width="1" stroke-opacity=".5"/>`
    + `<path d="M0 170 L${OW} 170 L${OW} 200 L0 200 Z" fill="${C.sea}"/><path d="M60 182 h80 M400 188 h120 M900 180 h60 M1300 190 h140 M2000 184 h90" stroke="#FFF" stroke-width="2" opacity=".7"/>`
    + houses + palm(980, 1) + palm(1090, 0.8) + palm(1700, 1.1) + palm(1800, 0.85)
    + `<rect y="250" width="${OW}" height="${OH - 250}" fill="#E7DCC6"/>`;
  return layerSvg('office-outside', OW, OH, body, defs);
}

function officeRoom(opts) {
  const p = uid(opts, 'gsr');
  const word = (k) => tr(opts, k);
  const holes = OWIN.map(([a, b]) => `M${a} 86 L${a} 250 L${b} 250 L${b} 86 Z`).join(' ');
  const defs = `<linearGradient id="${p}-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4D2" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4D2" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D6CCBA"/><stop offset="1" stop-color="#E8E0D2"/></linearGradient>`;
  // wall with window holes (evenodd)
  let s = `<path d="M0 0 L${OW} 0 L${OW} ${OWALL} L0 ${OWALL} Z ${holes}" fill="#F3EBDD" fill-rule="evenodd"/>`;
  s += `<path d="M0 0 L${OW} 0 L${OW} 34 L0 34 Z" fill="#E3DACB"/><path d="M0 34 L${OW} 34" stroke="${C.ink}" stroke-width="1.6"/>`;
  for (let x = 150; x < OW; x += 300) s += `<rect x="${x}" y="8" width="120" height="14" rx="3" fill="#FFFDF4" stroke="${C.ink}" stroke-width="1.2"/>`;
  // wainscot + rail
  s += `<path d="M0 262 L${OW} 262 L${OW} ${OWALL} L0 ${OWALL} Z" fill="#E1D8C7"/><path d="M0 262 L${OW} 262" stroke="${C.ink}" stroke-width="1.6"/><path d="M0 268 L${OW} 268" stroke="${C.ink}" stroke-width=".8" opacity=".4"/>`;
  for (let x = 40; x < OW; x += 80) s += `<path d="M${x} 274 L${x} 324" stroke="${C.ink}" stroke-width=".8" opacity=".18"/>`;
  // windows: frames, sills, sunbeams on the floor
  OWIN.forEach(([a, b]) => {
    s += `<path d="M${a} 86 L${b} 86 L${b} 250 L${a} 250 Z" fill="none" stroke="${C.cream}" stroke-width="8"/><path d="M${a} 86 L${b} 86 L${b} 250 L${a} 250 Z M${(a + b) / 2} 86 L${(a + b) / 2} 250 M${a} 150 L${b} 150" fill="none" stroke="${C.ink}" stroke-width="2"/>`
      + `<path d="M${a - 10} 250 L${b + 10} 250 L${b + 14} 258 L${a - 14} 258 Z" fill="#FFFDF4" stroke="${C.ink}" stroke-width="1.6"/>`
      + `<path d="M${a + 12} 96 L${a + 40} 96 L${a + 12} 140 Z M${(a + b) / 2 + 12} 96 L${(a + b) / 2 + 30} 96 L${(a + b) / 2 + 12} 124 Z" fill="#FFF" opacity=".45"/>`
      + `<path d="M${a} 258 L${b} 258 L${b + 150} ${OH} L${a + 150} ${OH} Z" fill="url(#${p}-sun)"/>`;
  });
  // floor
  s += `<path d="M0 ${OWALL} L${OW} ${OWALL} L${OW} ${OH} L0 ${OH} Z" fill="url(#${p}-floor)"/><path d="M0 ${OWALL} L${OW} ${OWALL}" stroke="${C.ink}" stroke-width="2"/>`;
  for (let i = -8; i <= 32; i++) {
    const x0 = i * 100;
    s += `<path d="M${x0} ${OWALL} L${x0 + (x0 - OW / 2) * 0.35} ${OH}" stroke="${C.ink}" stroke-width=".9" opacity=".14"/>`;
  }
  [352, 378, 410].forEach((y) => { s += `<path d="M0 ${y} L${OW} ${y}" stroke="${C.ink}" stroke-width=".9" opacity=".14"/>`; });
  // sunbeams over the floor (drawn again lightly)
  OWIN.forEach(([a, b]) => { s += `<path d="M${a + 60} ${OWALL} L${b + 60} ${OWALL} L${b + 170} ${OH} L${a + 170} ${OH} Z" fill="#FFF4D2" opacity=".28"/>`; });
  // queue tape + floor arrows (yellow tape, no words)
  s += `<path d="M230 404 L560 404" stroke="${C.mustard}" stroke-width="5" stroke-dasharray="18 8"/>`;
  [1700, 1820].forEach((x) => { s += `<path d="M${x} 418 l40 0 l0 -6 l18 10 l-18 10 l0 -6 l-40 0 Z" fill="${C.mustard}" opacity=".8"/>`; });
  s += `<path d="M1910 370 L2250 370" stroke="${C.mustard}" stroke-width="4"/><path d="M1910 366 L2250 366" stroke="${C.ink}" stroke-width="1" opacity=".3"/>`;

  // entrance (glass door) at the far left
  s += `<path d="M30 92 L160 92 L160 ${OWALL} L30 ${OWALL} Z" fill="#D8ECEF" stroke="${C.ink}" stroke-width="3"/><path d="M95 92 L95 ${OWALL}" stroke="${C.ink}" stroke-width="3"/><path d="M40 210 L86 210 M104 210 L150 210" stroke="${C.steel}" stroke-width="6" stroke-linecap="round"/><path d="M40 100 L70 100 L40 160 Z M106 100 L130 100 L106 140 Z" fill="#FFF" opacity=".6"/><path d="M22 84 L168 84 L168 92 L22 92 Z" fill="${C.greyLight}" stroke="${C.ink}" stroke-width="2"/>`;
  // big office sign (pictogram + optional word)
  const office = word('game.sign.office');
  s += `<g transform="translate(700 58)"><rect x="-230" y="-22" width="460" height="44" rx="6" fill="${C.navy}" stroke="${C.ink}" stroke-width="2"/><g transform="translate(${office ? -200 : 0} 0)"><circle r="14" fill="none" stroke="${C.cream}" stroke-width="2.5"/><path d="M-14 0 h28 M0 -14 C-8 -6 -8 6 0 14 C8 6 8 -6 0 -14" fill="none" stroke="${C.cream}" stroke-width="2"/></g>${sign(office ? 14 : 0, 7, office, 20, C.cream)}</g>`;
  // notice board
  s += `<g transform="translate(470 130)"><rect x="-70" y="-40" width="140" height="92" fill="#C9A77C" stroke="${C.ink}" stroke-width="2.5"/><rect x="-60" y="-32" width="36" height="46" fill="#FFF" stroke="${C.ink}" stroke-width="1" transform="rotate(-4 -42 -9)"/><rect x="-16" y="-30" width="34" height="40" fill="#FFFBE0" stroke="${C.ink}" stroke-width="1" transform="rotate(3 1 -10)"/><rect x="26" y="-28" width="34" height="50" fill="#FFF" stroke="${C.ink}" stroke-width="1"/><rect x="-50" y="18" width="50" height="26" fill="#E6F2F2" stroke="${C.ink}" stroke-width="1"/><g fill="${C.teal}"><circle cx="-42" cy="-30" r="2.5"/><circle cx="1" cy="-28" r="2.5"/><circle cx="43" cy="-26" r="2.5"/><circle cx="-25" cy="20" r="2.5"/></g><path d="M-54 -20 h22 M-54 -12 h18 M-10 -18 h20 M-10 -10 h16 M32 -16 h20 M32 -8 h20 M32 0 h14" stroke="${C.ink}" stroke-width="1.5" opacity=".5"/></g>`;
  // wall clock
  s += `<g transform="translate(1390 100)"><circle r="24" fill="#FFF" stroke="${C.ink}" stroke-width="3"/><path d="M0 0 L0 -15 M0 0 L11 6" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/><circle r="2.5" fill="${C.ink}"/></g>`;
  // water cooler (background furniture)
  s += `<g transform="translate(2250 ${OWALL})"><rect x="-16" y="-96" width="32" height="96" rx="4" fill="#F7F7F2" stroke="${C.ink}" stroke-width="2"/><path d="M-12 -96 C-14 -130 14 -130 12 -96 Z" fill="#CDEBF2" stroke="${C.ink}" stroke-width="2"/><rect x="-6" y="-80" width="12" height="8" fill="${C.teal}"/></g>`;
  // service counters backdrop: desks 1 and 2 closed (blinds), desk 3 open (behind the counter prop)
  const booth = (x, n, closed) => `<g transform="translate(${x} 0)"><rect x="-108" y="60" width="216" height="${OWALL - 60}" fill="#E4DDCF" stroke="${C.ink}" stroke-width="2.5"/><rect x="-90" y="96" width="180" height="140" fill="${closed ? '#CFC7B6' : '#F7F2E8'}" stroke="${C.ink}" stroke-width="2"/>${closed ? [0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M-90 ${110 + k * 18} L90 ${110 + k * 18}" stroke="${C.ink}" stroke-width="1.5" opacity=".5"/>`).join('') + `<path d="M-20 150 L20 190 M20 150 L-20 190" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity=".6"/>` : `<rect x="-70" y="120" width="56" height="70" fill="#FFF" stroke="${C.ink}" stroke-width="1"/><rect x="10" y="114" width="60" height="38" fill="#E9F4F4" stroke="${C.ink}" stroke-width="1"/><path d="M-60 134 h36 M-60 146 h30 M-60 158 h36" stroke="${C.ink}" stroke-width="1.5" opacity=".45"/>`}<rect x="-26" y="66" width="52" height="24" rx="4" fill="${C.ink}"/>${sign(0, 85, String(n), 19, C.mustard)}</g>`;
  s += booth(1862, 2, true) + booth(2080, 3, false);
  // exit sign + door at the right
  s += `<path d="M2300 110 L2390 110 L2390 ${OWALL} L2300 ${OWALL} Z" fill="#E6E2D8" stroke="${C.ink}" stroke-width="3"/><circle cx="2380" cy="230" r="4" fill="${C.ink}"/><g transform="translate(2345 92)"><rect x="-28" y="-12" width="56" height="24" rx="3" fill="${C.green}" stroke="${C.ink}" stroke-width="1.5"/><path d="M-12 6 L-4 -4 L4 0 L10 -6 M-4 -4 L-8 6 M4 0 L8 8" stroke="#FFF" stroke-width="2.2" fill="none" stroke-linecap="round"/><circle cx="-2" cy="-8" r="2.5" fill="#FFF"/><path d="M14 -2 h8 l-3 -3 M22 -2 l-3 3" stroke="#FFF" stroke-width="2" fill="none"/></g>`;
  // "please wait / silence" pictogram near seats
  s += `<g transform="translate(1180 120)"><circle r="16" fill="#FFF" stroke="${C.ink}" stroke-width="2"/><path d="M-6 -2 C-6 -10 6 -10 6 -2 L6 6 L-6 6 Z" fill="${C.ink}"/><path d="M-11 -11 L11 11" stroke="${C.ink}" stroke-width="2.5"/></g>`;
  // ceiling vent + a pillar between seats and machines
  s += `<path d="M1200 34 L1200 ${OWALL} L1240 ${OWALL} L1240 34 Z" fill="#EDE4D4" stroke="${C.ink}" stroke-width="2"/><path d="M1200 262 L1240 262" stroke="${C.ink}" stroke-width="1.6"/>`;
  return layerSvg('office-room', OW, OH, s, defs);
}

export const office = makeScene((opts) => [
  { depth: 0.35, svg: officeOutside(opts) },
  { depth: 1, svg: officeRoom(opts) },
], { key: 'office', width: OW, height: OH, floorY: OFLOOR, wallY: OWALL, spots: OFFICE_SPOTS });

// ======================================================================= CASA DIABLITO (night)
const HW = 2200;
const HH = 450;
const HFLOOR = 390;
const HWALL = 328;
const HWIN = [640, 820]; // window hole x range, y 90..240

const LAND = 380; // the flat starts here; the stairwell landing is x 0..~430 (dollhouse cutaway)
const HTOTAL = HW + LAND;
const CASA_SPOTS = {
  landing: 215, // centre of the stairwell landing (Part B opens here, hero outside the flat)
  lightSwitch: { x: 100, bottomY: 280 }, // background switch on the landing wall
  dividingWall: { from: 430, to: 610 }, // cutaway wall between landing and flat (door sits in it)
  door: 520, // props.door centre (red door, horn knocker), bottom at floorY - 4
  smartLock: { x: 445, bottomY: 262 }, // on the dividing wall, landing side of the door
  coatRack: 700,
  perfumeShelf: 900, // props.perfumeShelf centre (shelf + stool)
  window: 1110, // background window (night view)
  sofa: 1380,
  sideTable: 1550, // speaker (GLITCH) on top
  speaker: { x: 1550, bottomY: 334 },
  desk: 1780, // deskLamp on the desk
  deskLamp: { x: 1830, bottomY: 313 },
  bathroomDoor: 2030, // background door; fan above it
  fan: { x: 2030, bottomY: 92 },
  balconyDoor: 2310, // props.balconyDoor centre; Fitna comes in from here
  plant: 2500,
};

function casaOutside(opts) {
  const p = uid(opts, 'gco');
  const defs = `<linearGradient id="${p}-n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1630"/><stop offset="1" stop-color="#2D3E6B"/></linearGradient>`;
  let stars = '';
  for (let i = 0; i < 48; i++) stars += `<circle cx="${(i * 137) % HTOTAL}" cy="${10 + ((i * 71) % 140)}" r="${i % 4 ? 1 : 1.8}" fill="${C.cream}" opacity="${i % 3 ? 0.6 : 0.9}"/>`;
  let lights = '';
  for (let i = 0; i < 70; i++) lights += `<rect x="${(i * 89) % HTOTAL}" y="${206 + ((i * 13) % 24)}" width="4" height="4" fill="#FFE9A8" opacity=".8"/>`;
  const body = `<rect width="${HTOTAL}" height="${HH}" fill="url(#${p}-n)"/>${stars}<path d="M1150 110 A26 26 0 1 0 1176 152 A20 20 0 0 1 1150 110 Z" fill="${C.cream}"/>`
    + `<path d="M0 200 L${HTOTAL} 200 L${HTOTAL} 240 L0 240 Z" fill="#16224A"/>${lights}<path d="M0 240 L${HTOTAL} 240 L${HTOTAL} ${HH} L0 ${HH} Z" fill="#101833"/>`
    + `<path d="M980 228 h60 M1160 222 h40" stroke="#FFE9A8" stroke-width="2" opacity=".6"/>`;
  return layerSvg('casa-outside', HTOTAL, HH, body, defs);
}

function casaRoom(opts) {
  const p = uid(opts, 'gcr');
  const defs = `<linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9CDB9"/><stop offset="1" stop-color="#EFE5D3"/></linearGradient>`
    + `<radialGradient id="${p}-vig" cx="50%" cy="55%" r="75%"><stop offset=".55" stop-color="#0D1630" stop-opacity="0"/><stop offset="1" stop-color="#0D1630" stop-opacity=".32"/></radialGradient>`
    + `<linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8C6647"/><stop offset="1" stop-color="#A47A55"/></linearGradient>`;
  const [a, b] = HWIN;
  let s = `<path d="M0 0 L${HW} 0 L${HW} ${HWALL} L0 ${HWALL} Z M${a} 90 L${a} 240 L${b} 240 L${b} 90 Z" fill="url(#${p}-wall)" fill-rule="evenodd"/>`;
  // ceiling + cornice + GLITCH sensors (cyan dots: she is in every room)
  s += `<path d="M0 0 L${HW} 0 L${HW} 26 L0 26 Z" fill="#CFC2AC"/><path d="M0 26 L${HW} 26 M0 31 L${HW} 31" stroke="${C.ink}" stroke-width="1.4"/>`;
  [260, 900, 1500, 2000].forEach((x) => { s += `<circle cx="${x}" cy="14" r="5" fill="${C.ink}"/><circle cx="${x}" cy="14" r="2.2" fill="${C.holoGlow}"/>`; });
  // pendant light (off)
  s += `<path d="M1000 31 L1000 70" stroke="${C.ink}" stroke-width="1.6"/><path d="M984 70 L1016 70 L1024 86 L976 86 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/>`;
  // window
  s += `<path d="M${a} 90 L${b} 90 L${b} 240 L${a} 240 Z" fill="none" stroke="${C.cream}" stroke-width="8"/><path d="M${a} 90 L${b} 90 L${b} 240 L${a} 240 Z M${(a + b) / 2} 90 L${(a + b) / 2} 240" fill="none" stroke="${C.ink}" stroke-width="2.2"/><path d="M${a - 8} 240 L${b + 8} 240 L${b + 12} 248 L${a - 12} 248 Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/><path d="M${a + 14} 100 L${a + 40} 100 L${a + 14} 140 Z" fill="#FFF" opacity=".18"/>`;
  s += `<path d="M${a - 24} 82 L${a - 6} 82 L${a - 4} 250 L${a - 26} 254 Z M${b + 6} 82 L${b + 24} 82 L${b + 26} 254 L${b + 4} 250 Z" fill="#B9C3C9" stroke="${C.ink}" stroke-width="1.6"/><path d="M${a - 30} 80 L${b + 30} 80" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
  // moonlight on the floor
  s += `<path d="M${a} ${HWALL} L${b} ${HWALL} L${b + 90} ${HH} L${a + 40} ${HH} Z" fill="#C9D7F0" opacity=".14"/>`;
  // framed print (the shadow's head) + small frame
  s += `<g transform="translate(1000 150)"><rect x="-44" y="-52" width="88" height="104" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><rect x="-34" y="-42" width="68" height="84" fill="#F7EEDF" stroke="${C.ink}" stroke-width="1"/>${logoHead(0, 0, 54, C.red)}</g>`;
  s += `<g transform="translate(880 130)"><rect x="-30" y="-24" width="60" height="48" fill="${C.cream}" stroke="${C.ink}" stroke-width="2.5"/><path d="M-22 14 L-6 -6 L6 8 L14 0 L22 14 Z" fill="${C.sea}" stroke="${C.ink}" stroke-width="1.2"/><circle cx="12" cy="-10" r="5" fill="#FFF7D6"/></g>`;
  // bookshelf above desk
  s += `<g transform="translate(1400 150)"><path d="M-90 0 L90 0" stroke="${C.ink}" stroke-width="6"/><path d="M-90 0 L90 0" stroke="${C.wood}" stroke-width="3.5"/>${[[-80, 34, C.teal], [-66, 30, C.cream], [-54, 38, C.navy], [-40, 28, C.mustard], [-28, 36, C.greyDark], [20, 30, '#8FA79A'], [32, 34, C.cream]].map(([x, h, c]) => `<rect x="${x}" y="${-h}" width="11" height="${h}" fill="${c}" stroke="${C.ink}" stroke-width="1.2"/>`).join('')}<path d="M44 -2 L76 -22 L80 -16 L48 4 Z" fill="${C.olive}" stroke="${C.ink}" stroke-width="1.2"/></g>`;
  // bathroom door (background) + light switch
  s += `<g transform="translate(1650 ${HWALL})"><path d="M-62 0 L-62 -222 L62 -222 L62 0" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><path d="M-52 0 L-52 -212 L52 -212 L52 0 Z" fill="#E9DFCC" stroke="${C.ink}" stroke-width="2.4"/><path d="M-40 -198 L40 -198 L40 -120 L-40 -120 Z M-40 -104 L40 -104 L40 -16 L-40 -16 Z" fill="none" stroke="${C.ink}" stroke-width="1.4" opacity=".45"/><circle cx="38" cy="-110" r="5" fill="${C.steel}" stroke="${C.ink}" stroke-width="1.4"/><g transform="translate(0 -160)"><path d="M0 -12 C6 -4 9 1 9 5 A9 9 0 0 1 -9 5 C-9 1 -6 -4 0 -12 Z" fill="${C.sea}" stroke="${C.ink}" stroke-width="1.4"/></g></g>`;
  s += `<rect x="1726" y="210" width="12" height="20" rx="2" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.4"/><circle cx="1732" cy="220" r="2" fill="${C.ink}"/>`;
  // skirting + floor
  s += `<path d="M0 ${HWALL - 10} L${HW} ${HWALL - 10} L${HW} ${HWALL} L0 ${HWALL} Z" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/>`;
  s += `<path d="M0 ${HWALL} L${HW} ${HWALL} L${HW} ${HH} L0 ${HH} Z" fill="url(#${p}-floor)"/><path d="M0 ${HWALL} L${HW} ${HWALL}" stroke="${C.ink}" stroke-width="2"/>`;
  [346, 368, 394, 424].forEach((y, i) => {
    s += `<path d="M0 ${y} L${HW} ${y}" stroke="${C.ink}" stroke-width="1" opacity=".22"/>`;
    for (let x = (i * 70) % 160; x < HW; x += 160) s += `<path d="M${x} ${y} L${x + (i ? 0 : 0)} ${[368, 394, 424, 450][i]}" stroke="${C.ink}" stroke-width="1" opacity=".18"/>`;
  });
  // rug under the sofa
  s += `<path d="M860 372 L1150 372 L1190 424 L820 424 Z" fill="#E6DCC8" stroke="${C.ink}" stroke-width="2"/><path d="M872 380 L1140 380 L1172 416 L838 416 Z" fill="none" stroke="${C.teal}" stroke-width="2.4" stroke-dasharray="10 6"/>`;
  // night vignette
  // stairwell landing (x 0..430) + cutaway dividing wall (430..610) with the door opening
  let land = `<path d="M0 0 L440 0 L440 ${HWALL} L0 ${HWALL} Z" fill="#C9CCC2"/><path d="M0 0 L440 0 L440 26 L0 26 Z" fill="#B7BAB0"/><path d="M0 26 L440 26" stroke="${C.ink}" stroke-width="1.4"/>`
    + `<path d="M0 200 L440 200" stroke="${C.ink}" stroke-width="1.2" opacity=".35"/><path d="M0 200 L440 200 L440 ${HWALL} L0 ${HWALL} Z" fill="#B3B7AC" opacity=".6"/>`
    + `<path d="M0 ${HWALL} L440 ${HWALL} L440 ${HH} L0 ${HH} Z" fill="#9C9E96"/><path d="M0 ${HWALL} L440 ${HWALL}" stroke="${C.ink}" stroke-width="2"/>`
    + [356, 384, 416].map((y) => `<path d="M0 ${y} L440 ${y}" stroke="${C.ink}" stroke-width="1" opacity=".2"/>`).join('')
    // stairs going down (left) + banister
    + `<path d="M0 ${HWALL + 6} L60 ${HWALL + 6} L60 ${HWALL + 30} L30 ${HWALL + 30} L30 ${HWALL + 56} L0 ${HWALL + 56} Z" fill="#878A82" stroke="${C.ink}" stroke-width="1.6"/>`
    + `<path d="M0 150 L150 230 L150 ${HFLOOR}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/><path d="M0 150 L150 230" fill="none" stroke="${C.wood}" stroke-width="3" stroke-linecap="round"/>${[30, 60, 90, 120].map((x) => `<path d="M${x} ${166 + x * 0.53} L${x} ${HFLOOR - 20 + x * 0.1}" stroke="${C.ink}" stroke-width="2.2"/>`).join('')}`
    // landing light (off) + neighbour's plant + doormat
    + `<path d="M260 26 L260 46" stroke="${C.ink}" stroke-width="1.6"/><ellipse cx="260" cy="54" rx="22" ry="10" fill="#E8E6DC" stroke="${C.ink}" stroke-width="2"/>`
    + `<path d="M300 ${HFLOOR - 4} L430 ${HFLOOR - 4} L440 ${HFLOOR + 10} L290 ${HFLOOR + 10} Z" fill="#7D6A52" stroke="${C.ink}" stroke-width="1.6"/>`
    + `<g transform="translate(100 280)"><rect x="-9" y="-26" width="18" height="26" rx="3" fill="${C.cream}" stroke="${C.ink}" stroke-width="1.6"/><rect x="-4" y="-19" width="8" height="12" rx="1.5" fill="#E8E6DC" stroke="${C.ink}" stroke-width="1.2"/><circle cx="0" cy="-30" r="2.4" fill="${C.mustard}"/></g>`;
  // dividing wall: cutaway section (hatched) above the door, wall faces either side
  const wall = `<path d="M430 0 L610 0 L610 ${HWALL} L430 ${HWALL} Z" fill="#E4D9C6" stroke="${C.ink}" stroke-width="2.4"/>`
    + `<path d="M430 0 L448 0 L448 ${HFLOOR + 6} L430 ${HFLOOR + 6} Z M592 0 L610 0 L610 ${HFLOOR + 6} L592 ${HFLOOR + 6} Z" fill="${C.ink}"/>`
    + `<path d="M448 0 L592 0 L592 30 L448 30 Z" fill="#CFC2AC" stroke="${C.ink}" stroke-width="1.4"/>`;
  s = `<g transform="translate(${LAND} 0)">${s}</g>${land}${wall}<rect width="${HTOTAL}" height="${HH}" fill="url(#${p}-vig)"/>`;
  return layerSvg('casa-room', HTOTAL, HH, s, defs);
}

export const casa = makeScene((opts) => [
  { depth: 0.3, svg: casaOutside(opts) },
  { depth: 1, svg: casaRoom(opts) },
], { key: 'casa', width: HTOTAL, height: HH, floorY: HFLOOR, wallY: HWALL, spots: CASA_SPOTS });

export const scenes = { office, casa };
// keep linters quiet about helpers used only in some builds
void ink; void r;
