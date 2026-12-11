// The Cute Devil game art, round 2: the rest of the cast. Owner: ART.
// Same rig + contract as characters.js (feet at bottom centre, part classes, data-pose / data-mood).
// All characters are fictional. Brie (the intern) is never drawn: use props.cameraBehind for her lines.
import { C, ink, r, logoHead } from './util.js';
import { build } from './characters.js';

const hairShort = (col) => ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.03)} ${r(cy - ry * 0.02)} C${r(-rx * 1.12)} ${r(cy - ry * 1.12)} ${r(rx * 1.12)} ${r(cy - ry * 1.12)} ${r(rx * 1.03)} ${r(cy - ry * 0.02)} L${r(rx * 0.9)} ${r(cy - ry * 0.42)} C${r(rx * 0.4)} ${r(cy - ry * 0.66)} ${r(-rx * 0.4)} ${r(cy - ry * 0.52)} ${r(-rx * 0.9)} ${r(cy - ry * 0.42)} Z" fill="${col}" ${ink(6)}/>`;
const phoneIn = (x, y, glow = C.greyDark) => `<rect x="${r(x - 26)}" y="${r(y - 30)}" width="52" height="92" rx="9" fill="${C.ink}"/><rect x="${r(x - 19)}" y="${r(y - 22)}" width="38" height="72" rx="4" fill="${glow}"/>`;

// MAMA — warm Alexandrian mother: soft headscarf, long dress, a plate of mahshi always ready for the camera.
function mama(opts = {}) {
  return build('mama', {
    H: 1600, skin: '#E3B48C', topCol: '#7FA89A', sleeveCol: '#7FA89A', bottomCol: '#6C8F84', shoeCol: '#6B4A36',
    shoulders: 0.12, hips: 0.125, headW: 0.42, lids: false,
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.22)} ${r(cy + ry * 0.1)} C${r(-rx * 1.3)} ${r(cy - ry * 1.3)} ${r(rx * 1.3)} ${r(cy - ry * 1.3)} ${r(rx * 1.22)} ${r(cy + ry * 0.1)} C${r(rx * 1.3)} ${r(cy + ry * 0.9)} ${r(rx * 1.0)} ${r(cy + ry * 1.35)} ${r(rx * 0.5)} ${r(cy + ry * 1.5)} L${r(-rx * 0.5)} ${r(cy + ry * 1.5)} C${r(-rx * 1.0)} ${r(cy + ry * 1.35)} ${r(-rx * 1.3)} ${r(cy + ry * 0.9)} ${r(-rx * 1.22)} ${r(cy + ry * 0.1)} Z" fill="${C.cream}" ${ink(6)}/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.06)} ${r(cy + ry * 0.2)} C${r(-rx * 1.12)} ${r(cy - ry * 1.12)} ${r(rx * 1.12)} ${r(cy - ry * 1.12)} ${r(rx * 1.06)} ${r(cy + ry * 0.2)} C${r(rx * 0.92)} ${r(cy - ry * 0.55)} ${r(-rx * 0.92)} ${r(cy - ry * 0.55)} ${r(-rx * 1.06)} ${r(cy + ry * 0.2)} Z" fill="${C.cream}" ${ink(6)}/><path d="M${r(-rx * 0.98)} ${r(cy - ry * 0.05)} C${r(-rx * 0.86)} ${r(cy - ry * 0.62)} ${r(rx * 0.86)} ${r(cy - ry * 0.62)} ${r(rx * 0.98)} ${r(cy - ry * 0.05)}" fill="none" stroke="${C.mustard}" stroke-width="9" stroke-dasharray="3 14" stroke-linecap="round"/>`,
    headExtra: ({ cy, rx, ry }) => `<ellipse cx="${r(-rx * 0.55)}" cy="${r(cy + ry * 0.34)}" rx="${r(rx * 0.17)}" ry="${r(ry * 0.08)}" fill="${C.red}" opacity=".2"/><ellipse cx="${r(rx * 0.55)}" cy="${r(cy + ry * 0.34)}" rx="${r(rx * 0.17)}" ry="${r(ry * 0.08)}" fill="${C.red}" opacity=".2"/>`,
    bodyExtra: ({ shY, hipY, sw }) => `<g fill="${C.cream}" opacity=".55">${[[-0.6, 120], [0.1, 200], [0.6, 110], [-0.3, 330], [0.4, 380], [-0.7, 420]].map(([k, dy]) => `<circle cx="${r(k * sw)}" cy="${r(shY + dy)}" r="10"/>`).join('')}</g><path d="M${r(-sw * 0.9)} ${r(hipY - 10)} L${r(sw * 0.9)} ${r(hipY - 10)}" stroke="#5E8177" stroke-width="16"/>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.15)} ${r(hipY)} L${r(hw * 1.15)} ${r(hipY)} L${r(hw * 1.4)} ${r(hipY + 700)} L${r(-hw * 1.4)} ${r(hipY + 700)} Z" fill="#7FA89A" ${ink(7)}/><g fill="${C.cream}" opacity=".55">${[[-90, 120], [40, 200], [110, 360], [-60, 470], [70, 600], [-120, 640]].map(([x, dy]) => `<circle cx="${x}" cy="${r(hipY + dy)}" r="10"/>`).join('')}</g>`,
    sitExtra: `<path d="M-230 -540 L230 -540 L250 -380 L-250 -380 Z" fill="#7FA89A" ${ink(7)}/>`,
    heldR: (x, y) => `<g class="g-plate"><ellipse cx="${r(x + 30)}" cy="${r(y - 6)}" rx="110" ry="30" fill="#FFF" ${ink(5)}/>${[-50, -14, 22, 58].map((dx, i) => `<rect x="${r(x + 30 + dx - 16)}" y="${r(y - 40 - (i % 2) * 10)}" width="32" height="30" rx="12" fill="${C.green}" ${ink(4)}/>`).join('')}</g>`,
  }, opts);
}

// TANTE SOAD — theatrical family friend: big hair, sunglasses on top, golden "candidates" folder.
function tanteSoad(opts = {}) {
  return build('tanteSoad', {
    H: 1580, skin: '#DDAA80', topCol: C.teal, sleeveCol: C.teal, bottomCol: '#2F6662', shoeCol: C.mustard,
    shoulders: 0.125, hips: 0.13, headW: 0.41, eyeStyle: 'white',
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.5)} ${r(cy + ry * 0.4)} C${r(-rx * 1.9)} ${r(cy - ry * 1.5)} ${r(rx * 1.9)} ${r(cy - ry * 1.5)} ${r(rx * 1.5)} ${r(cy + ry * 0.4)} C${r(rx * 1.2)} ${r(cy + ry * 0.8)} ${r(-rx * 1.2)} ${r(cy + ry * 0.8)} ${r(-rx * 1.5)} ${r(cy + ry * 0.4)} Z" fill="#2A1E18" ${ink(6)}/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.1)} ${r(cy)} C${r(-rx * 1.3)} ${r(cy - ry * 1.25)} ${r(rx * 1.3)} ${r(cy - ry * 1.25)} ${r(rx * 1.1)} ${r(cy)} C${r(rx * 0.8)} ${r(cy - ry * 0.65)} ${r(-rx * 0.2)} ${r(cy - ry * 0.75)} ${r(-rx * 1.1)} ${r(cy)} Z" fill="#2A1E18" ${ink(6)}/><path d="M${r(rx * 0.2)} ${r(cy - ry * 1.05)} C${r(rx * 0.6)} ${r(cy - ry * 0.95)} ${r(rx * 0.9)} ${r(cy - ry * 0.6)} ${r(rx * 1.0)} ${r(cy - ry * 0.2)}" fill="none" stroke="#C9C4BC" stroke-width="14" stroke-linecap="round"/>`
      + `<path d="M${r(-rx * 0.8)} ${r(cy - ry * 0.86)} L${r(-rx * 0.05)} ${r(cy - ry * 0.86)} L${r(-rx * 0.1)} ${r(cy - ry * 0.6)} Q${r(-rx * 0.45)} ${r(cy - ry * 0.5)} ${r(-rx * 0.75)} ${r(cy - ry * 0.62)} Z M${r(rx * 0.05)} ${r(cy - ry * 0.86)} L${r(rx * 0.8)} ${r(cy - ry * 0.86)} L${r(rx * 0.75)} ${r(cy - ry * 0.62)} Q${r(rx * 0.45)} ${r(cy - ry * 0.5)} ${r(rx * 0.1)} ${r(cy - ry * 0.6)} Z" fill="${C.ink}"/><path d="M${r(-rx * 0.6)} ${r(cy - ry * 0.8)} l20 16" stroke="${C.cream}" stroke-width="6" stroke-linecap="round"/>`,
    headExtra: ({ cy, rx, ry }) => `<circle cx="${r(-rx * 1.0)}" cy="${r(cy + ry * 0.4)}" r="${r(rx * 0.16)}" fill="none" stroke="${C.mustard}" stroke-width="9"/><circle cx="${r(rx * 1.0)}" cy="${r(cy + ry * 0.4)}" r="${r(rx * 0.16)}" fill="none" stroke="${C.mustard}" stroke-width="9"/><ellipse cx="${r(-rx * 0.55)}" cy="${r(cy + ry * 0.34)}" rx="${r(rx * 0.16)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".22"/><ellipse cx="${r(rx * 0.55)}" cy="${r(cy + ry * 0.34)}" rx="${r(rx * 0.16)}" ry="${r(ry * 0.07)}" fill="${C.red}" opacity=".22"/>`,
    bodyExtra: ({ shY, sw }) => `<path d="M-60 ${r(shY + 10)} Q0 ${r(shY + 90)} 60 ${r(shY + 10)}" fill="none" stroke="${C.mustard}" stroke-width="12"/><g fill="${C.cream}" opacity=".5">${[[-0.5, 160], [0.4, 230], [-0.2, 330], [0.6, 380]].map(([k, dy]) => `<path transform="translate(${r(k * sw)} ${r(shY + dy)})" d="M0 -14 L14 0 L0 14 L-14 0 Z"/>`).join('')}</g>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.1)} ${r(hipY)} L${r(hw * 1.1)} ${r(hipY)} L${r(hw * 1.5)} ${r(hipY + 560)} Q0 ${r(hipY + 600)} ${r(-hw * 1.5)} ${r(hipY + 560)} Z" fill="${C.teal}" ${ink(7)}/>`,
    sitExtra: `<path d="M-230 -540 L230 -540 L250 -380 L-250 -380 Z" fill="${C.teal}" ${ink(7)}/>`,
    heldR: (x, y) => `<g class="g-folder" transform="rotate(-8 ${r(x)} ${r(y)})"><path d="M${r(x - 30)} ${r(y - 160)} L${r(x + 150)} ${r(y - 160)} L${r(x + 150)} ${r(y + 70)} L${r(x - 30)} ${r(y + 70)} Z" fill="${C.mustard}" ${ink(6)}/><path d="M${r(x - 10)} ${r(y - 140)} L${r(x + 130)} ${r(y - 140)} L${r(x + 130)} ${r(y + 50)} L${r(x - 10)} ${r(y + 50)} Z" fill="none" stroke="#FFF3C4" stroke-width="5"/><path transform="translate(${r(x + 60)} ${r(y - 46)}) scale(2.2)" d="M0 8 C-14 -4 -10 -16 0 -9 C10 -16 14 -4 0 8 Z" fill="${C.cream}" ${ink(2)}/>${[0, 1, 2].map((k) => `<path d="M${r(x + 150)} ${r(y - 120 + k * 50)} l22 0 l0 30 l-22 0" fill="${[C.teal, C.cream, C.navy][k]}" ${ink(3)}/>`).join('')}</g>`,
  }, opts);
}

// OMAR — 19, Gen Z student, deadpan: oversized hoodie, cargo trousers, phone always in hand.
function omar(opts = {}) {
  return build('omar', {
    H: 1760, skin: '#C9946A', topCol: '#9AA0AA', sleeveCol: '#9AA0AA', bottomCol: C.olive, shoeCol: '#FFFFFF',
    shoulders: 0.11, hips: 0.095, legW: 0.06, lids: true,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.05)} ${r(cy - ry * 0.05)} C${r(-rx * 1.2)} ${r(cy - ry * 1.2)} ${r(rx * 1.2)} ${r(cy - ry * 1.2)} ${r(rx * 1.05)} ${r(cy - ry * 0.05)} L${r(rx * 0.7)} ${r(cy - ry * 0.32)} L${r(rx * 0.4)} ${r(cy - ry * 0.2)} L${r(rx * 0.1)} ${r(cy - ry * 0.36)} L${r(-rx * 0.2)} ${r(cy - ry * 0.22)} L${r(-rx * 0.5)} ${r(cy - ry * 0.36)} L${r(-rx * 0.8)} ${r(cy - ry * 0.26)} Z" fill="#1F1A17" ${ink(6)}/><path d="M${r(-rx * 0.6)} ${r(cy - ry * 0.95)} q18 -18 36 0 q18 -18 36 0 q18 -18 36 0 q18 -18 36 0" fill="none" stroke="#3A322C" stroke-width="5"/>`,
    headExtra: ({ cy, rx, ry }) => `<circle cx="${r(rx * 1.0)}" cy="${r(cy + ry * 0.2)}" r="14" fill="#FFF" ${ink(4)}/>`,
    bodyExtra: ({ shY, hipY, sw }) => `<path d="M-90 ${r(shY - 10)} Q0 ${r(shY + 60)} 90 ${r(shY - 10)}" fill="#8A909A" ${ink(5)}/><path d="M${r(-sw * 0.6)} ${r(hipY - 140)} L${r(sw * 0.6)} ${r(hipY - 140)} L${r(sw * 0.7)} ${r(hipY - 10)} L${r(-sw * 0.7)} ${r(hipY - 10)} Z" fill="none" ${ink(5)}/><path d="M-30 ${r(shY + 30)} l-4 110 M30 ${r(shY + 30)} l4 110" stroke="${C.cream}" stroke-width="7" stroke-linecap="round"/>`,
    legExtra: (x, lw, top) => `<path d="M${r(x - lw * 1.02)} ${r(top + 260)} L${r(x - lw * 0.2)} ${r(top + 260)} L${r(x - lw * 0.2)} ${r(top + 360)} L${r(x - lw * 1.0)} ${r(top + 360)} Z" fill="#6F7547" ${ink(4)}/>`,
    heldR: (x, y) => phoneIn(x, y, '#DDEFEF') + `<path d="M${r(x - 8)} ${r(y)} l8 -14 l8 14 l-8 14 Z" fill="${C.teal}"/>`,
  }, opts);
}

// MR RASHID — polite Abu Dhabi client: white kandura, white ghutra with black agal, calm smile.
function rashid(opts = {}) {
  return build('rashid', {
    H: 1780, skin: '#C08A60', topCol: '#FFFFFF', sleeveCol: '#FFFFFF', bottomCol: '#F2F0EA', shoeCol: '#7A5A40',
    shoulders: 0.115, hips: 0.11, headW: 0.39, eyeStyle: 'dot',
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.25)} ${r(cy - ry * 0.5)} C${r(-rx * 1.3)} ${r(cy - ry * 1.3)} ${r(rx * 1.3)} ${r(cy - ry * 1.3)} ${r(rx * 1.25)} ${r(cy - ry * 0.5)} L${r(rx * 1.6)} ${r(cy + ry * 1.7)} L${r(rx * 0.7)} ${r(cy + ry * 1.5)} L${r(rx * 0.8)} ${r(cy + ry * 0.2)} L${r(-rx * 0.8)} ${r(cy + ry * 0.2)} L${r(-rx * 0.7)} ${r(cy + ry * 1.5)} L${r(-rx * 1.6)} ${r(cy + ry * 1.7)} Z" fill="#FFFFFF" ${ink(6)}/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.12)} ${r(cy - ry * 0.32)} C${r(-rx * 1.15)} ${r(cy - ry * 1.18)} ${r(rx * 1.15)} ${r(cy - ry * 1.18)} ${r(rx * 1.12)} ${r(cy - ry * 0.32)} Q0 ${r(cy - ry * 0.6)} ${r(-rx * 1.12)} ${r(cy - ry * 0.32)} Z" fill="#FFFFFF" ${ink(6)}/><path d="M${r(-rx * 0.4)} ${r(cy - ry * 0.98)} Q0 ${r(cy - ry * 1.05)} ${r(rx * 0.4)} ${r(cy - ry * 0.98)}" fill="none" stroke="${C.greyLight}" stroke-width="5"/>`
      + `<path d="M${r(-rx * 1.06)} ${r(cy - ry * 0.68)} Q0 ${r(cy - ry * 0.98)} ${r(rx * 1.06)} ${r(cy - ry * 0.68)}" fill="none" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><path d="M${r(-rx * 1.0)} ${r(cy - ry * 0.84)} Q0 ${r(cy - ry * 1.12)} ${r(rx * 1.0)} ${r(cy - ry * 0.84)}" fill="none" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/>`,
    headExtra: ({ cy, rx, ry }) => `<path d="M${r(-rx * 0.72)} ${r(cy + ry * 0.2)} C${r(-rx * 0.7)} ${r(cy + ry * 0.85)} ${r(-rx * 0.3)} ${r(cy + ry * 1.04)} 0 ${r(cy + ry * 1.04)} C${r(rx * 0.3)} ${r(cy + ry * 1.04)} ${r(rx * 0.7)} ${r(cy + ry * 0.85)} ${r(rx * 0.72)} ${r(cy + ry * 0.2)} C${r(rx * 0.6)} ${r(cy + ry * 0.62)} ${r(rx * 0.3)} ${r(cy + ry * 0.7)} 0 ${r(cy + ry * 0.7)} C${r(-rx * 0.3)} ${r(cy + ry * 0.7)} ${r(-rx * 0.6)} ${r(cy + ry * 0.62)} ${r(-rx * 0.72)} ${r(cy + ry * 0.2)} Z" fill="#2A211C" opacity=".88"/><path d="M${r(-rx * 0.3)} ${r(cy + ry * 0.5)} Q0 ${r(cy + ry * 0.4)} ${r(rx * 0.3)} ${r(cy + ry * 0.5)}" fill="none" stroke="#2A211C" stroke-width="14" stroke-linecap="round"/>`,
    bodyExtra: ({ shY }) => `<path d="M-40 ${r(shY - 12)} Q0 ${r(shY + 20)} 40 ${r(shY - 12)}" fill="none" ${ink(5)}/><path d="M0 ${r(shY + 12)} L0 ${r(shY + 300)}" stroke="${C.ink}" stroke-width="4"/><path d="M0 ${r(shY + 12)} C14 ${r(shY + 120)} -10 ${r(shY + 220)} 6 ${r(shY + 330)}" fill="none" stroke="${C.greyLight}" stroke-width="10" stroke-linecap="round"/>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.05)} ${r(hipY)} L${r(hw * 1.05)} ${r(hipY)} L${r(hw * 1.32)} ${r(-90)} L${r(-hw * 1.32)} ${r(-90)} Z" fill="#FFFFFF" ${ink(7)}/><path d="M${r(-hw * 0.5)} ${r(hipY + 80)} Q${r(-hw * 0.6)} ${r(hipY + 400)} ${r(-hw * 0.7)} ${r(-110)} M${r(hw * 0.5)} ${r(hipY + 80)} Q${r(hw * 0.6)} ${r(hipY + 400)} ${r(hw * 0.7)} ${r(-110)}" fill="none" stroke="${C.greyLight}" stroke-width="6"/>`,
    sitExtra: `<path d="M-220 -540 L220 -540 L240 -60 L-240 -60 Z" fill="#FFFFFF" ${ink(7)}/>`,
    heldR: (x, y) => `<g class="g-finjan"><path d="M${r(x - 34)} ${r(y - 46)} L${r(x + 34)} ${r(y - 46)} L${r(x + 24)} ${r(y - 4)} L${r(x - 24)} ${r(y - 4)} Z" fill="${C.cream}" ${ink(5)}/><path d="M${r(x - 30)} ${r(y - 34)} L${r(x + 30)} ${r(y - 34)}" stroke="${C.mustard}" stroke-width="6"/></g>`,
  }, opts);
}

// KARIM — flashy rival entrepreneur-influencer: leather jacket, gold watch, gimbal phone, sunglasses on head.
function karim(opts = {}) {
  return build('karim', {
    H: 1800, skin: '#D3A27A', topCol: '#202228', sleeveCol: '#202228', bottomCol: '#33415C', shoeCol: '#FFFFFF',
    shoulders: 0.122, hips: 0.1,
    hairBack: () => '',
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.04)} ${r(cy - ry * 0.1)} C${r(-rx * 1.2)} ${r(cy - ry * 1.3)} ${r(rx * 0.4)} ${r(cy - ry * 1.45)} ${r(rx * 1.15)} ${r(cy - ry * 0.95)} C${r(rx * 1.25)} ${r(cy - ry * 0.6)} ${r(rx * 1.08)} ${r(cy - ry * 0.2)} ${r(rx * 1.04)} ${r(cy - ry * 0.1)} C${r(rx * 0.7)} ${r(cy - ry * 0.75)} ${r(-rx * 0.3)} ${r(cy - ry * 0.7)} ${r(-rx * 1.04)} ${r(cy - ry * 0.1)} Z" fill="#141417" ${ink(6)}/><path d="M${r(-rx * 0.3)} ${r(cy - ry * 1.15)} Q${r(rx * 0.4)} ${r(cy - ry * 1.3)} ${r(rx * 0.9)} ${r(cy - ry * 0.95)}" fill="none" stroke="#FFF" stroke-width="6" opacity=".35"/>`
      + `<path d="M${r(-rx * 0.85)} ${r(cy - ry * 0.98)} L${r(-rx * 0.05)} ${r(cy - ry * 0.98)} L${r(-rx * 0.1)} ${r(cy - ry * 0.74)} Q${r(-rx * 0.45)} ${r(cy - ry * 0.66)} ${r(-rx * 0.8)} ${r(cy - ry * 0.76)} Z M${r(rx * 0.05)} ${r(cy - ry * 0.98)} L${r(rx * 0.85)} ${r(cy - ry * 0.98)} L${r(rx * 0.8)} ${r(cy - ry * 0.76)} Q${r(rx * 0.45)} ${r(cy - ry * 0.66)} ${r(rx * 0.1)} ${r(cy - ry * 0.74)} Z" fill="${C.mustard}" ${ink(4)}/>`,
    headExtra: ({ cy, rx, ry }) => `<path d="M${r(-rx * 0.55)} ${r(cy + ry * 0.62)} C${r(-rx * 0.3)} ${r(cy + ry * 0.95)} ${r(rx * 0.3)} ${r(cy + ry * 0.95)} ${r(rx * 0.55)} ${r(cy + ry * 0.62)} C${r(rx * 0.3)} ${r(cy + ry * 0.78)} ${r(-rx * 0.3)} ${r(cy + ry * 0.78)} ${r(-rx * 0.55)} ${r(cy + ry * 0.62)} Z" fill="#141417" opacity=".85"/><circle cx="${r(rx * 1.0)}" cy="${r(cy + ry * 0.2)}" r="13" fill="${C.mustard}" ${ink(4)}/>`,
    bodyExtra: ({ shY, hipY, sw, hw }) => `<path d="M-70 ${r(shY - 14)} L-20 ${r(hipY + 10)} L20 ${r(hipY + 10)} L70 ${r(shY - 14)} Z" fill="#FFF" ${ink(5)}/><path d="M-70 ${r(shY - 14)} L-130 ${r(shY + 100)} L-40 ${r(shY + 130)} M70 ${r(shY - 14)} L130 ${r(shY + 100)} L40 ${r(shY + 130)}" fill="none" stroke="#3A3D46" stroke-width="10"/><path d="M-30 ${r(shY + 40)} Q0 ${r(shY + 110)} 30 ${r(shY + 40)}" fill="none" stroke="${C.mustard}" stroke-width="7"/><path d="M${r(-sw * 0.8)} ${r(shY + 200)} l60 -10 M${r(sw * 0.8)} ${r(shY + 200)} l-60 -10" stroke="#3A3D46" stroke-width="6"/><path d="M${r(-hw * 1.05)} ${r(hipY + 10)} L${r(hw * 1.05)} ${r(hipY + 10)}" stroke="#3A3D46" stroke-width="16"/>`,
    cuffCol: '#202228',
    heldR: (x, y) => `<g class="g-gimbal"><path d="M${r(x)} ${r(y)} L${r(x + 20)} ${r(y - 160)}" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/><rect x="${r(x - 30)}" y="${r(y - 240)}" width="96" height="60" rx="10" fill="${C.ink}"/><rect x="${r(x - 22)}" y="${r(y - 232)}" width="80" height="44" rx="5" fill="#2B3340"/><circle cx="${r(x + 50)}" cy="${r(y - 226)}" r="7" fill="${C.mustard}"/></g>`,
    heldL: (x, y) => `<rect x="${r(x - 30)}" y="${r(y - 74)}" width="60" height="30" rx="8" fill="${C.mustard}" ${ink(5)}/>`,
    outfit: ['sneakers-chunky'],
  }, opts);
}

// BRAD — 27, the neighbour from Ohio, dressed all in beige, calm; holds a mug.
function brad(opts = {}) {
  return build('brad', {
    H: 1830, skin: '#F0C9A6', topCol: '#D8C3A0', sleeveCol: '#D8C3A0', bottomCol: '#D8C3A0', shoeCol: '#E8DCC6',
    shoulders: 0.118, hips: 0.1, eyeStyle: 'dot',
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.02)} ${r(cy - ry * 0.05)} C${r(-rx * 1.12)} ${r(cy - ry * 1.15)} ${r(rx * 1.12)} ${r(cy - ry * 1.15)} ${r(rx * 1.02)} ${r(cy - ry * 0.05)} L${r(rx * 0.92)} ${r(cy - ry * 0.45)} C${r(rx * 0.3)} ${r(cy - ry * 0.7)} ${r(-rx * 0.2)} ${r(cy - ry * 0.4)} ${r(-rx * 0.9)} ${r(cy - ry * 0.48)} Z" fill="#B98F5E" ${ink(6)}/><path d="M${r(-rx * 0.1)} ${r(cy - ry * 1.0)} L${r(-rx * 0.25)} ${r(cy - ry * 0.55)}" stroke="#8A6640" stroke-width="5"/>`,
    outfit: opts.outfit ?? ['beige-set'],
    heldR: (x, y) => `<path d="M${r(x - 30)} ${r(y - 50)} L${r(x + 30)} ${r(y - 50)} L${r(x + 26)} ${r(y + 30)} L${r(x - 26)} ${r(y + 30)} Z" fill="${C.cream}" ${ink(5)}/><path d="M${r(x + 30)} ${r(y - 30)} q24 0 24 20 q0 20 -26 20" fill="none" ${ink(6)}/><path d="M${r(x - 10)} ${r(y - 70)} q-8 -14 0 -28 M${r(x + 10)} ${r(y - 70)} q-8 -14 0 -28" fill="none" stroke="${C.ink}" stroke-width="4" opacity=".45"/>`,
  }, opts);
}

// VALI — 28, trend influencer from Miami: bucket hat, cropped mustard jacket, wide cream trousers, platform sneakers.
function vali(opts = {}) {
  return build('vali', {
    H: 1700, skin: '#B98059', topCol: '#3F8F8B', sleeveCol: C.mustard, bottomCol: '#F1E6D0', shoeCol: '#FFFFFF',
    shoulders: 0.11, hips: 0.1, legW: 0.065, eyeStyle: 'white',
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.15)} ${r(cy - ry * 0.3)} C${r(-rx * 1.5)} ${r(cy + ry * 0.6)} ${r(-rx * 1.3)} ${r(cy + ry * 1.7)} ${r(-rx * 0.6)} ${r(cy + ry * 1.9)} L${r(rx * 0.6)} ${r(cy + ry * 1.9)} C${r(rx * 1.3)} ${r(cy + ry * 1.7)} ${r(rx * 1.5)} ${r(cy + ry * 0.6)} ${r(rx * 1.15)} ${r(cy - ry * 0.3)} Z" fill="#2A1A12" ${ink(6)}/><path d="M${r(-rx * 1.2)} ${r(cy + ry * 0.5)} q30 30 0 60 q-30 30 0 60 M${r(rx * 1.2)} ${r(cy + ry * 0.5)} q-30 30 0 60 q30 30 0 60" fill="none" stroke="#4A3226" stroke-width="5"/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.0)} ${r(cy - ry * 0.1)} C${r(-rx * 0.9)} ${r(cy - ry * 0.6)} ${r(rx * 0.9)} ${r(cy - ry * 0.6)} ${r(rx * 1.0)} ${r(cy - ry * 0.1)} L${r(rx * 1.05)} ${r(cy - ry * 0.4)} L${r(-rx * 1.05)} ${r(cy - ry * 0.4)} Z" fill="#2A1A12"/><path d="M${r(-rx * 1.0)} ${r(cy - ry * 0.48)} C${r(-rx * 0.95)} ${r(cy - ry * 1.25)} ${r(rx * 0.95)} ${r(cy - ry * 1.25)} ${r(rx * 1.0)} ${r(cy - ry * 0.48)} Z" fill="#9FD6C9" ${ink(6)}/><path d="M${r(-rx * 1.4)} ${r(cy - ry * 0.36)} Q0 ${r(cy - ry * 0.62)} ${r(rx * 1.4)} ${r(cy - ry * 0.36)} Q0 ${r(cy - ry * 0.48)} ${r(-rx * 1.4)} ${r(cy - ry * 0.36)} Z" fill="#9FD6C9" ${ink(6)}/>`
      + `<path d="M${r(-rx * 0.75)} ${r(cy - ry * 0.12)} L${r(-rx * 0.08)} ${r(cy - ry * 0.12)} L${r(-rx * 0.12)} ${r(cy + ry * 0.14)} Q${r(-rx * 0.45)} ${r(cy + ry * 0.26)} ${r(-rx * 0.7)} ${r(cy + ry * 0.12)} Z M${r(rx * 0.08)} ${r(cy - ry * 0.12)} L${r(rx * 0.75)} ${r(cy - ry * 0.12)} L${r(rx * 0.7)} ${r(cy + ry * 0.12)} Q${r(rx * 0.45)} ${r(cy + ry * 0.26)} ${r(rx * 0.12)} ${r(cy + ry * 0.14)} Z" fill="${C.mustard}" opacity=".85" ${ink(4)}/>`,
    bodyExtra: ({ shY, sw }) => `<path d="M${r(-sw * 1.02)} ${r(shY - 10)} L${r(-sw * 0.3)} ${r(shY - 16)} L${r(-sw * 0.25)} ${r(shY + 250)} L${r(-sw * 1.04)} ${r(shY + 250)} Z M${r(sw * 1.02)} ${r(shY - 10)} L${r(sw * 0.3)} ${r(shY - 16)} L${r(sw * 0.25)} ${r(shY + 250)} L${r(sw * 1.04)} ${r(shY + 250)} Z" fill="${C.mustard}" ${ink(6)}/><circle cx="0" cy="${r(shY + 60)}" r="16" fill="${C.cream}" ${ink(4)}/>`,
    heldR: (x, y) => phoneIn(x, y, '#FCE6B8') + `<path d="M${r(x - 8)} ${r(y + 8)} l16 0 M${r(x)} ${r(y)} l0 16" stroke="${C.ink}" stroke-width="5"/>`,
    outfit: opts.outfit ?? ['sneakers-chunky'],
  }, opts);
}

// DASH — 24, delivery courier obsessed with sneakers: backwards cap, courier vest, parcel in hands.
function dash(opts = {}) {
  return build('dash', {
    H: 1790, skin: '#7A4A30', topCol: '#4E6A8A', sleeveCol: '#4E6A8A', bottomCol: '#2F333C', shoeCol: C.ink,
    shoulders: 0.115, hips: 0.1, eyeStyle: 'dot',
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.04)} ${r(cy - ry * 0.25)} C${r(-rx * 1.05)} ${r(cy - ry * 1.15)} ${r(rx * 1.05)} ${r(cy - ry * 1.15)} ${r(rx * 1.04)} ${r(cy - ry * 0.25)} Z" fill="${C.mustard}" ${ink(6)}/><path d="M${r(rx * 0.3)} ${r(cy - ry * 0.32)} L${r(rx * 1.4)} ${r(cy - ry * 0.32)}" stroke="${C.mustard}" stroke-width="26" stroke-linecap="round"/><path d="M${r(rx * 0.3)} ${r(cy - ry * 0.32)} L${r(rx * 1.4)} ${r(cy - ry * 0.32)}" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" opacity=".5"/>`,
    headExtra: ({ cy, rx, ry }) => `<circle cx="${r(-rx * 1.0)}" cy="${r(cy + ry * 0.2)}" r="14" fill="#FFF" ${ink(4)}/><path d="M${r(-rx * 0.3)} ${r(cy + ry * 0.62)} Q0 ${r(cy + ry * 0.8)} ${r(rx * 0.3)} ${r(cy + ry * 0.62)}" fill="none" stroke="#1F1F24" stroke-width="10" stroke-linecap="round"/>`,
    bodyExtra: ({ shY, hipY, sw, hw }) => `<path d="M${r(-sw * 0.85)} ${r(shY + 10)} L${r(-sw * 0.3)} ${r(shY)} L${r(-sw * 0.25)} ${r(hipY + 10)} L${r(-hw * 1.05)} ${r(hipY + 10)} Z M${r(sw * 0.85)} ${r(shY + 10)} L${r(sw * 0.3)} ${r(shY)} L${r(sw * 0.25)} ${r(hipY + 10)} L${r(hw * 1.05)} ${r(hipY + 10)} Z" fill="${C.mustard}" ${ink(6)}/><path d="M${r(-sw * 0.8)} ${r(shY + 260)} L${r(-sw * 0.28)} ${r(shY + 260)} M${r(sw * 0.8)} ${r(shY + 260)} L${r(sw * 0.28)} ${r(shY + 260)}" stroke="#FFF" stroke-width="14"/>`,
    outfit: opts.outfit ?? ['sneakers-high'],
    bodyFront: ({ shY, hipY }) => `<g class="g-parcel"><path d="M-170 ${r(hipY - 260)} L170 ${r(hipY - 260)} L170 ${r(hipY - 20)} L-170 ${r(hipY - 20)} Z" fill="#C9A77C" ${ink(7)}/><path d="M-170 ${r(hipY - 200)} L170 ${r(hipY - 200)} M-20 ${r(hipY - 260)} L-20 ${r(hipY - 20)} M20 ${r(hipY - 260)} L20 ${r(hipY - 20)}" stroke="#E8D3B0" stroke-width="14"/><rect x="60" y="${r(hipY - 150)}" width="80" height="60" fill="#FFF" ${ink(4)}/><path d="M72 ${r(hipY - 130)} l56 0 M72 ${r(hipY - 112)} l40 0" stroke="${C.ink}" stroke-width="4"/>${void shY || ''}</g>`,
  }, opts).replace(/(g-char--dash)/, '$1 g-holds-parcel');
}

// THE OFFICER (ep 10) — Emirati residency employee: black abaya and sheila, tablet with a green tick. Competent, kind.
function officer(opts = {}) {
  return build('officer', {
    H: 1660, skin: '#C99470', topCol: '#26272D', sleeveCol: '#26272D', bottomCol: '#26272D', shoeCol: C.ink,
    shoulders: 0.11, hips: 0.11, headW: 0.38, lids: false, eyeStyle: 'white',
    hairBack: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.25)} ${r(cy)} C${r(-rx * 1.35)} ${r(cy - ry * 1.35)} ${r(rx * 1.35)} ${r(cy - ry * 1.35)} ${r(rx * 1.25)} ${r(cy)} C${r(rx * 1.3)} ${r(cy + ry * 1.0)} ${r(rx * 1.1)} ${r(cy + ry * 1.6)} ${r(rx * 0.6)} ${r(cy + ry * 1.8)} L${r(-rx * 0.6)} ${r(cy + ry * 1.8)} C${r(-rx * 1.1)} ${r(cy + ry * 1.6)} ${r(-rx * 1.3)} ${r(cy + ry * 1.0)} ${r(-rx * 1.25)} ${r(cy)} Z" fill="#1E1F24" ${ink(6)}/>`,
    hairFront: ({ cy, rx, ry }) => `<path d="M${r(-rx * 1.08)} ${r(cy + ry * 0.1)} C${r(-rx * 1.15)} ${r(cy - ry * 1.16)} ${r(rx * 1.15)} ${r(cy - ry * 1.16)} ${r(rx * 1.08)} ${r(cy + ry * 0.1)} C${r(rx * 0.95)} ${r(cy - ry * 0.62)} ${r(-rx * 0.95)} ${r(cy - ry * 0.62)} ${r(-rx * 1.08)} ${r(cy + ry * 0.1)} Z" fill="#1E1F24" ${ink(6)}/><path d="M${r(-rx * 0.5)} ${r(cy - ry * 0.9)} Q0 ${r(cy - ry * 1.02)} ${r(rx * 0.5)} ${r(cy - ry * 0.9)}" fill="none" stroke="#FFF" stroke-width="5" opacity=".25"/>`,
    bodyExtra: ({ shY, sw }) => `<path d="M-60 ${r(shY + 10)} Q-70 ${r(shY + 140)} -40 ${r(shY + 220)} M60 ${r(shY + 10)} Q70 ${r(shY + 140)} 40 ${r(shY + 220)}" fill="none" stroke="${C.steel}" stroke-width="5"/><rect x="${r(-sw * 0.25)}" y="${r(shY + 210)}" width="80" height="104" rx="8" fill="${C.cream}" ${ink(4)}/><rect x="${r(-sw * 0.25 + 12)}" y="${r(shY + 226)}" width="34" height="38" fill="${C.greyLight}" ${ink(3)}/><path d="M${r(-sw * 0.25 + 12)} ${r(shY + 282)} l52 0" stroke="${C.ink}" stroke-width="4"/>`,
    coat: ({ hw, hipY }) => `<path d="M${r(-hw * 1.05)} ${r(hipY)} L${r(hw * 1.05)} ${r(hipY)} L${r(hw * 1.35)} ${r(-60)} L${r(-hw * 1.35)} ${r(-60)} Z" fill="#26272D" ${ink(7)}/><path d="M0 ${r(hipY)} L0 ${r(-70)}" stroke="#3A3C44" stroke-width="6"/>`,
    sitExtra: `<path d="M-210 -540 L210 -540 L230 -60 L-230 -60 Z" fill="#26272D" ${ink(7)}/>`,
    heldR: (x, y) => `<g class="g-tablet"><rect x="${r(x - 20)}" y="${r(y - 120)}" width="130" height="170" rx="14" fill="${C.ink}"/><rect x="${r(x - 8)}" y="${r(y - 108)}" width="106" height="146" rx="6" fill="#E9F7EE"/><path d="M${r(x + 18)} ${r(y - 36)} l22 22 l40 -46" fill="none" stroke="#2E9E5B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  }, opts);
}

export const cast2 = { mama, tanteSoad, omar, rashid, karim, brad, vali, dash, officer };
void logoHead;
