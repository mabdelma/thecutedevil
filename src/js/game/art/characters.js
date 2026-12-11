// The Cute Devil game art: the cast. Owner: ART.
// Every character: (opts) => one <svg class="g-char g-char--<key>"> with feet at the bottom centre
// of the viewBox (x = 0, y = 0), ~10 design units per scene unit inside, named parts for game-art.css.
import { C, uid, pivot, vset, svgRoot, ink, horns, logoHead, r } from './util.js';
import { devil, shadow, DEVIL_VB } from './devil.js';
import { dress } from './outfits.js';

const D = 0.1; // design (mm) -> scene units
const MOUTH = '#5E2526';
const MOUTH_IN = '#7A2B2E';

// ------------------------------------------------------------------------------------------
// generic face (eyes / brows / mouth variants) for the supporting cast
function face({ cx = 0, cy, hh, eyeStyle = 'dot', lineCol = C.ink, mouthCol = MOUTH, eyeGap = 0.19, lids = false }) {
  const ex = hh * eyeGap;
  const ey = cy + hh * 0.05;
  const er = hh * 0.04;
  const L = cx - ex;
  const R = cx + ex;
  const sw = Math.max(4, hh * 0.022);
  const st = `stroke="${lineCol}" stroke-width="${r(sw)}" stroke-linecap="round" stroke-linejoin="round" fill="none"`;
  const dot = (x, y, s = 1) => eyeStyle === 'white'
    ? `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(er * 1.8)}" ry="${r(er * 2)}" fill="#FFF" stroke="${lineCol}" stroke-width="${r(sw * 0.7)}"/><ellipse cx="${r(x + er * 0.2)}" cy="${r(y + er * 0.3)}" rx="${r(er * 0.95 * s)}" ry="${r(er * 1.15 * s)}" fill="${lineCol}"/>`
    : `<ellipse cx="${r(x)}" cy="${r(y)}" rx="${r(er * 0.85 * s)}" ry="${r(er * 1.15 * s)}" fill="${lineCol}"/>`;
  const lid = lids ? `<path d="M${r(L - er * 2)} ${r(ey - er * 0.9)} L${r(L + er * 2)} ${r(ey - er * 0.9)} M${r(R - er * 2)} ${r(ey - er * 0.9)} L${r(R + er * 2)} ${r(ey - er * 0.9)}" ${st}/>` : '';
  const arc = (x, up) => `<path d="M${r(x - er * 2)} ${r(ey + (up ? er : -er * 0.4))} Q${r(x)} ${r(ey + (up ? -er * 2.2 : er * 1.6))} ${r(x + er * 2)} ${r(ey + (up ? er : -er * 0.4))}" ${st}/>`;
  const eyes = {
    neutral: dot(L, ey) + dot(R, ey) + lid,
    smug: `<path d="M${r(L - er * 2)} ${r(ey - er * 0.2)} L${r(L + er * 2)} ${r(ey - er * 0.2)} M${r(R - er * 2)} ${r(ey - er * 0.2)} L${r(R + er * 2)} ${r(ey - er * 0.2)}" ${st}/><path d="M${r(L - er)} ${r(ey)} A${r(er)} ${r(er)} 0 0 0 ${r(L + er)} ${r(ey)} Z M${r(R - er)} ${r(ey)} A${r(er)} ${r(er)} 0 0 0 ${r(R + er)} ${r(ey)} Z" fill="${lineCol}"/>`,
    nervous: dot(L - er * 0.8, ey, 0.8) + dot(R - er * 0.8, ey, 0.8),
    panic: `<circle cx="${r(L)}" cy="${r(ey)}" r="${r(er * 2.4)}" fill="#FFF" stroke="${lineCol}" stroke-width="${r(sw * 0.8)}"/><circle cx="${r(R)}" cy="${r(ey)}" r="${r(er * 2.4)}" fill="#FFF" stroke="${lineCol}" stroke-width="${r(sw * 0.8)}"/><circle cx="${r(L)}" cy="${r(ey)}" r="${r(er * 0.6)}" fill="${lineCol}"/><circle cx="${r(R)}" cy="${r(ey)}" r="${r(er * 0.6)}" fill="${lineCol}"/>`,
    happy: arc(L, true) + arc(R, true),
    sad: dot(L, ey + er * 0.5) + dot(R, ey + er * 0.5),
    closed: arc(L, false) + arc(R, false),
    sneeze: `<path d="M${r(L - er * 2)} ${r(ey - er * 1.4)} L${r(L + er * 1.6)} ${r(ey)} L${r(L - er * 2)} ${r(ey + er * 1.4)} M${r(R + er * 2)} ${r(ey - er * 1.4)} L${r(R - er * 1.6)} ${r(ey)} L${r(R + er * 2)} ${r(ey + er * 1.4)}" ${st}/>`,
  };
  const my = cy + hh * 0.3;
  const mw = hh * 0.11;
  const ms = `stroke="${mouthCol}" stroke-width="${r(sw)}" stroke-linecap="round" fill="none"`;
  const open = (w, h, y = my) => `<path d="M${r(cx - w)} ${r(y - h * 0.3)} Q${r(cx)} ${r(y - h * 0.5)} ${r(cx + w)} ${r(y - h * 0.3)} Q${r(cx + w * 0.9)} ${r(y + h)} ${r(cx)} ${r(y + h)} Q${r(cx - w * 0.9)} ${r(y + h)} ${r(cx - w)} ${r(y - h * 0.3)} Z" fill="${MOUTH_IN}" stroke="${mouthCol}" stroke-width="${r(sw * 0.7)}" stroke-linejoin="round"/>`;
  const mouth = {
    neutral: `<path d="M${r(cx - mw)} ${r(my)} Q${r(cx)} ${r(my + mw * 0.35)} ${r(cx + mw)} ${r(my)}" ${ms}/>`,
    smug: `<path d="M${r(cx - mw)} ${r(my + mw * 0.1)} Q${r(cx + mw * 0.2)} ${r(my + mw * 0.4)} ${r(cx + mw * 1.1)} ${r(my - mw * 0.35)}" ${ms}/>`,
    nervous: `<path d="M${r(cx - mw * 1.2)} ${r(my)} q${r(mw * 0.3)} ${r(-mw * 0.3)} ${r(mw * 0.6)} 0 t${r(mw * 0.6)} 0 t${r(mw * 0.6)} 0 t${r(mw * 0.6)} 0" ${ms}/>`,
    panic: open(mw * 0.9, mw * 1.6),
    happy: `<path d="M${r(cx - mw * 1.3)} ${r(my - mw * 0.2)} Q${r(cx)} ${r(my + mw * 0.05)} ${r(cx + mw * 1.3)} ${r(my - mw * 0.2)} Q${r(cx + mw)} ${r(my + mw * 1.4)} ${r(cx)} ${r(my + mw * 1.4)} Q${r(cx - mw)} ${r(my + mw * 1.4)} ${r(cx - mw * 1.3)} ${r(my - mw * 0.2)} Z" fill="${MOUTH_IN}" stroke="${mouthCol}" stroke-width="${r(sw * 0.7)}" stroke-linejoin="round"/>`,
    sad: `<path d="M${r(cx - mw)} ${r(my + mw * 0.4)} Q${r(cx)} ${r(my - mw * 0.35)} ${r(cx + mw)} ${r(my + mw * 0.4)}" ${ms}/>`,
    closed: `<path d="M${r(cx - mw * 0.6)} ${r(my)} L${r(cx + mw * 0.6)} ${r(my)}" ${ms}/>`,
    sneeze: open(mw * 0.8, mw * 1.2),
  };
  return { eyes, mouth, ey, my, L, R, er, sw };
}

function faceParts(f, cx, cy, hh, browCol = C.ink, browW = 1) {
  const bx = hh * 0.19;
  const by = cy - hh * 0.09;
  const bl = hh * 0.075;
  const bw = r(Math.max(6, hh * 0.032) * browW);
  const brow = (x, s) => `<path d="M${r(x - bl)} ${r(by + s * 3)} Q${r(x)} ${r(by - bl * 0.35)} ${r(x + bl)} ${r(by - s * 3)}" fill="none" stroke="${browCol}" stroke-width="${bw}" stroke-linecap="round"/>`;
  return `<g class="g-part g-face">`
    + pivot('g-mouth', cx, f.my, vset('g-mouthset', f.mouth))
    + pivot('g-eyes', cx, f.ey, vset('g-eyeset', f.eyes))
    + pivot('g-brow-l', cx - bx, by, brow(cx - bx, 1))
    + pivot('g-brow-r', cx + bx, by, brow(cx + bx, -1))
    + `</g>`;
}

// ------------------------------------------------------------------------------------------
// generic humanoid rig for the supporting cast (mm units, feet at y = 0)
export function humanoid(o) {
  const H = o.H;
  const hh = o.hh ?? H * 0.205;
  const rx = hh * (o.headW ?? 0.4);
  const ry = hh * 0.5;
  const cy = -H + ry + (o.hairTop ?? 10);
  const shY = -H + hh + H * 0.035;
  const hipY = -H * 0.48;
  const sw = H * (o.shoulders ?? 0.112);
  const hw = H * (o.hips ?? 0.098);
  const lx = H * 0.052;
  const lw = H * (o.legW ?? 0.056);
  const armL = H * 0.31;
  const aw = H * (o.armW ?? 0.034);
  const hr = H * 0.027;
  const st = ink(7);
  const skin = o.skin ?? C.skin;
  const sitDy = -470 - hipY;
  const G = { cx: 0, shY, hipY, sw, hw, ax: sw * 0.9, ay: shY + 30, armL, aw, armSlant: 6, lx, lwTop: lw, lwAnkle: lw * 0.86, legTop: hipY - 20, ankle: -70, floor: 0, neckY: shY - 6, neckW: hh * 0.4 * 0.34, rx: hh * (o.headW ?? 0.4), ry: hh * 0.5, hcy: -H + hh * 0.5 + (o.hairTop ?? 10) };
  const od = dress(o.outfit, G);

  // legs
  const leg = (sx) => {
    const x = sx * lx;
    const pants = o.bottomCol ?? C.greyDark;
    const sock = o.sockCol ?? null;
    const shoeCol = o.shoeCol ?? C.ink;
    const legTop = hipY - 20;
    const ankle = -70;
    const upper = `<path d="M${r(x - lw)} ${r(legTop)} L${r(x + lw)} ${r(legTop)} L${r(x + lw * 0.86)} ${ankle} L${r(x - lw * 0.86)} ${ankle} Z" fill="${o.legSkin ? skin : pants}" ${st}/>`;
    const sk = sock ? `<path d="M${r(x - lw * 0.8)} ${ankle - 40} L${r(x + lw * 0.8)} ${ankle - 40} L${r(x + lw * 0.8)} -40 L${r(x - lw * 0.8)} -40 Z" fill="${sock}" ${ink(5)}/>` : '';
    const heel = o.heels
      ? `<path d="M${r(x - lw * 0.7)} -60 L${r(x + lw * 1.6)} -12 L${r(x + lw * 1.7)} 0 L${r(x + lw * 0.3)} 0 L${r(x - lw * 0.3)} -20 Z M${r(x - lw * 0.75)} -40 L${r(x - lw * 0.5)} 0 L${r(x - lw * 0.25)} 0 L${r(x - lw * 0.3)} -36 Z" fill="${shoeCol}" ${ink(5)}/>`
      : `<path d="M${r(x - lw * 1.1)} 0 C${r(x - lw * 1.3)} -50 ${r(x - lw * 0.6)} -76 ${r(x)} -76 C${r(x + lw * 0.9)} -76 ${r(x + lw * 1.6 * (sx === 0 ? 1 : 1))} -40 ${r(x + lw * 1.5)} 0 Z" fill="${shoeCol}" ${ink(6)}/>`;
    return `<g class="g-base-pants">${upper}</g><g class="g-base-socks">${sk}</g><g class="g-base-shoes">${heel}</g>` + (o.legExtra ? o.legExtra(x, lw, legTop) : '') + (sx < 0 ? od.legL : od.legR);
  };
  const sitLegs = () => {
    const pants = o.bottomCol ?? C.greyDark;
    const thigh = `<path d="M${r(-hw - 10)} -520 L${r(hw + 10)} -520 L${r(hw + 4)} -430 L${r(-hw - 4)} -430 Z" fill="${o.sitThighCol ?? pants}" ${st}/>`;
    const shin = (sx) => {
      const x = sx * lx * 1.15;
      const shoeCol = o.shoeCol ?? C.ink;
      return `<path d="M${r(x - lw)} -450 L${r(x + lw)} -450 L${r(x + lw * 0.86)} -70 L${r(x - lw * 0.86)} -70 Z" fill="${o.legSkin ? skin : pants}" ${st}/>`
        + (o.heels
          ? `<path d="M${r(x - lw * 0.8)} -64 L${r(x + lw * 0.8)} -64 L${r(x + lw * 0.9)} 0 L${r(x - lw * 0.9)} 0 Z" fill="${shoeCol}" ${ink(5)}/>`
          : `<path d="M${r(x - lw * 1.1)} 0 C${r(x - lw * 1.2)} -50 ${r(x - lw * 0.6)} -76 ${r(x)} -76 C${r(x + lw * 0.6)} -76 ${r(x + lw * 1.2)} -50 ${r(x + lw * 1.1)} 0 Z" fill="${shoeCol}" ${ink(6)}/>`);
    };
    return shin(-1) + shin(1) + thigh + (o.sitExtra ?? '');
  };
  const sitKnees = () => {
    const pants = o.sitThighCol ?? o.bottomCol ?? C.greyDark;
    return [-1, 1].map((sx) => `<path d="M${r(sx * lx * 1.15 - lw * 1.15)} -500 L${r(sx * lx * 1.15 + lw * 1.15)} -500 L${r(sx * lx * 1.15 + lw * 1.05)} -420 Q${r(sx * lx * 1.15)} -396 ${r(sx * lx * 1.15 - lw * 1.05)} -420 Z" fill="${pants}" ${ink(6)}/>`).join('');
  };

  // torso
  const torsoD = o.torsoPath ?? `M${r(-sw * 0.62)} ${r(shY - 18)} C${r(-sw)} ${r(shY - 6)} ${r(-sw * 1.06)} ${r(shY + 50)} ${r(-sw * 1.02)} ${r(shY + 140)} L${r(-hw * 1.05)} ${r(hipY + 20)} L${r(hw * 1.05)} ${r(hipY + 20)} L${r(sw * 1.02)} ${r(shY + 140)} C${r(sw * 1.06)} ${r(shY + 50)} ${r(sw)} ${r(shY - 6)} ${r(sw * 0.62)} ${r(shY - 18)} Z`;
  const neck = `<path d="M${r(-rx * 0.32)} ${r(cy + ry * 0.6)} L${r(rx * 0.32)} ${r(cy + ry * 0.6)} L${r(rx * 0.34)} ${r(shY + 10)} L${r(-rx * 0.34)} ${r(shY + 10)} Z" fill="${skin}" ${ink(6)}/>`;
  const torso = neck + `<g class="g-base-top"><path d="${torsoD}" fill="${o.topCol}" ${st}/>` + (o.bodyExtra ? o.bodyExtra({ H, sw, hw, shY, hipY, cy, ry, rx }) : '') + '</g>';

  // head
  const f = face({ cy, hh, eyeStyle: o.eyeStyle, lids: o.lids, eyeGap: o.eyeGap });
  const ears = `<ellipse cx="${r(-rx * 0.98)}" cy="${r(cy + ry * 0.08)}" rx="${r(rx * 0.17)}" ry="${r(ry * 0.2)}" fill="${skin}" ${ink(6)}/><ellipse cx="${r(rx * 0.98)}" cy="${r(cy + ry * 0.08)}" rx="${r(rx * 0.17)}" ry="${r(ry * 0.2)}" fill="${skin}" ${ink(6)}/>`;
  const headShape = o.headPath ? o.headPath({ cy, rx, ry }) : `<path d="M${r(-rx)} ${r(cy - ry * 0.1)} C${r(-rx)} ${r(cy - ry * 1.05)} ${r(rx)} ${r(cy - ry * 1.05)} ${r(rx)} ${r(cy - ry * 0.1)} C${r(rx)} ${r(cy + ry * 0.75)} ${r(rx * 0.45)} ${r(cy + ry)} 0 ${r(cy + ry)} C${r(-rx * 0.45)} ${r(cy + ry)} ${r(-rx)} ${r(cy + ry * 0.75)} ${r(-rx)} ${r(cy - ry * 0.1)} Z" fill="${skin}" ${st}/>`;
  const nose = o.noNose ? '' : `<path d="M${r(-rx * 0.06)} ${r(cy + ry * 0.26)} Q${r(rx * 0.1)} ${r(cy + ry * 0.36)} ${r(-rx * 0.04)} ${r(cy + ry * 0.4)}" fill="none" stroke="${C.skinLine}" stroke-width="5" stroke-linecap="round"/>`;
  const geo = { cy, rx, ry, hh, H };
  const head = (o.hairBack ? o.hairBack(geo) : '') + ears + headShape + nose
    + (o.faceUnder ? o.faceUnder(geo) : '')
    + faceParts(f, 0, cy, hh, o.browCol ?? C.ink, o.browW ?? 1)
    + (o.hairFront ? o.hairFront(geo) : '')
    + od.head
    + (o.headExtra ? o.headExtra(geo, f) : '')
    + (o.headExtra2 ? o.headExtra2(geo, f) : '')
    + `<g class="g-sweat"><path transform="translate(${r(rx * 1.05)} ${r(cy - ry * 0.45)}) scale(${r(hh / 400)})" d="M0 -26 C10 -8 16 2 16 10 A16 16 0 0 1 -16 10 C-16 2 -10 -8 0 -26 Z" fill="#DFF3FA" ${ink(5)}/></g>`
    + `<g class="g-blush"><ellipse cx="${r(-rx * 0.55)}" cy="${r(cy + ry * 0.32)}" rx="${r(rx * 0.16)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".18"/><ellipse cx="${r(rx * 0.55)}" cy="${r(cy + ry * 0.32)}" rx="${r(rx * 0.16)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".18"/></g>`;

  // arms (drawn hanging; pivot at the shoulder)
  const ax = sw * 0.9;
  const ay = shY + 30;
  const arm = (sx) => {
    const x = sx * ax;
    const wy = ay + armL;
    const sleeveCol = o.sleeveCol ?? o.topCol;
    const ex = x + sx * aw * 0.35;
    const sleeve = `<path d="M${r(x - aw * 1.1)} ${r(ay + 10)} C${r(x - aw * 1.2)} ${r(ay - aw * 1.6)} ${r(x + aw * 1.2)} ${r(ay - aw * 1.6)} ${r(x + aw * 1.1)} ${r(ay + 10)} Q${r(ex + aw * 1.05)} ${r(ay + armL * 0.5)} ${r(x + aw * 0.8 + sx * 6)} ${r(wy)} L${r(x - aw * 0.8 + sx * 6)} ${r(wy)} Q${r(ex - aw * 1.05)} ${r(ay + armL * 0.5)} ${r(x - aw * 1.1)} ${r(ay + 10)} Z" fill="${sleeveCol}" ${st}/><path d="M${r(ex - aw * 0.6)} ${r(ay + armL * 0.5)} q${r(aw * 0.6)} 14 ${r(aw * 1.1)} 0" fill="none" stroke="${C.ink}" stroke-width="4" opacity=".35"/>`;
    const cuff = o.cuffCol ? `<path d="M${r(x - aw * 0.9 + sx * 6)} ${r(wy - 40)} L${r(x + aw * 0.9 + sx * 6)} ${r(wy - 40)} L${r(x + aw * 0.88 + sx * 6)} ${r(wy)} L${r(x - aw * 0.88 + sx * 6)} ${r(wy)} Z" fill="${o.cuffCol}" ${ink(5)}/>` : '';
    const hand = `<ellipse cx="${r(x + sx * 6)}" cy="${r(wy + hr * 0.9)}" rx="${r(hr * 1.05)}" ry="${r(hr * 1.25)}" fill="${o.handCol ?? skin}" ${ink(6)}/>`;
    const held = sx > 0 && o.heldR ? o.heldR(x + sx * 6, wy + hr) : (sx < 0 && o.heldL ? o.heldL(x + sx * 6, wy + hr) : '');
    const bare = `<path d="M${r(x)} ${r(ay)} L${r(x + sx * 6)} ${r(wy)}" stroke="${C.ink}" stroke-width="${r(aw * 1.6 + 12)}" stroke-linecap="round"/><path d="M${r(x)} ${r(ay)} L${r(x + sx * 6)} ${r(wy)}" stroke="${o.handCol ?? skin}" stroke-width="${r(aw * 1.6)}" stroke-linecap="round"/>`;
    return bare + `<g class="g-base-top">${sleeve}${cuff}</g>` + (sx < 0 ? od.armL : od.armR) + hand + held;
  };

  const rig = `<g class="g-legs-sit">${sitLegs()}</g>`
    + pivot('g-leg-l', -lx, hipY, leg(-1))
    + pivot('g-leg-r', lx, hipY, leg(1))
    + pivot('g-body', 0, hipY, torso
      + (o.coat ? `<g class="g-base-top g-coat-long">${o.coat({ H, sw, hw, shY, hipY })}</g>` : '')
      + od.torso + od.neck
      + pivot('g-head', 0, cy + ry * 0.8, head)
      + pivot('g-arm-l', -ax, ay, arm(-1))
      + pivot('g-arm-r', ax, ay, arm(1))
      + (o.bodyFront ? o.bodyFront({ H, sw, hw, shY, hipY, ax, ay, armL }) : ''))
    + `<g class="g-legs-sit g-knees">${sitKnees()}</g>`
    + fxCommon(H, cy, ry);
  const pad = 80;
  const vbW = (o.vbW ?? (sw * 2 + aw * 2 + 260)) * D;
  const vbH = (H + pad + (o.extraTop ?? 0)) * D;
  return {
    body: `<g transform="scale(${D})"><ellipse class="g-ground" cx="0" cy="0" rx="${r(sw * 1.1)}" ry="22" fill="${C.ink}" opacity=".12"/>${pivot('g-rig', 0, 0, rig)}</g>`,
    vb: [-vbW / 2, -vbH, vbW, vbH],
    style: `--sit-dy:${r(sitDy)}px`,
    cls: od.cls,
  };
}

function fxCommon(H, cy, ry) {
  const top = cy - ry;
  return `<g class="g-fx g-zzz" font-family="Inter, system-ui, sans-serif" font-weight="900" fill="${C.ink}"><text x="160" y="${r(top + 60)}" font-size="80">z</text><text x="220" y="${r(top - 10)}" font-size="110">Z</text></g>`
    + `<g class="g-fx g-puff"><circle cx="230" cy="${r(cy + ry * 0.4)}" r="44" fill="#FFF" ${ink(5)}/><circle cx="290" cy="${r(cy + ry * 0.1)}" r="34" fill="#FFF" ${ink(5)}/><circle cx="296" cy="${r(cy + ry * 0.7)}" r="28" fill="#FFF" ${ink(5)}/></g>`
    + `<g class="g-fx g-shock"><path d="M-220 ${r(top + 40)} L-180 ${r(top + 80)} M220 ${r(top + 40)} L180 ${r(top + 80)} M0 ${r(top - 90)} L0 ${r(top - 30)}" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/></g>`
    + `<g class="g-fx g-spark"><path d="M-230 ${r(top)} l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12 l30 -12 Z M230 ${r(top - 30)} l10 24 l24 10 l-24 10 l-10 24 l-10 -24 l-24 -10 l24 -10 Z" fill="${C.cream}" ${ink(6)}/></g>`;
}

export const build = (key, o, opts) => {
  uid(opts, 'gc');
  const h = humanoid({ ...o, outfit: opts.outfit ?? o.outfit });
  return svgRoot({ cls: `g-char g-char--${key}${h.cls}`, vb: h.vb, body: h.body, style: h.style, label: opts.label, defs: o.defs ?? '' });
};

// ------------------------------------------------------------------------------------------
// THE CLERK — same bored face in every country: comb-over, moustache, white shirt, dark vest.
// opts.country: es (Málaga office, dark vest) | ae (Abu Dhabi print shop, teal polo) | eg (Alexandria, khaki + sweater
// vest) | airport (navy airline uniform + cap). Same bored face everywhere.
const CLERK_UNIFORMS = {
  es: { shirt: '#FFFFFF', vest: '#3A3F4B', pants: '#2F333C', cuff: C.navy },
  ae: { shirt: '#5FA8A3', vest: null, pants: '#3D4250', cuff: '#3F8F8B' },
  eg: { shirt: '#D9CBA6', vest: '#6E5B45', pants: '#4E463C', cuff: '#B9A983' },
  airport: { shirt: '#FFFFFF', vest: '#1F2C4D', pants: '#1F2C4D', cuff: C.mustard, cap: true },
};
function clerk(opts = {}) {
  const country = { spain: 'es', uae: 'ae', egypt: 'eg' }[opts.uniform] ?? opts.country ?? 'es';
  const U = CLERK_UNIFORMS[country] ?? CLERK_UNIFORMS.es;
  const vest = U.vest ?? U.shirt;
  const cap = U.cap ? ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.1)} ${r(cy - ry * 0.55)} L${r(-rx * 1.0)} ${r(cy - ry * 1.15)} Q0 ${r(cy - ry * 1.35)} ${r(rx * 1.0)} ${r(cy - ry * 1.15)} L${r(rx * 1.1)} ${r(cy - ry * 0.55)} Z" fill="#1F2C4D" ${ink(6)}/><path d="M${r(-rx * 1.15)} ${r(cy - ry * 0.55)} L${r(rx * 1.15)} ${r(cy - ry * 0.55)} L${r(rx * 0.9)} ${r(cy - ry * 0.42)} L${r(-rx * 0.9)} ${r(cy - ry * 0.42)} Z" fill="${C.ink}"/><path d="M${r(-rx * 1.0)} ${r(cy - ry * 0.68)} L${r(rx * 1.0)} ${r(cy - ry * 0.68)}" stroke="${C.mustard}" stroke-width="10"/><circle cx="0" cy="${r(cy - ry * 0.92)}" r="18" fill="${C.mustard}" ${ink(4)}/>` : null;
  const o = clerkBase(vest, U, country, cap);
  return build('clerk', o, opts).replace('g-char--clerk', `g-char--clerk g-char--clerk-${country}`);
}
function clerkBase(vest, U, country, cap) {
  return {
    H: 1720, skin: '#D9A37A', topCol: U.shirt, sleeveCol: country === 'airport' ? '#1F2C4D' : U.shirt, bottomCol: U.pants, shoeCol: C.ink,
    lids: true,
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.06)} ${r(cy + ry * 0.05)} C${r(-rx * 1.12)} ${r(cy - ry * 0.5)} ${r(-rx * 0.8)} ${r(cy - ry * 0.7)} ${r(-rx * 0.6)} ${r(cy - ry * 0.6)} L${r(-rx * 0.82)} ${r(cy + ry * 0.12)} Z M${r(rx * 1.06)} ${r(cy + ry * 0.05)} C${r(rx * 1.12)} ${r(cy - ry * 0.5)} ${r(rx * 0.8)} ${r(cy - ry * 0.7)} ${r(rx * 0.6)} ${r(cy - ry * 0.6)} L${r(rx * 0.82)} ${r(cy + ry * 0.12)} Z" fill="${C.ink}"/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 0.8)} ${r(cy - ry * 0.55)} C${r(-rx * 0.4)} ${r(cy - ry * 0.95)} ${r(rx * 0.3)} ${r(cy - ry * 0.98)} ${r(rx * 0.86)} ${r(cy - ry * 0.5)}" fill="none" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/><path d="M${r(-rx * 0.6)} ${r(cy - ry * 0.68)} C${r(-rx * 0.2)} ${r(cy - ry * 0.9)} ${r(rx * 0.3)} ${r(cy - ry * 0.88)} ${r(rx * 0.7)} ${r(cy - ry * 0.6)}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>`,
    headExtra: ({ cy, rx, ry }) => `<path d="M${r(-rx * 0.34)} ${r(cy + ry * 0.5)} Q0 ${r(cy + ry * 0.36)} ${r(rx * 0.34)} ${r(cy + ry * 0.5)} Q${r(rx * 0.2)} ${r(cy + ry * 0.6)} 0 ${r(cy + ry * 0.52)} Q${r(-rx * 0.2)} ${r(cy + ry * 0.6)} ${r(-rx * 0.34)} ${r(cy + ry * 0.5)} Z" fill="${C.ink}"/>`,
    bodyExtra: ({ sw, hw, shY, hipY }) => `<path d="M${r(-sw * 0.62)} ${r(shY - 14)} C${r(-sw)} ${r(shY)} ${r(-sw * 1.04)} ${r(shY + 60)} ${r(-sw)} ${r(shY + 150)} L${r(-hw * 1.04)} ${r(hipY + 18)} L${r(-hw * 0.2)} ${r(hipY + 18)} L-40 ${r(shY + 120)} Z M${r(sw * 0.62)} ${r(shY - 14)} C${r(sw)} ${r(shY)} ${r(sw * 1.04)} ${r(shY + 60)} ${r(sw)} ${r(shY + 150)} L${r(hw * 1.04)} ${r(hipY + 18)} L${r(hw * 0.2)} ${r(hipY + 18)} L40 ${r(shY + 120)} Z" fill="${vest}" ${ink(7)}/>`
      + `<path d="M-30 ${r(shY - 10)} L0 ${r(shY + 40)} L30 ${r(shY - 10)}" fill="#FFF" ${ink(5)}/><path d="M-14 ${r(shY + 30)} L14 ${r(shY + 30)} L20 ${r(shY + 260)} L0 ${r(shY + 290)} L-20 ${r(shY + 260)} Z" fill="${C.ink}"/>`
      + `<path d="M-60 ${r(shY - 4)} Q-70 ${r(shY + 140)} -40 ${r(shY + 220)} M60 ${r(shY - 4)} Q70 ${r(shY + 140)} 40 ${r(shY + 220)}" fill="none" stroke="${C.steel}" stroke-width="5"/><rect x="${r(-sw * 0.62)}" y="${r(shY + 210)}" width="90" height="120" rx="8" fill="${C.cream}" ${ink(5)}/><rect x="${r(-sw * 0.62 + 16)}" y="${r(shY + 228)}" width="40" height="44" fill="${C.greyLight}" ${ink(3)}/><path d="M${r(-sw * 0.62 + 16)} ${r(shY + 292)} l58 0 M${r(-sw * 0.62 + 16)} ${r(shY + 310)} l40 0" stroke="${C.ink}" stroke-width="5"/>`,
    cuffCol: U.cuff,
    headExtra2: cap,
    heldR: (x, y) => `<g class="g-stampitem"><path d="M${r(x - 14)} ${r(y - 10)} L${r(x + 14)} ${r(y - 10)} L${r(x + 14)} ${r(y + 60)} L${r(x - 14)} ${r(y + 60)} Z" fill="${C.wood}" ${ink(5)}/><path d="M${r(x - 44)} ${r(y + 60)} L${r(x + 44)} ${r(y + 60)} L${r(x + 44)} ${r(y + 100)} L${r(x - 44)} ${r(y + 100)} Z" fill="${C.woodDark}" ${ink(5)}/><path d="M${r(x - 40)} ${r(y + 100)} L${r(x + 40)} ${r(y + 100)} L${r(x + 40)} ${r(y + 114)} L${r(x - 40)} ${r(y + 114)} Z" fill="${C.stampInk}" ${ink(4)}/></g>`,
  };
}


// LUCÍA — café owner below his flat: black top, cream apron, bun, half-lidded "unimpressed".
function lucia(opts = {}) {
  return build('lucia', {
    H: 1650, skin: '#EBC49F', topCol: C.ink, sleeveCol: '#24262C', bottomCol: '#24262C', shoeCol: C.ink, shoulders: 0.11, hips: 0.1,
    lids: true, headW: 0.38, browW: 1.1,
    hairBack: ({ cy, rx, ry }) => `<ellipse cx="${r(rx * 0.1)}" cy="${r(cy - ry * 1.12)}" rx="${r(rx * 0.46)}" ry="${r(ry * 0.34)}" fill="${C.ink}" ${ink(6)}/><path d="M${r(-rx * 1.08)} ${r(cy + ry * 0.2)} C${r(-rx * 1.2)} ${r(cy - ry * 1.05)} ${r(rx * 1.2)} ${r(cy - ry * 1.05)} ${r(rx * 1.08)} ${r(cy + ry * 0.2)} Z" fill="${C.ink}"/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.02)} ${r(cy - ry * 0.05)} C${r(-rx * 1.0)} ${r(cy - ry * 0.95)} ${r(rx * 0.5)} ${r(cy - ry * 1.1)} ${r(rx * 1.02)} ${r(cy - ry * 0.1)} C${r(rx * 0.7)} ${r(cy - ry * 0.55)} ${r(-rx * 0.2)} ${r(cy - ry * 0.62)} ${r(-rx * 0.8)} ${r(cy - ry * 0.3)} Z" fill="${C.ink}"/><path d="M${r(-rx * 0.4)} ${r(cy - ry * 1.18)} L${r(rx * 0.6)} ${r(cy - ry * 0.88)}" stroke="${C.cream}" stroke-width="6" stroke-linecap="round"/><circle cx="${r(rx * 1.0)}" cy="${r(cy + ry * 0.32)}" r="9" fill="${C.cream}" ${ink(3)}/>`,
    bodyExtra: ({ sw, hw, shY, hipY }) => `<path d="M${r(-sw * 0.55)} ${r(shY + 70)} L${r(sw * 0.55)} ${r(shY + 70)} L${r(sw * 0.6)} ${r(hipY + 10)} L${r(-sw * 0.6)} ${r(hipY + 10)} Z" fill="${C.cream}" ${ink(6)}/><path d="M${r(-sw * 0.55)} ${r(shY + 70)} L-60 ${r(shY - 10)} M${r(sw * 0.55)} ${r(shY + 70)} L60 ${r(shY - 10)}" stroke="${C.cream}" stroke-width="10"/>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.2)} ${r(hipY)} L${r(hw * 1.2)} ${r(hipY)} L${r(hw * 1.3)} ${r(hipY + 420)} L${r(-hw * 1.3)} ${r(hipY + 420)} Z" fill="${C.cream}" ${ink(6)}/><path d="M${r(-hw * 1.2)} ${r(hipY - 8)} L${r(hw * 1.2)} ${r(hipY - 8)}" stroke="${C.ink}" stroke-width="16"/><path d="M-80 ${r(hipY + 90)} L40 ${r(hipY + 90)} L40 ${r(hipY + 200)} L-80 ${r(hipY + 200)} Z" fill="none" ${ink(5)}/><path d="M-50 ${r(hipY + 70)} L-58 ${r(hipY + 150)}" stroke="${C.mustard}" stroke-width="10" stroke-linecap="round"/>`,
  }, opts);
}

// STRANGER — a kind older lady in the same long purple coat; she knits.
function stranger(opts = {}) {
  const knit = ({ H }) => {
    const y = -H * 0.5;
    return `<g class="g-knit"><path d="M-70 ${r(y - 20)} L70 ${r(y - 20)} L60 ${r(y + 70)} L-60 ${r(y + 70)} Z" fill="${C.mustard}" ${ink(5)}/><path d="M-60 ${r(y + 5)} L60 ${r(y + 5)} M-56 ${r(y + 30)} L56 ${r(y + 30)} M-52 ${r(y + 52)} L52 ${r(y + 52)}" stroke="${C.ink}" stroke-width="3" stroke-dasharray="8 6" opacity=".55"/>`
      + pivot('g-needle-l', -40, y - 20, `<path d="M-40 ${r(y - 20)} L-120 ${r(y - 110)}" stroke="${C.steel}" stroke-width="8" stroke-linecap="round"/><circle cx="-124" cy="${r(y - 114)}" r="9" fill="${C.ink}"/>`)
      + pivot('g-needle-r', 40, y - 20, `<path d="M40 ${r(y - 20)} L120 ${r(y - 110)}" stroke="${C.steel}" stroke-width="8" stroke-linecap="round"/><circle cx="124" cy="${r(y - 114)}" r="9" fill="${C.ink}"/>`)
      + `<path d="M40 ${r(y + 70)} C60 ${r(y + 200)} 180 ${r(y + 160)} 170 ${r(y + 300)}" fill="none" stroke="${C.mustard}" stroke-width="5"/><circle cx="170" cy="${r(y + 330)}" r="42" fill="${C.mustard}" ${ink(5)}/><path d="M140 ${r(y + 310)} q30 20 60 0 M135 ${r(y + 340)} q35 18 70 -4" fill="none" stroke="${C.ink}" stroke-width="3" opacity=".55"/></g>`;
  };
  return build('stranger', {
    H: 1560, skin: '#F0CDAE', topCol: C.purple, sleeveCol: C.purple, bottomCol: '#4B3B5E', shoeCol: '#3B2E2A', eyeStyle: 'dot',
    shoulders: 0.13, hips: 0.12,
    hairBack: ({ cy, rx, ry }) => `<circle cx="0" cy="${r(cy - ry * 1.05)}" r="${r(rx * 0.42)}" fill="#D8D6D2" ${ink(6)}/><path d="M${r(-rx * 1.08)} ${r(cy + ry * 0.15)} C${r(-rx * 1.2)} ${r(cy - ry * 1.1)} ${r(rx * 1.2)} ${r(cy - ry * 1.1)} ${r(rx * 1.08)} ${r(cy + ry * 0.15)} Z" fill="#D8D6D2" ${ink(6)}/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.0)} ${r(cy - ry * 0.1)} C${r(-rx * 0.9)} ${r(cy - ry * 0.8)} ${r(rx * 0.9)} ${r(cy - ry * 0.8)} ${r(rx * 1.0)} ${r(cy - ry * 0.1)} C${r(rx * 0.6)} ${r(cy - ry * 0.5)} ${r(-rx * 0.6)} ${r(cy - ry * 0.5)} ${r(-rx * 1.0)} ${r(cy - ry * 0.1)} Z" fill="#E6E4E0" ${ink(5)}/>`,
    headExtra: ({ cy, rx, ry }, f) => `<circle cx="${r(f.L)}" cy="${r(f.ey)}" r="${r(rx * 0.22)}" fill="none" ${ink(5)}/><circle cx="${r(f.R)}" cy="${r(f.ey)}" r="${r(rx * 0.22)}" fill="none" ${ink(5)}/><path d="M${r(f.L + rx * 0.22)} ${r(f.ey)} L${r(f.R - rx * 0.22)} ${r(f.ey)}" ${ink(4)}/><ellipse cx="${r(-rx * 0.55)}" cy="${r(cy + ry * 0.35)}" rx="${r(rx * 0.15)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".2"/><ellipse cx="${r(rx * 0.55)}" cy="${r(cy + ry * 0.35)}" rx="${r(rx * 0.15)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".2"/>`,
    bodyExtra: ({ sw, shY }) => `<path d="M-60 ${r(shY - 10)} L0 ${r(shY + 60)} L60 ${r(shY - 10)}" fill="${C.purpleDark}" ${ink(5)}/><circle cx="0" cy="${r(shY + 150)}" r="12" fill="${C.purpleDark}"/><circle cx="0" cy="${r(shY + 260)}" r="12" fill="${C.purpleDark}"/>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.15)} ${r(hipY + 10)} L${r(hw * 1.15)} ${r(hipY + 10)} L${r(hw * 1.4)} ${r(hipY + 460)} L${r(-hw * 1.4)} ${r(hipY + 460)} Z" fill="${C.purple}" ${ink(7)}/><path d="M0 ${r(hipY + 10)} L0 ${r(hipY + 460)}" stroke="${C.purpleDark}" stroke-width="6"/>`,
    sitExtra: `<path d="M-200 -560 L200 -560 L230 -400 L-230 -400 Z" fill="${C.purple}" ${ink(7)}/>`,
    bodyFront: knit,
  }, opts);
}

// THE EX — silhouette only: wide hat, huge black sunglasses, long purple coat, heels. Purple only.
function ex(opts = {}) {
  return build('ex', {
    H: 1760, skin: C.purpleLight, topCol: C.purple, sleeveCol: C.purple, bottomCol: C.purpleDark, shoeCol: C.purpleDark,
    heels: true, legW: 0.04, shoulders: 0.12, hips: 0.1, noNose: true, eyeStyle: 'dot', handCol: C.purpleDark, extraTop: 60,
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.1)} ${r(cy - ry * 0.2)} C${r(-rx * 1.3)} ${r(cy + ry * 0.9)} ${r(-rx * 0.9)} ${r(cy + ry * 1.3)} ${r(-rx * 0.5)} ${r(cy + ry * 1.2)} L${r(rx * 0.5)} ${r(cy + ry * 1.2)} C${r(rx * 0.9)} ${r(cy + ry * 1.3)} ${r(rx * 1.3)} ${r(cy + ry * 0.9)} ${r(rx * 1.1)} ${r(cy - ry * 0.2)} Z" fill="${C.purpleDark}"/>`,
    headExtra: ({ cy, rx, ry }) => `<path d="M${r(-rx * 0.92)} ${r(cy - ry * 0.2)} L${r(-rx * 0.06)} ${r(cy - ry * 0.2)} L${r(-rx * 0.1)} ${r(cy + ry * 0.2)} Q${r(-rx * 0.5)} ${r(cy + ry * 0.36)} ${r(-rx * 0.86)} ${r(cy + ry * 0.16)} Z M${r(rx * 0.06)} ${r(cy - ry * 0.2)} L${r(rx * 0.92)} ${r(cy - ry * 0.2)} L${r(rx * 0.86)} ${r(cy + ry * 0.16)} Q${r(rx * 0.5)} ${r(cy + ry * 0.36)} ${r(rx * 0.1)} ${r(cy + ry * 0.2)} Z" fill="${C.ink}"/><path d="M${r(-rx * 0.06)} ${r(cy - ry * 0.16)} L${r(rx * 0.06)} ${r(cy - ry * 0.16)}" stroke="${C.ink}" stroke-width="10"/><path d="M${r(-rx * 0.7)} ${r(cy - ry * 0.12)} L${r(-rx * 0.4)} ${r(cy + ry * 0.12)} M${r(rx * 0.3)} ${r(cy - ry * 0.12)} L${r(rx * 0.6)} ${r(cy + ry * 0.12)}" stroke="${C.cream}" stroke-width="7" stroke-linecap="round" opacity=".8"/>`
      + `<path d="M${r(-rx * 0.85)} ${r(cy - ry * 0.55)} C${r(-rx * 0.8)} ${r(cy - ry * 1.3)} ${r(rx * 0.8)} ${r(cy - ry * 1.3)} ${r(rx * 0.85)} ${r(cy - ry * 0.55)} Z" fill="${C.purpleDark}"/><path d="M${r(-rx * 2.1)} ${r(cy - ry * 0.5)} Q0 ${r(cy - ry * 0.85)} ${r(rx * 2.1)} ${r(cy - ry * 0.5)} Q0 ${r(cy - ry * 0.3)} ${r(-rx * 2.1)} ${r(cy - ry * 0.5)} Z" fill="${C.purpleDark}"/><path d="M${r(-rx * 0.84)} ${r(cy - ry * 0.62)} Q0 ${r(cy - ry * 0.74)} ${r(rx * 0.84)} ${r(cy - ry * 0.62)}" stroke="${C.purple}" stroke-width="12"/>`,
    browCol: 'none',
    bodyExtra: ({ sw, shY }) => `<path d="M-70 ${r(shY - 20)} L-120 ${r(shY - 90)} L-100 ${r(shY + 20)} Z M70 ${r(shY - 20)} L120 ${r(shY - 90)} L100 ${r(shY + 20)} Z" fill="${C.purpleDark}"/><path d="M-50 ${r(shY - 16)} L0 ${r(shY + 110)} L50 ${r(shY - 16)} Z" fill="${C.purpleDark}"/><path d="M${r(-sw)} ${r(shY + 330)} Q0 ${r(shY + 360)} ${r(sw)} ${r(shY + 330)} L${r(sw)} ${r(shY + 370)} Q0 ${r(shY + 400)} ${r(-sw)} ${r(shY + 370)} Z" fill="${C.purpleDark}"/>`,
    coat: ({ hw, hipY }) => `<path class="g-coat" d="M${r(-hw * 1.25)} ${r(hipY - 40)} L${r(hw * 1.25)} ${r(hipY - 40)} L${r(hw * 1.75)} ${r(hipY + 640)} Q0 ${r(hipY + 680)} ${r(-hw * 1.75)} ${r(hipY + 640)} Z" fill="${C.purple}"/><path d="M0 ${r(hipY - 40)} L8 ${r(hipY + 660)} M-120 ${r(hipY + 100)} Q-140 ${r(hipY + 400)} -170 ${r(hipY + 620)} M120 ${r(hipY + 100)} Q140 ${r(hipY + 400)} 170 ${r(hipY + 620)}" stroke="${C.purpleDark}" stroke-width="7" fill="none"/>`,
    sitExtra: `<path d="M-200 -540 L200 -540 L240 -300 L-240 -300 Z" fill="${C.purple}"/>`,
    defs: '',
  }, opts).replace('class="g-char g-char--ex"', 'class="g-char g-char--ex g-char--silhouette"');
}

// CROWD — five generic people for the waiting room (opts.variant 0..4). Muted colours only.
const CROWD = [
  { H: 1780, skin: '#C98E66', topCol: C.navy, sleeveCol: C.navy, bottomCol: '#5C6270', shoeCol: '#3A2E28', hair: 'short', hairCol: '#1F1F24', glasses: true, held: 'phone' },
  { H: 1640, skin: '#F0CDAE', topCol: C.mustard, sleeveCol: C.mustard, bottomCol: C.olive, shoeCol: '#5B3A2A', hair: 'curly', hairCol: '#6A4A33', held: 'bag', hips: 0.11 },
  { H: 1730, skin: '#8D5B3E', topCol: C.teal, sleeveCol: C.teal, bottomCol: '#4E6A8A', shoeCol: '#FFFFFF', hair: 'cap', hairCol: '#1F1F24', capCol: C.greyDark, held: 'phone' },
  { H: 1660, skin: '#E8B996', topCol: '#C9B79A', sleeveCol: '#C9B79A', bottomCol: '#6B5E50', shoeCol: '#3A2E28', hair: 'flatcap', hairCol: '#E6E4E0', moustache: true, held: 'newspaper' },
  { H: 1690, skin: '#B87A52', topCol: '#8FA79A', sleeveCol: '#8FA79A', bottomCol: '#3D4250', shoeCol: C.ink, hair: 'pony', hairCol: '#2A1E18', held: 'folder', hips: 0.11 },
];
function crowd(opts = {}) {
  const v = CROWD[((opts.variant ?? 0) % CROWD.length + CROWD.length) % CROWD.length];
  const hc = v.hairCol;
  const hairBack = ({ cy, rx, ry }) => {
    if (v.hair === 'curly') return `<path d="M${r(-rx * 1.3)} ${r(cy + ry * 0.5)} C${r(-rx * 1.6)} ${r(cy - ry * 1.2)} ${r(rx * 1.6)} ${r(cy - ry * 1.2)} ${r(rx * 1.3)} ${r(cy + ry * 0.5)} C${r(rx)} ${r(cy + ry * 0.8)} ${r(-rx)} ${r(cy + ry * 0.8)} ${r(-rx * 1.3)} ${r(cy + ry * 0.5)} Z" fill="${hc}" ${ink(6)}/>`;
    if (v.hair === 'pony') return `<path d="M${r(rx * 0.7)} ${r(cy - ry * 0.7)} C${r(rx * 1.6)} ${r(cy - ry * 0.6)} ${r(rx * 1.7)} ${r(cy + ry * 0.6)} ${r(rx * 1.3)} ${r(cy + ry * 1.1)} C${r(rx * 1.1)} ${r(cy + ry * 0.4)} ${r(rx * 0.9)} ${r(cy)} ${r(rx * 0.6)} ${r(cy - ry * 0.3)} Z" fill="${hc}" ${ink(6)}/>`;
    return '';
  };
  const hairFront = ({ cy, rx, ry }) => {
    const cap = (col) => `<path d="M${r(-rx * 1.04)} ${r(cy - ry * 0.25)} C${r(-rx * 1.05)} ${r(cy - ry * 1.15)} ${r(rx * 1.05)} ${r(cy - ry * 1.15)} ${r(rx * 1.04)} ${r(cy - ry * 0.25)} Z" fill="${col}" ${ink(6)}/>`;
    switch (v.hair) {
      case 'short': return `<path d="M${r(-rx * 1.02)} ${r(cy - ry * 0.05)} C${r(-rx * 1.1)} ${r(cy - ry * 1.1)} ${r(rx * 1.1)} ${r(cy - ry * 1.1)} ${r(rx * 1.02)} ${r(cy - ry * 0.05)} L${r(rx * 0.9)} ${r(cy - ry * 0.4)} C${r(rx * 0.4)} ${r(cy - ry * 0.62)} ${r(-rx * 0.4)} ${r(cy - ry * 0.5)} ${r(-rx * 0.9)} ${r(cy - ry * 0.4)} Z" fill="${hc}" ${ink(6)}/>`;
      case 'curly': return `<path d="M${r(-rx * 1.05)} ${r(cy - ry * 0.1)} C${r(-rx * 1.3)} ${r(cy - ry * 1.2)} ${r(rx * 1.3)} ${r(cy - ry * 1.2)} ${r(rx * 1.05)} ${r(cy - ry * 0.1)} C${r(rx * 0.7)} ${r(cy - ry * 0.55)} ${r(-rx * 0.7)} ${r(cy - ry * 0.55)} ${r(-rx * 1.05)} ${r(cy - ry * 0.1)} Z" fill="${hc}" ${ink(6)}/><path d="M${r(-rx * 0.6)} ${r(cy - ry * 0.75)} q20 -24 40 0 q20 -24 40 0 q20 -24 40 0 q20 -24 40 0" fill="none" stroke="${C.ink}" stroke-width="4" opacity=".5"/>`;
      case 'cap': return cap(v.capCol) + `<path d="M${r(-rx * 1.3)} ${r(cy - ry * 0.32)} L${r(-rx * 0.3)} ${r(cy - ry * 0.32)}" stroke="${v.capCol}" stroke-width="26" stroke-linecap="round"/><path d="M${r(-rx * 1.3)} ${r(cy - ry * 0.32)} L${r(-rx * 0.3)} ${r(cy - ry * 0.32)}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round" opacity=".6"/>`;
      case 'flatcap': return `<path d="M${r(-rx * 1.08)} ${r(cy - ry * 0.3)} C${r(-rx * 1.1)} ${r(cy - ry * 1.05)} ${r(rx * 1.2)} ${r(cy - ry * 1.05)} ${r(rx * 1.25)} ${r(cy - ry * 0.4)} L${r(rx * 1.4)} ${r(cy - ry * 0.3)} Z" fill="#7A6A58" ${ink(6)}/><path d="M${r(-rx * 1.02)} ${r(cy - ry * 0.25)} L${r(-rx * 1.0)} ${r(cy + ry * 0.1)} M${r(rx * 1.02)} ${r(cy - ry * 0.25)} L${r(rx * 1.0)} ${r(cy + ry * 0.1)}" stroke="${hc}" stroke-width="22" stroke-linecap="round"/>`;
      case 'pony': return `<path d="M${r(-rx * 1.02)} ${r(cy)} C${r(-rx * 1.1)} ${r(cy - ry * 1.1)} ${r(rx * 1.1)} ${r(cy - ry * 1.1)} ${r(rx * 1.02)} ${r(cy)} C${r(rx * 0.6)} ${r(cy - ry * 0.6)} ${r(-rx * 0.3)} ${r(cy - ry * 0.7)} ${r(-rx * 1.02)} ${r(cy)} Z" fill="${hc}" ${ink(6)}/>`;
      default: return '';
    }
  };
  const headExtra = (g, f) => (v.glasses ? `<rect x="${r(f.L - g.rx * 0.22)}" y="${r(f.ey - g.rx * 0.16)}" width="${r(g.rx * 0.44)}" height="${r(g.rx * 0.32)}" rx="10" fill="none" ${ink(5)}/><rect x="${r(f.R - g.rx * 0.22)}" y="${r(f.ey - g.rx * 0.16)}" width="${r(g.rx * 0.44)}" height="${r(g.rx * 0.32)}" rx="10" fill="none" ${ink(5)}/><path d="M${r(f.L + g.rx * 0.22)} ${r(f.ey)} L${r(f.R - g.rx * 0.22)} ${r(f.ey)}" ${ink(4)}/>` : '')
    + (v.moustache ? `<path d="M${r(-g.rx * 0.32)} ${r(g.cy + g.ry * 0.48)} Q0 ${r(g.cy + g.ry * 0.34)} ${r(g.rx * 0.32)} ${r(g.cy + g.ry * 0.48)} Q0 ${r(g.cy + g.ry * 0.56)} ${r(-g.rx * 0.32)} ${r(g.cy + g.ry * 0.48)} Z" fill="#E6E4E0" ${ink(4)}/>` : '');
  const heldR = (x, y) => {
    switch (v.held) {
      case 'phone': return `<rect x="${r(x - 26)}" y="${r(y - 30)}" width="52" height="92" rx="9" fill="${C.ink}"/><rect x="${r(x - 19)}" y="${r(y - 22)}" width="38" height="72" rx="4" fill="${C.greyDark}"/>`;
      case 'newspaper': return `<path d="M${r(x - 20)} ${r(y - 40)} L${r(x + 70)} ${r(y - 60)} L${r(x + 90)} ${r(y + 90)} L${r(x)} ${r(y + 110)} Z" fill="${C.greyLight}" ${ink(5)}/><path d="M${r(x + 4)} ${r(y - 20)} l66 -14 M${r(x + 8)} ${r(y + 10)} l66 -14 M${r(x + 12)} ${r(y + 40)} l66 -14" stroke="${C.ink}" stroke-width="4" opacity=".6"/>`;
      case 'folder': return `<path d="M${r(x - 10)} ${r(y - 40)} L${r(x + 90)} ${r(y - 40)} L${r(x + 90)} ${r(y + 90)} L${r(x - 10)} ${r(y + 90)} Z" fill="#DCCB9F" ${ink(5)}/>`;
      default: return '';
    }
  };
  const heldL = v.held === 'bag' ? (x, y) => `<path d="M${r(x - 20)} ${r(y - 40)} Q${r(x)} ${r(y - 90)} ${r(x + 20)} ${r(y - 40)}" fill="none" ${ink(6)}/><path d="M${r(x - 70)} ${r(y)} L${r(x + 70)} ${r(y)} L${r(x + 60)} ${r(y + 150)} L${r(x - 60)} ${r(y + 150)} Z" fill="${C.cream}" ${ink(6)}/>` : null;
  return build('crowd', {
    H: v.H, skin: v.skin, topCol: v.topCol, sleeveCol: v.sleeveCol, bottomCol: v.bottomCol, shoeCol: v.shoeCol, hips: v.hips,
    hairBack, hairFront, headExtra, heldR, heldL,
  }, opts).replace('g-char--crowd', `g-char--crowd g-char--crowd-${opts.variant ?? 0}`);
}

// ------------------------------------------------------------------------------------------
// FITNA — black street cat. Sits facing us (idle/sit), walks in profile to +x, sleeps as a loaf.
function fitna(opts = {}) {
  uid(opts, 'gft');
  const K = C.ink;
  const eyesSet = vset('g-eyeset', {
    neutral: `<path d="M-40 -196 Q-26 -208 -12 -196 Q-26 -186 -40 -196 Z M12 -196 Q26 -208 40 -196 Q26 -186 12 -196 Z" fill="${C.cream}"/><path d="M-26 -203 L-26 -189 M26 -203 L26 -189" stroke="${K}" stroke-width="4"/>`,
    smug: `<path d="M-40 -194 L-12 -196 Q-26 -188 -40 -194 Z M12 -196 L40 -194 Q26 -188 12 -196 Z" fill="${C.cream}"/>`,
    panic: `<circle cx="-26" cy="-196" r="14" fill="${C.cream}"/><circle cx="26" cy="-196" r="14" fill="${C.cream}"/><circle cx="-26" cy="-196" r="4" fill="${K}"/><circle cx="26" cy="-196" r="4" fill="${K}"/>`,
    happy: `<path d="M-40 -192 Q-26 -208 -12 -192 M12 -192 Q26 -208 40 -192" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/>`,
    closed: `<path d="M-40 -194 Q-26 -186 -12 -194 M12 -194 Q26 -186 40 -194" fill="none" stroke="${C.cream}" stroke-width="5" stroke-linecap="round"/>`,
    sad: `<path d="M-40 -200 Q-26 -190 -12 -194 Q-26 -186 -40 -200 Z M12 -194 Q26 -190 40 -200 Q26 -186 12 -194 Z" fill="${C.cream}"/>`,
  });
  const mouthSet = vset('g-mouthset', {
    neutral: `<path d="M-6 -170 L0 -165 L6 -170" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
    happy: `<path d="M-14 -172 Q-7 -162 0 -170 Q7 -162 14 -172" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
    panic: `<ellipse cx="0" cy="-166" rx="8" ry="10" fill="${C.red}"/>`,
    smug: `<path d="M-10 -170 Q2 -164 12 -174" fill="none" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/>`,
    sneeze: `<ellipse cx="0" cy="-166" rx="6" ry="6" fill="${C.red}"/>`,
  });
  const catHead = (eyesC, mouthC) => `<path d="M-50 -170 C-58 -210 -44 -236 -36 -240 L-44 -284 L-12 -252 Q0 -256 12 -252 L44 -284 L36 -240 C44 -236 58 -210 50 -170 C44 -148 20 -138 0 -138 C-20 -138 -44 -148 -50 -170 Z" fill="${K}"/><path d="M-36 -266 L-22 -250 L-34 -248 Z M36 -266 L22 -250 L34 -248 Z" fill="#3A3B42"/><path d="M-60 -172 L-92 -178 M-60 -164 L-90 -160 M60 -172 L92 -178 M60 -164 L90 -160" stroke="${C.greyDark}" stroke-width="3" stroke-linecap="round"/>${eyesC}${mouthC}`;
  const headCore = catHead(pivot('g-eyes', 0, -196, eyesSet), pivot('g-mouth', 0, -168, mouthSet));
  // sitting body (front)
  const sitBody = `<path d="M-46 0 C-66 -40 -60 -100 -40 -130 L40 -130 C60 -100 66 -40 46 0 Z" fill="${K}"/><path d="M-30 0 C-30 -20 -14 -22 -12 0 Z M12 0 C14 -22 30 -20 30 0 Z" fill="#2A2B31"/><path d="M-30 -138 Q0 -124 30 -138 L28 -126 Q0 -114 -28 -126 Z" fill="${C.red}"/><circle cx="0" cy="-118" r="7" fill="${C.mustard}" ${ink(2)}/>`;
  const tailSit = pivot('g-tail', 40, -10, `<path d="M40 -10 C80 -6 96 -40 84 -70 C78 -86 66 -84 70 -70" fill="none" stroke="${K}" stroke-width="16" stroke-linecap="round"/>`);
  const sitting = `<g class="g-body-sit">${tailSit}${pivot('g-body', 0, 0, sitBody + pivot('g-head', 0, -140, headCore))}</g>`;
  // walking body (profile to +x)
  const leg = (x, cls) => pivot(cls, x, -70, `<path d="M${x} -70 L${x + 4} -8" stroke="${K}" stroke-width="18" stroke-linecap="round"/><ellipse cx="${x + 8}" cy="-4" rx="12" ry="6" fill="${K}"/>`);
  const walkHead = `<g transform="translate(96 40) scale(0.8)">${headCore}</g>`;
  const walking = `<g class="g-body-walk">`
    + leg(-60, 'g-leg-r') + leg(40, 'g-leg-l')
    + pivot('g-tail', -80, -96, `<path d="M-80 -96 C-120 -110 -130 -160 -110 -190 C-102 -200 -92 -196 -96 -186" fill="none" stroke="${K}" stroke-width="15" stroke-linecap="round"/>`)
    + `<path d="M-86 -80 C-96 -116 -60 -130 0 -128 C50 -126 84 -114 86 -86 C88 -64 60 -56 0 -58 C-50 -58 -80 -60 -86 -80 Z" fill="${K}"/>`
    + leg(-40, 'g-leg-l') + leg(60, 'g-leg-r')
    + `<path d="M56 -120 Q76 -108 86 -116 L84 -104 Q70 -98 54 -108 Z" fill="${C.red}"/>`
    + walkHead + `</g>`;
  // sleeping loaf
  const sleepEyes = `<path d="M-40 -194 Q-26 -186 -12 -194 M12 -194 Q26 -186 40 -194" fill="none" stroke="${C.cream}" stroke-width="6" stroke-linecap="round"/>`;
  const loaf = `<g class="g-body-loaf">${pivot('g-loaf', 0, 0, `<path d="M-90 0 C-100 -50 -60 -84 0 -84 C60 -84 100 -50 90 0 Z" fill="${K}"/><path d="M-94 -6 C-130 -10 -140 30 -100 26 L60 26" fill="none" stroke="${K}" stroke-width="14" stroke-linecap="round"/><g transform="translate(50 60) scale(.62)">${catHead(sleepEyes, '')}</g>`)}`
    + `<g class="g-fx g-zzz" font-family="Inter, system-ui, sans-serif" font-weight="900" fill="${K}"><text x="60" y="-120" font-size="40">z</text><text x="90" y="-160" font-size="56">Z</text></g></g>`;
  const body = `<g transform="scale(${D * 1.3})"><ellipse class="g-ground" cx="0" cy="0" rx="90" ry="10" fill="${K}" opacity=".12"/>${pivot('g-rig', 0, 0, sitting + walking + loaf)}</g>`;
  return svgRoot({ cls: 'g-char g-char--fitna', vb: [-22, -40, 44, 40], body, label: opts.label });
}

// ------------------------------------------------------------------------------------------
// GLITCH — blonde hologram woman floating above her speaker; cyan light, scanlines, raised eyebrow.
function glitch(opts = {}) {
  const p = uid(opts, 'ggl');
  const L = C.holoLine;
  const hs = `stroke="${L}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const eyes = vset('g-eyeset', {
    neutral: `<ellipse cx="-30" cy="-602" rx="7" ry="8" fill="${L}"/><ellipse cx="30" cy="-602" rx="7" ry="8" fill="${L}"/><path d="M-42 -606 L-18 -608 M18 -608 L42 -606" ${hs}/>`,
    smug: `<path d="M-42 -604 L-18 -604 M18 -604 L42 -604" ${hs}/><path d="M-37 -604 A7 6 0 0 0 -23 -604 Z M23 -604 A7 6 0 0 0 37 -604 Z" fill="${L}"/>`,
    panic: `<circle cx="-30" cy="-602" r="15" fill="#FFF" ${hs}/><circle cx="30" cy="-602" r="15" fill="#FFF" ${hs}/><circle cx="-30" cy="-602" r="4" fill="${L}"/><circle cx="30" cy="-602" r="4" fill="${L}"/>`,
    happy: `<path d="M-42 -598 Q-30 -614 -18 -598 M18 -598 Q30 -614 42 -598" fill="none" ${hs}/>`,
    closed: `<path d="M-42 -602 Q-30 -594 -18 -602 M18 -602 Q30 -594 42 -602" fill="none" ${hs}/>`,
  });
  const mouth = vset('g-mouthset', {
    neutral: `<path d="M-12 -558 L12 -558" ${hs}/>`,
    smug: `<path d="M-14 -556 Q4 -552 16 -562" fill="none" ${hs}/>`,
    happy: `<path d="M-18 -562 Q0 -546 18 -562" fill="none" ${hs}/>`,
    sad: `<path d="M-14 -552 Q0 -562 14 -552" fill="none" ${hs}/>`,
    panic: `<ellipse cx="0" cy="-556" rx="9" ry="12" fill="#FFF" ${hs}/>`,
    nervous: `<path d="M-16 -558 q4 -4 8 0 t8 0 t8 0 t8 0" fill="none" ${hs}/>`,
    whistle: `<circle cx="0" cy="-558" r="7" fill="#FFF" ${hs}/>`,
  });
  const brow = (x, s) => `<path d="M${x - 14} ${-624 + s * 2} Q${x} -632 ${x + 14} ${-624 - s * 2}" fill="none" ${hs}/>`;
  const head = `<path d="M-86 -560 C-100 -620 -80 -690 -10 -694 C60 -698 100 -650 94 -580 L96 -500 L66 -506 C72 -530 74 -560 70 -590 L-60 -590 C-66 -560 -64 -530 -58 -506 L-90 -500 Z" fill="${C.blonde}" ${hs}/>`
    + `<path d="M-14 -520 L-12 -500 L12 -500 L14 -520 Z" fill="${C.holoFill}" ${hs}/><path d="M-60 -596 C-62 -650 -36 -664 0 -664 C36 -664 62 -650 60 -596 C58 -556 34 -528 0 -528 C-34 -528 -58 -556 -60 -596 Z" fill="${C.holoFill}" ${hs}/>`
    + `<path d="M-64 -600 C-70 -660 -40 -690 4 -688 C50 -690 76 -654 66 -600 C50 -640 20 -652 -20 -640 C-40 -630 -54 -616 -64 -600 Z" fill="${C.blonde}" ${hs}/><path d="M-30 -676 Q10 -690 40 -666" fill="none" stroke="#FFF" stroke-width="6" stroke-linecap="round" opacity=".7"/>`
    + `<g class="g-part g-face">${pivot('g-eyes', 0, -602, eyes)}${pivot('g-mouth', 0, -558, mouth)}${pivot('g-brow-l', -30, -626, brow(-30, 1))}${pivot('g-brow-r', 30, -626, brow(30, -1))}</g>`
    + `<g class="g-notes" font-family="Inter, system-ui, sans-serif" font-weight="900" fill="${L}"><text x="40" y="-560" font-size="54">♪</text><text x="86" y="-610" font-size="44">♫</text></g>`;
  const torso = `<path d="M-46 -500 C-104 -490 -120 -440 -118 -380 L-100 -170 Q0 -150 100 -170 L118 -380 C120 -440 104 -490 46 -500 Z" fill="${C.holoFill}" ${hs}/><path d="M-30 -500 L0 -430 L30 -500 Z" fill="#FFF" ${hs}/><path d="M-46 -500 L-18 -420 L-26 -300 M46 -500 L18 -420 L26 -300" fill="none" ${hs}/><path d="M-70 -300 L-30 -300 M30 -300 L70 -300" ${hs} opacity=".6"/>`;
  const arm = (sx) => `<path d="M${sx * 100} -470 C${sx * 128} -430 ${sx * 128} -350 ${sx * 118} -270" fill="none" stroke="${L}" stroke-width="54" stroke-linecap="round"/><path d="M${sx * 100} -470 C${sx * 128} -430 ${sx * 128} -350 ${sx * 118} -270" fill="none" stroke="${C.holoFill}" stroke-width="42" stroke-linecap="round"/><circle cx="${sx * 118}" cy="-252" r="20" fill="${C.holoFill}" ${hs}/>`;
  const defs = `<linearGradient id="${p}-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${C.holoGlow}" stop-opacity=".75"/><stop offset="1" stop-color="${C.holoGlow}" stop-opacity="0"/></linearGradient>`
    + `<linearGradient id="${p}-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#FFF"/><stop offset=".95" stop-color="#FFF" stop-opacity="0"/></linearGradient><mask id="${p}-m" maskUnits="userSpaceOnUse" x="-300" y="-760" width="600" height="800"><rect x="-300" y="-760" width="600" height="700" fill="url(#${p}-fade)"/></mask>`
    + `<pattern id="${p}-scan" width="20" height="14" patternUnits="userSpaceOnUse"><rect width="20" height="3" fill="#FFF" opacity=".55"/></pattern>`;
  const figure = `<g mask="url(#${p}-m)">${pivot('g-body', 0, -170, torso + pivot('g-arm-l', -100, -470, arm(-1)) + pivot('g-arm-r', 100, -470, arm(1)) + pivot('g-head', 0, -500, head))}<rect x="-140" y="-700" width="280" height="560" fill="url(#${p}-scan)" opacity=".5" style="mix-blend-mode:screen"/></g>`;
  const beam = `<path class="g-beam" d="M-20 0 L-150 -560 L150 -560 L20 0 Z" fill="url(#${p}-beam)"/>`;
  const body = `<g transform="scale(${D})">${beam}${pivot('g-rig', 0, 0, `<g class="g-part g-holo">${figure}</g>`)}</g>`;
  return svgRoot({ cls: 'g-char g-char--glitch', vb: [-22, -80, 44, 80], body, defs, label: opts.label });
}

export const characters = { devil, shadow, fitna, glitch, clerk, lucia, ex, stranger, crowd };

/** viewBox sizes in scene units [width, height] (feet / base at bottom centre). */
export const CHARACTER_SIZES = {
  devil: [DEVIL_VB[2], DEVIL_VB[3]],
  shadow: [124, 200],
  fitna: [44, 40],
  glitch: [44, 80],
};
// unused import guard for tree-shakers
void horns; void logoHead;
