#!/usr/bin/env node
// The Cute Devil game: episode pack checker. Owner: game.
//   node src/js/game/tools/check-pack.mjs                 check every pack
//   node src/js/game/tools/check-pack.mjs inferno/si01     check one
// Checks: every referenced i18n key exists (pack strings/en.json or src/i18n/en.json); every other language
// file has the same keys, placeholders and tags (a missing language file is a warning: English is used);
// every scene / prop / character / wardrobe key / speaker resolves; every entity, hotspot and anchor
// referenced by a step exists; moments ≥ 4 and each is awardable; every part has beats that can all play
// (hotspot beats point at a hotspot whose target exists); products exist in src/js/products.js.
// Exit code 1 when there are errors.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../../../..');
const GAME = path.join(ROOT, 'src/js/game');
const EPS = path.join(GAME, 'episodes');
const LANGS = ['ar', 'de', 'es', 'fr', 'hi', 'it', 'ja', 'pt', 'ru', 'zh'];
const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const imp = (f) => import(pathToFileURL(f).href);

const site = { en: read(path.join(ROOT, 'src/i18n/en.json')) };
const art = await imp(path.join(GAME, 'art/index.js'));
const ph = await imp(path.join(GAME, 'placeholders.js'));
const cast = await imp(path.join(GAME, 'cast/index.js'));
const productIds = new Set([...fs.readFileSync(path.join(ROOT, 'src/js/products.js'), 'utf8').matchAll(/\bid:\s*'([^']+)'/g)].map((m) => m[1]));
const OUTFITS = new Set(art.OUTFIT_KEYS || []);

const placeholders = (s) => [...String(s).matchAll(/\{[a-zA-Z0-9_]+\}/g)].map((m) => m[0]).sort().join(',');
const tags = (s) => [...String(s).matchAll(/<\/?[a-z][^>]*>/gi)].map((m) => m[0].replace(/\s+[^>]*/, '')).sort().join(',');

async function checkPack(rel) {
  const dir = path.join(EPS, rel);
  const errors = []; const warns = [];
  const E = (m) => errors.push(m); const W = (m) => warns.push(m);
  const pack = (await imp(path.join(dir, 'index.js'))).default;
  const enFile = path.join(dir, 'strings/en.json');
  const en = fs.existsSync(enFile) ? read(enFile) : (E('strings/en.json missing'), {});
  const packArt = pack.art || {};
  const has = {
    char: (k) => !!((packArt.characters || {})[k] || art.characters[k] || cast.characters[k] || ph.characters[k]),
    prop: (k) => !!((packArt.props || {})[k] || art.props[k] || ph.props[k]),
    scene: (k) => !!((packArt.scenes || {})[k] || art.scenes[k] || ph.scenes[k]),
    speaker: (k) => !!(cast.PROFILES[k] || (pack.cast || {})[k]),
  };

  // ---- keys referenced anywhere in the pack data
  const used = new Set();
  const walk = (v) => {
    if (typeof v === 'string') { if (/^game\.[\w.]+$/.test(v)) used.add(v); if (v.startsWith('t:game.')) used.add(v.slice(2)); return; }
    if (Array.isArray(v)) { v.forEach(walk); return; }
    if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(pack);
  for (const k of used) if (!(k in en) && !(k in site.en)) E(`missing string: ${k}`);
  Object.keys(en).forEach((k) => { if (!used.has(k)) W(`unused string: ${k}`); });

  // ---- other languages
  for (const lang of LANGS) {
    const f = path.join(dir, `strings/${lang}.json`);
    if (!fs.existsSync(f)) { W(`strings/${lang}.json missing (English is shown)`); continue; }
    const d = read(f);
    const miss = Object.keys(en).filter((k) => !(k in d));
    const extra = Object.keys(d).filter((k) => !(k in en));
    if (miss.length) E(`${lang}: ${miss.length} keys missing (${miss.slice(0, 3).join(', ')}…)`);
    if (extra.length) E(`${lang}: ${extra.length} unknown keys (${extra.slice(0, 3).join(', ')}…)`);
    for (const k of Object.keys(en)) {
      if (!(k in d)) continue;
      if (placeholders(en[k]) !== placeholders(d[k])) E(`${lang}: placeholders differ in ${k}`);
      if (tags(en[k]) !== tags(d[k])) E(`${lang}: tags differ in ${k}`);
      if (typeof d[k] !== 'string' || !d[k].trim()) E(`${lang}: empty value ${k}`);
    }
  }

  // ---- art specs anywhere: 'char:x', 'prop:x:…', { char, outfit }
  const specs = (v) => {
    if (typeof v === 'string') {
      const m = /^(char|prop):([\w]+)/.exec(v);
      if (m && !has[m[1]](m[2])) E(`unknown ${m[1]} in icon spec: ${v}`);
      return;
    }
    if (Array.isArray(v)) { v.forEach(specs); return; }
    if (v && typeof v === 'object') {
      if (v.char && typeof v.char === 'string' && !has.char(v.char)) E(`unknown character: ${v.char}`);
      if (Array.isArray(v.outfit)) v.outfit.forEach((o) => { if (OUTFITS.size && !OUTFITS.has(o)) E(`unknown wardrobe key: ${o}`); });
      if (typeof v.wear === 'string' && OUTFITS.size && !OUTFITS.has(v.wear)) E(`unknown wardrobe key: ${v.wear}`);
      if (Array.isArray(v.base) && v.char) v.base.forEach((o) => { if (OUTFITS.size && !OUTFITS.has(o)) E(`unknown wardrobe key: ${o}`); });
      Object.values(v).forEach(specs);
    }
  };
  specs(pack);

  // ---- parts
  const momentIds = new Set((pack.moments || []).map((m) => m.id));
  const awarded = new Set();
  if (momentIds.size < 4) E(`only ${momentIds.size} moments (need ≥ 4)`);
  const parts = Object.entries(pack.parts || {});
  if (!parts.length) E('no parts');
  for (const [pid, part] of parts) {
    const P = `part ${pid}`;
    if (!has.scene(part.scene)) E(`${P}: unknown scene ${part.scene}`);
    const scObj = (packArt.scenes || {})[part.scene] || art.scenes[part.scene] || ph.scenes[part.scene] || {};
    const spots = scObj.spots || scObj.anchors || {};
    const ids = new Set();
    for (const d of part.props || []) { ids.add(d.id); if (!has.prop(d.key)) E(`${P}: unknown prop ${d.key}`); }
    for (const d of part.cast || []) { ids.add(d.id); if (!has.char(d.key)) E(`${P}: unknown character ${d.key}`); }
    if (!ids.has('devil')) E(`${P}: cast has no 'devil'`);
    if (!ids.has('shadow')) W(`${P}: cast has no 'shadow'`);
    // every spawn anywhere in the part counts as an entity that may exist
    const allSteps = [];
    const collect = (steps) => (steps || []).forEach((s) => {
      allSteps.push(s);
      if (s.do === 'spawn') { ids.add(s.def.id); const k = s.def.key; if (s.def.kind === 'char' ? !has.char(k) : (s.def.kind !== 'icon' && !has.prop(k))) E(`${P}: spawn of unknown ${s.def.kind || 'prop'} ${k}`); }
      ['steps', 'then', 'else', 'timeUp'].forEach((f) => collect(s[f]));
      (s.options || []).forEach((o) => collect(o.steps));
      (s.cards || []).forEach((c) => (c.options || []).forEach((o) => collect(o.steps)));
      (s.comments || []).forEach((c) => (c.options || []).forEach((o) => collect(o.steps)));
      (s.slots || []).forEach((sl) => (sl.options || []).forEach((o) => collect(o.steps)));
    });
    (part.beats || []).forEach((b) => collect(b.steps));
    (part.sides || []).forEach((b) => collect(b.steps));
    const anchorOk = (v) => {
      if (typeof v !== 'string') return true;
      const m = /^@([A-Za-z_]\w*)/.exec(v);
      return !m || m[1] in (part.anchors || {}) || m[1] in spots || ids.has(m[1]);
    };
    for (const s of allSteps) {
      for (const f of ['who', 'id']) {
        if (typeof s[f] === 'string' && s.do !== 'choice' && !['line', 'meow', 'outfit', 'pick5', 'reacts', 'court', 'moment', 'sign', 'light', 'flag'].includes(s.do) && !ids.has(s[f])) E(`${P}: step ${s.do} refers to unknown entity '${s[f]}'`);
      }
      if (s.do === 'line' && !has.speaker(s.who)) E(`${P}: unknown speaker '${s.who}'`);
      if (s.do === 'face' && typeof s.dir === 'string' && s.dir.length > 1 && !ids.has(s.dir)) E(`${P}: face toward unknown '${s.dir}'`);
      if (s.do === 'moment') { awarded.add(s.id); if (!momentIds.has(s.id)) E(`${P}: moment '${s.id}' is not in moments`); }
      if (s.do === 'buyit' && !productIds.has(s.product)) E(`${P}: unknown product ${s.product}`);
      if (s.do === 'choice' && !(s.options || []).length) E(`${P}: choice '${s.id}' has no options`);
      ['to', 'at'].forEach((f) => { if (!anchorOk(s[f])) E(`${P}: unknown anchor ${s[f]}`); });
      if (s.def && !anchorOk(s.def.x)) E(`${P}: unknown anchor ${s.def.x}`);
      if ((s.do === 'outfit' || s.do === 'pick5') && s.char && !has.char(s.char)) E(`${P}: unknown character ${s.char}`);
    }
    for (const d of [...(part.props || []), ...(part.cast || [])]) if (!anchorOk(d.x)) E(`${P}: unknown anchor ${d.x} for ${d.id}`);
    // beats: all must be able to play, in order
    if (!(part.beats || []).length) E(`${P}: no beats`);
    const hs = part.hotspots || {};
    for (const [hid, h] of Object.entries(hs)) if (!ids.has(h.target)) E(`${P}: hotspot ${hid} targets unknown '${h.target}'`);
    const present = new Set([...(part.props || []), ...(part.cast || [])].map((d) => d.id));
    for (const b of part.beats || []) {
      if (!b.auto && !b.hotspot && !b.reach) E(`${P}: beat ${b.id} has no trigger (auto | hotspot | reach)`);
      if (b.hotspot) {
        if (!hs[b.hotspot]) E(`${P}: beat ${b.id} uses unknown hotspot ${b.hotspot}`);
        else if (!present.has(hs[b.hotspot].target)) E(`${P}: beat ${b.id}: hotspot target '${hs[b.hotspot].target}' does not exist when the beat starts`);
      }
      (b.steps || []).forEach(function add(s) { if (s.do === 'spawn') present.add(s.def.id); if (s.do === 'remove') present.delete(s.id); (s.steps || []).forEach(add); });
    }
    for (const sd of part.sides || []) if (!hs[sd.hotspot]) E(`${P}: side ${sd.id} uses unknown hotspot ${sd.hotspot}`);
  }
  for (const m of momentIds) if (!awarded.has(m)) W(`moment '${m}' is never awarded`);
  for (const id of pack.products || []) if (!productIds.has(id)) W(`product '${id}' does not exist in products.js (link skipped)`);
  if ((pack.products || []).length > 5 && pack.talking) W(`more than 5 products (${pack.products.length})`);
  return { errors, warns, used: used.size };
}

const want = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const all = [];
for (const s of fs.readdirSync(EPS, { withFileTypes: true })) if (s.isDirectory()) for (const e of fs.readdirSync(path.join(EPS, s.name), { withFileTypes: true })) if (e.isDirectory() && fs.existsSync(path.join(EPS, s.name, e.name, 'index.js'))) all.push(`${s.name}/${e.name}`);
let bad = 0;
for (const rel of (want.length ? want : all)) {
  // eslint-disable-next-line no-await-in-loop
  const r = await checkPack(rel);
  console.log(`\n${rel}: ${r.errors.length} errors, ${r.warns.length} warnings, ${r.used} keys referenced`);
  r.errors.forEach((m) => console.log(`  ERROR ${m}`));
  if (process.argv.includes('--verbose') || r.warns.length <= 12) r.warns.forEach((m) => console.log(`  warn  ${m}`));
  else console.log(`  (${r.warns.length} warnings; add --verbose)`);
  bad += r.errors.length;
}
process.exit(bad ? 1 : 0);
