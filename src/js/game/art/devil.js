// The hero (The Cute Devil) and his red horned Shadow. Owner: ART.
// The head is the brand logo face (src/js/logo.js, FROZEN): its defs and face paths are read from
// logoMark at runtime and only re-id'd, so the neutral face is the logo face by construction.
// Body follows the series boards (lead turnaround): red horned hoodie open over a cream tee,
// light trousers, one red + one cream sock, white sneakers. Drawn in the boards' 512-wide space
// (head 84..470, soles at 1836) and scaled so the hero is ~170 scene units tall.
import { logoMark } from '../../logo.js';
import { C, uid, pivot, vset, svgRoot, horns, ink, LOGO_HEAD } from './util.js';
import { dress } from './outfits.js';

/** Wearer geometry in board space for outfits.js */
export const DEVIL_G = { cx: 256, shY: 548, hipY: 1040, sw: 178, hw: 160, ax: 136, ay: 556, armL: 492, aw: 36, armSlant: 38, lx: 74, lwTop: 76, lwAnkle: 58, legTop: 1030, ankle: 1724, floor: 1836, neckY: 524, neckW: 36, rx: 128, ry: 193, hcy: 277 };

const S = 0.097; // board units -> scene units (1836-84 = 1752 -> 170)
export const DEVIL_VB = [-62, -196, 124, 196];

// ---- logo pieces -------------------------------------------------------------------------
const LOGO_DEFS = (logoMark.match(/<defs>([\s\S]*?)<\/defs>/) || [, ''])[1].trim();
const FACE_LINES = ((logoMark.match(/<g id="d04-face">([\s\S]*?)<\/g>\s*<\/g>\s*<\/svg>/) || [, ''])[1]).trim().split('\n');
// 0-11 ears, skin, hair, beard, chin, moustache · 12-14 mouth · 15 nose · 16-21 eyes · 22-23 brows
const F = (a, b = a) => FACE_LINES.slice(a, b + 1).join('');
const reid = (s, p) => s.replace(/d04-/g, `${p}-`);

const HEAD_PATH = 'M128 252 C122 150 176 84 256 84 C336 84 390 150 384 252 L378 310 C378 396 330 470 256 470 C182 470 134 396 134 310 Z';

// ---- face variants (devil) ---------------------------------------------------------------
function devilEyes() {
  const neutral = F(16, 21);
  const whites = F(16, 17);
  const irisL = (dx, dy) => `<g transform="translate(${dx} ${dy})">${F(18)}</g>`;
  const irisR = (dx, dy) => `<g transform="translate(${dx} ${dy})">${F(19)}</g>`;
  const lids = F(20, 21);
  const lidSkin = (y) => `<path d="M168 ${y} L236 ${y} L236 244 L168 244 Z M276 ${y} L344 ${y} L344 244 L276 244 Z" fill="#EBC09A"/>`;
  return {
    neutral,
    smug: `${whites}${irisL(2, 3)}${irisR(2, 3)}${lidSkin(270)}<path d="M170 271 L234 269 M278 269 L342 271" fill="none" ${ink(6)}/>`,
    nervous: `${whites}${irisL(-10, 2)}${irisR(-10, 2)}${lids}`,
    panic: `<ellipse cx="202" cy="270" rx="33" ry="27" fill="#FFF" ${ink(5)}/><ellipse cx="310" cy="270" rx="33" ry="27" fill="#FFF" ${ink(5)}/><circle cx="202" cy="272" r="7" fill="#120B07"/><circle cx="310" cy="272" r="7" fill="#120B07"/>`,
    happy: `<path d="M174 280 Q202 246 230 280 M282 280 Q310 246 338 280" fill="none" ${ink(7)}/>`,
    sad: `${whites}${irisL(0, 6)}${irisR(0, 6)}${lids}<path d="M178 290 Q202 300 226 290 M286 290 Q310 300 334 290" fill="none" stroke="${C.skinLine}" stroke-width="4" stroke-linecap="round"/>`,
    closed: `<path d="M174 276 Q202 292 230 276 M282 276 Q310 292 338 276" fill="none" ${ink(7)}/>`,
    sneeze: `<path d="M178 262 L226 276 L178 290 M334 262 L286 276 L334 290" fill="none" ${ink(8)}/>`,
  };
}
function devilMouth() {
  const neutral = F(12, 14);
  const open = (d, tongue = true) => `<path d="${d}" fill="#7A2B2E" ${ink(4)}/>${tongue ? '<path d="M236 424 Q256 414 276 424 Q266 430 256 430 Q246 430 236 424 Z" fill="#C25A5E"/>' : ''}`;
  return {
    neutral,
    smug: `<path d="M222 398 Q258 410 292 388" fill="none" stroke="#5E2526" stroke-width="6" stroke-linecap="round"/><path d="M286 386 Q296 386 298 378" fill="none" stroke="#5E2526" stroke-width="4" stroke-linecap="round"/>`,
    nervous: `<path d="M220 402 q9 -8 18 0 t18 0 t18 0 t18 0" fill="none" stroke="#5E2526" stroke-width="5.5" stroke-linecap="round"/>`,
    panic: `${open('M222 394 Q256 380 290 394 Q298 436 256 438 Q214 436 222 394 Z')}<path d="M228 396 Q256 386 284 396 L282 404 Q256 396 230 404 Z" fill="#FFF"/>`,
    happy: `${open('M212 390 Q256 404 300 390 Q294 436 256 436 Q218 436 212 390 Z')}<path d="M216 392 Q256 405 296 392 L292 402 Q256 412 220 402 Z" fill="#FFF"/>`,
    sad: `<path d="M226 414 Q256 394 286 414" fill="none" stroke="#5E2526" stroke-width="6" stroke-linecap="round"/>`,
    closed: `<path d="M234 404 Q256 412 278 404" fill="none" stroke="#5E2526" stroke-width="5" stroke-linecap="round"/>`,
    sneeze: open('M230 398 Q256 388 282 398 Q284 428 256 430 Q228 428 230 398 Z', false),
  };
}

// ---- hero body pieces (board coordinates) --------------------------------------------------
function shoe(tx, flip) {
  return `<g transform="translate(${tx} 0) scale(${flip ? -1 : 1} 1)"><path d="M-78 1834 C-86 1794 -60 1770 -4 1770 C50 1770 72 1794 66 1834 Z" fill="#FFF" ${ink(7)}/><path d="M-80 1816 L68 1816 L66 1836 L-78 1836 Z" fill="${C.cream}" ${ink(6)}/><path d="M-30 1780 L22 1780 M-34 1792 L26 1792" stroke="${C.ink}" stroke-width="3"/><path d="M40 1806 C48 1792 56 1788 62 1790" stroke="${C.red}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
}
function legL(extra = '') {
  return `<g class="g-base-pants"><path d="M106 1030 L258 1030 L250 1150 L230 1724 L114 1720 Z" fill="${C.pants}" ${ink(7)}/>`
    + `<path d="M150 1180 L160 1690" stroke="#FFF" stroke-width="5" opacity=".6"/><path d="M150 1400 Q170 1410 190 1400" stroke="${C.ink}" stroke-width="3" fill="none"/>`
    + `<path d="M112 1684 L232 1688 L230 1728 L114 1724 Z" fill="${C.pantsShade}" ${ink(6)}/></g>`
    + `<g class="g-base-socks"><path d="M128 1724 L222 1726 L220 1792 L130 1790 Z" fill="${C.red}" ${ink(6)}/><path d="M138 1742 L212 1743 M138 1758 L212 1759" stroke="${C.cream}" stroke-width="3" opacity=".6"/></g>`
    + `<g class="g-base-shoes">${shoe(178, true)}</g>` + extra;
}
function legR(extra = '') {
  return `<g class="g-base-pants"><path d="M254 1030 L406 1030 L398 1720 L282 1724 L262 1150 Z" fill="${C.pants}" ${ink(7)}/>`
    + `<path d="M352 1180 L346 1690" stroke="#FFF" stroke-width="5" opacity=".6"/><path d="M322 1400 Q342 1410 362 1400" stroke="${C.ink}" stroke-width="3" fill="none"/>`
    + `<path d="M280 1688 L400 1684 L398 1724 L282 1728 Z" fill="${C.pantsShade}" ${ink(6)}/></g>`
    + `<g class="g-base-socks"><path d="M290 1726 L384 1724 L382 1790 L292 1792 Z" fill="${C.cream}" ${ink(6)}/><path d="M300 1742 L374 1743 M300 1758 L374 1759" stroke="${C.ink}" stroke-width="3" opacity=".45"/></g>`
    + `<g class="g-base-shoes">${shoe(334, false)}</g>` + extra;
}
// sitting legs (front view, seat ~45 units = 464 board units above the floor)
function sitLegs() {
  const knee = 1360;
  return `<path d="M100 1316 L256 1316 L256 ${knee + 40} L104 ${knee + 40} Z" fill="${C.pants}" ${ink(7)}/>`
    + `<path d="M256 1316 L412 1316 L408 ${knee + 40} L256 ${knee + 40} Z" fill="${C.pants}" ${ink(7)}/>`
    + `<path d="M118 ${knee + 30} L240 ${knee + 30} L232 1724 L124 1720 Z" fill="${C.pantsShade}" ${ink(7)}/>`
    + `<path d="M272 ${knee + 30} L394 ${knee + 30} L388 1720 L280 1724 Z" fill="${C.pantsShade}" ${ink(7)}/>`
    + `<path d="M128 1716 L228 1718 L224 1792 L132 1790 Z" fill="${C.red}" ${ink(6)}/>`
    + `<path d="M284 1718 L384 1716 L380 1790 L288 1792 Z" fill="${C.cream}" ${ink(6)}/>`
    + shoe(178, true) + shoe(334, false);
}
function hand(extra = '') {
  return `<g transform="translate(82 1094) scale(-1 1)"><path d="M-26 -34 C-34 -10 -32 22 -14 38 C0 48 20 42 26 22 C30 4 28 -22 22 -36 Z" fill="${C.skin}" ${ink(6)}/><path d="M20 -14 C34 -12 40 2 30 14" fill="${C.skin}" ${ink(6)}/><path d="M-12 14 L-10 34 M2 16 L4 38" stroke="${C.ink}" stroke-width="3" stroke-linecap="round" fill="none"/>${extra}</g>`;
}
function sleeve() {
  return `<path d="M118 560 L72 1060" stroke="${C.ink}" stroke-width="66" stroke-linecap="round"/><path d="M118 560 L72 1060" stroke="${C.skin}" stroke-width="54" stroke-linecap="round"/>`
    + `<path class="g-base-tee" d="M122 548 C86 556 70 590 66 650 L64 700 L130 704 L146 620 Z" fill="${C.cream}" ${ink(7)}/>`
    + `<g class="g-base-hoodie"><path d="M120 548 C76 560 58 604 56 668 L46 1012 L118 1018 L132 760 L146 640 Z" fill="${C.red}" ${ink(7)}/>`
    + `<path d="M98 700 C92 780 90 860 88 940" stroke="${C.ink}" stroke-width="3" fill="none" opacity=".5"/>`
    + `<path d="M46 1000 L118 1006 L117 1048 L44 1042 Z" fill="${C.red}" ${ink(7)}/>`
    + `<path d="M48 1024 L116 1028" stroke="${C.ink}" stroke-width="34" stroke-dasharray="2.5 9.5" opacity=".45"/></g>`;
}
function perfumeInHand() {
  // held along the arm, nozzle pointing away from the shoulder ("down" when the arm hangs)
  return `<g class="g-held g-held--perfume"><path d="M60 1100 L104 1100 L104 1172 L60 1172 Z" fill="${C.ink}" ${ink(5)}/><rect x="60" y="1128" width="44" height="10" fill="${C.red}"/><path d="M70 1172 L94 1172 L92 1192 L72 1192 Z" fill="${C.cream}" ${ink(4)}/>${horns(76, 1198, 88, 1198, 0.7, 165)}</g>`
    + `<g class="g-mist"><circle cx="82" cy="1262" r="34" fill="#FFF" opacity=".85" ${ink(3)}/><circle cx="54" cy="1300" r="24" fill="#FFF" opacity=".8" ${ink(3)}/><circle cx="110" cy="1306" r="27" fill="#FFF" opacity=".8" ${ink(3)}/><circle cx="84" cy="1338" r="18" fill="#FFF" opacity=".75" ${ink(3)}/><path d="M64 1250 l8 8 M100 1280 l8 -8" stroke="${C.red}" stroke-width="4" stroke-linecap="round"/></g>`;
}
function pointingFinger() {
  return `<g class="g-held g-held--finger"><path d="M76 1126 L80 1196" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><path d="M76 1126 L80 1196" stroke="${C.skin}" stroke-width="14" stroke-linecap="round"/></g>`;
}

function hoodDown() {
  return `<g class="g-base-hoodie">${horns(166, 506, 346, 506, 1.5, 25)}`
    + `<path d="M140 560 C136 490 190 452 256 452 C322 452 376 490 372 560 Z" fill="${C.red}" ${ink(7)}/></g>`;
}
function torso(p) {
  const side = `<path d="M238 524 L166 534 C108 546 82 572 78 624 L98 1046 Q170 1058 242 1056 Z" fill="${C.red}" ${ink(7)}/>`;
  return `<g class="g-base-tee"><path d="M204 516 Q256 560 308 516 L324 1074 L188 1074 Z" fill="${C.cream}" ${ink(7)}/>`
    + `<path transform="translate(231.67 641.33) scale(0.095)" d="${LOGO_HEAD}" fill="${C.red}"/></g>`
    + `<g class="g-base-hoodie">` + side + `<g transform="matrix(-1 0 0 1 512 0)">${side}</g>`
    + `<path d="M98 1004 Q170 1014 242 1012 M414 1004 Q342 1014 270 1012" stroke="${C.ink}" stroke-width="5" fill="none"/>`
    + `<path d="M100 1030 Q170 1036 240 1034 M412 1030 Q342 1036 272 1034" stroke="${C.ink}" stroke-width="40" stroke-dasharray="2.5 11.5" fill="none" opacity=".42"/>`
    + `<path d="M236 530 L240 1052 M276 530 L272 1052" stroke="${C.ink}" stroke-width="3" stroke-dasharray="6 5" fill="none"/>`
    + `<path d="M120 860 Q170 846 210 860 L216 960 M392 860 Q342 846 302 860 L296 960" stroke="${C.ink}" stroke-width="4" fill="none"/>`
    + `</g><path d="M222 430 L222 528 Q256 548 290 528 L290 430 Z" fill="url(#${p}-skin)" ${ink(6)}/>`
    + `<g class="g-base-hoodie"><path d="M226 540 C222 600 218 640 218 700 M286 540 C282 600 294 640 294 700" stroke="${C.ink}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M226 540 C222 600 218 640 218 700 M286 540 C282 600 294 640 294 700" stroke="${C.cream}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + `<path d="M212 696 L224 696 L223 722 L213 722 Z M288 696 L300 696 L299 722 L289 722 Z" fill="${C.red}" ${ink(4)}/></g>`;
}
function hoodUpBack() {
  return `<g class="g-hood-up"><path d="M92 330 C76 150 160 42 256 42 C352 42 436 150 420 330 C414 430 380 500 330 540 L182 540 C132 500 98 430 92 330 Z" fill="${C.red}" ${ink(8)}/>${horns(196, 66, 316, 66, 2.3, 22)}</g>`;
}
function hoodUpFront() {
  const d = 'M140 352 C124 176 182 96 256 96 C330 96 388 176 372 352';
  return `<g class="g-hood-up"><path d="${d}" fill="none" stroke="${C.ink}" stroke-width="54" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${C.red}" stroke-width="40" stroke-linecap="round"/><path d="M150 330 C138 186 190 112 256 112" fill="none" stroke="#FFF" stroke-opacity=".22" stroke-width="7" stroke-linecap="round"/></g>`;
}

function devilHead(p, headItems = '') {
  const eyes = vset('g-eyeset', devilEyes());
  const mouth = vset('g-mouthset', devilMouth());
  const sweat = `<g class="g-sweat"><path transform="translate(392 214) scale(1.1)" d="M0 -26 C10 -8 16 2 16 10 A16 16 0 0 1 -16 10 C-16 2 -10 -8 0 -26 Z" fill="#DFF3FA" ${ink(4)}/><path transform="translate(112 236) scale(.8)" d="M0 -26 C10 -8 16 2 16 10 A16 16 0 0 1 -16 10 C-16 2 -10 -8 0 -26 Z" fill="#DFF3FA" ${ink(5)}/></g>`;
  const blush = `<g class="g-blush"><ellipse cx="176" cy="318" rx="22" ry="10" fill="${C.red}" opacity=".22"/><ellipse cx="336" cy="318" rx="22" ry="10" fill="${C.red}" opacity=".22"/></g>`;
  const face = F(15)
    + pivot('g-mouth', 256, 404, mouth)
    + pivot('g-eyes', 256, 273, eyes)
    + pivot('g-brow-l', 202, 238, F(22))
    + pivot('g-brow-r', 310, 238, F(23));
  return hoodUpBack()
    + `<g fill="${C.ink}" stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"><ellipse cx="127" cy="288" rx="21" ry="35"/><ellipse cx="385" cy="288" rx="21" ry="35"/><path d="${HEAD_PATH}"/></g>`
    + reid(F(0, 11), p)
    + blush
    + `<g class="g-part g-face">${reid(face, p)}</g>`
    + sweat
    + headItems
    + hoodUpFront();
}

function extras() {
  // Zzz for sleep, sneeze puff, scared lines, celebrate sparkles (shown by pose in game-art.css)
  return `<g class="g-fx g-zzz" font-family="Inter, system-ui, sans-serif" font-weight="900" fill="${C.ink}"><text x="420" y="170" font-size="90">z</text><text x="476" y="96" font-size="120">z</text><text x="540" y="10" font-size="150">Z</text></g>`
    + `<g class="g-fx g-puff"><circle cx="470" cy="380" r="46" fill="#FFF" ${ink(5)}/><circle cx="530" cy="340" r="36" fill="#FFF" ${ink(5)}/><circle cx="536" cy="414" r="30" fill="#FFF" ${ink(5)}/><path d="M410 360 L440 350 M412 400 L442 404" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/></g>`
    + `<g class="g-fx g-shock"><path d="M60 120 L100 160 M30 230 L84 236 M452 160 L412 200 M482 260 L428 262 M256 -30 L256 26" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/></g>`
    + `<g class="g-fx g-spark"><path d="M40 60 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12 l30 -12 Z M470 40 l10 24 l24 10 l-24 10 l-10 24 l-10 -24 l-24 -10 l24 -10 Z" fill="${C.cream}" ${ink(6)}/></g>`;
}

export function devil(opts = {}) {
  const p = uid(opts, 'gdv');
  const o = dress(opts.outfit, DEVIL_G);
  const M = (x) => `<g transform="matrix(-1 0 0 1 512 0)">${x}</g>`;
  const rig = `<g class="g-legs-sit">${sitLegs()}</g>`
    + pivot('g-leg-l', 182, 1040, legL(o.legL))
    + pivot('g-leg-r', 330, 1040, legR(o.legR))
    + pivot('g-body', 256, 1040, hoodDown() + torso(p) + o.torso + o.neck
      + pivot('g-head', 256, 470, devilHead(p, o.head))
      + pivot('g-arm-l', 122, 556, sleeve() + o.armL + hand())
      + pivot('g-arm-r', 390, 556, M(sleeve()) + o.armR + M(`${hand()}${perfumeInHand()}${pointingFinger()}`)))
    + `<g class="g-legs-sit g-knees"><path d="M104 1330 L250 1330 L248 1410 Q178 1438 108 1410 Z M262 1330 L408 1330 L404 1410 Q334 1438 264 1410 Z" fill="${C.pants}" ${ink(7)}/></g>`
    + extras();
  const body = `<g transform="scale(${S}) translate(-256 -1836)"><ellipse class="g-ground" cx="256" cy="1836" rx="230" ry="22" fill="${C.ink}" opacity=".12"/>${pivot('g-rig', 256, 1836, rig)}</g>`;
  return svgRoot({ cls: `g-char g-char--devil${o.cls}`, vb: DEVIL_VB, defs: reid(LOGO_DEFS, p), body, style: '--sit-dy:276px', label: opts.label });
}

// ---- THE SHADOW --------------------------------------------------------------------------
const SH = C.red;
function shadowEyes() {
  const c = C.cream;
  return {
    neutral: `<path d="M170 270 Q204 244 238 264 Q206 288 170 270 Z M274 264 Q308 244 342 270 Q306 288 274 264 Z" fill="${c}"/>`,
    smug: `<path d="M174 258 Q206 268 234 276 Q204 286 178 272 Z M338 258 Q306 268 278 276 Q308 286 334 272 Z" fill="${c}"/>`,
    nervous: `<ellipse cx="200" cy="270" rx="13" ry="16" fill="${c}"/><ellipse cx="304" cy="270" rx="13" ry="16" fill="${c}"/>`,
    panic: `<circle cx="202" cy="268" r="30" fill="${c}"/><circle cx="310" cy="268" r="30" fill="${c}"/><circle cx="202" cy="270" r="8" fill="${SH}"/><circle cx="310" cy="270" r="8" fill="${SH}"/>`,
    happy: `<path d="M176 280 Q204 246 232 280 M280 280 Q308 246 336 280" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round"/>`,
    sad: `<path d="M178 262 Q206 274 232 284 Q204 290 180 276 Z M334 262 Q306 274 280 284 Q308 290 332 276 Z" fill="${c}"/>`,
    closed: `<path d="M178 274 Q204 286 230 274 M282 274 Q308 286 334 274" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
    sneeze: `<path d="M180 258 L226 272 L180 286 M332 258 L286 272 L332 286" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
}
function shadowMouth() {
  const c = C.cream;
  const grin = `<path d="M206 372 Q256 410 306 372 Q256 392 206 372 Z" fill="${c}"/><path d="M226 380 L232 392 L238 382 M268 384 L276 392 L282 380" fill="none" stroke="${SH}" stroke-width="4"/>`;
  return {
    neutral: '',
    smug: grin,
    nervous: `<path d="M214 392 q10 -10 21 0 t21 0 t21 0 t21 0" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>`,
    panic: `<ellipse cx="256" cy="396" rx="30" ry="36" fill="${c}"/>`,
    happy: `<path d="M216 380 Q256 410 296 380" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
    sad: `<path d="M222 404 Q256 382 290 404" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
    closed: '',
    sneeze: `<ellipse cx="256" cy="392" rx="22" ry="16" fill="${c}"/>`,
    betray: grin,
  };
}
function shadowLimb(points, w, endR, cls) {
  return `<path d="${points}" fill="none" stroke="${C.cream}" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round" class="${cls}-key"/><path d="${points}" fill="none" stroke="${SH}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>${endR}`;
}
export function shadow(opts = {}) {
  uid(opts, 'gsh');
  const legL = `<path d="M190 1040 L186 1420 L180 1770" fill="none" stroke="${SH}" stroke-width="118" stroke-linecap="round"/><ellipse cx="156" cy="1806" rx="92" ry="34" fill="${SH}"/>`;
  const legR = `<path d="M322 1040 L326 1420 L332 1770" fill="none" stroke="${SH}" stroke-width="118" stroke-linecap="round"/><ellipse cx="356" cy="1806" rx="92" ry="34" fill="${SH}"/>`;
  const sit = `<path d="M150 1340 L362 1340" stroke="${SH}" stroke-width="130" stroke-linecap="round"/><path d="M178 1380 L176 1770 M334 1380 L336 1770" stroke="${SH}" stroke-width="110" stroke-linecap="round"/><ellipse cx="156" cy="1806" rx="92" ry="34" fill="${SH}"/><ellipse cx="356" cy="1806" rx="92" ry="34" fill="${SH}"/>`;
  const armL = shadowLimb('M104 592 L74 820 L68 1040', 74, `<circle cx="68" cy="1050" r="46" fill="${SH}"/>`, 'g-arm');
  const armR = shadowLimb('M408 592 L438 820 L444 1040', 74, `<circle cx="444" cy="1050" r="46" fill="${SH}"/>`, 'g-arm');
  const head = `<path d="${LOGO_HEAD}" fill="${SH}"/><ellipse cx="127" cy="288" rx="21" ry="35" fill="${SH}"/><ellipse cx="385" cy="288" rx="21" ry="35" fill="${SH}"/>`
    + `<g class="g-part g-face">${pivot('g-eyes', 256, 270, vset('g-eyeset', shadowEyes()))}${pivot('g-mouth', 256, 390, vset('g-mouthset', shadowMouth()))}</g>`;
  const torsoP = `<path d="M226 430 L286 430 L292 540 L220 540 Z" fill="${SH}"/><path d="M110 530 Q256 500 402 530 Q446 548 444 620 L414 1090 Q256 1110 98 1090 L68 620 Q66 548 110 530 Z" fill="${SH}"/>`;
  const fx = `<g class="g-fx g-zzz" font-family="Inter, system-ui, sans-serif" font-weight="900" fill="${SH}"><text x="420" y="170" font-size="90">z</text><text x="476" y="96" font-size="120">z</text><text x="540" y="10" font-size="150">Z</text></g>`
    + `<g class="g-fx g-spark"><path d="M40 60 l12 30 l30 12 l-30 12 l-12 30 l-12 -30 l-30 -12 l30 -12 Z M470 40 l10 24 l24 10 l-24 10 l-10 24 l-10 -24 l-24 -10 l24 -10 Z" fill="${SH}"/></g>`;
  const rig = `<g class="g-legs-sit">${sit}</g>`
    + pivot('g-leg-l', 188, 1040, legL)
    + pivot('g-leg-r', 324, 1040, legR)
    + pivot('g-body', 256, 1040, torsoP + pivot('g-head', 256, 470, head)
      + pivot('g-arm-l', 104, 592, armL)
      + pivot('g-arm-r', 408, 592, armR))
    + fx;
  const body = `<g transform="scale(${S}) translate(-256 -1836)">${pivot('g-rig', 256, 1836, rig)}</g>`;
  return svgRoot({ cls: 'g-char g-char--shadow', vb: [-62, -200, 124, 200], body, style: '--sit-dy:300px', label: opts.label });
}
