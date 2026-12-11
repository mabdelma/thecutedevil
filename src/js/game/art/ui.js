// The Cute Devil game art: HUD icons. Owner: ART.
// (opts) => <svg class="g-ui g-ui--<key>" viewBox="0 0 48 48">. Lines use currentColor (theme the
// button with `color`), accents use var(--g-ui-accent, var(--c-accent)). opts.size sets width/height.
const A = 'style="fill:var(--g-ui-accent, var(--c-accent, #E11D48))"';
const AS = 'style="stroke:var(--g-ui-accent, var(--c-accent, #E11D48))"';
const S = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

function icon(key, body, opts = {}) {
  const size = opts.size ?? 48;
  const aria = opts.label ? ` role="img" aria-label="${String(opts.label).replace(/"/g, '&quot;')}"` : ' aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="g-ui g-ui--${key}" viewBox="0 0 48 48" width="${size}" height="${size}" focusable="false"${aria}>${body}</svg>`;
}
const HORN = 'M-7 2C-17-9-15-28 0-37-5-25-1-12 9-3Z';

export const ui = {
  interact: (o) => icon('interact', `<path d="M18 26 V11 a3 3 0 0 1 6 0 V23 M24 22 v-3 a3 3 0 0 1 6 0 v4 M30 23 a3 3 0 0 1 6 0 v8 c0 7 -5 12 -11 12 h-2 c-5 0 -8 -3 -10 -7 l-5 -9 a3 3 0 0 1 5 -3 l3 4" ${S}/><path d="M12 9 l-3 -3 M21 4 v-1 M30 9 l3 -3" ${S} ${AS}/>`, o),
  talk: (o) => icon('talk', `<path d="M8 10 h32 a4 4 0 0 1 4 4 v14 a4 4 0 0 1 -4 4 H22 l-8 8 v-8 H8 a4 4 0 0 1 -4 -4 V14 a4 4 0 0 1 4 -4 Z" ${S}/><circle cx="16" cy="21" r="2.4" fill="currentColor"/><circle cx="24" cy="21" r="2.4" ${A}/><circle cx="32" cy="21" r="2.4" fill="currentColor"/>`, o),
  perfume: (o) => icon('perfume', `<path d="M17 18 h14 v22 a3 3 0 0 1 -3 3 h-8 a3 3 0 0 1 -3 -3 Z" ${S}/><path d="M17 28 h14" ${S}/><rect x="20" y="11" width="8" height="7" rx="1" ${S}/><path transform="translate(21 11) scale(.32)" d="${HORN}" ${A}/><path transform="translate(27 11) scale(-.32 .32)" d="${HORN}" ${A}/><path d="M33 9 l4 -2 M34 13 h5 M33 17 l4 2" ${S} ${AS}/>`, o),
  powerBank: (o) => icon('powerBank', `<rect x="14" y="7" width="20" height="36" rx="4" ${S}/><rect x="20" y="4" width="8" height="3" rx="1" fill="currentColor"/><path d="M26 13 l-6 11 h8 l-6 11" ${S} ${AS}/>`, o),
  hood: (o) => icon('hood', `<path d="M8 40 C6 22 12 10 24 10 C36 10 42 22 40 40 Z" ${S}/><path d="M15 40 C14 28 18 20 24 20 C30 20 34 28 33 40" ${S}/><path transform="translate(17 12) rotate(-18) scale(.42)" d="${HORN}" ${A}/><path transform="translate(31 12) rotate(18) scale(-.42 .42)" d="${HORN}" ${A}/>`, o),
  eye: (o) => icon('eye', `<path d="M4 24 C10 14 17 10 24 10 C31 10 38 14 44 24 C38 34 31 38 24 38 C17 38 10 34 4 24 Z" ${S}/><circle cx="24" cy="24" r="7" ${A}/><circle cx="26" cy="22" r="2" fill="#fff"/>`, o),
  soundOn: (o) => icon('soundOn', `<path d="M8 19 h7 l9 -8 v26 l-9 -8 H8 Z" ${S}/><path d="M30 18 c3 3 3 9 0 12 M35 13 c6 6 6 16 0 22" ${S} ${AS}/>`, o),
  soundOff: (o) => icon('soundOff', `<path d="M8 19 h7 l9 -8 v26 l-9 -8 H8 Z" ${S}/><path d="M31 19 l10 10 M41 19 l-10 10" ${S} ${AS}/>`, o),
  back: (o) => icon('back', `<path d="M28 10 L14 24 L28 38" ${S} stroke-width="4"/><path d="M16 24 H38" ${S} ${AS}/>`, o),
  play: (o) => icon('play', `<path d="M16 9 L38 24 L16 39 Z" ${S} stroke-width="3.5" ${A}/>`, o),
  lock: (o) => icon('lock', `<rect x="10" y="21" width="28" height="21" rx="4" ${S}/><path d="M16 21 v-6 a8 8 0 0 1 16 0 v6" ${S}/><circle cx="24" cy="30" r="3" ${A}/><path d="M24 33 v4" ${S}/>`, o),
  unlock: (o) => icon('unlock', `<rect x="10" y="21" width="28" height="21" rx="4" ${S}/><path d="M16 21 v-6 a8 8 0 0 1 15 -4" ${S}/><circle cx="24" cy="30" r="3" ${A}/><path d="M24 33 v4" ${S}/>`, o),
  close: (o) => icon('close', `<path d="M13 13 L35 35 M35 13 L13 35" ${S} stroke-width="4"/>`, o),
  star: (o) => icon('star', `<path d="M24 6 l5 11 l12 1 l-9 8 l3 12 l-11 -6 l-11 6 l3 -12 l-9 -8 l12 -1 Z" ${S} ${A}/>`, o),
};
