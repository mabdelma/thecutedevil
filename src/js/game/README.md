# The Cute Devil — the game (play.html)

A silent, comic-book adventure. No puzzles, no fail states, no punishing timers: the player walks the
hero through a scene, touches things, and picks **how** he reacts. Every choice plays a different joke and
the story always moves on.

## Files

| Path | What |
|---|---|
| `play.html` | the page (site shell, i18n boot script, about block) |
| `src/js/game/boot.js` | page script: waits for `app.js` `ready`, then lazy-loads `main.js` |
| `src/js/game/main.js` | screens: episode select, title card, the part, pause, end card |
| `src/js/game/assets.js` | **the one line** that picks the art (`./art/index.js` or `./placeholders.js`) |
| `src/js/game/placeholders.js` | stand-in art with the same keys/classes as ART's contract |
| `src/js/game/engine/` | the engine (below) |
| `src/js/game/episodes/registry.js` | finds series catalogues and packs (no list to edit) |
| `src/js/game/episodes/<series>/<id>/` | episode packs (data, scenes, strings per language) |
| `src/js/game/cast/index.js` | speaking profiles + fallback drawings for the shared cast |
| `src/js/game/kit/` | look builder + talking/segment steps |
| `src/js/game/tools/` | `check-pack.mjs`, `import-translations.mjs` (node) |
| `src/css/game.css` | game UI + placeholder poses (ART's poses live in `src/css/game-art.css`) |

Engine: `stage.js` (scene layers, parallax, world plane, darkness + light pools, entities), `play.js`
(one part: input, camera, hotspots, beats, save), `runner.js` (the step interpreter), `ui.js` (HUD,
choices, captions, GLITCH notifications, close-up panels, toasts), `clock.js` (pause / hurry /
fast-forward), `anchors.js` (named places), `audio.js` (WebAudio synth), `save.js`, `dsl.js` (helpers
that build steps), `art.js` (art lookup with placeholder fallback), `icons.js`, `util.js`.

## Units and art

Scene units: 1 unit ≈ 1 cm, the hero is ~170–196 tall, feet on `scene.floorY`. Every entity is a
`div.g-ent` wrapper (`data-pose`, `data-mood`, `data-face="l|r"`, optional `data-state`) around one SVG
from `characters[key](opts)` / `props[key](opts)`. Facing left mirrors the wrapper's art. Poses and
moods are CSS only (ART's `game-art.css`). The camera shows `viewH` units of height (default 560, capped
at the scene height) and at least ~760 units of width; on tall phones the scene is letterboxed.

## Episode packs (authoring guide)

Every episode is one folder. Nothing else needs editing: the registry finds it (`import.meta.glob`), the
episode select shows it as playable, and its code and strings load lazily, per episode and per language.

```
src/js/game/episodes/
  silent/series.json            the 12 "The Cute Devil" episodes (n, id, title, place keys) — catalogue
  silent/ep01/index.js          the pack: data only (parts, beats, moments, products, extra cast/art)
  silent/ep01/strings/en.json   every pack string (keys keep their names, e.g. game.e1.*)
  silent/ep01/strings/ar.json … the 10 other languages (missing file or key → English, per key)
  inferno/series.json           the 12 "Style Inferno" episodes
  inferno/si01/index.js         proving pack (talking + every segment type)
  inferno/si01/scenes.js        a new scene drawn with ART's helpers (art/util.js)
  inferno/si01/strings/en.json
```

**Add an episode.**
1. Copy `inferno/si01/` (talking) or `silent/ep01/` (silent) to `<series>/<id>/` using the id in `series.json`
   (`ep02`…`ep12`, `si02`…`si12`). The id is also the save key, so never rename it after release.
2. Write `index.js` (format below) and `strings/en.json`. Pack keys: `game.e<N>.*` for silent episodes, `game.si<N>.*` for
   Style Inferno episodes.
3. Run the checker: `node src/js/game/tools/check-pack.mjs <series>/<id>`, fix every ERROR.
4. `npx vite build`, then play it.

**Shared strings** (engine UI, character names, series and episode titles, signs) live in `src/i18n/<lang>.json`
under `game.*` — one place for the translator. Pack strings live in the pack. Game markup uses `data-gt`
(translated by `engine/strings.js`: active pack → other loaded packs → site dictionary → English).

**Translations.** Translators deliver flat files; `node src/js/game/tools/import-translations.mjs [dir]` routes them:
`<dir>/<lang>.json` → shared keys added to `src/i18n/<lang>.json` (existing site keys are never changed), and
`<dir>/<series>-<id>/<lang>.json` → `episodes/<series>/<id>/strings/<lang>.json`. Add `--dry` to preview.

**Scenes.** Reuse ART's scenes (`office`, `casa`, `showSet`, `cafeLucia`, `rooftopStudio`, `alexFlat`, …; spots in
`/home/claude/tcd-committee/art.md`). A new place goes in the pack's `scenes.js`, built with `art/util.js` (`C`,
`svgRoot`, `ink`…), exported as `{ scenes: { name: (opts) => ({ width, height, floorY, wallY, spots, layers }) } }`
and wired with `art: { scenes }` in the pack. Signs read words through `opts.t(key)`.

**Characters.** Use ART's cast (`devil shadow fitna glitch clerk lucia ex stranger crowd mama tanteSoad omar rashid karim
brad vali dash officer`). Speaking profiles (name key, voice pitch/rate/gender/age, portrait) are in
`src/js/game/cast/index.js` (`PROFILES`). A role only one episode needs goes in the pack:
`cast: { bradmom: { name: 'game.si1.name.bradmom', offscreen: true, label: '…', voice: { pitch, rate, gender, age } } }`.
New drawings for a single episode: `art: { characters: { key: (opts) => '<svg …>' } }` (same part classes).
**Brie is never drawn**: `line('brie', …)` shows the "behind the camera" label and ART's `cameraBehind` cue.

**Dialogue (talking series).**
`line(who, key, { mood, pose, label, style })` shows a subtitle box (portrait, name, text; tap / Enter / the arrow to
advance). Speakers talk in-world (`talk` pose). Voice: the HUD and pause menu have a voice toggle (off by default)
and an "auto lines" toggle; with voice on, `speechSynthesis` speaks the line in the active language with the
speaker's profile, picking the best voice for that language. If there is none, subtitles only, never an error.
`meow(key)`: Fitna meows, GLITCH "translates" (wrongly) in her own style. The Shadow speaks in his own dark box.
Choices after a line appear in the same dock (inline replies).

**Style Inferno segments** (all data, never fail; build them with `engine/dsl.js`):
- `segment(titleKey, subKey)`: the stinger card ("devil’s advice", "POV: …").
- `outfit(id, { char: 'brad', title, slots: [{ id: 'top', locked: true, wear: 'mom-shirt' }, { id, prompt, options: [{ id, label, wear, steps }] }] })`:
  dress a character with ART's wardrobe (`OUTFIT_KEYS`); the locked slot is the mom's piece and always stays; the
  character in the scene wears the result. Without `char`, `base`/`piece` use the look builder (`kit/look.js`).
- `pick5(id, { char, base: ['beige-set'], prompt, seconds: 5, autoPick, options: [{ id, label, wear, steps }], timeUp: [steps] })`:
  the 5-second challenge; when time runs out the game picks `autoPick` and plays `timeUp` (a joke). Pausing stops it.
- `reacts(id, { title, cards: [{ look, caption, options: [{ id, label, steps }] }] })`: Devil Reacts card viewer with
  drawn fictional outfits (`kit/look.js`). Mock the clothes, never the person.
- `court(id, { comments: [{ user, text, likes, options: [...] }] })`: Comment Court with fictional comments.
- `buyit(productId, { title, caption, steps })`: The Devil Made Me Buy It — the real product's art and name, no price,
  no link (the end card links it). Max 5 products per episode (`products: [...]`).

**Moments**: 4–8 per episode, `{ id, part, icon, title, text }`; award with `moment(id)`. Icons are any art spec:
`'prop:jasmine'`, `'char:fitna'`, `{ char: 'brad', outfit: ['mom-shirt'] }`, `{ look: {...} }`, `'ui:sparkle'`.

**Checker** (`tools/check-pack.mjs`): every referenced key exists (pack `en.json` or `src/i18n/en.json`); each other
language has the same keys, placeholders and tags; every scene, prop, character, wardrobe key and speaker resolves;
every entity, hotspot and anchor used by a step exists; moments ≥ 4 and awardable; every beat can play
(hotspot targets exist when the beat starts); products exist. Exit code 1 on errors.

### Pack shape

```js
export default {
  id: 'si01', n: 1, talking: true,               // id = folder name = save key
  title: 'game.si.ep.1.title', place: 'game.si.ep.1.place',
  endStamp: 'game.si1.stamp',                    // word stamped on the episode end card (optional)
  parts: { a: partA, b: partB },                 // order = play order; the next part unlocks after the previous
  cast: { /* extra speaking roles */ },
  art: { scenes, characters, props },            // optional additions (pack art wins over ART)
  moments: [{ id, part: 'a', icon, title, text }],
  products: ['halos-off-hoodie'],                // ids from src/js/products.js; unknown ids are skipped
};
```

### Part shape

```js
{
  title, place,               // i18n keys (title card, HUD)
  sfx, titleArt, endStamp,    // title-card sound word, title-card art spec, end-card stamp (all optional)
  scene: 'office',            // key in ART's scenes
  theme: 'charming',          // or 'mysterious' (the tiny synth theme, when sound is on)
  viewH: 560, dark: 0,        // visible height; starting darkness 0..1
  bounds: [60, '@exit'],      // where the hero may walk (numbers or anchors)
  anchors: { counter: 2700, queueScreen: { x: 650, y: 250 }, fire: '@chairRowA+150' },
  props: [{ id, key, x: '@counter', y?, z?, opts?, cls? }],
  cast:  [{ id, key, x, face: 'l', pose: 'sit', mood?, z?, opts? }],  // must include 'devil' and 'shadow'
  hotspots: { counter: { target: 'counter', icon: 'ui:talk', label: 'game.e1.a.hs.counter', stand: -150, range: 170 } },
  beats: [ /* in order */
    { id: 'intro', auto: true, steps: [...] },                 // plays at once
    { id: 'counter', hotspot: 'counter', goal: 'key', steps }, // plays when the player acts there
    { id: 'campfire', reach: { gt: '@hall' }, goal, steps },   // plays when the hero walks past x
  ],
  sides: [{ id: 'plant', hotspot: 'plant', after?: 'beatId', before?: 'beatId', steps }],  // optional, once each
}
```

**Anchors.** `'@name'`, `'@name+40'`, `'@name-120'`. ART's `scene.spots[name]` wins (a number = x on the
floor; `{ x, bottomY }` = x and a lift of `floorY - bottomY`); the part's `anchors` are the fallback. An
unknown name falls back to the entity with that id (`'@devil+30'`). Props placed at a spot take the
spot's lift unless `y` is given; `y: '@speaker+18'` = that spot's lift + 18.

**Hotspots.** `stand` = where the hero stops, relative to the target (else `dist` on his side);
`range` = how near "near" is. The current beat's hotspot is the goal (arrow + HUD goal text + edge
arrow); available sides show as smaller bubbles.

### Steps (build them with `engine/dsl.js`)

| Step | Fields | Notes |
|---|---|---|
| `walk` | `who, to, speed?, face?` | `to` = number, anchor or `{ who, dx }` |
| `tp` | `who, to, y?, face?` | instant |
| `face` | `who, dir` | `'l'`, `'r'` or an entity id to look at |
| `pose` | `who, pose?, mood?, ms?` | with `ms`, goes back to idle after |
| `say` | `who, text?, icon?, ms?, wait?` | emote bubble: an icon spec or ≤ 3 words (i18n key) |
| `sfx` | `cue, caption?` | synth cue + caption (captions always show) |
| `wait` | `ms` | |
| `cam` | `to, ms` / `follow: true` | pan, then give the camera back |
| `meter` | `by` | Nervous meter 0..100, flavour only |
| `flag` | `set: {}` | state flags; `pick_<choiceId>` is set by every choice |
| `moment` | `id` | collectible card (saved for good) |
| `choice` | `id, prompt, options:[{ id, icon, label, steps }]` | 2–3 options; keys 1–3 |
| `if` | `flag, eq?, then, else` or `when(flags)` | |
| `all` / `bg` | `steps` | parallel / fire and forget |
| `show` `hide` `remove` `spawn` | `id` / `def` | |
| `set` | `id, opts` | re-render with new art options (`'t:key'` values are translated) |
| `state` | `id, value` | wrapper `data-state` (ART prop states) |
| `swap` | `id, key` | same entity, other drawing |
| `cls` | `id, add?, remove?, ms?` | game effect classes (`is-fire`, `is-wall`, `is-hood`…) |
| `move` | `id, to?, y?, ms?, arc?` | tween a prop/character |
| `carry` / `drop` | `id, who, dx, dy` | a prop follows someone |
| `detach` / `attach` | `who='shadow'` | the shadow acts on its own / comes back |
| `ritual` | `perfume` | spray + confident close-up smile |
| `panel` | `kind, items:[{ art, text?, big?, cls? }], caption, ms` | manga close-up |
| `stamp` `sign` | `at, text, y?` | stamped word / world sign (i18n key) |
| `cloud` | `at, kind, y?, size?, ms?` | perfume cloud (secret, sweet, midnight, alibi) |
| `fx` | `kind: 'flash' \| 'shake'` | skipped under reduced motion |
| `dark` `light` | `level, ms` / `id, at, r, y` | darkness and light pools |
| `notify` | `text, icon?, from?` | GLITCH notification |
| `count` | `id, from, to, ms` | animate a numeric art option (queue screen) |
| `theme` | `name` | music theme |
| `state` | `id, value` | ART prop states (`on`, `jackpot`, `denied`, `open`…) |
| `line` | `who, text, mood?, pose?, label?, style?` | talking: subtitle + optional voice |
| `meow` | `text, meow?` | Fitna + GLITCH's (wrong) translation |
| `segment` `outfit` `pick5` `reacts` `court` `buyit` | see above | Style Inferno segments |

Icon specs: `ui:hand`, `prop:perfume:alibi`, `prop:sock:red`, `prop:phone:violet`, `char:fitna`,
`char:crowd:0`, `horns`, `face`, `logo`.

## Save and resume

`localStorage['tcd:game']` keeps sound, all moments ever found, the reactions seen per choice, and per
episode `{ done, next, cur: { part, log } }`. The log lists every beat and side played with its picks;
a reload replays the log instantly (clock fast-forward) and continues at the same beat.

## Controls

Keyboard: ← → / A D walk, Enter / Space / E act, 1 2 3 choose, hold Enter to hurry a scene, Esc / P pause.
Touch / mouse: tap the floor to walk, tap a bubble to act, tap a card to choose, hold on the scene to hurry.

## Debug

`play.html?gamedebug=1` exposes `window.__tcdGame` (`current.ctrl.stats()`, `store`).
