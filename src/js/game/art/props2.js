// The Cute Devil game art, round 2 props. Owner: ART. Same contract as props.js (bottom-centre anchor,
// class g-prop g-prop--<key>, mm drawing scaled 0.1 unless noted).
import { C, uid, pivot, svgRoot, ink, horns, logoHead, r, esc } from './util.js';
import { characters } from './characters.js';
import { cast2 } from './cast2.js';

const D = 0.1;
const FONT = 'Inter, system-ui, sans-serif';
const sizes = {};
function prop(key, w, h, inner, opts = {}, defs = '', extra = '', scale = D) {
  sizes[key] = [w, h];
  return svgRoot({ cls: `g-prop g-prop--${key}${extra ? ` ${extra}` : ''}`, vb: [-w / 2, -h, w, h], body: `<g transform="scale(${scale})">${inner}</g>`, defs, label: opts.label });
}
const txt = (x, y, s, size, col = C.ink, weight = 900) => (s ? `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${col}" text-anchor="middle">${esc(s)}</text>` : '');
const anyChar = (who, o) => (characters[who] ?? cast2[who] ?? cast2.mama)(o);

/** Nest a character SVG, cropped to its head, into a rect (x, y, w, h) of the parent drawing. */
function headCrop(svg, x, y, w, h, zoom = 0.36) {
  const m = svg.match(/viewBox="([^"]+)"/);
  const [vx, vy, vw, vh] = m[1].split(/\s+/).map(Number);
  const ch = vh * zoom;
  const cw = ch * (w / h);
  const crop = `${r(vx + vw / 2 - cw / 2)} ${r(vy - ch * 0.02)} ${r(cw)} ${r(ch)}`;
  return svg.replace(/viewBox="[^"]+"/, `viewBox="${crop}"`).replace(/ width="[^"]+" height="[^"]+"/, ` x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}"`).replace('preserveAspectRatio="xMidYMax meet"', 'preserveAspectRatio="xMidYMin slice"').replace('overflow="visible"', 'overflow="hidden"').replace(' style="', ' style="overflow:hidden;');
}

// videoCall: any character's head on a phone (default) or laptop. opts.who (character key), opts.device,
// opts.charOpts (passed to the character), opts.label (caller name, already translated).
function videoCall(opts = {}) {
  const who = opts.who ?? 'mama';
  const laptop = opts.device === 'laptop';
  const head = anyChar(who, { ...(opts.charOpts || {}), id: `${uid(opts, 'gvc')}-${who}` });
  if (laptop) {
    const W = 1200; const H = 760;
    const inner = `<path d="M${-W / 2 - 80} 0 L${W / 2 + 80} 0 L${W / 2 + 20} -60 L${-W / 2 - 20} -60 Z" fill="${C.greyLight}" ${ink(7)}/>`
      + `<rect x="${-W / 2}" y="${-H - 80}" width="${W}" height="${H + 20}" rx="30" fill="${C.ink}"/><rect x="${-W / 2 + 30}" y="${-H - 50}" width="${W - 60}" height="${H - 60}" rx="8" fill="#F3E6CF"/>`
      + headCrop(head, -W / 2 + 30, -H - 50, W - 60, H - 60)
      + `<rect x="${-W / 2 + 50}" y="-180" width="${W - 100}" height="60" rx="30" fill="${C.ink}" opacity=".75"/><circle cx="0" cy="-150" r="22" fill="${C.red}"/><path d="M-10 -150 l20 0" stroke="#FFF" stroke-width="6" stroke-linecap="round"/>${txt(-W / 2 + 180, -138, opts.label ?? '', 34, C.cream)}`;
    return prop('videoCall', 140, 90, inner, opts, '', 'g-prop--videoCall-laptop');
  }
  const W = 420; const H = 820;
  const inner = `<rect x="${-W / 2}" y="${-H}" width="${W}" height="${H}" rx="50" fill="${C.ink}"/><rect x="${-W / 2 + 22}" y="${-H + 50}" width="${W - 44}" height="${H - 100}" rx="14" fill="#F3E6CF"/>`
    + headCrop(head, -W / 2 + 22, -H + 50, W - 44, H - 100, 0.42)
    + `<rect x="-40" y="${-H + 18}" width="80" height="14" rx="7" fill="${C.greyDark}"/>`
    + `<circle cx="0" cy="-110" r="30" fill="${C.red}"/><path d="M-14 -110 l28 0" stroke="#FFF" stroke-width="8" stroke-linecap="round"/>${txt(0, -H + 100, opts.label ?? '', 30, C.ink)}`
    + `<g class="g-ring"><path d="M${-W / 2 - 40} ${-H * 0.7} q-26 60 0 120 M${W / 2 + 40} ${-H * 0.7} q26 60 0 120" fill="none" stroke="${C.mustard}" stroke-width="10" stroke-linecap="round"/></g>`;
  return prop('videoCall', 52, 84, inner, opts);
}

// cameraBehind: a phone on a tripod with a "behind the camera" cue (for Brie's lines; she is never shown).
function cameraBehind(opts = {}) {
  const inner = `<path d="M0 -900 L-260 0 M0 -900 L260 0 M0 -900 L0 0" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><path d="M0 -900 L-260 0 M0 -900 L260 0 M0 -900 L0 0" stroke="${C.steel}" stroke-width="10" stroke-linecap="round"/>`
    + `<rect x="-90" y="-960" width="180" height="70" rx="12" fill="${C.ink}"/><rect x="-170" y="-1240" width="340" height="250" rx="24" fill="${C.ink}"/><rect x="-150" y="-1222" width="300" height="214" rx="10" fill="#2B3340"/><circle cx="-110" cy="-1190" r="12" fill="${C.mustard}"/>`
    + `<g class="g-bubble"><path d="M140 -1560 Q140 -1660 240 -1660 L520 -1660 Q620 -1660 620 -1560 L620 -1460 Q620 -1380 520 -1380 L300 -1380 L230 -1300 L240 -1380 Q140 -1390 140 -1460 Z" fill="#FFF" ${ink(7)}/>${[300, 380, 460].map((x) => `<circle cx="${x}" cy="-1520" r="18" fill="${C.ink}"/>`).join('')}</g>`
    + `<path d="M-300 -1330 q60 -60 120 0 M-330 -1380 q90 -100 180 0" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  return prop('cameraBehind', 100, 170, inner, opts);
}

// diablito: the car in side view (board design). ~250 scene units long. opts.cable (default true), opts.lights.
function diablito(opts = {}) {
  const cable = opts.cable === false ? '' : `<path d="M50 196 C10 210 0 280 40 300 C90 320 60 340 -10 330 C-60 322 -80 300 -96 280" fill="none" stroke="${C.ink}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 196 C10 210 0 280 40 300 C90 320 60 340 -10 330 C-60 322 -80 300 -96 280" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(-96 280) rotate(-40) scale(1.2)" d="M0 0 L-16 -6 C-24 -22 -6 -36 0 -40 C6 -36 24 -22 16 -6 Z" fill="${C.red}" stroke="${C.ink}" stroke-width="3" stroke-linejoin="round"/>`;
  const wheel = (cx) => pivot('g-wheel', cx, 268, `<ellipse cx="${cx}" cy="268" rx="48" ry="48" fill="${C.ink}"/><ellipse cx="${cx}" cy="268" rx="21.6" ry="21.6" fill="${C.cream}" stroke="${C.ink}" stroke-width="3"/><circle cx="${cx}" cy="268" r="6.7" fill="${C.red}"/><path d="M${cx} 268 L${cx + 20} 268 M${cx} 268 L${cx - 10} 285.5 M${cx} 268 L${cx - 10} 250.5" stroke="${C.ink}" stroke-width="2"/>`);
  const body = `<ellipse cx="310" cy="316" rx="290" ry="12" fill="${C.ink}" opacity=".12"/>${cable}`
    + `<path d="M40 262 C28 204 60 172 120 162 C150 92 228 50 318 50 C420 50 482 100 512 162 C566 172 594 204 586 262 Z" fill="${C.cream}" ${ink(6)}/>`
    + `<path d="M168 162 C186 118 236 96 300 96 L302 162 Z" fill="#E3E7E6" ${ink(4)}/><path d="M322 162 L322 96 C384 96 432 118 460 162 Z" fill="#E3E7E6" ${ink(4)}/>`
    + `<g class="g-car-window">${opts.driver ? '' : ''}</g>`
    + `<path d="M196 150 L230 108 M214 154 L240 120 M350 150 L380 104" fill="none" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>`
    + `<path d="M134 138 C164 74 236 50 318 50 C416 50 470 92 494 140 C470 104 410 84 318 84 C230 84 168 102 134 138 Z" fill="${C.red}" ${ink(5)}/>`
    + pivot('g-antenna', 262, 62, horns(262, 62, 372, 62, 1.5, 8))
    + `<path d="M312 162 L312 248" ${ink(4)}/><path d="M290 186 L270 186" ${ink(6)}/><path d="M44 222 L586 222" ${ink(3)}/>${logoHead(406, 207, 36, C.red)}`
    + `<circle cx="565" cy="204" r="20" fill="${opts.lights ? '#FFF7D6' : '#FFF'}" ${ink(4)}/><circle cx="565" cy="204" r="9" fill="${C.cream}" stroke="${C.ink}" stroke-width="2"/><rect x="38" y="194" width="16" height="24" rx="4" fill="${C.red}" ${ink(3)}/>`
    + `<path d="M470 150 L496 136 L506 152 Z" fill="${C.cream}" ${ink(3)}/><path d="M110 264 A54 54 0 0 1 214 264 M408 264 A54 54 0 0 1 512 264" fill="#F4ECDD" ${ink(4)}/>`
    + wheel(162) + wheel(460)
    + `<path d="M556 250 L594 250 L590 270 L560 270 Z M30 250 L60 250 L58 270 L34 270 Z" fill="#FFF" ${ink(3)}/>`
    + `<rect x="470" y="232" width="70" height="22" rx="3" fill="#FFF" ${ink(2.5)}/>${txt(505, 249, 'TCD 001', 14, C.ink)}`
    + (opts.lights ? `<path d="M585 196 L760 160 L760 260 Z" fill="#FFF7D6" opacity=".5"/>` : '');
  // board space: x -110..600, y 30..318 -> scene: 0.46 per unit
  const s = 0.46;
  return svgRoot({ cls: 'g-prop g-prop--diablito', vb: [-170, -150, 340, 150], body: `<g transform="scale(${s}) translate(-313 -318)">${body}</g>`, label: opts.label })
    + (sizes.diablito = [340, 150], '');
}

function suitcase(opts = {}) {
  const purple = opts.color === 'purple';
  const col = purple ? C.purple : (opts.color ?? C.teal);
  const inner = `<path d="M-60 -720 L-60 -800 L60 -800 L60 -720" fill="none" stroke="${C.ink}" stroke-width="22" stroke-linecap="round"/><rect x="-260" y="-720" width="520" height="660" rx="50" fill="${col}" ${ink(8)}/>`
    + `<path d="M-160 -720 L-160 -60 M0 -720 L0 -60 M160 -720 L160 -60" stroke="${C.ink}" stroke-width="5" opacity=".3"/><rect x="-200" y="-500" width="140" height="90" rx="10" fill="${C.cream}" ${ink(4)}/>`
    + `<circle cx="-180" cy="-30" r="30" fill="${C.ink}"/><circle cx="180" cy="-30" r="30" fill="${C.ink}"/>`
    + (opts.bulging ? `<path d="M-250 -380 Q-330 -300 -250 -220 M250 -380 Q330 -300 250 -220" fill="${col}" ${ink(8)}/><path d="M-120 -730 q20 -40 40 0 q20 -40 40 0" fill="${C.green}" ${ink(5)}/>` : '');
  return prop('suitcase', 70, 82, inner, opts, '', purple ? 'g-prop--suitcase-purple' : '');
}
function luggageScale(opts = {}) {
  const kg = opts.kg ?? 23;
  const over = kg > 23;
  const inner = `<path d="M-500 0 L500 0 L480 -160 L-480 -160 Z" fill="${C.greyLight}" ${ink(8)}/><path d="M-460 -160 L460 -160 L440 -200 L-440 -200 Z" fill="${C.steel}" ${ink(6)}/>`
    + `<path d="M380 -200 L380 -900" stroke="${C.ink}" stroke-width="40"/><path d="M380 -200 L380 -900" stroke="${C.steel}" stroke-width="26"/><rect x="220" y="-1120" width="320" height="220" rx="20" fill="${C.ink}"/><rect x="246" y="-1094" width="268" height="168" rx="8" fill="#1E2738"/>`
    + `<g class="g-kg">${txt(380, -980, `${kg}`, 110, over ? C.mustard : '#8FE3A6')}</g>${txt(380, -934, 'kg', 36, C.cream, 700)}`;
  return prop('luggageScale', 104, 114, inner, opts);
}
function securityScanner(opts = {}) {
  const inner = `<path d="M-900 -60 L900 -60 L900 0 L-900 0 Z" fill="${C.greyDark}" ${ink(6)}/><path d="M-900 -360 L900 -360 L900 -60 L-900 -60 Z" fill="${C.greyLight}" ${ink(8)}/>`
    + `<path d="M-900 -360 L900 -360" stroke="${C.ink}" stroke-width="30"/>${[-800, -600, -400, -200, 0, 200, 400, 600, 800].map((x) => `<circle cx="${x}" cy="-360" r="10" fill="${C.steel}"/>`).join('')}`
    + `<path d="M-420 -360 L-420 -1100 Q-420 -1200 -320 -1200 L320 -1200 Q420 -1200 420 -1100 L420 -360 Z" fill="#D6DCE2" ${ink(9)}/><path d="M-300 -360 L-300 -1000 L300 -1000 L300 -360 Z" fill="#1E2738" ${ink(6)}/>`
    + `<g fill="${C.ink}" opacity=".7">${[-260, -200, -140, -80, -20, 40, 100, 160, 220].map((x) => `<rect x="${x}" y="-1000" width="40" height="${80 + (Math.abs(x) % 60)}"/>`).join('')}</g>`
    + `<rect x="-200" y="-1180" width="400" height="120" rx="12" fill="${C.ink}"/><circle class="g-led" cx="-120" cy="-1120" r="30" fill="${opts.state === 'ok' ? '#47C26B' : C.mustard}"/>${opts.state === 'ok' ? '' : `<path d="M-20 -1150 L60 -1090 M60 -1150 L-20 -1090" stroke="${C.mustard}" stroke-width="16" stroke-linecap="round"/>`}`;
  return prop('securityScanner', 182, 122, inner, opts, '', `g-prop--scanner-${opts.state ?? 'alert'}`);
}
function lectern(opts = {}) {
  const inner = `<path d="M-300 0 L300 0 L260 -60 L-260 -60 Z" fill="${C.woodDark}" ${ink(7)}/><path d="M-220 -60 L-260 -1080 L260 -1080 L220 -60 Z" fill="${C.wood}" ${ink(8)}/><path d="M-160 -200 L-180 -900 L180 -900 L160 -200 Z" fill="none" stroke="${C.woodDark}" stroke-width="10"/>`
    + `<path d="M-340 -1080 L340 -1080 L300 -1200 L-300 -1200 Z" fill="${C.woodDark}" ${ink(7)}/><path d="M120 -1200 L200 -1360" stroke="${C.ink}" stroke-width="12"/><ellipse cx="210" cy="-1380" rx="26" ry="40" fill="${C.ink}"/>` + logoHead(0, -600, 140, C.cream);
  return prop('lectern', 70, 142, inner, opts);
}
function projector(opts = {}) {
  const on = opts.on !== false;
  const inner = (on ? `<path class="g-beam" d="M-60 -150 L-1400 -1800 L-1400 600 Z" fill="#FFF7D6" opacity=".25"/>` : '')
    + `<rect x="-220" y="-260" width="440" height="200" rx="30" fill="${C.greyLight}" ${ink(8)}/><circle cx="-160" cy="-160" r="66" fill="${C.ink}"/><circle cx="-160" cy="-160" r="40" fill="${on ? '#FFF7D6' : '#2B3340'}"/>`
    + `<path d="M0 -260 L0 -560" stroke="${C.ink}" stroke-width="20"/><path d="M60 -120 l100 0" stroke="${C.ink}" stroke-width="8"/>${opts.glitchy ? `<path d="M-260 -320 l40 30 l-30 20 l40 30" fill="none" stroke="${C.mustard}" stroke-width="12"/>` : ''}`;
  return prop('projector', 50, 56, inner, opts);
}
function ringLight(opts = {}) {
  const inner = `<path d="M0 -1500 L-260 0 M0 -1500 L260 0 M0 -1500 L0 0" stroke="${C.ink}" stroke-width="18" stroke-linecap="round"/><path d="M0 -1500 L0 -1640" stroke="${C.ink}" stroke-width="18"/>`
    + `<circle cx="0" cy="-1820" r="200" fill="none" stroke="${C.ink}" stroke-width="64"/><circle class="g-glow" cx="0" cy="-1820" r="200" fill="none" stroke="#FFF7D6" stroke-width="44"/><circle cx="0" cy="-1820" r="300" fill="#FFF7D6" opacity=".18"/>`
    + `<rect x="-50" y="-1880" width="100" height="170" rx="16" fill="${C.ink}"/>`;
  return prop('ringLight', 66, 205, inner, opts);
}
function clothesRail(opts = {}) {
  const cols = opts.colors ?? ['#E7D8BE', C.teal, '#D8C3A0', C.navy, C.mustard, '#DDEBF4', C.red, '#B98A57'];
  const hang = cols.map((c, i) => {
    const x = -640 + i * 180;
    return `<path d="M${x} -1560 q0 -40 30 -40" fill="none" stroke="${C.ink}" stroke-width="6"/><path d="M${x - 70} -1500 L${x} -1560 L${x + 70} -1500 L${x + 80} -1000 L${x - 80} -1000 Z" fill="${c}" ${ink(6)}/>`;
  }).join('');
  const inner = `<path d="M-800 -1600 L800 -1600 M-760 -1600 L-760 -40 M760 -1600 L760 -40 M-860 -40 L-660 -40 M660 -40 L860 -40" stroke="${C.ink}" stroke-width="26" stroke-linecap="round"/><path d="M-800 -1600 L800 -1600" stroke="${C.steel}" stroke-width="12"/>${hang}<circle cx="-760" cy="-20" r="20" fill="${C.ink}"/><circle cx="760" cy="-20" r="20" fill="${C.ink}"/>`;
  return prop('clothesRail', 176, 166, inner, opts);
}
function mirror(opts = {}) {
  const inner = `<path d="M-300 0 L-240 -1700 Q0 -1880 240 -1700 L300 0 Z" fill="${C.wood}" ${ink(8)}/><path d="M-250 -60 L-200 -1660 Q0 -1810 200 -1660 L250 -60 Z" fill="#DDEEF2"/><path d="M-180 -1500 L-60 -1600 L-200 -900 Z" fill="#FFF" opacity=".5"/>`;
  return prop('mirror', 64, 188, inner, opts);
}
function kahkBox(opts = {}) {
  const inner = `<rect x="-200" y="-160" width="400" height="160" rx="16" fill="${C.cream}" ${ink(6)}/><path d="M-200 -110 L200 -110" stroke="${C.mustard}" stroke-width="16"/>`
    + (opts.open ? [-130, -40, 50, 140].map((x) => `<circle cx="${x}" cy="-190" r="40" fill="#F1E4C8" ${ink(5)}/><path d="M${x - 20} -200 l40 0 M${x} -220 l0 40" stroke="${C.ink}" stroke-width="4" opacity=".4"/>`).join('') + `<g fill="#FFF" opacity=".9">${[-130, -40, 50, 140].map((x) => `<circle cx="${x + 10}" cy="-205" r="5"/><circle cx="${x - 14}" cy="-180" r="4"/>`).join('')}</g>` : `<path d="M-200 -160 L200 -160 L180 -200 L-180 -200 Z" fill="${C.cream}" ${ink(6)}/>`);
  return prop('kahkBox', 42, 24, inner, opts);
}
function tablet(opts = {}) {
  const inner = `<rect x="-150" y="-420" width="300" height="420" rx="26" fill="${C.ink}"/><rect x="-128" y="-398" width="256" height="376" rx="10" fill="#F3F7F4"/><g transform="translate(0 -210)"><rect x="-90" y="-90" width="180" height="180" fill="#FFF" ${ink(4)}/>${[[-70, -70], [30, -70], [-70, 30]].map(([x, y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="${C.ink}"/>`).join('')}${[[-10, -10], [20, 10], [-20, 50], [50, 50], [10, -60]].map(([x, y]) => `<rect x="${x}" y="${y}" width="16" height="16" fill="${C.ink}"/>`).join('')}</g>`;
  return prop('tablet', 32, 44, inner, opts);
}
function evCharger(opts = {}) {
  const busy = !!opts.busy;
  const inner = `<path d="M-160 0 L160 0 L140 -40 L-140 -40 Z" fill="${C.greyDark}" ${ink(6)}/><path d="M-120 -40 L-120 -1400 Q-120 -1480 -40 -1480 L40 -1480 Q120 -1480 120 -1400 L120 -40 Z" fill="${C.teal}" ${ink(8)}/>`
    + `<rect x="-80" y="-1380" width="160" height="200" rx="12" fill="#1E2738"/><path d="M-20 -1340 l-24 60 l40 0 l-24 60" fill="none" stroke="#8FE3A6" stroke-width="12" stroke-linejoin="round"/>`
    + `<path d="M120 -900 C260 -900 300 -600 200 -400" fill="none" stroke="${C.ink}" stroke-width="22"/><rect x="170" y="-420" width="60" height="90" rx="10" fill="${C.ink}"/>`
    + (busy ? `<circle class="g-led" cx="0" cy="-1100" r="30" fill="${C.mustard}"/>` : `<circle class="g-led" cx="0" cy="-1100" r="30" fill="#8FE3A6"/>`);
  return prop('evCharger', 50, 150, inner, opts);
}
function goat(opts = {}) {
  const inner = pivot('g-leg-l', -120, -300, `<path d="M-120 -300 L-130 -20 M-60 -300 L-70 -20" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/>`)
    + pivot('g-leg-r', 160, -300, `<path d="M160 -300 L170 -20 M100 -300 L110 -20" stroke="${C.ink}" stroke-width="30" stroke-linecap="round"/>`)
    + `<path d="M-220 -300 C-240 -460 -120 -520 40 -510 C200 -500 260 -420 230 -300 C200 -250 -180 -240 -220 -300 Z" fill="#EFE8DC" ${ink(8)}/><path d="M-220 -390 q-40 -30 -60 -10" fill="none" ${ink(10)}/>`
    + pivot('g-head', 230, -460, `<path d="M200 -480 C200 -600 300 -640 360 -580 C400 -540 380 -460 330 -440 C290 -420 230 -430 200 -480 Z" fill="#EFE8DC" ${ink(8)}/><path d="M260 -600 C240 -680 290 -720 320 -700 M300 -610 C300 -690 350 -710 370 -680" fill="none" stroke="#8A7A66" stroke-width="16" stroke-linecap="round"/><path d="M240 -560 L180 -580 L230 -530 Z" fill="#EFE8DC" ${ink(6)}/><circle cx="320" cy="-540" r="12" fill="${C.ink}"/><path d="M300 -540 l40 0" stroke="${C.ink}" stroke-width="6"/><path d="M340 -440 q10 60 -10 90" fill="none" stroke="#8A7A66" stroke-width="16" stroke-linecap="round"/>${opts.cap ? `<g transform="translate(300 -640) rotate(-15)"><path d="M-60 0 C-60 -70 60 -70 60 0 Z" fill="${C.red}" ${ink(5)}/><path d="M0 0 L100 6" stroke="${C.ink}" stroke-width="16" stroke-linecap="round"/>${horns(-24, -46, 24, -46, 0.9, 12)}</g>` : ''}`);
  return prop('goat', 72, 74, inner, opts);
}
function cafeTable(opts = {}) {
  const inner = `<ellipse cx="0" cy="-740" rx="320" ry="50" fill="#FFF" ${ink(7)}/><path d="M0 -700 L0 -40" stroke="${C.ink}" stroke-width="30"/><path d="M-200 0 L0 -60 L200 0" fill="none" stroke="${C.ink}" stroke-width="24" stroke-linecap="round"/>`
    + `<g transform="translate(-100 -770)"><path d="M-40 -70 L40 -70 L34 0 L-34 0 Z" fill="#FFF" ${ink(5)}/><path d="M40 -56 q30 0 30 24 q0 24 -32 24" fill="none" ${ink(5)}/><ellipse cx="0" cy="-70" rx="40" ry="8" fill="#6B4A36"/></g>`
    + (opts.menu ? `<g transform="translate(140 -800)"><path d="M-60 0 L60 0 L40 -140 L-40 -140 Z" fill="${C.ink}"/>${txt(0, -60, opts.menu, 30, C.cream)}</g>` : '');
  return prop('cafeTable', 66, 82, inner, opts);
}
function examDesk(opts = {}) {
  const inner = `<path d="M-400 -720 L400 -720 L400 -680 L-400 -680 Z" fill="${C.wood}" ${ink(7)}/><path d="M-360 -680 L-360 0 M360 -680 L360 0" stroke="${C.steel}" stroke-width="26"/>`
    + `<g transform="translate(0 -730) rotate(-4)"><rect x="-140" y="-10" width="280" height="10" fill="#FFF" ${ink(4)}/></g><path d="M80 -740 l120 -20" stroke="${C.mustard}" stroke-width="12" stroke-linecap="round"/>`;
  return prop('examDesk', 82, 74, inner, opts);
}
function balloonK(opts = {}) {
  const deflated = !!opts.deflated;
  const inner = `<path d="M0 0 C-40 -200 40 -400 0 -${deflated ? 300 : 700}" fill="none" stroke="${C.ink}" stroke-width="6"/>`
    + (deflated
      ? `<path d="M-120 -300 C-160 -400 -40 -440 0 -380 C60 -440 160 -400 100 -300 C60 -260 -60 -250 -120 -300 Z" fill="${C.mustard}" ${ink(7)}/>`
      : `<path d="M-180 -1500 L-60 -1500 L-60 -1180 L80 -1500 L220 -1500 L60 -1120 L230 -720 L90 -720 L-60 -1060 L-60 -720 L-180 -720 Z" fill="${C.mustard}" ${ink(9)}/><path d="M-150 -1470 L-150 -900" stroke="#FFF3C4" stroke-width="14" stroke-linecap="round"/>`);
  return prop('balloonK', 50, deflated ? 46 : 152, inner, opts);
}
function stageScreen(opts = {}) {
  const word = opts.text ?? '';
  const inner = `<rect x="-1400" y="-1700" width="2800" height="1500" rx="30" fill="${C.ink}"/><rect x="-1340" y="-1640" width="2680" height="1380" rx="12" fill="${opts.safe ? '#2B3340' : '#1E2D4D'}"/>`
    + (opts.safe ? `<path d="M-200 -1100 l200 -200 l200 200 l-200 200 Z" fill="none" stroke="${C.mustard}" stroke-width="30"/>${txt(0, -760, word, 140, C.mustard)}` : `<path d="M-1100 -500 L-700 -800 L-300 -700 L100 -1100 L500 -1000 L1000 -1400" fill="none" stroke="#8FE3A6" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/>${txt(0, -1450, word, 120, C.cream)}`)
    + `<path d="M-600 -200 L-600 0 M600 -200 L600 0" stroke="${C.ink}" stroke-width="40"/>`;
  return prop('stageScreen', 284, 172, inner, opts);
}

export const props2 = { videoCall, cameraBehind, diablito, suitcase, luggageScale, securityScanner, lectern, projector, ringLight, clothesRail, mirror, kahkBox, tablet, evCharger, goat, cafeTable, examDesk, balloonK, stageScreen };
Object.entries(props2).forEach(([k, f]) => { if (k !== 'videoCall') f({ id: 'size-probe' }); });
sizes.videoCall = [52, 84];
export const PROP2_SIZES = sizes;
