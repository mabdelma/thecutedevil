// Style Inferno ep. 4 "Logo Wars": pack-only art, drawn with ART's helpers in the same style (ink lines, flat
// colours). Every logo here is invented (a crown, a bolt, a K, a star, a wing, a diamond, a flame): no real brands.
// Owner: this episode pack.
import { C, svgRoot, ink } from '../../../art/util.js';
import { characters, props } from '../../../art/index.js';

const GOLD = C.mustard || '#E3B23C';
const S = (w = 5) => ink(w);

// seven invented logos, drawn around (0,0), about 100 units wide (Karim's rig draws at 10× scene units)
const LOGO = {
  crown: `<path d="M-46 30 L-50 -26 L-24 0 L0 -36 L24 0 L50 -26 L46 30 Z" fill="${GOLD}" ${S()}/><circle cx="0" cy="-40" r="8" fill="#FFF" ${S(4)}/>`,
  bolt: `<path d="M12 -48 L-34 6 L-4 6 L-16 48 L34 -8 L4 -8 Z" fill="${GOLD}" ${S()}/>`,
  k: `<circle r="48" fill="${C.ink}"/><circle r="40" fill="${GOLD}" ${S(4)}/><path d="M-16 -24 L-16 24 M-16 2 L16 -24 M-8 -4 L18 24" fill="none" stroke="${C.ink}" stroke-width="10" stroke-linecap="round"/>`,
  star: `<rect x="-44" y="-30" width="88" height="60" rx="10" fill="${GOLD}" ${S()}/><path d="M0 -20 L7 -6 L22 -5 L10 5 L14 20 L0 11 L-14 20 L-10 5 L-22 -5 L-7 -6 Z" fill="#FFF" ${S(3)}/>`,
  wing: `<path d="M-40 20 C-40 -20 0 -44 44 -40 C30 -30 34 -24 40 -20 C26 -14 30 -6 34 0 C18 4 20 12 22 18 Z" fill="#FFF" ${S()}/><path d="M-30 12 C-10 -4 10 -14 30 -18" fill="none" stroke="${GOLD}" stroke-width="6"/>`,
  diamond: `<path d="M-38 -14 L-20 -36 L20 -36 L38 -14 L0 40 Z" fill="${C.teal || '#3F8F8B'}" ${S()}/><path d="M-38 -14 L38 -14 M-20 -36 L-8 -14 L0 40 L8 -14 L20 -36" fill="none" ${S(3)}/>`,
  flame: `<path d="M0 48 C-34 48 -40 16 -24 -6 C-20 10 -10 12 -8 4 C-14 -20 0 -36 10 -50 C10 -26 36 -18 34 14 C32 36 18 48 0 48 Z" fill="${GOLD}" ${S()}/><path d="M0 40 C-12 38 -14 22 -4 12 C0 22 10 20 10 28 C10 36 6 40 0 40 Z" fill="#FFF"/>`,
};
const at = (k, x, y, s = 1) => `<g class="g-logo g-logo--${k}" transform="translate(${x} ${y}) scale(${s})">${LOGO[k]}</g>`;

/** Karim wearing his seven-logo battle outfit: ART's karim with seven invented logos sewn onto the parts,
 * so they move with the body and legs. Same rig, part classes, poses and moods as ART's karim. */
function karimLogo(opts = {}) {
  let svg = characters.karim(opts);
  // torso (after the base top, before the head): crown, bolt, the K on the tee, a star belt buckle
  const torso = at('crown', -118, -1240, 1.5) + at('bolt', 118, -1240, 1.5) + at('k', 0, -1090, 1.25) + at('star', 0, -880, 1.05);
  svg = svg.replace(/(<g class="g-part g-body"><g transform="[^"]+">(?:(?!<g class="g-part g-head">)[\s\S])*?)(<g transform="translate\(0 -[\d.]+\)"><g class="g-part g-head">)/, `$1${torso}$2`);
  // legs: a wing on the left, a diamond and a flame on the right (drawn on the trousers, under the sneakers)
  let leg = 0;
  svg = svg.replace(/<g class="g-base-socks">/g, (m) => { leg += 1; return (leg === 1 ? at('wing', -93, -600, 1.45) : leg === 2 ? at('diamond', 93, -660, 1.4) + at('flame', 93, -360, 1.35) : '') + m; });
  return svg.replace('g-char--karim', 'g-char--karim g-char--karimLogo');
}

/** A long purple coat on a gold hanger (Karim's "limited drop"; the Ex false alarm). */
function purpleCoat(opts = {}) {
  const P = C.purple || '#6D28D9'; const PD = C.purpleDark || '#3B1670';
  const body = `<g transform="scale(0.1)"><path d="M0 -1300 q0 -60 40 -60 q40 0 40 40" fill="none" stroke="${GOLD}" stroke-width="14" stroke-linecap="round"/>`
    + `<path d="M-200 -1160 L0 -1240 L200 -1160" fill="none" stroke="${GOLD}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 -1300 L0 -1240" stroke="${GOLD}" stroke-width="14"/>`
    + `<path d="M-190 -1160 L-60 -1200 L0 -1080 L60 -1200 L190 -1160 L250 -80 L-250 -80 Z" fill="${P}" ${S(9)}/>`
    + `<path d="M-60 -1200 L-120 -900 L0 -1080 M60 -1200 L120 -900 L0 -1080" fill="${PD}" ${S(7)}/><path d="M0 -1080 L0 -80" stroke="${PD}" stroke-width="10"/>`
    + `<path d="M-230 -620 L230 -620" stroke="${PD}" stroke-width="40"/>${[-860, -720, -480, -320].map((y) => `<circle cx="-40" cy="${y}" r="14" fill="${GOLD}" ${S(4)}/>`).join('')}</g>`;
  return svgRoot({ cls: 'g-prop g-prop--purpleCoat', vb: [-28, -138, 56, 138], body, label: opts.label });
}

/** Karim's gold cap with the logos on it (his merch table). */
function kCap(opts = {}) {
  const body = `<g transform="scale(0.1)"><path d="M-170 0 C-170 -200 170 -200 170 0 Z" fill="${GOLD}" ${S(8)}/><path d="M150 -10 L320 0 L150 10 Z" fill="${GOLD}" ${S(7)}/>${at('k', -60, -80, 0.8)}${at('bolt', 50, -90, 0.7)}${at('crown', 0, -170, 0.5)}</g>`;
  return svgRoot({ cls: 'g-prop g-prop--kCap', vb: [-18, -22, 52, 24], body, label: opts.label });
}

/** Karim's gold-plated power bank (pricier, emptier). */
function goldPowerBank(opts = {}) {
  const lvl = Math.max(0, Math.min(1, opts.level ?? 0.05));
  const body = `<g transform="scale(0.1)"><rect x="-160" y="-260" width="320" height="250" rx="40" fill="${GOLD}" ${S(8)}/><path d="M-130 -230 L-130 -60" stroke="#FFF3C4" stroke-width="14" stroke-linecap="round"/>${at('k', 0, -150, 1)}<rect x="-120" y="-50" width="240" height="24" rx="8" fill="${C.ink}"/><rect x="-116" y="-46" width="${Math.round(232 * lvl)}" height="16" rx="6" fill="${lvl < 0.2 ? '#C2410C' : '#8FE3A6'}"/></g>`;
  return svgRoot({ cls: 'g-prop g-prop--goldPowerBank', vb: [-18, -28, 36, 28], body, label: opts.label });
}

export const characters4 = { karimLogo };
/** ART's gold K balloon, already deflated (for the close-up panel). */
const balloonFlat = (opts = {}) => props.balloonK({ ...opts, deflated: true });

export const props4 = { purpleCoat, kCap, goldPowerBank, balloonFlat };
