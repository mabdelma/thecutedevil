// The Cute Devil game: named places in a scene. ART's scene.spots win (number = floor x;
// { x, bottomY } = x plus lift above the floor); the episode's own `anchors` are the fallback and may be
// numbers, { x, y } or '@other±n'. Strings in data: '@name', '@name+40', '@name-120'.
const RE = /^@([A-Za-z_]\w*)\s*([+-]\s*\d+)?$/;

export function makeAnchors(part, sc) {
  const spots = (sc && (sc.spots || sc.anchors)) || {};
  const fb = part.anchors || {};
  function entry(name, depth = 0) {
    if (depth > 6) return null;
    const s = spots[name];
    if (typeof s === 'number') return { x: s, y: 0 };
    if (s && typeof s.x === 'number') return { x: s.x, y: s.bottomY != null ? sc.floorY - s.bottomY : (s.y || 0) };
    const v = fb[name];
    if (typeof v === 'number') return { x: v, y: 0 };
    if (typeof v === 'string') return parse(v, depth + 1);
    if (v && typeof v === 'object') {
      const x = typeof v.x === 'string' ? (parse(v.x, depth + 1) || { x: 0 }).x : v.x;
      return { x, y: v.y || 0 };
    }
    return null;
  }
  function parse(str, depth = 0) {
    const m = RE.exec(String(str || '').trim());
    if (!m) return null;
    const e = entry(m[1], depth);
    if (!e) return null;
    return { x: e.x + (m[2] ? Number(m[2].replace(/\s/g, '')) : 0), y: e.y, name: m[1] };
  }
  return {
    parse,
    /** x of a number or '@spot±n'; null when unknown */
    x(v) { if (typeof v === 'number') return v; const p = parse(v); return p ? p.x : null; },
    /** lift of a prop placed at '@spot' (0 when the spot is on the floor) */
    y(v) { const p = typeof v === 'string' ? parse(v) : null; return p ? p.y : 0; },
  };
}
