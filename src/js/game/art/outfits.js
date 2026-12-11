// The Cute Devil game art: wardrobe for Style Inferno (the look-builder). Owner: ART.
// Usage: characters.devil({ outfit: ['cardigan-open', 'scarf', 'sneakers-white'] }) — works on the devil and on
// every humanoid of the cast (brad, vali, dash, omar, karim, crowd…). Each item is drawn in the wearer's own
// geometry `G` (see devil.js / characters.js) into slots: torso, neck, head, arm(sx), leg(sx).
// Every item is wrapped in <g class="g-outfit g-outfit--<key>" data-slot="…"> and adds `g-hide-<part>` classes to
// the root <svg> so base clothes underneath disappear (top | jacket | pants | socks | shoes).
import { C, ink, r, horns, logoHead } from './util.js';

const OAT = '#E7D8BE';
const OAT_D = '#CDBB9C';
const BEIGE = '#D8C3A0';
const BEIGE_D = '#BFA67F';
const CAMEL = '#B98A57';
const NAVY = '#26324D';

// ---------- geometry helpers (all absolute coords in the wearer's space; y grows down, floor = G.floor)
const P = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${r(x)} ${r(y)}`).join(' ') + ' Z';
function torsoD(G, { top = G.shY - 16, bottom = G.hipY + 20, widen = 1, flare = 1 } = {}) {
  const { cx, sw, hw } = G;
  const s = sw * widen;
  const h = hw * widen * flare;
  return `M${r(cx - s * 0.62)} ${r(top)} C${r(cx - s)} ${r(top + 10)} ${r(cx - s * 1.06)} ${r(top + 60)} ${r(cx - s * 1.02)} ${r(top + 150)} L${r(cx - h * 1.06)} ${r(bottom)} L${r(cx + h * 1.06)} ${r(bottom)} L${r(cx + s * 1.02)} ${r(top + 150)} C${r(cx + s * 1.06)} ${r(top + 60)} ${r(cx + s)} ${r(top + 10)} ${r(cx + s * 0.62)} ${r(top)} Z`;
}
function sleeveD(G, sx, len = 1, widen = 1) {
  const x = G.cx + sx * G.ax;
  const y0 = G.ay;
  const L = G.armL * len;
  const w = G.aw * widen;
  const x1 = x + sx * G.armSlant * len;
  return `M${r(x - w * 1.15)} ${r(y0 + 8)} C${r(x - w * 1.25)} ${r(y0 - w * 1.7)} ${r(x + w * 1.25)} ${r(y0 - w * 1.7)} ${r(x + w * 1.15)} ${r(y0 + 8)} L${r(x1 + w * 0.95)} ${r(y0 + L)} L${r(x1 - w * 0.95)} ${r(y0 + L)} Z`;
}
function legD(G, sx, { top = G.legTop, bottom = G.ankle, widen = 1 } = {}) {
  const x = G.cx + sx * G.lx;
  const t = G.lwTop * widen;
  const b = G.lwAnkle * widen;
  const f = (bottom - G.legTop) / (G.ankle - G.legTop);
  const bw = t + (b - t) * Math.min(1, f);
  return P([[x - t, top], [x + t, top], [x + bw, bottom], [x - bw, bottom]]);
}
function shoeD(G, sx, chunky = 1) {
  const x = G.cx + sx * G.lx + sx * G.lwAnkle * 0.25;
  const f = G.floor;
  const w = G.lwAnkle * 1.35 * chunky;
  return `M${r(x - w)} ${r(f)} C${r(x - w * 1.1)} ${r(f - 60 * chunky)} ${r(x - w * 0.5)} ${r(f - 78 * chunky)} ${r(x)} ${r(f - 78 * chunky)} C${r(x + w * 0.8)} ${r(f - 78 * chunky)} ${r(x + w * 1.25)} ${r(f - 40 * chunky)} ${r(x + w * 1.2)} ${r(f)} Z`;
}
const st = (w = 7) => ink(w);

// ---------- items -------------------------------------------------------------------------------
const cardiganSleeves = (G, sx) => `<path d="${sleeveD(G, sx, 0.98, 1.08)}" fill="${OAT}" ${st()}/><path d="M${r(G.cx + sx * G.ax + sx * G.armSlant * 0.9 - G.aw)} ${r(G.ay + G.armL * 0.9)} l${r(G.aw * 2)} 0" stroke="${C.ink}" stroke-width="26" stroke-dasharray="2.5 9" opacity=".35"/>`;
const knitTexture = (G) => `<path d="M${r(G.cx - G.sw * 0.8)} ${r(G.shY + 120)} l0 ${r(G.hipY - G.shY - 140)} M${r(G.cx - G.sw * 0.5)} ${r(G.shY + 120)} l0 ${r(G.hipY - G.shY - 140)} M${r(G.cx + G.sw * 0.5)} ${r(G.shY + 120)} l0 ${r(G.hipY - G.shY - 140)} M${r(G.cx + G.sw * 0.8)} ${r(G.shY + 120)} l0 ${r(G.hipY - G.shY - 140)}" stroke="${C.ink}" stroke-width="4" stroke-dasharray="10 8" opacity=".22"/>`;

const ITEMS = {
  'cardigan-open': {
    label: 'cardigan (open)', hides: ['jacket'], group: 'cardigan',
    torso: (G) => {
      const panel = (sx) => {
        const x0 = G.cx + sx * G.sw * 0.25;
        return `<path d="M${r(G.cx + sx * G.sw * 0.55)} ${r(G.shY - 18)} C${r(G.cx + sx * G.sw * 1.02)} ${r(G.shY - 6)} ${r(G.cx + sx * G.sw * 1.08)} ${r(G.shY + 60)} ${r(G.cx + sx * G.sw * 1.04)} ${r(G.shY + 150)} L${r(G.cx + sx * G.hw * 1.12)} ${r(G.hipY + 40)} L${r(x0)} ${r(G.hipY + 40)} L${r(G.cx + sx * G.sw * 0.3)} ${r(G.shY + 40)} Z" fill="${OAT}" ${st()}/>`;
      };
      return panel(-1) + panel(1) + knitTexture(G) + `<path d="M${r(G.cx - G.hw * 1.1)} ${r(G.hipY + 26)} L${r(G.cx - G.sw * 0.26)} ${r(G.hipY + 26)} M${r(G.cx + G.sw * 0.26)} ${r(G.hipY + 26)} L${r(G.cx + G.hw * 1.1)} ${r(G.hipY + 26)}" stroke="${C.ink}" stroke-width="30" stroke-dasharray="2.5 9" opacity=".35"/>`;
    },
    arm: cardiganSleeves,
  },
  'cardigan-buttoned': {
    label: 'cardigan (buttoned)', hides: ['jacket', 'top'], group: 'cardigan',
    torso: (G) => `<path d="${torsoD(G, { bottom: G.hipY + 40, widen: 1.04 })}" fill="${OAT}" ${st()}/>` + knitTexture(G)
      + `<path d="M${r(G.cx - 60)} ${r(G.shY - 14)} L${r(G.cx)} ${r(G.shY + 110)} L${r(G.cx + 60)} ${r(G.shY - 14)}" fill="${C.cream}" ${st(5)}/><path d="M${r(G.cx)} ${r(G.shY + 110)} L${r(G.cx)} ${r(G.hipY + 40)}" ${st(4)}/>`
      + [0, 1, 2, 3].map((k) => `<circle cx="${r(G.cx + 14)}" cy="${r(G.shY + 150 + k * (G.hipY - G.shY - 160) / 3)}" r="11" fill="${OAT_D}" ${st(3)}/>`).join(''),
    arm: cardiganSleeves,
  },
  'cardigan-shoulders': {
    label: 'cardigan (over the shoulders)', hides: ['jacket'], group: 'cardigan',
    neck: (G) => `<path d="M${r(G.cx - G.sw * 1.04)} ${r(G.shY + 60)} C${r(G.cx - G.sw)} ${r(G.shY - 40)} ${r(G.cx + G.sw)} ${r(G.shY - 40)} ${r(G.cx + G.sw * 1.04)} ${r(G.shY + 60)} L${r(G.cx + G.sw * 0.9)} ${r(G.shY + 110)} C${r(G.cx + G.sw * 0.4)} ${r(G.shY + 30)} ${r(G.cx - G.sw * 0.4)} ${r(G.shY + 30)} ${r(G.cx - G.sw * 0.9)} ${r(G.shY + 110)} Z" fill="${OAT}" ${st()}/>`
      + `<path d="M${r(G.cx - G.sw * 0.6)} ${r(G.shY + 70)} C${r(G.cx - G.sw * 0.3)} ${r(G.shY + 170)} ${r(G.cx + G.sw * 0.1)} ${r(G.shY + 150)} ${r(G.cx + G.sw * 0.2)} ${r(G.shY + 260)} M${r(G.cx + G.sw * 0.6)} ${r(G.shY + 70)} C${r(G.cx + G.sw * 0.3)} ${r(G.shY + 170)} ${r(G.cx - G.sw * 0.1)} ${r(G.shY + 150)} ${r(G.cx - G.sw * 0.2)} ${r(G.shY + 260)}" fill="none" stroke="${C.ink}" stroke-width="${r(G.aw * 1.6 + 12)}" stroke-linecap="round"/>`
      + `<path d="M${r(G.cx - G.sw * 0.6)} ${r(G.shY + 70)} C${r(G.cx - G.sw * 0.3)} ${r(G.shY + 170)} ${r(G.cx + G.sw * 0.1)} ${r(G.shY + 150)} ${r(G.cx + G.sw * 0.2)} ${r(G.shY + 260)} M${r(G.cx + G.sw * 0.6)} ${r(G.shY + 70)} C${r(G.cx + G.sw * 0.3)} ${r(G.shY + 170)} ${r(G.cx - G.sw * 0.1)} ${r(G.shY + 150)} ${r(G.cx - G.sw * 0.2)} ${r(G.shY + 260)}" fill="none" stroke="${OAT}" stroke-width="${r(G.aw * 1.6)}" stroke-linecap="round"/><circle cx="${r(G.cx)}" cy="${r(G.shY + 175)}" r="${r(G.aw * 0.9)}" fill="${OAT_D}" ${st(5)}/>`,
  },
  'beige-set': {
    label: 'beige set (all beige)', hides: ['top', 'pants'],
    torso: (G) => `<path d="${torsoD(G, { bottom: G.hipY + 30 })}" fill="${BEIGE}" ${st()}/><path d="M${r(G.cx - 54)} ${r(G.shY - 14)} Q${r(G.cx)} ${r(G.shY + 40)} ${r(G.cx + 54)} ${r(G.shY - 14)}" fill="none" ${st(5)}/><path d="M${r(G.cx - G.hw)} ${r(G.hipY + 6)} L${r(G.cx + G.hw)} ${r(G.hipY + 6)}" stroke="${BEIGE_D}" stroke-width="14"/>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 0.4, 1.2)}" fill="${BEIGE}" ${st()}/>`,
    leg: (G, sx) => `<path d="${legD(G, sx, { widen: 1.08 })}" fill="${BEIGE}" ${st()}/><path d="M${r(G.cx + sx * G.lx)} ${r(G.legTop + 60)} l0 ${r((G.ankle - G.legTop) * 0.8)}" stroke="${BEIGE_D}" stroke-width="5"/>`,
  },
  coat: {
    label: 'long coat', hides: ['jacket'], group: 'layers',
    torso: (G) => `<path d="${torsoD(G, { bottom: G.hipY + (G.ankle - G.hipY) * 0.55, widen: 1.1, flare: 1.35 })}" fill="${CAMEL}" ${st()}/>`
      + `<path d="M${r(G.cx - 70)} ${r(G.shY - 16)} L${r(G.cx - 10)} ${r(G.shY + 230)} L${r(G.cx - 10)} ${r(G.hipY + (G.ankle - G.hipY) * 0.55)} M${r(G.cx + 70)} ${r(G.shY - 16)} L${r(G.cx + 10)} ${r(G.shY + 230)}" fill="none" ${st(5)}/>`
      + `<path d="M${r(G.cx - 70)} ${r(G.shY - 16)} L${r(G.cx - 130)} ${r(G.shY + 120)} L${r(G.cx - 40)} ${r(G.shY + 140)} Z M${r(G.cx + 70)} ${r(G.shY - 16)} L${r(G.cx + 130)} ${r(G.shY + 120)} L${r(G.cx + 40)} ${r(G.shY + 140)} Z" fill="#A47A4A" ${st(5)}/>`
      + `<circle cx="${r(G.cx + 30)}" cy="${r(G.shY + 300)}" r="12" fill="${C.ink}"/><circle cx="${r(G.cx + 30)}" cy="${r(G.shY + 420)}" r="12" fill="${C.ink}"/><path d="M${r(G.cx - G.sw * 0.9)} ${r(G.hipY)} l${r(G.sw * 0.5)} 0 M${r(G.cx + G.sw * 0.4)} ${r(G.hipY)} l${r(G.sw * 0.5)} 0" ${st(5)}/>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 1, 1.15)}" fill="${CAMEL}" ${st()}/>`,
  },
  scarf: {
    label: 'chunky scarf', hides: [], group: 'layers',
    neck: (G) => `<path d="M${r(G.cx - G.neckW * 1.9)} ${r(G.neckY - 30)} Q${r(G.cx)} ${r(G.neckY + 40)} ${r(G.cx + G.neckW * 1.9)} ${r(G.neckY - 30)} L${r(G.cx + G.neckW * 2)} ${r(G.neckY + 50)} Q${r(G.cx)} ${r(G.neckY + 120)} ${r(G.cx - G.neckW * 2)} ${r(G.neckY + 50)} Z" fill="${C.teal}" ${st()}/>`
      + `<path d="M${r(G.cx + G.neckW * 0.6)} ${r(G.neckY + 70)} L${r(G.cx + G.neckW * 1.6)} ${r(G.neckY + 70)} L${r(G.cx + G.neckW * 1.8)} ${r(G.neckY + 380)} L${r(G.cx + G.neckW * 0.6)} ${r(G.neckY + 380)} Z" fill="${C.teal}" ${st()}/><path d="M${r(G.cx + G.neckW * 0.7)} ${r(G.neckY + 380)} l0 34 M${r(G.cx + G.neckW * 1.1)} ${r(G.neckY + 380)} l0 34 M${r(G.cx + G.neckW * 1.5)} ${r(G.neckY + 380)} l0 34" ${st(6)}/><path d="M${r(G.cx - G.neckW * 1.6)} ${r(G.neckY + 10)} l40 30 M${r(G.cx - G.neckW * 0.6)} ${r(G.neckY + 30)} l40 30 M${r(G.cx + G.neckW * 0.4)} ${r(G.neckY + 30)} l40 -30" stroke="${C.ink}" stroke-width="4" opacity=".3"/>`,
  },
  beanie: {
    label: 'beanie', hides: [], group: 'layers',
    head: (G) => `<path d="M${r(G.cx - G.rx * 1.06)} ${r(G.hcy - G.ry * 0.38)} C${r(G.cx - G.rx * 1.1)} ${r(G.hcy - G.ry * 1.3)} ${r(G.cx + G.rx * 1.1)} ${r(G.hcy - G.ry * 1.3)} ${r(G.cx + G.rx * 1.06)} ${r(G.hcy - G.ry * 0.38)} Z" fill="${C.mustard}" ${st()}/><path d="M${r(G.cx - G.rx * 1.12)} ${r(G.hcy - G.ry * 0.5)} L${r(G.cx + G.rx * 1.12)} ${r(G.hcy - G.ry * 0.5)} L${r(G.cx + G.rx * 1.1)} ${r(G.hcy - G.ry * 0.28)} L${r(G.cx - G.rx * 1.1)} ${r(G.hcy - G.ry * 0.28)} Z" fill="#C99B34" ${st(6)}/><circle cx="${r(G.cx)}" cy="${r(G.hcy - G.ry * 1.15)}" r="${r(G.rx * 0.2)}" fill="${C.cream}" ${st(5)}/>`,
  },
  'mom-shirt': {
    label: 'the shirt Mom chose', hides: ['top'],
    torso: (G) => `<path d="${torsoD(G)}" fill="#DDEBF4" ${st()}/>`
      + `<g opacity=".45" stroke="#5B86A8" stroke-width="5">${[-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7].map((k) => `<path d="M${r(G.cx + k * G.sw)} ${r(G.shY + 10)} L${r(G.cx + k * G.hw)} ${r(G.hipY + 16)}"/>`).join('')}</g>`
      + `<path d="M${r(G.cx - 60)} ${r(G.shY - 22)} L${r(G.cx)} ${r(G.shY + 26)} L${r(G.cx + 60)} ${r(G.shY - 22)} L${r(G.cx + 70)} ${r(G.shY + 26)} L${r(G.cx)} ${r(G.shY + 40)} L${r(G.cx - 70)} ${r(G.shY + 26)} Z" fill="#FFF" ${st(5)}/>`
      + `<path d="M${r(G.cx)} ${r(G.shY + 40)} L${r(G.cx)} ${r(G.hipY + 16)}" ${st(4)}/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${r(G.cx + 12)}" cy="${r(G.shY + 70 + k * (G.hipY - G.shY - 80) / 4)}" r="7" fill="#FFF" ${st(3)}/>`).join('')}`
      + `<path d="M${r(G.cx - G.hw * 1.05)} ${r(G.hipY + 16)} L${r(G.cx + G.hw * 1.05)} ${r(G.hipY + 16)}" stroke="#3A3F4B" stroke-width="22"/>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 1, 1)}" fill="#DDEBF4" ${st()}/>`,
  },
  suit: {
    label: 'formal suit', hides: ['top', 'pants'],
    torso: (G) => `<path d="${torsoD(G, { bottom: G.hipY + 70, widen: 1.06 })}" fill="${NAVY}" ${st()}/>`
      + `<path d="M${r(G.cx - 62)} ${r(G.shY - 18)} L${r(G.cx)} ${r(G.shY + 200)} L${r(G.cx + 62)} ${r(G.shY - 18)} Z" fill="#FFF" ${st(5)}/><path d="M${r(G.cx - 14)} ${r(G.shY + 10)} L${r(G.cx + 14)} ${r(G.shY + 10)} L${r(G.cx + 18)} ${r(G.shY + 190)} L${r(G.cx)} ${r(G.shY + 214)} L${r(G.cx - 18)} ${r(G.shY + 190)} Z" fill="${C.teal}" ${st(4)}/>`
      + `<path d="M${r(G.cx - 62)} ${r(G.shY - 18)} L${r(G.cx - 120)} ${r(G.shY + 80)} L${r(G.cx - 30)} ${r(G.shY + 150)} M${r(G.cx + 62)} ${r(G.shY - 18)} L${r(G.cx + 120)} ${r(G.shY + 80)} L${r(G.cx + 30)} ${r(G.shY + 150)}" fill="none" stroke="#4A5A80" stroke-width="10"/>`
      + `<circle cx="${r(G.cx)}" cy="${r(G.shY + 260)}" r="11" fill="${C.ink}"/><path d="M${r(G.cx - G.sw * 0.8)} ${r(G.shY + 120)} l70 0" stroke="#FFF" stroke-width="8"/>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 1, 1.05)}" fill="${NAVY}" ${st()}/><path d="M${r(G.cx + sx * G.ax + sx * G.armSlant - G.aw * 0.8)} ${r(G.ay + G.armL - 16)} l${r(G.aw * 1.6)} 0" stroke="#FFF" stroke-width="14"/>`,
    leg: (G, sx) => `<path d="${legD(G, sx)}" fill="${NAVY}" ${st()}/><path d="M${r(G.cx + sx * G.lx)} ${r(G.legTop + 40)} l0 ${r((G.ankle - G.legTop) * 0.9)}" stroke="#4A5A80" stroke-width="5"/>`,
  },
  'sneakers-white': {
    label: 'clean white sneakers', hides: ['shoes'], group: 'sneakers',
    leg: (G, sx) => `<path d="${shoeD(G, sx)}" fill="#FFF" ${st()}/><path d="M${r(G.cx + sx * G.lx - G.lwAnkle * 1.4)} ${r(G.floor - 16)} l${r(G.lwAnkle * 3)} 0" ${st(5)}/>`,
  },
  'sneakers-chunky': {
    label: 'chunky sneakers', hides: ['shoes'], group: 'sneakers',
    leg: (G, sx) => `<path d="${shoeD(G, sx, 1.35)}" fill="${C.greyLight}" ${st()}/><path d="M${r(G.cx + sx * G.lx - G.lwAnkle * 1.9)} ${r(G.floor - 30)} l${r(G.lwAnkle * 4)} 0 l0 30" fill="${C.mustard}" stroke="${C.ink}" stroke-width="6"/><path d="M${r(G.cx + sx * G.lx - 20)} ${r(G.floor - 80)} l40 -14" stroke="${C.teal}" stroke-width="10" stroke-linecap="round"/>`,
  },
  'sneakers-high': {
    label: 'high-top sneakers', hides: ['shoes', 'socks'], group: 'sneakers',
    leg: (G, sx) => `<path d="M${r(G.cx + sx * G.lx - G.lwAnkle * 1.05)} ${r(G.floor - 190)} L${r(G.cx + sx * G.lx + G.lwAnkle * 1.05)} ${r(G.floor - 190)} L${r(G.cx + sx * G.lx + G.lwAnkle * 1.1)} ${r(G.floor - 60)} L${r(G.cx + sx * G.lx - G.lwAnkle * 1.1)} ${r(G.floor - 60)} Z" fill="${C.ink}" ${st()}/><path d="${shoeD(G, sx, 1.05)}" fill="${C.ink}" ${st()}/><path d="M${r(G.cx + sx * G.lx - G.lwAnkle * 1.5)} ${r(G.floor - 14)} l${r(G.lwAnkle * 3.2)} 0" stroke="#FFF" stroke-width="14"/><circle cx="${r(G.cx + sx * G.lx)}" cy="${r(G.floor - 130)}" r="16" fill="#FFF" ${st(4)}/>`,
  },
  cap: {
    label: 'Horns Down Cap', hides: [], product: 'horns-down-cap',
    head: (G) => horns(G.cx - G.rx * 0.45, G.hcy - G.ry * 1.02, G.cx + G.rx * 0.45, G.hcy - G.ry * 1.02, G.rx / 52, 15)
      + `<path d="M${r(G.cx - G.rx * 1.05)} ${r(G.hcy - G.ry * 0.42)} C${r(G.cx - G.rx * 1.05)} ${r(G.hcy - G.ry * 1.25)} ${r(G.cx + G.rx * 1.05)} ${r(G.hcy - G.ry * 1.25)} ${r(G.cx + G.rx * 1.05)} ${r(G.hcy - G.ry * 0.42)} Z" fill="${C.red}" ${st()}/><path d="M${r(G.cx - G.rx * 1.05)} ${r(G.hcy - G.ry * 0.42)} Q${r(G.cx + G.rx * 0.2)} ${r(G.hcy - G.ry * 0.3)} ${r(G.cx + G.rx * 1.7)} ${r(G.hcy - G.ry * 0.38)} Q${r(G.cx + G.rx * 1.2)} ${r(G.hcy - G.ry * 0.52)} ${r(G.cx + G.rx * 1.05)} ${r(G.hcy - G.ry * 0.5)}" fill="${C.ink}" ${st(6)}/>${logoHead(G.cx, G.hcy - G.ry * 0.78, G.rx * 0.4, C.cream)}`,
  },
  'halos-off-hoodie': {
    label: "Halo's Off Hoodie", hides: ['top'], product: 'halos-off-hoodie',
    torso: (G) => `<path d="${torsoD(G, { bottom: G.hipY + 50, widen: 1.08 })}" fill="${C.red}" ${st()}/>`
      + `<path d="M${r(G.cx - 90)} ${r(G.shY - 20)} Q${r(G.cx)} ${r(G.shY + 70)} ${r(G.cx + 90)} ${r(G.shY - 20)}" fill="${C.redDeep}" ${st(6)}/>${horns(G.cx - 110, G.shY - 30, G.cx + 110, G.shY - 30, 1.4, 25)}`
      + `<ellipse cx="${r(G.cx)}" cy="${r(G.shY + 150)}" rx="64" ry="20" fill="none" stroke="${C.cream}" stroke-width="12"/><path d="M${r(G.cx - 66)} ${r(G.shY + 190)} L${r(G.cx + 66)} ${r(G.shY + 110)}" stroke="${C.cream}" stroke-width="12" stroke-linecap="round"/>`
      + `<path d="M${r(G.cx - G.sw * 0.6)} ${r(G.hipY - 120)} L${r(G.cx + G.sw * 0.6)} ${r(G.hipY - 120)} L${r(G.cx + G.sw * 0.7)} ${r(G.hipY + 10)} L${r(G.cx - G.sw * 0.7)} ${r(G.hipY + 10)} Z" fill="none" ${st(5)}/><path d="M${r(G.cx - 40)} ${r(G.shY + 20)} l-6 120 M${r(G.cx + 40)} ${r(G.shY + 20)} l6 120" stroke="${C.cream}" stroke-width="7" stroke-linecap="round"/>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 1, 1.15)}" fill="${C.red}" ${st()}/>`,
  },
  'nice-guy-tee': {
    label: 'Nice Guy, Long Story Tee', hides: ['top'], product: 'nice-guy-long-story-tee',
    torso: (G) => `<path d="${torsoD(G)}" fill="${C.cream}" ${st()}/><path d="M${r(G.cx - 54)} ${r(G.shY - 14)} Q${r(G.cx)} ${r(G.shY + 36)} ${r(G.cx + 54)} ${r(G.shY - 14)}" fill="none" ${st(5)}/>`
      + `<g transform="translate(${r(G.cx)} ${r(G.shY + 180)})"><path d="M-60 -50 A60 60 0 0 1 0 -110 L0 10 A60 60 0 0 1 -60 -50 Z" fill="#FFF" ${st(5)}/><path d="M0 -110 A60 60 0 0 1 0 10 Z" fill="${C.red}" ${st(5)}/><ellipse cx="-30" cy="-128" rx="34" ry="9" fill="none" stroke="${C.mustard}" stroke-width="7"/>${horns(18, -104, 50, -92, 0.8, 10)}</g>`,
    arm: (G, sx) => `<path d="${sleeveD(G, sx, 0.38, 1.2)}" fill="${C.cream}" ${st()}/>`,
  },
  'two-sides-socks': {
    label: 'Two Sides Socks', hides: ['socks'], product: 'two-sides-socks',
    leg: (G, sx) => {
      const x = G.cx + sx * G.lx;
      const w = G.lwAnkle * 0.95;
      const y0 = G.floor - 160;
      const y1 = G.floor - 50;
      return `<path d="M${r(x - w)} ${r(y0)} L${r(x + w)} ${r(y0)} L${r(x + w)} ${r(y1)} L${r(x - w)} ${r(y1)} Z" fill="${C.cream}" ${st(6)}/><path d="M${r(x - w)} ${r(y0)} L${r(x + w)} ${r(y0)} L${r(x - w)} ${r(y1)} Z" fill="${C.red}" ${st(4)}/>`;
    },
  },
};

export const OUTFIT_KEYS = Object.keys(ITEMS);
/** Metadata for the look-builder: key, label, slots, hides, group (mutually exclusive styling), product id. */
export const outfits = Object.fromEntries(Object.entries(ITEMS).map(([k, v]) => [k, {
  key: k, label: v.label, hides: v.hides, group: v.group ?? null, product: v.product ?? null,
  slots: ['torso', 'neck', 'head', 'arm', 'leg'].filter((s) => v[s]),
}]));
export const OUTFIT_GROUPS = { cardigan: ['cardigan-open', 'cardigan-buttoned', 'cardigan-shoulders'], sneakers: ['sneakers-white', 'sneakers-chunky', 'sneakers-high'], layers: ['coat', 'scarf', 'beanie'] };

/** Resolve an outfit list into slot strings for a wearer geometry G. */
export function dress(list, G) {
  const keys = (Array.isArray(list) ? list : list ? [list] : []).filter((k) => ITEMS[k]);
  const wrap = (k, slot, s) => (s ? `<g class="g-outfit g-outfit--${k}" data-slot="${slot}">${s}</g>` : '');
  const out = { torso: '', neck: '', head: '', armL: '', armR: '', legL: '', legR: '', hides: new Set(), cls: '' };
  keys.forEach((k) => {
    const it = ITEMS[k];
    if (it.torso) out.torso += wrap(k, 'torso', it.torso(G));
    if (it.neck) out.neck += wrap(k, 'neck', it.neck(G));
    if (it.head) out.head += wrap(k, 'head', it.head(G));
    if (it.arm) { out.armL += wrap(k, 'arm', it.arm(G, -1)); out.armR += wrap(k, 'arm', it.arm(G, 1)); }
    if (it.leg) { out.legL += wrap(k, 'leg', it.leg(G, -1)); out.legR += wrap(k, 'leg', it.leg(G, 1)); }
    it.hides.forEach((h) => out.hides.add(h));
  });
  out.cls = [...out.hides].map((h) => ` g-hide-${h}`).join('') + keys.map((k) => ` g-wears-${k}`).join('');
  return out;
}
