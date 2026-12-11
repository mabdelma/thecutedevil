// The Cute Devil game: the look builder. Draws a front-view figure wearing a look made of pieces, in the
// art style (ink lines, flat colours). Used by the Style Inferno segments: outfit builder, 5-second
// challenge, Devil Reacts cards. Fictional clothes only, no brands, no real people.
//   look({ skin, hair, top:{type,color}, layer:{type,color}, bottom:{type,color}, shoes:{type,color}, extra:{type,color}, badge })
//   top: tee | shirt | hoodie | tank | polo         layer: cardigan | blazer | overshirt | puffer | vest | none
//   bottom: chinos | jeans | shorts | sweatpants | skirt     shoes: sneakers | loafers | boots | sandals | slippers
//   extra: scarf | cap | beanie | beltbag | socks-sandals | tote | none
const INK = '#17181C';
const S = 'stroke="#17181C" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
const dark = (hex, k = 0.82) => {
  const n = parseInt(String(hex).replace('#', ''), 16);
  if (Number.isNaN(n)) return hex;
  const r = Math.round(((n >> 16) & 255) * k); const g = Math.round(((n >> 8) & 255) * k); const b = Math.round((n & 255) * k);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

function bottom(p = {}) {
  const c = p.color || '#C3C8D0';
  switch (p.type) {
    case 'shorts': return `<path d="M38 112h44l3 34H62l-2-14-2 14H35z" fill="${c}" ${S}/>`;
    case 'skirt': return `<path d="M40 112h40l10 40H30z" fill="${c}" ${S}/>`;
    case 'sweatpants': return `<path d="M38 112h44l2 70H63l-3-52-3 52H36z" fill="${c}" ${S}/><path d="M36 176h21M63 176h21" stroke="${dark(c)}" stroke-width="5"/>`;
    case 'jeans': return `<path d="M38 112h44l2 72H63l-3-54-3 54H36z" fill="${c}" ${S}/><path d="M60 114v14M44 118q4 4 8 0" stroke="${dark(c, 0.7)}" stroke-width="1.6" fill="none"/>`;
    default: return `<path d="M38 112h44l2 72H63l-3-54-3 54H36z" fill="${c}" ${S}/><path d="M60 114v16" stroke="${dark(c)}" stroke-width="1.6"/>`; // chinos
  }
}
function legsSkin(p = {}, skin) {
  if (p.type === 'shorts') return `<path d="M39 146h16v38H40zM65 146h16l-1 38H65z" fill="${skin}" ${S}/>`;
  if (p.type === 'skirt') return `<path d="M42 150h14v34H43zM64 150h14l-1 34H64z" fill="${skin}" ${S}/>`;
  return '';
}
function shoes(p = {}) {
  const c = p.color || '#FFFFFF';
  switch (p.type) {
    case 'boots': return `<path d="M34 172h23v18H30q0-8 4-10zM63 172h23v10q4 2 4 8H63z" fill="${c}" ${S}/>`;
    case 'loafers': return `<path d="M32 184q2-6 25-4v8H31zM63 180q23-2 25 4v4H63z" fill="${c}" ${S}/>`;
    case 'sandals': return `<path d="M33 186h24v3H32zM63 186h24v3H63z" fill="${c}" ${S}/><path d="M38 180l14 6M68 180l14 6" stroke="${c}" stroke-width="3"/>`;
    case 'slippers': return `<path d="M31 182q3-5 26-3v10H30zM63 179q23-2 26 3v7H63z" fill="${c}" ${S}/><circle cx="44" cy="180" r="3" fill="${dark(c)}"/><circle cx="76" cy="180" r="3" fill="${dark(c)}"/>`;
    default: return `<path d="M31 184q0-8 8-8h18v13H31zM63 176h18q8 0 8 8v5H63z" fill="${c}" ${S}/><path d="M31 186h26M63 186h26" stroke="${INK}" stroke-width="1.6"/>`; // sneakers
  }
}
function top(p = {}) {
  const c = p.color || '#FFFFFF';
  const body = 'M40 56q20-8 40 0l6 58H34z';
  switch (p.type) {
    case 'tank': return `<path d="M44 56q16-4 32 0l5 58H39z" fill="${c}" ${S}/>`;
    case 'hoodie': return `<path d="${body}" fill="${c}" ${S}/><path d="M28 60l12-4-2 52H27zM92 60l-12-4 2 52h11z" fill="${c}" ${S}/><path d="M46 52q14 14 28 0" fill="none" stroke="${INK}" stroke-width="2.2"/><path d="M46 92h28v16H46z" fill="${dark(c)}" ${S}/>`;
    case 'shirt': return `<path d="${body}" fill="${c}" ${S}/><path d="M28 60l12-4-2 52H27zM92 60l-12-4 2 52h11z" fill="${c}" ${S}/><path d="M52 54l8 10 8-10" fill="${c}" ${S}/><path d="M60 64v48" stroke="${INK}" stroke-width="1.6"/>${[72, 84, 96].map((y) => `<circle cx="60" cy="${y}" r="1.6" fill="${INK}"/>`).join('')}`;
    case 'polo': return `<path d="${body}" fill="${c}" ${S}/><path d="M34 58l6-2-1 18H33zM86 58l-6-2 1 18h6z" fill="${c}" ${S}/><path d="M52 54l8 8 8-8M60 62v10" fill="none" stroke="${INK}" stroke-width="2"/>`;
    default: return `<path d="${body}" fill="${c}" ${S}/><path d="M34 58l6-2-1 18H33zM86 58l-6-2 1 18h6z" fill="${c}" ${S}/><path d="M52 54q8 6 16 0" fill="none" stroke="${INK}" stroke-width="2"/>`; // tee
  }
}
function layer(p = {}) {
  const c = p.color || '#D8C3A0';
  switch (p.type) {
    case 'cardigan': return `<path d="M40 56l14 4v56H32zM80 56l-14 4v56h22z" fill="${c}" ${S}/><path d="M28 60l12-4-2 54H27zM92 60l-12-4 2 54h11z" fill="${c}" ${S}/>${[74, 88, 102].map((y) => `<circle cx="52" cy="${y}" r="1.8" fill="${INK}"/>`).join('')}`;
    case 'blazer': return `<path d="M40 56l16 6-6 22 6 4v28H32zM80 56l-16 6 6 22-6 4v28h24z" fill="${c}" ${S}/><path d="M28 60l12-4-2 54H27zM92 60l-12-4 2 54h11z" fill="${c}" ${S}/><path d="M38 96h10" stroke="${INK}" stroke-width="1.6"/>`;
    case 'overshirt': return `<path d="M40 56l13 4v56H33zM80 56l-13 4v56h20z" fill="${c}" ${S}/><path d="M28 60l12-4-2 54H27zM92 60l-12-4 2 54h11z" fill="${c}" ${S}/><path d="M38 72h10v8H38zM72 72h10v8H72z" fill="${dark(c)}" ${S}/>`;
    case 'puffer': return `<path d="M36 54q24-10 48 0l8 64H28z" fill="${c}" ${S}/><path d="M30 72h60M29 88h62M28 104h64M60 52v66" stroke="${dark(c, 0.75)}" stroke-width="2"/><path d="M24 62l12-6-2 56H23zM96 62l-12-6 2 56h11z" fill="${c}" ${S}/>`;
    case 'vest': return `<path d="M40 56l14 4v50H36zM80 56l-14 4v50h18z" fill="${c}" ${S}/>`;
    default: return '';
  }
}
function extra(p = {}, hairTop) {
  const c = p.color || '#E11D48';
  switch (p.type) {
    case 'scarf': return `<path d="M44 50q16 10 32 0v8q-16 10-32 0z" fill="${c}" ${S}/><path d="M66 56l4 26h-8l-2-24z" fill="${c}" ${S}/>`;
    case 'cap': return `<path d="M42 ${hairTop + 8}q18-18 36 0z" fill="${c}" ${S}/><path d="M40 ${hairTop + 8}h-12" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    case 'beanie': return `<path d="M42 ${hairTop + 10}q18-24 36 0z" fill="${c}" ${S}/><circle cx="60" cy="${hairTop - 6}" r="4" fill="${c}" ${S}/>`;
    case 'beltbag': return `<path d="M36 80l48 16" stroke="${INK}" stroke-width="3"/><rect x="52" y="82" width="20" height="12" rx="4" fill="${c}" ${S}/>`;
    case 'tote': return `<path d="M88 84q4-14 8 0" fill="none" stroke="${INK}" stroke-width="2"/><rect x="84" y="84" width="16" height="22" rx="2" fill="${c}" ${S}/>`;
    case 'socks-sandals': return `<rect x="38" y="172" width="16" height="12" fill="${c}" ${S}/><rect x="66" y="172" width="16" height="12" fill="${c}" ${S}/>`;
    default: return '';
  }
}

/** One look as an <svg>. viewBox 0 0 120 196, feet at the bottom centre. */
export function look(o = {}) {
  const skin = o.skin || '#E9B98F';
  const hairC = o.hair || '#2A1E18';
  const hairTop = 14;
  const head = `<rect x="55" y="44" width="10" height="10" fill="${skin}" ${S}/><ellipse cx="60" cy="32" rx="14" ry="17" fill="${skin}" ${S}/><path d="M46 30q0-18 14-18t14 18q-6-8-14-8t-14 8z" fill="${hairC}" ${S}/><circle cx="55" cy="33" r="1.6" fill="${INK}"/><circle cx="65" cy="33" r="1.6" fill="${INK}"/><path d="M56 41q4 3 8 0" fill="none" stroke="${INK}" stroke-width="1.6"/>`;
  const arms = `<path d="M28 60l10-3 0 50h-10zM92 60l-10-3 0 50h10z" fill="${skin}" ${S}/><circle cx="31" cy="112" r="4.5" fill="${skin}" ${S}/><circle cx="89" cy="112" r="4.5" fill="${skin}" ${S}/>`;
  const socksUnder = o.extra && o.extra.type === 'socks-sandals' ? extra(o.extra, hairTop) : '';
  const badge = o.badge ? `<g transform="translate(92 8)"><rect width="26" height="16" rx="8" fill="#E11D48" ${S}/><text x="13" y="11.5" font-size="9" font-weight="800" text-anchor="middle" fill="#fff" font-family="Inter, sans-serif">${String(o.badge).slice(0, 3)}</text></g>` : '';
  const body = arms + legsSkin(o.bottom, skin) + bottom(o.bottom) + socksUnder + shoes(o.shoes) + top(o.top) + layer(o.layer)
    + (o.extra && o.extra.type !== 'socks-sandals' ? extra(o.extra, hairTop) : '') + head + (o.extra && o.extra.type === 'cap' ? extra(o.extra, hairTop) : '') + badge;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="gm-look" viewBox="0 0 120 196" aria-hidden="true" focusable="false"><ellipse cx="60" cy="191" rx="34" ry="4" fill="${INK}" opacity=".12"/>${body}</svg>`;
}

/** Merge a base look with changed pieces: withPieces(base, { layer: {...} }) */
export const withPieces = (base, pieces) => ({ ...base, ...pieces });
