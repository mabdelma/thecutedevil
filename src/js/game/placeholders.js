// The Cute Devil game: PLACEHOLDER art with the exact keys, classes and anchoring of the ART contract
// (BRIEF.md, "Contract"). Owner: game. ART's real files live in ./art/ and replace this module through
// one line in ./assets.js. Nothing here is final art: simple flat shapes so the game is playable now.
//
// Every character: (opts) => '<svg class="g-char g-char--<key> g-ph" viewBox=…>' with feet at the bottom
// centre, 1 unit ≈ 1 cm. Parts: .g-head .g-eyes .g-body .g-arm-l .g-arm-r .g-leg-l .g-leg-r .g-mouth (.g-tail).
// Every prop: (opts) => '<svg class="g-prop g-prop--<key> g-ph" …>', bottom-centre anchored.
import { logoMark } from '../logo.js';
import { icons } from './engine/icons.js';

const C = {
  red: '#E11D48', redD: '#9F1239', cream: '#FFF4E6', creamD: '#EAD9C2', navy: '#06122B', navy2: '#1E2C4F',
  jeans: '#2B3A5E', skin: '#E2B08A', skinD: '#C98F68', hair: '#1D1E24', purple: '#7E22CE', purpleD: '#4C1D95',
  grey: '#9AA0AE', greyD: '#5B6273', cyan: '#7DE3F4', blonde: '#F4D27A', wood: '#B98A5E', woodD: '#8A6240',
  green: '#3F8F5A', greenD: '#2C6B42', sea: '#8CC7D9', ink: '#20232C', white: '#FFFFFF',
};
const svg = (cls, vb, body, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" class="${cls} g-ph" viewBox="${vb}" aria-hidden="true" focusable="false" overflow="visible"${extra}>${body}</svg>`;

/* ------------------------------------------------------------------ the hero's face: the brand logo (FROZEN) */
// The face group of logoMark without the red shadow (the horns belong to the shadow, not the face).
const FACE = (() => {
  const inner = logoMark.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return inner.replace(/<g id="d04-shadow"[\s\S]*?<\/g>\s*/, '').replace(/\sid="d04-mark"/, '');
})();
// crop of the 512 logo box around the face (x 60..322, y 110..490)
const face = (x, y, w) => `<svg x="${x}" y="${y}" width="${w}" height="${(w * 380) / 262}" viewBox="60 104 262 386" overflow="visible">${FACE}</svg>`;

/* ------------------------------------------------------------------ characters */
function devil(opts = {}) {
  const sockL = C.red; const sockR = C.cream;
  return svg('g-char g-char--devil', '0 -14 80 200', `
<g class="g-leg-l"><rect x="27" y="118" width="12" height="52" rx="5" fill="${C.jeans}"/><rect x="27" y="166" width="12" height="9" fill="${sockL}"/><path d="M24 175h18a4 4 0 0 1 4 4v3H22v-3a2 2 0 0 1 2-4z" fill="${C.cream}" stroke="${C.navy}" stroke-width="1.4"/></g>
<g class="g-leg-r"><rect x="41" y="118" width="12" height="52" rx="5" fill="${C.jeans}"/><rect x="41" y="166" width="12" height="9" fill="${sockR}" stroke="${C.creamD}" stroke-width=".8"/><path d="M38 175h18a4 4 0 0 1 4 4v3H36v-3a2 2 0 0 1 2-4z" fill="${C.cream}" stroke="${C.navy}" stroke-width="1.4"/></g>
<g class="g-arm-l"><rect x="13" y="70" width="12" height="44" rx="6" fill="${C.redD}"/><circle cx="19" cy="116" r="5.5" fill="${C.skin}"/></g>
<g class="g-body">
  <path d="M24 66 Q40 58 56 66 L60 124 Q40 130 20 124 Z" fill="${C.red}"/>
  <path d="M33 64 L40 80 L47 64 Z" fill="${C.cream}"/>
  <path d="M27 104h26v10H27z" fill="${C.redD}" opacity=".55"/>
  <path d="M25 66 Q22 58 30 54 M55 66 Q58 58 50 54" stroke="${C.redD}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M28 55 25 46 33 53 M52 55l3-9-8 7" fill="${C.red}" stroke="${C.redD}" stroke-width="1.6" stroke-linejoin="round"/>
  <rect class="g-ph-pb" x="44" y="106" width="9" height="6" rx="1.5" fill="${C.navy}"/>
</g>
<g class="g-ph-hood" opacity="0"><path d="M14 30 Q40 -6 66 30 L64 62 Q40 70 16 62 Z" fill="${C.red}"/><path d="M22 6 16-10 30 2 M58 6l6-16-14 12" fill="${C.red}" stroke="${C.redD}" stroke-width="1.6"/></g>
<g class="g-head">
  ${face(13, -6, 54)}
  <g class="g-eyes"><ellipse class="g-ph-lid" cx="31.6" cy="31.4" rx="4.2" ry="3.6" fill="${C.skin}"/><ellipse class="g-ph-lid" cx="48.6" cy="31.4" rx="4.2" ry="3.6" fill="${C.skin}"/></g>
  <g class="g-mouth">
    <ellipse class="g-ph-m g-ph-m--panic" cx="40" cy="55.2" rx="4" ry="4.6" fill="${C.redD}" stroke="${C.ink}" stroke-width="1"/>
    <path class="g-ph-m g-ph-m--sad" d="M34 57.5 Q40 52.5 46 57.5" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="g-ph-m g-ph-m--nervous" d="M34 55.5 l2-1.5 2 1.5 2-1.5 2 1.5 2-1.5 2 1.5" fill="none" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round"/>
  </g>
  <path class="g-ph-brow" d="M26 23 l9 2.5 M54 23 l-9 2.5" stroke="${C.ink}" stroke-width="2.2" stroke-linecap="round"/>
  <path class="g-ph-sweat" d="M64 18 q4 6 0 9 q-4-3 0-9z" fill="${C.sea}" stroke="${C.navy}" stroke-width=".8"/>
  <g class="g-ph-blush" fill="${C.red}" opacity=".35"><ellipse cx="25" cy="42" rx="4" ry="2"/><ellipse cx="55" cy="42" rx="4" ry="2"/></g>
</g>
<g class="g-arm-r"><rect x="55" y="70" width="12" height="44" rx="6" fill="${C.red}"/><circle cx="61" cy="116" r="5.5" fill="${C.skin}"/>
  <g class="g-ph-hold"><rect x="57" y="112" width="8" height="15" rx="2.5" fill="${C.red}" stroke="${C.redD}"/><rect x="59" y="109" width="4" height="4" fill="${C.navy}"/></g></g>`);
}

function shadow() {
  return svg('g-char g-char--shadow', '0 -14 80 200', `
<g fill="${C.red}">
  <g class="g-leg-l"><rect x="27" y="118" width="12" height="64" rx="5"/></g>
  <g class="g-leg-r"><rect x="41" y="118" width="12" height="64" rx="5"/></g>
  <g class="g-arm-l"><rect x="13" y="70" width="12" height="50" rx="6"/></g>
  <g class="g-body"><path d="M24 64 Q40 56 56 64 L60 124 Q40 130 20 124 Z"/></g>
  <g class="g-arm-r"><rect x="55" y="70" width="12" height="50" rx="6"/></g>
  <g class="g-head">
    <path d="M17 18 Q16 -12 40 -12 Q64 -12 63 18 L62 40 Q60 62 40 64 Q20 62 18 40 Z"/>
    <path d="M22 0 Q8 -14 16 -26 Q18 -12 30 -8 Z M58 0 Q72 -14 64 -26 Q62 -12 50 -8 Z"/>
    <g class="g-eyes" fill="${C.cream}"><path d="M25 22 Q31 17 37 22 Q31 24 25 22Z"/><path d="M43 22 Q49 17 55 22 Q49 24 43 22Z"/></g>
    <path class="g-mouth" d="M33 44 Q40 48 47 44" stroke="${C.redD}" stroke-width="1.6" fill="none" opacity=".0"/>
  </g>
</g>`);
}

function fitna() {
  return svg('g-char g-char--fitna', '0 0 80 56', `
<path class="g-tail" d="M14 40 Q-2 30 4 10 Q8 4 10 10 Q6 28 20 36 Z" fill="${C.ink}"/>
<g class="g-body"><ellipse cx="36" cy="38" rx="24" ry="13" fill="${C.ink}"/></g>
<g class="g-leg-l"><rect x="20" y="42" width="7" height="14" rx="3" fill="${C.ink}"/></g>
<g class="g-leg-r"><rect x="44" y="42" width="7" height="14" rx="3" fill="${C.ink}"/></g>
<g class="g-head">
  <circle cx="60" cy="24" r="13" fill="${C.ink}"/>
  <path d="M50 16 49 2 58 12Z M70 16l1-14-9 10Z" fill="${C.ink}"/>
  <g class="g-eyes" fill="#C6E86A"><ellipse cx="55" cy="23" rx="3" ry="3.4"/><ellipse cx="66" cy="23" rx="3" ry="3.4"/></g>
  <g fill="${C.ink}"><rect x="54.3" y="20.5" width="1.4" height="5" rx=".7"/><rect x="65.3" y="20.5" width="1.4" height="5" rx=".7"/></g>
  <path class="g-mouth" d="M58 30 q2 2 4 0" stroke="${C.grey}" stroke-width="1" fill="none"/>
</g>`);
}

function person({ w = 70, h = 170, skin = C.skin, hair = C.hair, top = C.navy2, bottom = C.ink, shoe = C.ink, hairStyle = 'short', extra = '', headExtra = '', coat = false, glasses = false, sunglasses = false, brow = false }) {
  const cx = w / 2; const headR = h * 0.075; const headY = headR + 4; const neck = headY + headR;
  const hip = h * 0.58; const shoulder = neck + 4;
  const hairPath = {
    short: `<path d="M${cx - headR} ${headY} Q${cx} ${headY - headR * 1.6} ${cx + headR} ${headY} Q${cx + headR * 0.6} ${headY - headR * 0.6} ${cx - headR} ${headY}Z" fill="${hair}"/>`,
    bun: `<circle cx="${cx}" cy="${headY - headR * 1.05}" r="${headR * 0.55}" fill="${hair}"/><path d="M${cx - headR} ${headY + 2} Q${cx} ${headY - headR * 1.5} ${cx + headR} ${headY + 2} Q${cx} ${headY - headR * 0.5} ${cx - headR} ${headY + 2}Z" fill="${hair}"/>`,
    long: `<path d="M${cx - headR * 1.15} ${headY + headR * 2.2} Q${cx - headR * 1.4} ${headY - headR * 1.3} ${cx} ${headY - headR * 1.2} Q${cx + headR * 1.4} ${headY - headR * 1.3} ${cx + headR * 1.15} ${headY + headR * 2.2} L${cx + headR * 0.8} ${headY} Q${cx} ${headY - headR * 0.4} ${cx - headR * 0.8} ${headY}Z" fill="${hair}"/>`,
    cap: `<path d="M${cx - headR} ${headY - 1} Q${cx} ${headY - headR * 1.7} ${cx + headR} ${headY - 1}Z" fill="${top}"/><rect x="${cx - headR}" y="${headY - 3}" width="${headR * 2.4}" height="3" fill="${top}"/>`,
  }[hairStyle] || '';
  const legLen = h - hip - 6;
  const coatPath = coat ? `<path d="M${cx - w * 0.24} ${shoulder} L${cx + w * 0.24} ${shoulder} L${cx + w * 0.32} ${h - 22} L${cx - w * 0.32} ${h - 22}Z" fill="${top}"/>` : `<path d="M${cx - w * 0.22} ${shoulder} L${cx + w * 0.22} ${shoulder} L${cx + w * 0.2} ${hip + 4} L${cx - w * 0.2} ${hip + 4}Z" fill="${top}"/>`;
  return `
<g class="g-leg-l"><rect x="${cx - 9}" y="${hip}" width="8" height="${legLen}" rx="3.5" fill="${bottom}"/><rect x="${cx - 12}" y="${h - 6}" width="12" height="6" rx="2.5" fill="${shoe}"/></g>
<g class="g-leg-r"><rect x="${cx + 1}" y="${hip}" width="8" height="${legLen}" rx="3.5" fill="${bottom}"/><rect x="${cx}" y="${h - 6}" width="12" height="6" rx="2.5" fill="${shoe}"/></g>
<g class="g-arm-l"><rect x="${cx - w * 0.22 - 7}" y="${shoulder + 2}" width="8" height="${h * 0.3}" rx="4" fill="${top}" filter="brightness(.85)"/><circle cx="${cx - w * 0.22 - 3}" cy="${shoulder + h * 0.3 + 3}" r="3.6" fill="${skin}"/></g>
<g class="g-body">${coatPath}${extra}</g>
<g class="g-head">
  <rect x="${cx - 3}" y="${neck - 2}" width="6" height="7" fill="${skin}"/>
  <ellipse cx="${cx}" cy="${headY}" rx="${headR}" ry="${headR * 1.12}" fill="${skin}"/>
  ${hairPath}
  <g class="g-eyes" fill="${C.ink}"><circle cx="${cx - headR * 0.38}" cy="${headY}" r="1.4"/><circle cx="${cx + headR * 0.38}" cy="${headY}" r="1.4"/></g>
  ${brow ? `<path class="g-brow" d="M${cx + headR * 0.12} ${headY - headR * 0.42} q${headR * 0.3} -${headR * 0.25} ${headR * 0.6} 0" stroke="${C.ink}" stroke-width="1.5" fill="none" stroke-linecap="round"/><path class="g-brow g-brow--l" d="M${cx - headR * 0.72} ${headY - headR * 0.4} h${headR * 0.55}" stroke="${C.ink}" stroke-width="1.5" stroke-linecap="round"/>` : ''}
  ${glasses ? `<g fill="none" stroke="${C.ink}" stroke-width="1"><circle cx="${cx - headR * 0.38}" cy="${headY}" r="3"/><circle cx="${cx + headR * 0.38}" cy="${headY}" r="3"/></g>` : ''}
  ${sunglasses ? `<path d="M${cx - headR * 0.95} ${headY - 3} h${headR * 1.9} v3 q-1 5 -${headR * 0.85} 4 q-1-3 -${headR * 0.1} -3 q-1 4 -${headR * 0.85} 3 q-${headR * 0.1}-4-.2-7z" fill="${C.ink}"/>` : ''}
  <path class="g-mouth" d="M${cx - 2.5} ${headY + headR * 0.55} q2.5 1.6 5 0" stroke="${C.skinD}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  ${headExtra}
</g>
<g class="g-arm-r"><rect x="${cx + w * 0.22 - 1}" y="${shoulder + 2}" width="8" height="${h * 0.3}" rx="4" fill="${top}"/><circle cx="${cx + w * 0.22 + 3}" cy="${shoulder + h * 0.3 + 3}" r="3.6" fill="${skin}"/></g>`;
}

const clerk = () => svg('g-char g-char--clerk', '0 0 70 172', person({ h: 172, top: C.navy2, hairStyle: 'cap', brow: true, extra: `<rect x="27" y="40" width="6" height="4" fill="${C.blonde}"/>` }));
const lucia = () => svg('g-char g-char--lucia', '0 0 70 166', person({ h: 166, skin: '#D8A37C', hair: '#3B2A20', top: '#2F4858', hairStyle: 'bun', brow: true, extra: `<path d="M26 44h18l2 36H24z" fill="${C.cream}"/>` }));
const ex = () => svg('g-char g-char--ex', '0 0 70 178', person({ h: 178, skin: '#2A1F33', hair: '#120C18', top: C.purple, bottom: '#2A1F33', hairStyle: 'long', coat: true, sunglasses: true, extra: `<path d="M35 28v120" stroke="${C.purpleD}" stroke-width="1.5"/>` }));
const stranger = () => svg('g-char g-char--stranger', '0 0 70 160', person({ h: 160, skin: '#E6B994', hair: '#CFCFD6', top: C.purple, bottom: '#4A3B5C', hairStyle: 'bun', coat: true, glasses: true,
  extra: `<g class="g-ph-knit"><path d="M22 70 L44 58 M26 76 L48 62" stroke="${C.grey}" stroke-width="1.6" stroke-linecap="round"/><path d="M30 66 q6 10 14 4 q2 8-8 10 q-8 0-6-14z" fill="${C.red}"/></g>` }));
const glitch = () => svg('g-char g-char--glitch', '0 0 70 150', `<g opacity=".88">${person({ w: 70, h: 150, skin: '#CFF6FC', hair: C.blonde, top: C.cyan, bottom: C.cyan, shoe: C.cyan, hairStyle: 'long', brow: true, coat: true })}</g>
<g stroke="${C.cyan}" stroke-width=".8" opacity=".5"><path d="M8 40h54M8 70h54M8 100h54M8 130h54"/></g>`);
const CROWD = [
  { h: 118, top: '#F59E0B', bottom: '#1E3A8A', hair: '#3B2A20', hairStyle: 'short' },
  { h: 168, top: '#14B8A6', bottom: C.ink, hair: '#6B4F3A', hairStyle: 'long', skin: '#C98F68' },
  { h: 176, top: '#64748B', bottom: '#334155', hair: C.hair, hairStyle: 'short', skin: '#8D5B3E' },
  { h: 162, top: '#F472B6', bottom: '#3F3F46', hair: '#A16207', hairStyle: 'bun', skin: '#EBC3A0' },
  { h: 172, top: '#84CC16', bottom: '#1F2937', hair: '#D4D4D8', hairStyle: 'short', skin: '#D9A27A', glasses: true },
];
const crowd = (opts = {}) => {
  const v = CROWD[(Number(opts.variant) || 0) % CROWD.length];
  return svg('g-char g-char--crowd', `0 0 70 ${v.h}`, person({ ...v }), ` data-variant="${opts.variant || 0}"`);
};

export const characters = { devil, shadow, fitna, glitch, clerk, lucia, ex, stranger, crowd };

/* ------------------------------------------------------------------ props */
const P = (key, vb, body, extra = '') => svg(`g-prop g-prop--${key}`, vb, body, extra);
const PERFUME = { secret: C.red, sweet: '#F9A8D4', midnight: C.navy2, alibi: C.creamD };

export const props = {
  ticketMachine: () => P('ticketMachine', '0 0 56 132', `<rect x="6" y="10" width="44" height="122" rx="6" fill="${C.greyD}"/><rect x="12" y="18" width="32" height="22" rx="3" fill="${C.sea}"/><circle class="g-ph-btn" cx="28" cy="58" r="7" fill="${C.red}"/><rect x="16" y="76" width="24" height="5" rx="2" fill="${C.ink}"/><path d="M50 52 q10-4 10 8 v24" stroke="${C.grey}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="60" cy="86" r="4" fill="${C.red}"/>`),
  ticketStrip: (o = {}) => P('ticketStrip', '0 0 120 60', `<path d="M4 56 q14-30 30-8 t30-6 t30-10 t22-20" stroke="${C.cream}" stroke-width="14" fill="none" stroke-linejoin="round"/><path d="M4 56 q14-30 30-8 t30-6 t30-10 t22-20" stroke="${C.greyD}" stroke-width="14" fill="none" stroke-dasharray="1 9" opacity=".5"/><rect x="96" y="-2" width="22" height="16" rx="2" fill="${C.cream}" stroke="${C.ink}"/><text x="107" y="10" font-size="10" font-weight="800" text-anchor="middle" fill="${C.ink}" font-family="sans-serif">${o.last || ''}</text>`),
  queueScreen: (o = {}) => P('queueScreen', '0 0 110 70', `<rect x="2" y="2" width="106" height="62" rx="5" fill="${C.ink}"/><rect x="8" y="8" width="94" height="50" rx="3" fill="#10213F"/><text x="55" y="48" font-size="38" font-weight="800" text-anchor="middle" fill="${C.red}" font-family="ui-monospace,monospace">${o.number != null ? o.number : ''}</text><rect x="50" y="64" width="10" height="6" fill="${C.greyD}"/>`),
  vendingMachine: () => P('vendingMachine', '0 0 92 192', `<rect x="2" y="2" width="88" height="186" rx="6" fill="#2F4858"/><rect x="10" y="12" width="54" height="120" rx="3" fill="#BFE3EC"/>${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${15 + c * 17}" y="${20 + r * 28}" width="12" height="18" rx="2" fill="${['#F59E0B', C.red, '#22C55E', '#3B82F6'][(r + c) % 4]}"/>`).join('')).join('')}<rect x="70" y="40" width="12" height="20" rx="2" fill="${C.ink}"/><rect x="12" y="142" width="50" height="22" rx="3" fill="${C.ink}"/><rect x="0" y="186" width="92" height="6" fill="${C.ink}"/>`),
  photoBooth: () => P('photoBooth', '0 0 112 204', `<rect x="2" y="2" width="108" height="200" rx="6" fill="${C.creamD}"/><rect x="8" y="22" width="60" height="176" fill="${C.red}" class="g-ph-curtain"/><path d="M8 22v176M20 22v176M32 22v176M44 22v176M56 22v176" stroke="${C.redD}" stroke-width="2"/><rect x="74" y="30" width="30" height="24" rx="3" fill="${C.ink}"/><circle cx="89" cy="42" r="7" fill="${C.sea}"/><rect x="76" y="120" width="26" height="4" fill="${C.ink}"/><rect x="2" y="2" width="108" height="16" fill="${C.navy}"/>`),
  chair: () => P('chair', '0 0 52 82', `<rect x="6" y="6" width="40" height="34" rx="5" fill="#3B82F6"/><rect x="4" y="40" width="44" height="9" rx="3" fill="#2563EB"/><path d="M10 49v33M42 49v33" stroke="${C.ink}" stroke-width="3"/>`),
  chairRow: () => P('chairRow', '0 0 232 82', `${[0, 1, 2, 3].map((i) => `<rect x="${6 + i * 56}" y="6" width="48" height="34" rx="5" fill="#3B82F6"/><rect x="${4 + i * 56}" y="40" width="52" height="9" rx="3" fill="#2563EB"/>`).join('')}<path d="M14 49v33M218 49v33M116 49v33" stroke="${C.ink}" stroke-width="3"/><rect x="4" y="49" width="224" height="4" fill="${C.ink}"/>`),
  counter: () => P('counter', '0 0 230 116', `<rect x="0" y="34" width="230" height="82" rx="4" fill="${C.creamD}"/><rect x="0" y="28" width="230" height="10" rx="3" fill="${C.wood}"/><rect x="10" y="48" width="210" height="4" fill="${C.wood}" opacity=".5"/><rect x="140" y="12" width="20" height="16" rx="2" fill="${C.ink}"/><rect x="146" y="4" width="8" height="10" rx="2" fill="${C.woodD}"/><rect x="60" y="20" width="40" height="8" fill="${C.cream}" stroke="${C.grey}"/><rect x="-6" y="-60" width="10" height="94" fill="${C.sea}" opacity=".35"/>`),
  stamp: () => P('stamp', '0 0 24 30', `<rect x="2" y="20" width="20" height="10" rx="2" fill="${C.ink}"/><rect x="8" y="2" width="8" height="18" rx="3" fill="${C.woodD}"/>`),
  folder: () => P('folder', '0 0 44 34', `<rect x="2" y="6" width="40" height="28" rx="3" fill="${C.navy2}"/><rect x="6" y="2" width="8" height="8" fill="${C.red}"/><rect x="16" y="2" width="8" height="8" fill="#F59E0B"/><rect x="26" y="2" width="8" height="8" fill="#22C55E"/><rect x="34" y="4" width="6" height="6" fill="#3B82F6"/>`),
  powerBank: () => P('powerBank', '0 0 34 22', `<rect x="2" y="4" width="30" height="16" rx="4" fill="${C.red}"/><path d="M8 4 6 0M26 4l2-4" stroke="${C.red}" stroke-width="2.5" stroke-linecap="round"/><path d="M17 7l-3 5h5l-3 5" stroke="${C.cream}" stroke-width="1.6" fill="none"/>`),
  cable: () => P('cable', '0 0 64 22', `<path d="M2 16 q10-16 20-4 t20-2 t18-6" stroke="${C.red}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 2 l6 2-3 5" fill="${C.red}"/>`),
  deskLamp: (o = {}) => P('deskLamp', '0 0 80 124', `<rect x="4" y="70" width="72" height="8" rx="3" fill="${C.wood}"/><path d="M10 78v46M70 78v46" stroke="${C.woodD}" stroke-width="4"/><path d="M30 70 l10-34 l18 8" stroke="${C.ink}" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M50 32 l20 6 -6 16z" fill="${C.red}"/><ellipse cx="30" cy="69" rx="12" ry="3" fill="${C.ink}"/><circle cx="34" cy="62" r="2.5" fill="${C.cream}" stroke="${C.ink}"/>${o.on ? `<path d="M58 50 l22 60 h-40z" fill="#FDE68A" opacity=".45"/>` : ''}`),
  perfume: (o = {}) => P('perfume', '0 0 20 36', `<rect x="2" y="12" width="16" height="24" rx="4" fill="${PERFUME[o.name] || C.red}" stroke="${C.ink}" stroke-width="1"/><rect x="6" y="5" width="8" height="7" fill="${C.ink}"/><rect x="8" y="0" width="4" height="5" rx="1" fill="${C.grey}"/>`, ` data-name="${o.name || 'secret'}"`),
  hoodie: () => P('hoodie', '0 0 64 64', `<path d="M12 18 Q32 4 52 18 L58 60 H6Z" fill="${C.red}"/><path d="M20 10 16 0 26 8M44 10l4-10-10 8" fill="${C.red}"/><path d="M26 16 L32 28 L38 16" fill="${C.cream}"/>`),
  sock: (o = {}) => P('sock', '0 0 28 36', `<path d="M8 2h12v20l6 6q2 6-4 7H8q-4 0-4-5z" fill="${o.color === 'cream' ? C.cream : C.red}" stroke="${C.ink}" stroke-width="1.2"/><path d="M8 7h12" stroke="${C.ink}" stroke-width="1" opacity=".4"/>`, ` data-color="${o.color || 'red'}"`),
  phone: (o = {}) => P('phone', '0 0 24 42', `<rect x="1" y="1" width="22" height="40" rx="4" fill="${C.ink}"/><rect class="g-ph-screen" x="3" y="4" width="18" height="33" rx="2" fill="${{ off: '#1F2937', ex: C.purple, violet: '#8B5CF6', glitch: C.cyan }[o.screen || 'off']}"/>${o.screen === 'ex' ? `<path d="M8 16h8M9 22h6" stroke="${C.cream}" stroke-width="2"/>` : ''}${o.screen === 'violet' ? '<circle cx="12" cy="18" r="5" fill="#C4B5FD"/>' : ''}`, ` data-screen="${o.screen || 'off'}"`),
  smartLock: (o = {}) => P('smartLock', '0 0 26 46', `<rect x="1" y="1" width="24" height="44" rx="5" fill="${C.ink}"/><rect x="5" y="6" width="16" height="16" rx="3" fill="${{ idle: '#334155', scan: C.cyan, deny: C.red, denied: C.red, ok: '#22C55E' }[o.state || 'idle']}"/><rect x="8" y="30" width="10" height="8" rx="2" fill="${C.grey}"/>`, ` data-state="${o.state || 'idle'}"`),
  door: (o = {}) => P('door', '0 0 112 222', `<rect x="0" y="0" width="112" height="222" fill="${C.creamD}"/>${o.open ? `<rect x="6" y="6" width="100" height="216" fill="#2A2733"/><path d="M6 6 L30 14 V214 L6 222Z" fill="${C.red}"/>` : `<rect x="6" y="6" width="100" height="216" rx="3" fill="${C.red}"/><rect x="16" y="18" width="80" height="80" rx="3" fill="${C.redD}" opacity=".4"/><rect x="16" y="112" width="80" height="96" rx="3" fill="${C.redD}" opacity=".4"/><circle cx="56" cy="72" r="9" fill="none" stroke="#E7C66B" stroke-width="3"/><path d="M48 64 44 56 51 62M64 64l4-8-7 6" fill="#E7C66B" stroke="#E7C66B" stroke-width="1.5"/>`}`),
  sofa: () => P('sofa', '0 0 224 96', `<rect x="10" y="8" width="204" height="50" rx="14" fill="${C.navy2}"/><rect x="0" y="40" width="28" height="48" rx="10" fill="#26385F"/><rect x="196" y="40" width="28" height="48" rx="10" fill="#26385F"/><rect x="24" y="50" width="176" height="32" rx="8" fill="#2E4475"/><path d="M112 52v28" stroke="${C.navy2}" stroke-width="2"/><rect x="18" y="86" width="8" height="10" fill="${C.ink}"/><rect x="198" y="86" width="8" height="10" fill="${C.ink}"/>`),
  coatRack: () => P('coatRack', '0 0 64 184', `<rect x="29" y="16" width="6" height="160" fill="${C.woodD}"/><path d="M14 180 L32 168 L50 180" stroke="${C.woodD}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 20 Q14 12 12 0 Q22 8 32 12 Q42 8 52 0 Q50 12 32 20" fill="${C.red}"/><path d="M32 52 Q18 46 16 36 Q24 42 32 44 Q40 42 48 36 Q46 46 32 52" fill="${C.red}"/>`),
  perfumeShelf: () => P('perfumeShelf', '0 0 144 164', `<rect x="0" y="0" width="144" height="164" rx="4" fill="${C.woodD}"/><rect x="6" y="6" width="132" height="152" fill="#3A2A20"/><rect x="6" y="52" width="132" height="5" fill="${C.wood}"/><rect x="6" y="104" width="132" height="5" fill="${C.wood}"/>${['secret', 'sweet', 'midnight', 'alibi'].map((n, i) => `<rect x="${18 + i * 30}" y="${28}" width="14" height="24" rx="3" fill="${PERFUME[n]}"/><rect x="${21 + i * 30}" y="22" width="8" height="6" fill="${C.ink}"/>`).join('')}<path d="M20 90h20v14H20zM56 86h16v18H56zM90 92h30v12H90z" fill="${C.cream}" opacity=".6"/>`),
  balconyDoor: () => P('balconyDoor', '0 0 112 222', `<rect x="0" y="0" width="112" height="222" fill="${C.cream}"/><rect x="8" y="8" width="96" height="214" fill="#0E1A36" opacity=".55"/><path d="M56 8v214M8 120h96" stroke="${C.cream}" stroke-width="5"/><path d="M8 170h96M8 200h96M20 170v52M40 170v52M60 170v52M80 170v52M96 170v52" stroke="${C.ink}" stroke-width="2"/>`),
  speaker: () => P('speaker', '0 0 42 46', `<rect x="4" y="6" width="34" height="40" rx="10" fill="${C.ink}"/><ellipse cx="21" cy="8" rx="17" ry="5" fill="${C.cyan}" opacity=".9"/><path d="M12 22h18M12 28h18M12 34h18" stroke="#334155" stroke-width="2"/>`),
  fan: () => P('fan', '0 0 52 52', `<rect x="1" y="1" width="50" height="50" rx="6" fill="${C.creamD}" stroke="${C.grey}"/><circle cx="26" cy="26" r="20" fill="#DCCBB4"/><g class="g-blades"><path d="M26 26 Q20 8 26 6 Q32 8 26 26Z M26 26 Q44 20 46 26 Q44 32 26 26Z M26 26 Q32 44 26 46 Q20 44 26 26Z M26 26 Q8 32 6 26 Q8 20 26 26Z" fill="${C.greyD}"/></g><circle cx="26" cy="26" r="3" fill="${C.ink}"/>`),
  broom: () => P('broom', '0 0 30 152', `<rect x="13" y="0" width="4" height="112" rx="2" fill="${C.wood}"/><path d="M4 112h22l4 40H0z" fill="#D9B65B"/><path d="M6 120v30M12 120v32M18 120v32M24 120v30" stroke="#B8923A" stroke-width="1"/>`),
  jasmine: () => P('jasmine', '0 0 28 28', `<g fill="${C.white}" stroke="${C.creamD}" stroke-width=".6">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="14" cy="7" rx="3.6" ry="6" transform="rotate(${a} 14 14)"/>`).join('')}</g><circle cx="14" cy="14" r="2.6" fill="#F4D27A"/><path d="M14 20 q-2 6 2 8" stroke="${C.green}" stroke-width="1.5" fill="none"/>`),
  plant: () => P('plant', '0 0 64 124', `<path d="M14 92h36l-5 32H19z" fill="${C.wood}"/><g class="g-leaves" fill="${C.green}"><path d="M32 92 Q8 70 6 40 Q24 56 32 92Z"/><path d="M32 92 Q56 66 60 30 Q40 52 32 92Z" fill="${C.greenD}"/><path d="M32 92 Q26 50 34 6 Q42 50 32 92Z"/></g>`),
  window: () => P('window', '0 0 142 112', `<rect x="0" y="0" width="142" height="112" rx="3" fill="${C.cream}"/><rect x="7" y="7" width="128" height="98" fill="#0E1A36"/><circle cx="104" cy="30" r="10" fill="${C.cream}"/><path d="M7 80 q30-8 64 0 t64 0 v25H7z" fill="#1E3A5F"/><path d="M71 7v98M7 56h128" stroke="${C.cream}" stroke-width="4"/>`),
};

/* GAME-owned helpers (not part of ART's contract; art.js falls back to these keys when ART lacks them) */
// an invisible hotspot target for background things ART drew into the scene (water cooler, window)
props.gmSpot = (o = {}) => P('gmSpot', `0 0 ${o.w || 60} ${o.h || 120}`, `<rect width="${o.w || 60}" height="${o.h || 120}" fill="transparent"/>`);
// the view down from the balcony at night: sky, sea, the café awning below (drawn behind Lucía)
props.gmBalconyView = () => P('gmBalconyView', '0 0 104 206', `<rect width="104" height="206" fill="#0E1A36"/><circle cx="78" cy="26" r="9" fill="${C.cream}"/>${[12, 40, 64, 90].map((x, i) => `<circle cx="${x}" cy="${12 + i * 9}" r="1.2" fill="${C.cream}"/>`).join('')}<rect y="70" width="104" height="44" fill="#1E3A5F"/><path d="M0 84q13-4 26 0t26 0 26 0 26 0" stroke="${C.sea}" stroke-width="1.5" fill="none" opacity=".6"/><rect y="114" width="104" height="92" fill="#2A2733"/><rect x="6" y="150" width="92" height="56" fill="#FFE9A8" opacity=".18"/><path d="M0 132h104v14H0z" fill="${C.cream}"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${i * 16} 132h8v14l-4 5-4-5z" fill="${C.red}"/>`).join('')}`);
// a simple balcony railing (in front of the view and Lucía)
props.gmRailing = () => P('gmRailing', '0 0 112 74', `<rect x="0" y="2" width="112" height="7" rx="3" fill="${C.ink}"/><rect x="0" y="66" width="112" height="8" fill="${C.ink}"/>${Array.from({ length: 9 }, (_, i) => `<rect x="${4 + i * 13}" y="8" width="3.5" height="60" fill="${C.ink}"/>`).join('')}<path d="M10 40q8-12 16 0t16 0" stroke="${C.ink}" stroke-width="2" fill="none"/><path d="M70 40q8-12 16 0t16 0" stroke="${C.ink}" stroke-width="2" fill="none"/>`);

/* ------------------------------------------------------------------ scenes (background art only) */
function officeScene() {
  const W = 3300; const H = 600; const F = 520;
  const windows = [];
  for (let x = 260; x < W - 200; x += 420) windows.push(x);
  const sky = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMin slice"><rect width="${W}" height="${H}" fill="#BFE3EC"/><circle cx="900" cy="120" r="60" fill="#FDE68A" opacity=".8"/>${Array.from({ length: 22 }, (_, i) => `<g transform="translate(${80 + i * 150} 0)"><rect x="0" y="${220 - (i % 4) * 30}" width="90" height="${400}" fill="${['#F3E3CC', '#EAD9C2', '#F6E6D2', '#E9D2B4'][i % 4]}"/>${[0, 1, 2].map((r) => `<rect x="15" y="${250 - (i % 4) * 30 + r * 40}" width="20" height="18" fill="#9CC9D6"/><rect x="55" y="${250 - (i % 4) * 30 + r * 40}" width="20" height="18" fill="#9CC9D6"/>`).join('')}</g>`).join('')}${Array.from({ length: 12 }, (_, i) => `<g transform="translate(${140 + i * 280} 0)"><path d="M0 420 q4-120 0-170" stroke="#8A6240" stroke-width="9" fill="none"/><path d="M0 250 q-50-10-70 20 M0 250 q50-12 70 18 M0 250 q-30-40-60-40 M0 250 q30-40 62-36" stroke="#3F8F5A" stroke-width="12" fill="none" stroke-linecap="round"/></g>`).join('')}</svg>`;
  const holes = windows.map((x) => `M${x} 110h240v150h-240z`).join('');
  const main = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><path d="M0 0H${W}V${F}H0Z${holes}" fill="#F6E6D2" fill-rule="evenodd"/>${windows.map((x) => `<rect x="${x}" y="110" width="240" height="150" fill="none" stroke="#FFFBF5" stroke-width="10"/><path d="M${x + 120} 110v150" stroke="#FFFBF5" stroke-width="6"/>`).join('')}<rect x="0" y="300" width="${W}" height="${F - 300}" fill="#EAD9C2"/><rect x="0" y="296" width="${W}" height="8" fill="#FFFBF5"/><rect x="0" y="${F}" width="${W}" height="${H - F}" fill="#D6C2A5"/>${Array.from({ length: 34 }, (_, i) => `<path d="M${i * 100} ${F} l-40 ${H - F}" stroke="#C4AE8E" stroke-width="2"/>`).join('')}<rect x="0" y="${F - 6}" width="${W}" height="6" fill="#B79E7C"/><rect x="40" y="290" width="150" height="230" fill="#9CC9D6" stroke="#FFFBF5" stroke-width="8"/><path d="M115 290v230" stroke="#FFFBF5" stroke-width="5"/><rect x="${W - 190}" y="290" width="130" height="230" fill="#5B6273"/><rect x="${W - 168}" y="250" width="86" height="28" rx="4" fill="#22C55E"/><path d="M${W - 150} 264h40m-10-8 10 8-10 8" stroke="#FFFBF5" stroke-width="4" fill="none"/>${[620, 1500, 2420].map((x) => `<rect x="${x}" y="40" width="44" height="${F - 40}" fill="#EAD9C2" stroke="#D6C2A5" stroke-width="3"/>`).join('')}<rect x="2500" y="180" width="460" height="40" fill="#06122B"/><rect x="2520" y="192" width="120" height="16" rx="3" fill="#E11D48"/><rect x="2660" y="192" width="120" height="16" rx="3" fill="#FFF4E6"/><rect x="2800" y="192" width="140" height="16" rx="3" fill="#FFF4E6"/></svg>`;
  const front = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${[300, 1300, 2300, 3200].map((x) => `<rect x="${x}" y="0" width="54" height="${H}" fill="#06122B" opacity=".08"/>`).join('')}<path d="M0 ${H - 10}h${W}v10H0z" fill="#06122B" opacity=".12"/></svg>`;
  return { width: W, height: H, floorY: F, layers: [{ depth: 0.35, svg: sky }, { depth: 1, svg: main }, { depth: 1.25, svg: front }] };
}

function casaScene() {
  const W = 3100; const H = 600; const F = 520;
  const sky = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMin slice"><rect width="${W}" height="${H}" fill="#0E1A36"/>${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 173) % W}" cy="${(i * 97) % 300}" r="${1 + (i % 3)}" fill="#FFF4E6" opacity=".7"/>`).join('')}<circle cx="2300" cy="110" r="38" fill="#FFF4E6"/><rect x="0" y="380" width="${W}" height="220" fill="#1E3A5F"/><path d="M0 380 ${Array.from({ length: 40 }, (_, i) => `q40 ${i % 2 ? 8 : -8} 80 0`).join(' ')}" stroke="#8CC7D9" stroke-width="2" fill="none" opacity=".5"/></svg>`;
  const holes = 'M2390 150h200v190h-200z';
  const main = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect x="0" y="0" width="520" height="${F}" fill="#C9C3BA"/><rect x="0" y="${F}" width="520" height="${H - F}" fill="#8E877D"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${20 + i * 30}" y="${F - 30 - i * 30}" width="34" height="${30 + i * 30}" fill="#B3ACA2"/>`).join('')}<rect x="90" y="250" width="26" height="40" rx="4" fill="#FFF4E6" stroke="#5B6273" stroke-width="2"/><path d="M520 0H${W}V${F}H520Z${holes}" fill="#FFF4E6" fill-rule="evenodd"/><rect x="2390" y="150" width="200" height="190" fill="none" stroke="#EAD9C2" stroke-width="10"/><path d="M2490 150v190M2390 245h200" stroke="#EAD9C2" stroke-width="6"/><rect x="520" y="${F}" width="${W - 520}" height="${H - F}" fill="#C9A27A"/>${Array.from({ length: 26 }, (_, i) => `<path d="M${560 + i * 100} ${F}v${H - F}" stroke="#B48A62" stroke-width="2"/>`).join('')}<rect x="520" y="${F - 10}" width="${W - 520}" height="10" fill="#EAD9C2"/><rect x="510" y="0" width="20" height="${F}" fill="#EAD9C2"/><rect x="2160" y="300" width="150" height="220" fill="#EAD9C2" stroke="#D6C2A5" stroke-width="6"/><circle cx="2290" cy="420" r="5" fill="#9AA0AE"/><rect x="1480" y="60" width="240" height="8" fill="#E11D48" opacity=".25"/></svg>`;
  const front = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect x="2940" y="380" width="${W - 2940}" height="12" fill="#06122B" opacity=".6"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${2950 + i * 20}" y="390" width="5" height="130" fill="#06122B" opacity=".55"/>`).join('')}</svg>`;
  return { width: W, height: H, floorY: F, layers: [{ depth: 0.3, svg: sky }, { depth: 1, svg: main }, { depth: 1.2, svg: front }] };
}

export const scenes = { office: officeScene(), casa: casaScene() };

/* ------------------------------------------------------------------ HUD icons */
const UI_KEYS = ['hand', 'talk', 'perfume', 'powerBank', 'hood', 'eye', 'soundOn', 'soundOff', 'back', 'play', 'lock'];
export const ui = Object.fromEntries(UI_KEYS.map((k) => [k, () => icons[k]]));
