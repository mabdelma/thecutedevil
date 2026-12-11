// The Cute Devil game art: props. Owner: ART.
// (opts) => one <svg class="g-prop g-prop--<key>">, bottom-centre anchored (x = 0, y = 0 at the base),
// drawn in mm (scale 0.1 -> scene units). Red only on products (perfumes, hoodie, sock, power bank,
// cable, lamp shade) and the hero's red door; the smart home is cream / ink / cyan.
import { C, uid, pivot, svgRoot, ink, horns, logoHead, r, esc } from './util.js';

const D = 0.1;
const FONT = 'Inter, system-ui, sans-serif';
const sizes = {};
function prop(key, w, h, inner, opts = {}, defs = '', extraCls = '') {
  sizes[key] = [w, h];
  const cls = `g-prop g-prop--${key}${extraCls ? ` ${extraCls}` : ''}`;
  return svgRoot({ cls, vb: [-w / 2, -h, w, h], body: `<g transform="scale(${D})">${inner}</g>`, defs, label: opts.label });
}
const txt = (x, y, s, size, col = C.ink, weight = 900, anchor = 'middle', extra = '') => (s ? `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${col}" text-anchor="${anchor}"${extra}>${esc(s)}</text>` : '');

// ---------------------------------------------------------------- office
function ticketMachine(opts = {}) {
  const lever = pivot('g-lever', 300, -1050, `<path d="M300 -1050 L380 -1050 L380 -1250" fill="none" stroke="${C.steel}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M300 -1050 L380 -1050 L380 -1250" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/><circle cx="380" cy="-1270" r="34" fill="${C.greyDark}" ${ink(6)}/>`);
  const inner = `<path d="M-240 0 L-220 -120 L220 -120 L240 0 Z" fill="${C.greyDark}" ${ink(7)}/>`
    + `<path d="M-200 -120 L-200 -1300 Q-200 -1400 -100 -1400 L100 -1400 Q200 -1400 200 -1300 L200 -120 Z" fill="${C.greyLight}" ${ink(8)}/>`
    + `<path d="M-160 -1320 L160 -1320 L160 -960 L-160 -960 Z" fill="${C.navy}" ${ink(6)}/>`
    + `<path d="M-130 -1280 L130 -1280 L130 -1000 L-130 -1000 Z" fill="#2F4A6E"/>`
    + `<g fill="${C.cream}"><rect x="-90" y="-1250" width="180" height="56" rx="10"/><rect x="-90" y="-1170" width="180" height="56" rx="10" opacity=".6"/><rect x="-90" y="-1090" width="180" height="56" rx="10" opacity=".6"/></g>`
    + `<path d="M-60 -1236 L-30 -1236 M-60 -1222 L-20 -1222" stroke="${C.navy}" stroke-width="8" stroke-linecap="round"/><circle cx="56" cy="-1222" r="16" fill="${C.teal}"/>`
    + `<circle cx="0" cy="-840" r="60" fill="${C.teal}" ${ink(7)}/><circle cx="0" cy="-850" r="42" fill="#5FB1AC"/>`
    + `<path d="M-110 -700 L110 -700 L110 -660 L-110 -660 Z" fill="${C.ink}"/>`
    + `<path class="g-ticket" d="M-70 -664 L70 -664 L66 -560 L-66 -560 Z" fill="${C.white}" ${ink(5)}/>${txt(0, -592, opts.number ?? '', 50, C.ink)}`
    + `<path d="M-160 -460 L160 -460 M-160 -420 L160 -420" stroke="${C.ink}" stroke-width="4" opacity=".25"/>`
    + `<path d="M-200 -1300 Q-200 -1400 -100 -1400 L-40 -1400 L-180 -140 L-200 -140 Z" fill="#FFF" opacity=".35"/>`
    + (opts.lever === false ? '' : lever);
  return prop('ticketMachine', 82, 145, inner, opts);
}

function ticketStrip(opts = {}) {
  const count = Math.max(2, Math.min(30, opts.count ?? 10));
  const last = opts.last ?? 47;
  const tw = 110;
  let s = '';
  for (let i = 0; i < count; i++) {
    const x = -((count * tw) / 2) + i * tw;
    const y = -60 - Math.sin(i * 0.9) * 30;
    const isLast = i === count - 1;
    s += `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(Math.sin(i * 1.7) * 7)})"><path d="M0 -70 L${tw} -70 L${tw} 70 L0 70 Z" fill="${isLast ? C.cream : C.white}" ${ink(5)}/><path d="M${tw} -70 L${tw} 70" stroke="${C.ink}" stroke-width="4" stroke-dasharray="8 8"/>${txt(tw / 2, 16, String(last - count + 1 + i), 46, C.ink)}${isLast ? `<path d="M6 -64 L${tw - 6} -64 L${tw - 6} 64 L6 64 Z" fill="none" stroke="${C.mustard}" stroke-width="10"/>` : ''}</g>`;
  }
  const w = (count * tw + 120) * D;
  return prop('ticketStrip', r(w), 20, `<g transform="translate(0 -20)">${s}</g>`, opts);
}

function queueScreen(opts = {}) {
  const n = opts.number ?? 46;
  const inner = `<path d="M-40 -600 L-40 -700 M40 -600 L40 -700" stroke="${C.steel}" stroke-width="14"/>`
    + `<rect x="-560" y="-620" width="1120" height="620" rx="30" fill="${C.ink}"/><rect x="-520" y="-580" width="1040" height="540" rx="12" fill="#1E2738"/>`
    + `<path d="M-480 -300 L480 -300" stroke="${C.mustard}" stroke-width="4" opacity=".35"/>`
    + `<g class="g-screen-num">${txt(-200, -80, String(n), 330, C.mustard, 900, 'middle', ` letter-spacing="10"`)}</g>`
    + `<path d="M150 -330 L300 -330 L300 -380 L400 -290 L300 -200 L300 -250 L150 -250 Z" fill="${C.mustard}"/>${txt(390, -90, opts.desk ?? '3', 180, C.cream)}`
    + `<rect x="-560" y="-620" width="1120" height="620" rx="30" fill="none" ${ink(10)}/><circle cx="480" cy="-560" r="12" fill="${C.holoGlow}"/>`;
  return prop('queueScreen', 116, 72, inner, opts);
}

function vendingMachine(opts = {}) {
  let rows = '';
  const snack = [C.mustard, C.teal, C.cream, C.greyDark, '#8FA79A', '#C9B79A'];
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 4; i++) {
      const x = -300 + i * 150;
      const y = -1640 + j * 240;
      const col = snack[(i + j * 2) % snack.length];
      rows += `<rect x="${x}" y="${y}" width="104" height="150" rx="16" fill="${col}" ${ink(5)}/><path d="M${x + 20} ${y + 40} l64 0" stroke="${C.ink}" stroke-width="5" opacity=".45"/>`;
    }
    rows += `<path d="M-330 ${-1640 + j * 240 + 170} L270 ${-1640 + j * 240 + 170}" stroke="${C.steel}" stroke-width="12"/>`;
  }
  const coin = opts.coin ? `<g class="g-coin"><ellipse cx="-180" cy="-14" rx="40" ry="14" fill="${C.mustard}" ${ink(5)}/></g>` : '';
  const inner = `<path d="M-470 -60 L-470 -1880 Q-470 -1900 -450 -1900 L450 -1900 Q470 -1900 470 -1880 L470 -60 Z" fill="${C.teal}" ${ink(9)}/>`
    + `<path d="M-430 -1840 L300 -1840 L300 -560 L-430 -560 Z" fill="#E9F4F4" ${ink(7)}/>${rows}`
    + `<path d="M-420 -1830 L-200 -1830 L-420 -900 Z" fill="#FFF" opacity=".45"/>`
    + `<path d="M330 -1840 L440 -1840 L440 -1000 L330 -1000 Z" fill="${C.greyDark}" ${ink(6)}/><rect x="352" y="-1800" width="66" height="90" rx="6" fill="#1E2738"/>`
    + `<g fill="${C.cream}">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<circle cx="${362 + (k % 3) * 24}" cy="${-1660 + Math.floor(k / 3) * 30}" r="9"/>`).join('')}</g>`
    + `<rect x="368" y="-1500" width="36" height="70" rx="8" fill="${C.ink}"/><path d="M386 -1488 L386 -1442" stroke="${C.mustard}" stroke-width="6"/>`
    + `<path d="M-400 -460 L300 -460 L300 -260 L-400 -260 Z" fill="${C.ink}"/><path d="M-380 -440 L280 -440 L280 -300 L-380 -300 Z" fill="#2B3340"/>`
    + `<path d="M330 -460 L440 -460 L440 -300 L330 -300 Z" fill="${C.greyDark}" ${ink(5)}/>`
    + `<path d="M-440 -60 L-440 0 L-360 0 L-360 -60 M440 -60 L440 0 L360 0 L360 -60" fill="${C.ink}"/>`
    + coin;
  return prop('vendingMachine', 96, 191, inner, opts);
}

function photoStripArt(horned) {
  let s = '';
  for (let i = 0; i < 3; i++) {
    const y = -460 + i * 150;
    s += `<rect x="-60" y="${y}" width="120" height="130" fill="${C.greyLight}" ${ink(3)}/>`
      + `<circle cx="0" cy="${y + 62}" r="36" fill="${C.skin}" ${ink(3)}/><path d="M-36 ${y + 54} C-36 ${y + 20} 36 ${y + 20} 36 ${y + 54} L28 ${y + 50} C20 ${y + 40} -20 ${y + 40} -28 ${y + 50} Z" fill="#26272D"/><path d="M-24 ${y + 80} Q0 ${y + 110} 24 ${y + 80} L24 ${y + 98} Q0 ${y + 112} -24 ${y + 98} Z" fill="#26272D" opacity=".8"/><path d="M-32 ${y + 130} Q0 ${y + 100} 32 ${y + 130}" fill="${C.red}"/>`
      + (horned ? horns(-24, y + 30, 24, y + 30, 1.3, 18) : '');
  }
  return s;
}
function photoBooth(opts = {}) {
  const strip = opts.photo ? `<g class="g-photo" transform="translate(470 -520) rotate(4)"><rect x="-80" y="-480" width="160" height="500" fill="#FFF" ${ink(5)}/>${photoStripArt(opts.photo === 'horns')}</g>` : '';
  const inner = `<path d="M-520 0 L-520 -1900 Q-520 -2040 -380 -2040 L380 -2040 Q520 -2040 520 -1900 L520 0 Z" fill="${C.cream}" ${ink(9)}/>`
    + `<path d="M-520 -1820 L520 -1820" stroke="${C.ink}" stroke-width="7"/><path d="M-500 -2020 L500 -2020 L500 -1840 L-500 -1840 Z" fill="${C.mustard}" opacity=".9"/>`
    + `<g transform="translate(0 -1930)"><rect x="-70" y="-50" width="140" height="100" rx="18" fill="${C.ink}"/><circle cx="0" cy="0" r="34" fill="${C.cream}"/><circle cx="0" cy="0" r="18" fill="${C.ink}"/><rect x="30" y="-70" width="40" height="24" rx="6" fill="${C.ink}"/></g>`
    + `<path d="M-460 -1780 L180 -1780 L180 -140 L-460 -140 Z" fill="#5E6A7D"/>`
    + `<path d="M-460 -1780 Q-430 -1000 -440 -140 M-360 -1780 Q-330 -1000 -350 -140 M-260 -1780 Q-230 -1000 -250 -140 M-160 -1780 Q-130 -1000 -150 -140 M-60 -1780 Q-30 -1000 -50 -140 M40 -1780 Q70 -1000 50 -140 M140 -1780 Q160 -1000 150 -140" fill="none" stroke="${C.ink}" stroke-width="5" opacity=".45"/>`
    + `<path d="M-470 -1790 L190 -1790" stroke="${C.steel}" stroke-width="22" stroke-linecap="round"/><path d="M-460 -140 L180 -140" stroke="${C.ink}" stroke-width="7"/>`
    + `<path d="M260 -1500 L460 -1500 L460 -1100 L260 -1100 Z" fill="${C.greyLight}" ${ink(6)}/><g fill="${C.greyDark}"><rect x="290" y="-1460" width="60" height="80"/><rect x="370" y="-1460" width="60" height="80"/><rect x="290" y="-1340" width="60" height="80"/><rect x="370" y="-1340" width="60" height="80"/></g>`
    + `<rect x="300" y="-980" width="120" height="44" rx="8" fill="${C.ink}"/><rect x="330" y="-800" width="140" height="30" rx="6" fill="${C.ink}"/>`
    + `<path d="M-520 -60 L520 -60" stroke="${C.ink}" stroke-width="6" opacity=".4"/>` + strip;
  return prop('photoBooth', 112, 206, inner, opts);
}

function chairShape(x, seatCol = '#5E7C96') {
  return `<path d="M${x - 200} -470 L${x + 200} -470 L${x + 190} -420 L${x - 190} -420 Z" fill="${seatCol}" ${ink(7)}/>`
    + `<path d="M${x - 190} -500 C${x - 200} -720 ${x - 180} -840 ${x - 150} -850 L${x + 150} -850 C${x + 180} -840 ${x + 200} -720 ${x + 190} -500 Z" fill="${seatCol}" ${ink(7)}/>`
    + `<path d="M${x - 150} -820 L${x - 160} -520" stroke="#FFF" stroke-width="10" opacity=".3" stroke-linecap="round"/>`;
}
function chair(opts = {}) {
  const inner = `<path d="M-170 -420 L-190 0 M170 -420 L190 0 M-170 -420 L-110 0 M170 -420 L110 0" stroke="${C.steel}" stroke-width="18" stroke-linecap="round"/>${chairShape(0, opts.color)}`;
  return prop('chair', 46, 88, inner, opts);
}
function chairRow(opts = {}) {
  const n = Math.max(1, Math.min(8, opts.count ?? 4));
  const pitch = 460;
  const w = n * pitch;
  let s = `<path d="M${-w / 2 + 60} -360 L${w / 2 - 60} -360" stroke="${C.steel}" stroke-width="40" stroke-linecap="round"/><path d="M${-w / 2 + 60} -360 L${w / 2 - 60} -360" stroke="${C.ink}" stroke-width="5" opacity=".35"/>`;
  s += `<path d="M${-w / 2 + 120} -360 L${-w / 2 + 100} 0 M${w / 2 - 120} -360 L${w / 2 - 100} 0" stroke="${C.steel}" stroke-width="22" stroke-linecap="round"/><path d="M${-w / 2 + 60} 0 L${-w / 2 + 180} 0 M${w / 2 - 180} 0 L${w / 2 - 60} 0" stroke="${C.steel}" stroke-width="22" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) s += `<path d="M${-w / 2 + pitch / 2 + i * pitch} -420 L${-w / 2 + pitch / 2 + i * pitch} -360" stroke="${C.steel}" stroke-width="22"/>` + chairShape(-w / 2 + pitch / 2 + i * pitch, opts.color);
  return prop('chairRow', r((w + 40) * D), 88, s, opts);
}

function counter(opts = {}) {
  const word = opts.stampText ?? '';
  const inner = `<path d="M-1050 -1900 L1050 -1900 L1050 -1060 L-1050 -1060 Z" fill="#E4F1F3" opacity=".2"/>`
    + `<path d="M-1050 -1900 L1050 -1900 L1050 -1060 L-1050 -1060 Z" fill="none" stroke="${C.steel}" stroke-width="16"/>`
    + `<path d="M-900 -1860 L-700 -1860 L-1000 -1300 L-1000 -1560 Z M-560 -1860 L-500 -1860 L-820 -1260 L-880 -1260 Z" fill="#FFF" opacity=".55"/>`
    + `<ellipse cx="300" cy="-1380" rx="120" ry="70" fill="none" stroke="${C.steel}" stroke-width="8"/><path d="M220 -1380 L380 -1380 M300 -1430 L300 -1330" stroke="${C.steel}" stroke-width="5"/>`
    + `<path d="M-200 -1060 L200 -1060 Q200 -1000 140 -1000 L-140 -1000 Q-200 -1000 -200 -1060 Z" fill="${C.greyDark}" opacity=".5"/>`
    + `<path d="M-1120 -1060 L1120 -1060 L1120 -980 L-1120 -980 Z" fill="${C.wood}" ${ink(8)}/>`
    + `<path d="M-1080 -980 L1080 -980 L1080 0 L-1080 0 Z" fill="${C.cream}" ${ink(8)}/>`
    + `<path d="M-1080 -760 L1080 -760" stroke="${C.ink}" stroke-width="5" opacity=".25"/><path d="M-1040 -940 L1040 -940 L1040 -800 L-1040 -800 Z" fill="${C.greyLight}" opacity=".6"/>`
    + `<rect x="-120" y="-920" width="240" height="120" rx="10" fill="${C.ink}"/>${txt(0, -830, opts.desk ?? '3', 90, C.mustard)}`
    + `<path d="M-1080 -60 L1080 -60" stroke="${C.ink}" stroke-width="6" opacity=".3"/>`
    + `<g transform="translate(-700 -1060)"><path d="M-160 0 L160 0 L170 -30 L-150 -40 Z" fill="#FFF" ${ink(5)}/><path d="M-140 -40 L170 -40 L180 -66 L-130 -76 Z" fill="${C.cream}" ${ink(5)}/></g>`
    + `<g transform="translate(560 -1060)"><path d="M-120 0 L120 0 L120 -36 L-120 -36 Z" fill="${C.ink}"/><path d="M-100 -36 L100 -36 L100 -50 L-100 -50 Z" fill="${C.stampInk}"/>${stampShape(260, 0, 1)}</g>`
    + (word ? `<g transform="translate(-700 -1140) rotate(-8)"><rect x="-150" y="-36" width="300" height="72" rx="6" fill="none" stroke="${C.stampInk}" stroke-width="10"/>${txt(0, 18, word, 48, C.stampInk)}</g>` : '');
  return prop('counter', 228, 192, inner, opts);
}
function stampShape(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 -230 C-60 -230 -60 -170 -30 -160 L30 -160 C60 -170 60 -230 30 -230 Z" fill="${C.woodDark}" ${ink(6)}/><path d="M-16 -160 L16 -160 L16 -70 L-16 -70 Z" fill="${C.wood}" ${ink(6)}/><path d="M-80 -70 L80 -70 L80 -20 L-80 -20 Z" fill="${C.woodDark}" ${ink(6)}/><path d="M-74 -20 L74 -20 L74 0 L-74 0 Z" fill="${C.stampInk}" ${ink(4)}/></g>`;
}
function stamp(opts = {}) {
  const word = opts.text ?? '';
  const mark = word ? `<g transform="translate(0 -12)"><rect x="-200" y="-60" width="400" height="90" rx="8" fill="none" stroke="${C.stampInk}" stroke-width="12"/>${txt(0, 6, word, 56, C.stampInk)}</g>` : '';
  return prop('stamp', word ? 44 : 18, 25, (word ? `<g transform="translate(0 0)">${mark}</g><g transform="translate(0 -40)">` : '<g>') + stampShape(0, 0, 1) + '</g>', opts);
}
function paper(opts = {}) {
  const inner = `<path d="M-100 0 L100 0 L100 -280 L40 -340 L-100 -340 Z" fill="#FFF" ${ink(5)}/><path d="M40 -340 L40 -280 L100 -280" fill="${C.greyLight}" ${ink(4)}/><path d="M-70 -280 l100 0 M-70 -240 l140 0 M-70 -200 l120 0 M-70 -160 l140 0 M-70 -120 l90 0" stroke="${C.ink}" stroke-width="7" opacity=".5"/>`;
  return prop('paper', 22, 35, inner, opts);
}
function coin(opts = {}) {
  return prop('coin', 6, 4, `<ellipse cx="0" cy="-20" rx="26" ry="18" fill="${C.mustard}" ${ink(4)}/><path d="M-8 -24 L8 -24" stroke="${C.ink}" stroke-width="4"/>`, opts);
}

function folder(opts = {}) {
  const tabs = [C.teal, C.mustard, C.greyDark, '#8FA79A', C.navy];
  const inner = tabs.map((c, i) => `<path d="M${-120 + i * 50} -340 L${-80 + i * 50} -340 L${-80 + i * 50} -300 L${-120 + i * 50} -300 Z" fill="${c}" ${ink(4)}/>`).join('')
    + `<path d="M-140 -300 L140 -300 L140 0 L-140 0 Z" fill="#DCCB9F" ${ink(6)}/><path d="M-140 -300 L-40 -300 L-20 -280 L140 -280" fill="none" ${ink(4)}/>`
    + `<rect x="-90" y="-210" width="180" height="70" rx="6" fill="#FFF" ${ink(4)}/><path d="M-70 -180 l140 0" stroke="${C.ink}" stroke-width="5" opacity=".5"/>`;
  return prop('folder', 30, 36, inner, opts);
}

// ---------------------------------------------------------------- products
function powerBank(opts = {}) {
  const lvl = Math.max(0, Math.min(4, opts.level ?? 4));
  const glow = opts.glow ? `<g class="g-glow"><circle cx="0" cy="-90" r="300" fill="${C.mustard}" opacity=".16"/><circle cx="0" cy="-90" r="190" fill="${C.mustard}" opacity=".22"/><circle cx="0" cy="-90" r="120" fill="#FFF3C4" opacity=".4"/></g>` : '';
  let bars = '';
  for (let i = 0; i < 4; i++) {
    const on = 3 - i < lvl;
    bars += `<rect x="-28" y="${-150 + i * 26}" width="56" height="18" rx="3" fill="${on ? (lvl === 1 ? C.red : C.cream) : 'none'}" stroke="${C.cream}" stroke-width="4"/>`;
  }
  const inner = glow + `<path d="M-50 -170 Q-50 -180 -40 -180 L40 -180 Q50 -180 50 -170 L50 -10 Q50 0 40 0 L-40 0 Q-50 0 -50 -10 Z" fill="${C.ink}" ${ink(5)}/>${bars}${logoHead(0, -26, 26, C.red)}<rect x="-14" y="-190" width="28" height="12" rx="3" fill="${C.steel}"/>`;
  return prop('powerBank', opts.glow ? 60 : 11, opts.glow ? 40 : 19, inner, opts);
}
function cable(opts = {}) {
  const inner = `<path d="M-180 -40 C-120 -120 -40 -20 0 -60 C40 -100 80 -10 140 -40 C170 -55 180 -90 170 -110" fill="none" stroke="${C.ink}" stroke-width="20" stroke-linecap="round"/><path d="M-180 -40 C-120 -120 -40 -20 0 -60 C40 -100 80 -10 140 -40 C170 -55 180 -90 170 -110" fill="none" stroke="${C.red}" stroke-width="11" stroke-linecap="round"/>`
    + `<path d="M-206 -58 L-182 -62 L-176 -36 L-200 -32 Z" fill="#FFF" ${ink(4)}/><path d="M-206 -54 L-220 -52 M-204 -40 L-218 -38" stroke="${C.ink}" stroke-width="4" stroke-linecap="round"/>`
    + `<path transform="translate(170 -110) rotate(10) scale(.9)" d="M0 0 L-14 -6 C-20 -22 -6 -34 0 -40 C6 -34 20 -22 14 -6 Z" fill="${C.red}" ${ink(4)}/>`;
  return prop('cable', 46, 16, inner, opts);
}
function deskLamp(opts = {}) {
  const on = opts.on !== false;
  const inner = (on ? `<path class="g-lamp-light" d="M150 -330 L-20 40 L520 40 L330 -250 Z" fill="#FFE9A8" opacity=".45"/>` : '')
    + `<path d="M-120 0 L120 0 L110 -36 L-110 -36 Z" fill="${C.ink}"/><path d="M-30 -36 L-80 -230 L120 -360" fill="none" stroke="${C.ink}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<circle cx="-80" cy="-230" r="14" fill="${C.cream}" ${ink(5)}/><path d="M80 -420 L240 -300 L180 -230 L40 -350 Z" fill="${C.red}" ${ink(6)}/>`
    + horns(104, -394, 150, -362, 1.1, 30)
    + (on ? `<ellipse cx="212" cy="-262" rx="40" ry="16" transform="rotate(38 212 -262)" fill="#FFF7D6"/>` : '')
    + `<rect x="60" y="-26" width="30" height="16" rx="3" fill="${C.cream}" ${ink(3)}/>`;
  return prop('deskLamp', 64, 46, inner, opts);
}
const PERFUMES = {
  secret: (o) => horns(-10, -150, 10, -150, 0.8, 0) + `<path d="M-14 -150 L14 -150 L14 -124 L-14 -124 Z" fill="${C.cream}" ${ink(3)}/><path d="M-40 -124 L40 -124 L40 0 L-40 0 Z" fill="${C.ink}" ${ink(4)}/><rect x="-40" y="-76" width="80" height="14" fill="${C.red}"/>${txt(0, -24, o.showName ? 'SECRET' : '', 13, C.cream)}<path d="M-30 -114 L-30 -10" stroke="#FFF" stroke-width="4" opacity=".25"/>`,
  sweet: (o) => horns(-10, -146, 10, -146, 0.8, 0) + `<circle cx="0" cy="-124" r="22" fill="${C.cream}" ${ink(3)}/><path d="M-12 -104 L12 -104 L12 -88 L-12 -88 Z" fill="${C.cream}" ${ink(3)}/><ellipse cx="0" cy="-44" rx="56" ry="48" fill="#FFF" ${ink(4)}/>${logoHead(0, -46, 34, C.red)}${txt(0, -8, o.showName ? 'SWEET' : '', 13, C.red)}`,
  midnight: (o) => horns(-14, -146, 14, -146, 0.9, 0) + `<path d="M-24 -146 L24 -146 L24 -112 L-24 -112 Z" fill="${C.red}" ${ink(3)}/><path d="M-50 -112 L50 -112 L50 0 L-50 0 Z" fill="${C.ink}" ${ink(4)}/><path d="M8 -86 A24 24 0 1 0 18 -48 A18 18 0 0 1 8 -86 Z" fill="${C.cream}"/>${txt(0, -12, o.showName ? 'MIDNIGHT' : '', 12, C.cream)}`,
  alibi: (o) => horns(-10, -150, 10, -150, 0.8, 0) + `<path d="M-14 -150 L14 -150 L18 -128 L-18 -128 Z" fill="${C.cream}" ${ink(3)}/><path d="M-30 -128 L30 -128 L54 -96 L54 -26 L30 0 L-30 0 L-54 -26 L-54 -96 Z" fill="#FFF" ${ink(4)}/>${logoHead(0, -72, 34, C.red)}${txt(0, -20, o.showName ? 'ALIBI' : '', 13, C.ink)}`,
};
function perfume(opts = {}) {
  const name = PERFUMES[opts.name] ? opts.name : 'secret';
  return prop('perfume', 12, 18, `<g transform="translate(0 0) scale(1.15)">${PERFUMES[name](opts)}</g>`, opts, '', `g-prop--perfume-${name}`);
}
function hoodie(opts = {}) {
  const inner = `<g transform="translate(0 -240) scale(2.4)">${horns(-30, -78, 30, -78, 1, 15)}<path d="M-46 -60 C-46 -96 46 -96 46 -60 Z" fill="${C.red}" ${ink(2.2)}/><path d="M-40 -62 L-90 -40 L-104 60 L-80 64 L-66 -6 L-62 90 L62 90 L66 -6 L80 64 L104 60 L90 -40 L40 -62 Q0 -40 -40 -62 Z" fill="${C.red}" ${ink(2.2)}/><path d="M-26 -56 Q0 -34 26 -56 Q0 -66 -26 -56 Z" fill="${C.ink}"/><path d="M-10 -44 L-12 0 M10 -44 L12 0" fill="none" stroke="${C.cream}" stroke-width="2.4" stroke-linecap="round"/><path d="M-40 30 Q0 22 40 30 L44 70 M-40 30 L-44 70" fill="none" stroke="${C.ink}" stroke-width="2" stroke-linecap="round"/></g>`;
  return prop('hoodie', 54, 50, inner, opts);
}
function sock(opts = {}) {
  const red = opts.color !== 'cream';
  const fill = red ? C.red : C.cream;
  const inner = `<g transform="translate(0 -210) scale(2.2)"><path d="M-22 -90 L22 -90 L22 30 C22 60 8 80 -22 80 L-48 80 C-62 80 -66 60 -52 52 L-22 30 Z" fill="${fill}" ${ink(2.4)}/><path d="M-22 -74 L22 -74 M-22 -64 L22 -64" stroke="${red ? C.cream : C.ink}" stroke-width="2" opacity=".7"/>${logoHead(0, -24, 22, red ? C.cream : C.red)}</g>`;
  return prop('sock', 18, 40, inner, opts, '', `g-prop--sock-${red ? 'red' : 'cream'}`);
}
function phone(opts = {}) {
  const p = uid(opts, 'gph');
  const scr = opts.screen ?? 'off';
  let screen = `<rect x="-62" y="-290" width="124" height="250" rx="10" fill="#1B1E26"/>`;
  let defs = '';
  if (scr === 'ex') {
    screen = `<rect x="-62" y="-290" width="124" height="250" rx="10" fill="${C.purple}"/><g fill="${C.cream}"><circle cx="0" cy="-200" r="34"/><rect x="-20" y="-178" width="40" height="22" rx="4"/></g><circle cx="-12" cy="-204" r="9" fill="${C.purpleDark}"/><circle cx="12" cy="-204" r="9" fill="${C.purpleDark}"/>${txt(0, -120, opts.label ?? 'EX', 30, C.cream)}<circle cx="-34" cy="-72" r="16" fill="${C.cream}"/><circle cx="34" cy="-72" r="16" fill="${C.purpleDark}" ${ink(3)}/>`;
  } else if (scr === 'violet') {
    defs = `<linearGradient id="${p}-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.purpleDark}"/><stop offset="1" stop-color="${C.purpleLight}"/></linearGradient>`;
    screen = `<rect x="-62" y="-290" width="124" height="250" rx="10" fill="url(#${p}-v)"/><path d="M10 -250 A30 30 0 1 0 30 -196 A24 24 0 0 1 10 -250 Z" fill="${C.cream}"/><g fill="${C.cream}"><circle cx="-36" cy="-150" r="4"/><circle cx="30" cy="-130" r="3"/><circle cx="-10" cy="-110" r="3"/></g><circle cx="0" cy="-72" r="16" fill="${C.cream}" opacity=".85"/>`;
  } else if (scr === 'glitch') {
    screen = `<rect x="-62" y="-290" width="124" height="250" rx="10" fill="#DFF7FA"/><path d="M-34 -150 C-40 -200 -20 -228 0 -228 C20 -228 40 -200 34 -150 L40 -110 L22 -116 C24 -130 26 -150 24 -170 L-24 -170 C-26 -150 -24 -130 -22 -116 L-40 -110 Z" fill="${C.blonde}" stroke="${C.holoLine}" stroke-width="3"/><ellipse cx="0" cy="-160" rx="22" ry="30" fill="#FFF" stroke="${C.holoLine}" stroke-width="3"/><path d="M-14 -168 L-4 -168 M4 -172 L14 -176" stroke="${C.holoLine}" stroke-width="4" stroke-linecap="round"/><path d="M-6 -144 L6 -144" stroke="${C.holoLine}" stroke-width="3"/><path d="M-50 -90 L50 -90 M-50 -74 L20 -74" stroke="${C.holoLine}" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
  }
  const ring = scr === 'ex' || scr === 'violet' ? `<g class="g-ring"><path d="M-96 -250 Q-110 -200 -96 -150 M-114 -270 Q-136 -200 -114 -130 M96 -250 Q110 -200 96 -150 M114 -270 Q136 -200 114 -130" fill="none" stroke="${C.purple}" stroke-width="8" stroke-linecap="round"/></g>` : '';
  const inner = ring + `<rect x="-74" y="-320" width="148" height="320" rx="24" fill="${C.ink}"/>${screen}<rect x="-20" y="-308" width="40" height="8" rx="4" fill="${C.greyDark}"/>`;
  return prop('phone', 26, 32, inner, opts, defs, `g-prop--phone-${scr}`);
}

// ---------------------------------------------------------------- casa diablito
function smartLock(opts = {}) {
  const state = opts.state ?? 'idle';
  const led = state === 'ok' ? '#47C26B' : state === 'denied' ? C.mustard : C.holoGlow;
  const inner = `<rect x="-60" y="-260" width="120" height="260" rx="22" fill="${C.ink}"/><rect x="-44" y="-240" width="88" height="110" rx="8" fill="#1E2738"/>`
    + `<g fill="${C.greyDark}">${[0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${-22 + (k % 3) * 22}" cy="${-216 + Math.floor(k / 3) * 26}" r="7"/>`).join('')}</g>`
    + `<circle class="g-led" cx="0" cy="-152" r="10" fill="${led}"/>`
    + (state === 'denied' ? `<path d="M-14 -200 L14 -172 M14 -200 L-14 -172" stroke="${C.mustard}" stroke-width="7" stroke-linecap="round"/>` : '')
    + `<path d="M-30 -100 L30 -100 L30 -86 L-30 -86 Z" fill="${C.steel}"/><path d="M-36 -86 L36 -86 Q40 -40 0 -40 Q-40 -40 -36 -86 Z" fill="${C.steel}" ${ink(4)}/>`;
  return prop('smartLock', 13, 27, inner, opts, '', `g-prop--lock-${state}`);
}
function door(opts = {}) {
  const inner = `<path d="M-560 0 L-560 -2240 L560 -2240 L560 0" fill="${C.cream}" ${ink(9)}/>`
    + `<path d="M-480 0 L-480 -2160 L480 -2160 L480 0 Z" fill="${C.red}" ${ink(8)}/>`
    + `<path d="M-380 -2060 L380 -2060 L380 -1240 L-380 -1240 Z M-380 -1100 L380 -1100 L380 -120 L-380 -120 Z" fill="none" stroke="${C.redDeep}" stroke-width="14"/>`
    + `<path d="M-460 -2140 L-200 -2140 L-460 -1200 Z" fill="#FFF" opacity=".12"/>`
    + horns(-60, -1500, 60, -1500, 4.2, 18) + `<circle cx="0" cy="-1420" r="56" fill="none" stroke="${C.mustard}" stroke-width="18"/><circle cx="0" cy="-1476" r="16" fill="${C.mustard}" ${ink(5)}/>`
    + `<rect x="300" y="-1140" width="56" height="150" rx="14" fill="${C.ink}"/><path d="M300 -1080 L200 -1080" stroke="${C.steel}" stroke-width="26" stroke-linecap="round"/>`
    + `<circle cx="0" cy="-1780" r="16" fill="${C.ink}"/><circle cx="0" cy="-1780" r="7" fill="${C.cream}"/>`
    + (opts.jasmine ? `<g transform="translate(-60 -1560)">${jasmineArt(1.4)}</g>` : '');
  return prop('door', 114, 226, inner, opts);
}
function jasmineArt(s = 1) {
  const flower = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-18" rx="11" ry="18" transform="rotate(${a})" fill="#FFF" ${ink(3)}/>`).join('')}<circle r="6" fill="${C.mustard}"/></g>`;
  return `<g transform="scale(${s})"><path d="M-60 40 C-20 0 20 -10 60 -40" fill="none" stroke="${C.greenDark}" stroke-width="7" stroke-linecap="round"/><path d="M-20 14 C-30 -10 -10 -24 0 -20 C0 0 -10 10 -20 14 Z M20 -10 C30 10 50 6 52 -6 C40 -20 30 -18 20 -10 Z" fill="${C.leaf}" ${ink(3)}/>${flower(-50, 30, 1)}${flower(10, -20, 1.1)}${flower(60, -44, 0.85)}</g>`;
}
function jasmine(opts = {}) {
  return prop('jasmine', 18, 13, `<g transform="translate(0 -60)">${jasmineArt(1)}</g>`, opts);
}
function sofa(opts = {}) {
  const inner = `<path d="M-940 -60 L-900 0 M940 -60 L900 0" stroke="${C.woodDark}" stroke-width="30" stroke-linecap="round"/>`
    + `<path d="M-860 -820 Q-860 -900 -780 -900 L780 -900 Q860 -900 860 -820 L860 -420 L-860 -420 Z" fill="#CFC6B6" ${ink(8)}/>`
    + `<path d="M-820 -860 L-20 -860 L-20 -440 L-820 -440 Z M20 -860 L820 -860 L820 -440 L20 -440 Z" fill="#DBD3C4" ${ink(6)}/>`
    + `<path d="M-1000 -600 Q-1000 -680 -920 -680 Q-840 -680 -840 -600 L-840 -80 L-1000 -80 Z M1000 -600 Q1000 -680 920 -680 Q840 -680 840 -600 L840 -80 L1000 -80 Z" fill="#C2B8A6" ${ink(8)}/>`
    + `<path d="M-860 -460 L860 -460 Q880 -460 880 -440 L880 -300 L-880 -300 L-880 -440 Q-880 -460 -860 -460 Z" fill="#E4DDCF" ${ink(7)}/>`
    + `<path d="M0 -460 L0 -300" ${ink(5)}/><path d="M-900 -300 L900 -300 L900 -80 L-900 -80 Z" fill="#B9AE9A" ${ink(8)}/>`
    + `<path d="M-700 -700 C-760 -620 -720 -520 -640 -520 L-460 -540 C-420 -620 -460 -700 -520 -720 Z" fill="${C.cream}" ${ink(6)}/>`
    + `<path d="M440 -720 L700 -720 L690 -520 L450 -520 Z" fill="${C.greyLight}" ${ink(6)}/><path d="M470 -690 l200 0 M470 -650 l200 0 M470 -610 l200 0 M470 -570 l200 0" stroke="${C.ink}" stroke-width="4" opacity=".25"/>`;
  return prop('sofa', 204, 92, inner, opts);
}
function coatRack(opts = {}) {
  const hook = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="${'M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z'}" transform="scale(4)" fill="${C.red}" stroke="${C.ink}" stroke-width="1.5" stroke-linejoin="round"/></g>`;
  const coat = opts.empty ? '' : `<path d="M180 -1560 C260 -1560 300 -1500 300 -1400 L320 -900 L120 -900 L140 -1400 Z" fill="#5C6270" ${ink(6)}/><path d="M220 -1550 L220 -900" stroke="${C.ink}" stroke-width="4" opacity=".4"/>`;
  const inner = `<path d="M-260 0 L260 0 L200 -40 L-200 -40 Z" fill="${C.woodDark}" ${ink(6)}/><path d="M-160 -40 L0 -140 L160 -40" fill="none" stroke="${C.woodDark}" stroke-width="30" stroke-linecap="round"/>`
    + `<path d="M0 -40 L0 -1760" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/><path d="M0 -40 L0 -1760" stroke="${C.wood}" stroke-width="40" stroke-linecap="round"/>`
    + hook(-30, -1640, -60) + hook(30, -1640, 60) + hook(-30, -1480, -100) + hook(30, -1480, 100)
    + `<circle cx="0" cy="-1790" r="36" fill="${C.wood}" ${ink(6)}/>` + coat;
  return prop('coatRack', 64, 184, inner, opts);
}
function perfumeShelf(opts = {}) {
  const bottle = (name, x, y) => `<g transform="translate(${x} ${y}) scale(1.2)">${PERFUMES[name]({})}</g>`;
  const empty = (x, y) => `<path d="M${x - 34} ${y} L${x + 34} ${y} L${x + 34} ${y - 110} L${x - 34} ${y - 110} Z" fill="none" stroke="${C.ink}" stroke-width="5" stroke-dasharray="10 8" opacity=".45"/>`;
  const inner = `<path d="M-700 -1820 L700 -1820 L700 -900 L-700 -900 Z" fill="#2A2C33" ${ink(8)}/><path d="M-660 -1780 L660 -1780 L660 -940 L-660 -940 Z" fill="#34363F"/>`
    + `<path d="M-600 -1760 L-380 -1760 L-640 -960 Z" fill="#FFF" opacity=".07"/>`
    + `<path d="M-720 -1420 L720 -1420 L720 -1380 L-720 -1380 Z M-720 -980 L720 -980 L720 -940 L-720 -940 Z" fill="${C.wood}" ${ink(6)}/>`
    + bottle('secret', -420, -1420) + bottle('sweet', -140, -1420) + bottle('midnight', 140, -1420) + bottle('alibi', 420, -1420)
    + empty(-480, -980) + empty(-320, -980) + empty(-160, -980) + empty(0, -980) + empty(160, -980) + empty(320, -980) + empty(480, -980)
    + `<path d="M-700 -900 L700 -900 L700 -820 L-700 -820 Z" fill="${C.woodDark}" ${ink(7)}/>`
    + `<path d="M-660 -820 L660 -820 L660 0 L-660 0 Z" fill="${C.cream}" ${ink(8)}/><path d="M0 -820 L0 0 M-660 -440 L660 -440" ${ink(5)}/><circle cx="-60" cy="-630" r="16" fill="${C.ink}"/><circle cx="60" cy="-630" r="16" fill="${C.ink}"/><circle cx="-60" cy="-250" r="16" fill="${C.ink}"/><circle cx="60" cy="-250" r="16" fill="${C.ink}"/>`
    + `<g transform="translate(900 0)"><ellipse cx="0" cy="-700" rx="150" ry="40" fill="${C.red}" ${ink(6)}/><path d="M-90 -670 L-130 0 M90 -670 L130 0 M-110 -300 L110 -300" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/></g>`;
  return prop('perfumeShelf', 220, 184, `<g transform="translate(-160 0)">${inner}</g>`, opts);
}
function balconyDoor(opts = {}) {
  const p = uid(opts, 'gbd');
  const cafe = opts.cafe ?? '';
  const defs = `<linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101B3A"/><stop offset="1" stop-color="#2D3E6B"/></linearGradient><clipPath id="${p}-c"><rect x="-560" y="-2220" width="1120" height="2140"/></clipPath>`;
  const view = `<g clip-path="url(#${p}-c)"><rect x="-600" y="-2240" width="1200" height="2240" fill="url(#${p}-sky)"/>`
    + `<path d="M200 -1900 A90 90 0 1 0 290 -1760 A70 70 0 0 1 200 -1900 Z" fill="${C.cream}"/>`
    + `<g fill="${C.cream}"><circle cx="-380" cy="-2000" r="6"/><circle cx="-120" cy="-1880" r="5"/><circle cx="420" cy="-1500" r="5"/><circle cx="-300" cy="-1640" r="4"/></g>`
    + `<path d="M-600 -1100 L600 -1100 L600 -900 L-600 -900 Z" fill="#1C2B52"/><path d="M-500 -1060 l120 0 M-200 -1010 l160 0 M120 -1050 l100 0 M300 -980 l140 0" stroke="${C.cream}" stroke-width="6" opacity=".5" stroke-linecap="round"/>`
    + `<path d="M-600 -900 L600 -900 L600 0 L-600 0 Z" fill="#232A44"/>`
    + `<path d="M-560 -760 L560 -760 L520 -620 L-520 -620 Z" fill="${C.cream}" ${ink(5)}/><path d="M-480 -760 L-440 -620 M-320 -760 L-300 -620 M-160 -760 L-150 -620 M0 -760 L0 -620 M160 -760 L150 -620 M320 -760 L300 -620 M480 -760 L440 -620" stroke="${C.ink}" stroke-width="40" opacity=".85"/>${txt(0, -820, cafe, 70, '#FFE9A8')}`
    + `<path d="M-520 -620 L520 -620 L520 -300 L-520 -300 Z" fill="#FFE9A8" opacity=".25"/>`
    + `<path d="M-600 -520 L600 -520" stroke="${C.ink}" stroke-width="10"/>${[-500, -380, -260, -140, -20, 100, 220, 340, 460].map((x) => `<path d="M${x} -520 L${x} -60" stroke="${C.ink}" stroke-width="12"/>`).join('')}<path d="M-600 -60 L600 -60" stroke="${C.ink}" stroke-width="14"/>`
    + `</g>`;
  const open = !!opts.open;
  const leaf = (x, flip) => `<path d="M${x} -2220 L${x + (flip ? -1 : 1) * 560} -2220 L${x + (flip ? -1 : 1) * 560} -80 L${x} -80 Z" fill="#E8F2F6" opacity=".16" stroke="${C.cream}" stroke-width="26"/><path d="M${x + (flip ? -1 : 1) * 80} -2140 L${x + (flip ? -1 : 1) * 260} -2140 L${x + (flip ? -1 : 1) * 80} -1500 Z" fill="#FFF" opacity=".12"/>`;
  const inner = defs.length ? `<path d="M-640 0 L-640 -2300 L640 -2300 L640 0" fill="${C.cream}" ${ink(9)}/>${view}`
    + (open ? `<path d="M-560 -2220 L-700 -2160 L-700 -140 L-560 -80 Z M560 -2220 L700 -2160 L700 -140 L560 -80 Z" fill="#E8F2F6" opacity=".35" stroke="${C.cream}" stroke-width="20"/>` : leaf(-560, false) + leaf(560, true))
    + `<path d="M-560 -2220 L560 -2220 L560 -80 L-560 -80 Z" fill="none" ${ink(8)}/><rect x="-30" y="-1200" width="20" height="120" rx="8" fill="${C.steel}"/><rect x="10" y="-1200" width="20" height="120" rx="8" fill="${C.steel}"/>`
    + `<path d="M-660 0 L660 0 L640 -80 L-640 -80 Z" fill="${C.greyLight}" ${ink(6)}/>` : '';
  return prop('balconyDoor', 134, 230, inner, opts, defs);
}
function speaker(opts = {}) {
  const inner = `<ellipse cx="0" cy="-200" rx="80" ry="22" fill="${C.holoGlow}" opacity=".5"/>`
    + `<path d="M-70 -190 L-70 -20 Q-70 0 -50 0 L50 0 Q70 0 70 -20 L70 -190 Z" fill="${C.ink}" ${ink(5)}/><ellipse cx="0" cy="-190" rx="70" ry="18" fill="#2B2E36" ${ink(5)}/>`
    + `<ellipse class="g-ring" cx="0" cy="-190" rx="54" ry="12" fill="none" stroke="${C.holoGlow}" stroke-width="8"/>`
    + `<path d="M-50 -150 L-50 -30 M-30 -150 L-30 -30 M-10 -150 L-10 -30 M10 -150 L10 -30 M30 -150 L30 -30 M50 -150 L50 -30" stroke="#3A3E48" stroke-width="8" stroke-linecap="round"/>`;
  return prop('speaker', 18, 23, inner, opts);
}
function fan(opts = {}) {
  const blades = pivot('g-fan-blades', 0, -150, [0, 90, 180, 270].map((a) => `<path transform="translate(0 -150) rotate(${a})" d="M0 0 C30 -30 90 -40 100 -10 C80 10 30 14 0 0 Z" fill="${C.greyDark}"/>`).join('') + `<circle cx="0" cy="-150" r="18" fill="${C.ink}"/>`);
  const inner = `<rect x="-150" y="-300" width="300" height="300" rx="26" fill="${C.greyLight}" ${ink(7)}/><circle cx="0" cy="-150" r="118" fill="#2B2E36" ${ink(5)}/>${blades}`
    + `<path d="M-118 -190 L118 -190 M-118 -150 L118 -150 M-118 -110 L118 -110" stroke="${C.greyLight}" stroke-width="10" opacity=".9"/>`;
  return prop('fan', 31, 31, inner, opts, '', opts.on ? 'is-on' : '');
}
function broom(opts = {}) {
  const inner = `<path d="M0 -1400 L0 -380" stroke="${C.ink}" stroke-width="40" stroke-linecap="round"/><path d="M0 -1400 L0 -380" stroke="${C.wood}" stroke-width="26" stroke-linecap="round"/>`
    + `<path d="M-60 -380 L60 -380 L70 -320 L-70 -320 Z" fill="${C.woodDark}" ${ink(6)}/><path d="M-70 -320 L70 -320 L170 0 L-170 0 Z" fill="${C.mustard}" ${ink(7)}/>`
    + `<path d="M-40 -300 L-110 -10 M-10 -300 L-40 -10 M20 -300 L40 -10 M50 -300 L120 -10" stroke="${C.ink}" stroke-width="5" opacity=".45"/><path d="M-110 -210 L110 -210" stroke="${C.ink}" stroke-width="10"/>`;
  return prop('broom', 36, 142, inner, opts);
}
function plant(opts = {}) {
  const leaf = (x, y, a, s) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 C-60 -60 -50 -200 0 -260 C50 -200 60 -60 0 0 Z" fill="${C.leaf}" ${ink(6)}/><path d="M0 -10 L0 -240" stroke="${C.greenDark}" stroke-width="5"/></g>`;
  const inner = `<path d="M0 -380 C-10 -600 -40 -700 -80 -800 M0 -380 C20 -620 60 -760 110 -860 M0 -380 C0 -540 10 -700 0 -900" fill="none" stroke="${C.greenDark}" stroke-width="12"/>`
    + leaf(-80, -790, -40, 1.1) + leaf(110, -850, 35, 1.2) + leaf(0, -890, 0, 1.25) + leaf(-40, -600, -75, 1) + leaf(60, -620, 70, 1)
    + `<path d="M-200 -400 L200 -400 L160 0 L-160 0 Z" fill="${C.wood}" ${ink(8)}/><path d="M-210 -400 L210 -400 L210 -340 L-210 -340 Z" fill="${C.woodDark}" ${ink(7)}/>`;
  return prop('plant', 50, 105, inner, opts);
}
function windowProp(opts = {}) {
  const p = uid(opts, 'gwi');
  const night = opts.view === 'night';
  const defs = `<linearGradient id="${p}-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#101B3A' : '#BFE0EC'}"/><stop offset="1" stop-color="${night ? '#2D3E6B' : '#FFF1D6'}"/></linearGradient>`;
  const inner = `<rect x="-600" y="-1400" width="1200" height="1400" fill="${C.cream}" ${ink(8)}/><rect x="-520" y="-1320" width="1040" height="1180" fill="url(#${p}-s)"/>`
    + (night ? `<path d="M240 -1200 A70 70 0 1 0 310 -1090 A55 55 0 0 1 240 -1200 Z" fill="${C.cream}"/>` : `<circle cx="260" cy="-1120" r="80" fill="#FFF7D6"/><path d="M-520 -400 L520 -400 L520 -140 L-520 -140 Z" fill="${C.sea}"/><path d="M-520 -520 L-300 -620 L-120 -560 L80 -660 L300 -560 L520 -600 L520 -400 L-520 -400 Z" fill="#F3E6CF" ${ink(4)}/>`)
    + `<path d="M0 -1320 L0 -140 M-520 -730 L520 -730" ${ink(14)}/><path d="M-480 -1280 L-300 -1280 L-480 -800 Z M40 -1280 L200 -1280 L40 -860 Z" fill="#FFF" opacity=".3"/>`
    + `<path d="M-640 -140 L640 -140 L640 -60 L-640 -60 Z" fill="${C.greyLight}" ${ink(7)}/>`;
  return prop('window', 130, 140, inner, opts, defs);
}
function desk(opts = {}) {
  const inner = `<path d="M-700 -760 L700 -760 L700 -700 L-700 -700 Z" fill="${C.wood}" ${ink(8)}/><path d="M-660 -700 L-660 0 M660 -700 L660 0" stroke="${C.ink}" stroke-width="40"/><path d="M-660 -700 L-660 0 M660 -700 L660 0" stroke="${C.woodDark}" stroke-width="26"/>`
    + `<path d="M200 -700 L640 -700 L640 -380 L200 -380 Z" fill="${C.woodDark}" ${ink(7)}/><path d="M200 -540 L640 -540" ${ink(5)}/><circle cx="420" cy="-620" r="12" fill="${C.ink}"/><circle cx="420" cy="-460" r="12" fill="${C.ink}"/>`
    + `<g transform="translate(-300 -760)"><path d="M-180 0 L180 0 L160 -20 L-160 -20 Z" fill="${C.greyDark}" ${ink(5)}/><path d="M-150 -20 L-130 -230 L130 -230 L150 -20 Z" fill="${C.ink}"/><path d="M-120 -40 L-108 -210 L108 -210 L120 -40 Z" fill="#2B3340"/>${logoHead(0, -126, 60, C.red)}</g>`;
  return prop('desk', 144, 77, inner, opts);
}
function sideTable(opts = {}) {
  const inner = `<ellipse cx="0" cy="-520" rx="240" ry="40" fill="${C.wood}" ${ink(7)}/><path d="M0 -500 L0 -40" stroke="${C.ink}" stroke-width="40"/><path d="M0 -500 L0 -40" stroke="${C.woodDark}" stroke-width="26"/><path d="M-160 0 L0 -60 L160 0" fill="none" stroke="${C.woodDark}" stroke-width="26" stroke-linecap="round"/>`;
  return prop('sideTable', 50, 56, inner, opts);
}

export const props = {
  ticketMachine, ticketStrip, queueScreen, vendingMachine, photoBooth, chair, chairRow, counter, stamp, folder,
  powerBank, cable, deskLamp, perfume, hoodie, sock, phone, smartLock, door, sofa, coatRack, perfumeShelf,
  balconyDoor, speaker, fan, broom, jasmine, plant, window: windowProp, desk, sideTable, paper, coin,
};
// sizes are filled as props are drawn; call each once so PROP_SIZES is complete at import time
Object.values(props).forEach((f) => f({ id: 'size-probe' }));
/** viewBox sizes in scene units [width, height] (base at bottom centre). Some vary with opts. */
export const PROP_SIZES = sizes;
