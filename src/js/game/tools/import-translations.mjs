#!/usr/bin/env node
// The Cute Devil game: import translator files into the right places. Owner: game.
//   node src/js/game/tools/import-translations.mjs [dir] [--dry]
// dir (default /home/claude/tcd-committee/i18n) holds:
//   <lang>.json                    shared keys (game.* engine strings, nav.*) → merged into src/i18n/<lang>.json
//                                  ADD ONLY: keys already in the site dictionary are never changed
//   <series>-<id>/<lang>.json      one episode pack → src/js/game/episodes/<series>/<id>/strings/<lang>.json
//                                  (written whole; keys must exist in the pack's strings/en.json)
// Also accepted: any flat <lang>.json that mixes both; pack keys are routed by matching the packs' en.json.
// Writes 2-space JSON with a trailing newline; reports added / skipped / unknown keys. Never deletes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(here, '../../../..');
const SITE = path.join(ROOT, 'src/i18n');
const EPS = path.join(ROOT, 'src/js/game/episodes');
const LANGS = ['ar', 'de', 'es', 'fr', 'hi', 'it', 'ja', 'pt', 'ru', 'zh'];
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const dir = args.find((a) => !a.startsWith('--')) || '/home/claude/tcd-committee/i18n';

const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const write = (f, obj) => { if (dry) return; fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, `${JSON.stringify(obj, null, 2)}\n`); };

// every pack and its English keys
const packs = [];
for (const s of fs.readdirSync(EPS, { withFileTypes: true })) {
  if (!s.isDirectory()) continue;
  for (const e of fs.readdirSync(path.join(EPS, s.name), { withFileTypes: true })) {
    const en = path.join(EPS, s.name, e.name, 'strings/en.json');
    if (e.isDirectory() && fs.existsSync(en)) packs.push({ name: `${s.name}-${e.name}`, dir: path.join(EPS, s.name, e.name, 'strings'), keys: new Set(Object.keys(read(en))) });
  }
}
const siteEn = read(path.join(SITE, 'en.json'));
const report = [];

function importShared(lang, data) {
  const f = path.join(SITE, `${lang}.json`);
  const site = fs.existsSync(f) ? read(f) : {};
  let added = 0; let kept = 0; const unknown = [];
  const routed = {};
  for (const [k, v] of Object.entries(data)) {
    const pack = packs.find((p) => p.keys.has(k));
    if (pack) { (routed[pack.name] = routed[pack.name] || {})[k] = v; continue; }
    if (!(k in siteEn)) { unknown.push(k); continue; }
    if (k in site) { kept += 1; continue; }
    site[k] = v; added += 1;
  }
  write(f, site);
  report.push(`${lang}: site +${added} (kept ${kept} existing)${unknown.length ? `, unknown ${unknown.length}: ${unknown.slice(0, 5).join(', ')}` : ''}`);
  Object.entries(routed).forEach(([name, obj]) => importPack(name, lang, obj));
}
function importPack(name, lang, data) {
  const pack = packs.find((p) => p.name === name);
  if (!pack) { report.push(`${name}/${lang}: no such pack`); return; }
  const f = path.join(pack.dir, `${lang}.json`);
  const cur = fs.existsSync(f) ? read(f) : {};
  const unknown = Object.keys(data).filter((k) => !pack.keys.has(k));
  const merged = { ...cur };
  Object.entries(data).forEach(([k, v]) => { if (pack.keys.has(k)) merged[k] = v; });
  write(f, merged);
  report.push(`${name}/${lang}: ${Object.keys(data).length - unknown.length} keys${unknown.length ? `, unknown ${unknown.length}` : ''}`);
}

for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
  if (ent.isFile() && /^[a-z]{2}\.json$/.test(ent.name)) {
    const lang = ent.name.slice(0, 2);
    if (lang === 'en' || !LANGS.includes(lang)) continue;
    importShared(lang, read(path.join(dir, ent.name)));
  } else if (ent.isDirectory()) {
    for (const f of fs.readdirSync(path.join(dir, ent.name))) {
      const lang = f.slice(0, 2);
      if (!/^[a-z]{2}\.json$/.test(f) || lang === 'en' || !LANGS.includes(lang)) continue;
      importPack(ent.name, lang, read(path.join(dir, ent.name, f)));
    }
  }
}
console.log(`${dry ? '[dry run] ' : ''}${report.join('\n')}`);
