// Dev-only gallery for the game art (not a build input). Open /src/js/game/art/gallery.html with vite.
// URL params: only=chars|props|scenes|ui|lineup · char=<key> · scale=<px per scene unit> · dark=1
import { characters, props, scenes, ui, OUTFIT_KEYS } from './index.js';

const q = new URLSearchParams(location.search);
const only = q.get('only');
const scale = Number(q.get('scale') || 1.1);
const app = document.getElementById('app');
if (q.get('dark')) document.body.classList.add('dark');
document.getElementById('bg').addEventListener('click', () => document.body.classList.toggle('dark'));

const POSES = ['idle', 'walk', 'talk', 'spray', 'point', 'hide', 'sit', 'scared', 'celebrate', 'sneeze', 'sleep'];
const EXTRA = { shadow: ['betray', 'rescue', 'sneak', 'stretch'], glitch: ['whistle'], clerk: ['stamp'] };
const MOODS = ['neutral', 'smug', 'nervous', 'panic', 'happy', 'sad'];
const t = (k) => ({ 'game.sign.office': 'Foreigners’ Office', 'game.sign.cafe': 'Café Lucía' }[k] || k);

function sized(html, s = scale) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html.trim();
  const svg = tpl.content.firstElementChild;
  const vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  svg.setAttribute('width', String(Math.round(vb[2] * s)));
  svg.setAttribute('height', String(Math.round(vb[3] * s)));
  return svg;
}
function cell(svg, label, attrs = {}, dark = false) {
  const c = document.createElement('div');
  c.className = `cell${dark ? ' dark' : ''}`;
  const st = document.createElement('div');
  st.className = 'stage floor';
  Object.entries(attrs).forEach(([k, v]) => st.setAttribute(k, v));
  st.appendChild(svg);
  c.appendChild(st);
  const s = document.createElement('small');
  s.textContent = label;
  c.appendChild(s);
  return c;
}
function section(title, id) {
  const s = document.createElement('section');
  s.id = id;
  const h = document.createElement('h2');
  h.textContent = title;
  s.appendChild(h);
  app.appendChild(s);
  return s;
}
function row(sec) {
  const r = document.createElement('div');
  r.className = 'row';
  sec.appendChild(r);
  return r;
}

const charKeys = q.get('char') ? [q.get('char')] : Object.keys(characters);
const make = (k, o = {}) => (k.startsWith('crowd') ? characters.crowd({ variant: Number(k.slice(5) || 0), ...o }) : characters[k](o));

// ---- lineup
if (!only || only === 'lineup' || only === 'chars') {
  const sec = section('Lineup (same scale, feet on one line)', 'lineup');
  const r = row(sec);
  ['devil', 'shadow', 'fitna', 'glitch', 'clerk', 'lucia', 'ex', 'stranger', 'crowd0', 'crowd1', 'crowd2', 'crowd3', 'crowd4'].forEach((k) => {
    r.appendChild(cell(sized(make(k)), k, { 'data-pose': q.get('pose') || 'idle', 'data-mood': q.get('mood') || 'neutral' }));
  });
  const r2 = row(sec);
  ['devil', 'shadow', 'clerk', 'glitch', 'fitna'].forEach((k) => r2.appendChild(cell(sized(make(k)), `${k} (dark)`, { 'data-pose': 'idle', 'data-mood': 'neutral' }, true)));
}

// ---- characters × poses × moods
if (!only || only === 'chars') {
  const keys = q.get('char') ? charKeys : ['devil', 'shadow', 'fitna', 'glitch', 'clerk', 'lucia', 'ex', 'stranger', 'crowd0', 'crowd1', 'crowd2', 'crowd3', 'crowd4'];
  keys.forEach((k) => {
    const sec = section(`${k}: poses`, `c-${k}`);
    const r = row(sec);
    [...POSES, ...(EXTRA[k] || [])].forEach((p) => r.appendChild(cell(sized(make(k)), p, { 'data-pose': p, 'data-mood': 'neutral' })));
    const r2 = row(sec);
    MOODS.forEach((m) => r2.appendChild(cell(sized(make(k), scale * 1.6), `mood ${m}`, { 'data-pose': 'idle', 'data-mood': m })));
  });
}

// ---- props
if (!only || only === 'props') {
  const sec = section('Props (scale 2)', 'props');
  const r = row(sec);
  const list = [
    ['ticketMachine', {}], ['ticketStrip', { count: 8, last: 47 }], ['queueScreen', { number: 47 }], ['vendingMachine', { coin: true }],
    ['photoBooth', { photo: 'horns' }], ['chair', {}], ['chairRow', { count: 4 }], ['counter', { stampText: 'REGISTRADO' }], ['stamp', {}], ['stamp', { text: 'REGISTRADO' }],
    ['folder', {}], ['paper', {}], ['coin', {}], ['powerBank', {}], ['powerBank', { level: 1 }], ['powerBank', { glow: true }], ['cable', {}], ['deskLamp', {}], ['deskLamp', { on: false }],
    ['perfume', { name: 'secret' }], ['perfume', { name: 'sweet' }], ['perfume', { name: 'midnight' }], ['perfume', { name: 'alibi' }],
    ['hoodie', {}], ['sock', { color: 'red' }], ['sock', { color: 'cream' }],
    ['phone', { screen: 'off' }], ['phone', { screen: 'ex' }], ['phone', { screen: 'violet' }], ['phone', { screen: 'glitch' }],
    ['smartLock', {}], ['smartLock', { state: 'denied' }], ['smartLock', { state: 'ok' }], ['door', {}], ['door', { jasmine: true }], ['sofa', {}], ['coatRack', {}],
    ['perfumeShelf', {}], ['balconyDoor', { cafe: 'CAFÉ LUCÍA' }], ['balconyDoor', { open: true }], ['speaker', {}], ['fan', { on: true }], ['broom', {}], ['jasmine', {}], ['plant', {}],
    ['window', { view: 'day' }], ['window', { view: 'night' }], ['desk', {}], ['sideTable', {}],
  ];
  list.forEach(([k, o]) => r.appendChild(cell(sized(props[k](o), 2), `${k} ${Object.values(o).join(' ')}`.trim(), { 'data-state': o.on ? 'on' : '' })));
  const r2 = row(sec);
  [['perfume', { name: 'secret' }], ['powerBank', {}], ['sock', {}], ['phone', { screen: 'ex' }], ['smartLock', {}], ['speaker', {}], ['cable', {}]].forEach(([k, o]) => r2.appendChild(cell(sized(props[k](o), 2), k, {}, true)));
}

// ---- scenes (composed with props + characters at the documented spots)
function place(stage, svgHtml, x, bottomY, s, attrs = {}, z = 1, flip = false) {
  const svg = sized(svgHtml, s);
  const vb = svg.getAttribute('viewBox').split(/\s+/).map(Number);
  const w = vb[2] * s;
  const h = vb[3] * s;
  const d = document.createElement('div');
  d.className = 'placed';
  Object.entries(attrs).forEach(([k, v]) => d.setAttribute(k, v));
  d.style.cssText = `left:${x * s - w / 2}px;top:${bottomY * s - h}px;width:${w}px;height:${h}px;z-index:${z};${flip ? 'transform:scaleX(-1);' : ''}`;
  d.appendChild(svg);
  stage.appendChild(d);
}
function sceneStage(sec, sc, s) {
  const built = sc({ t });
  const stage = document.createElement('div');
  stage.className = 'scene';
  stage.style.width = `${built.width * s}px`;
  stage.style.height = `${built.height * s}px`;
  built.layers.forEach((l) => {
    const svg = sized(l.svg, s);
    svg.style.position = 'absolute';
    stage.appendChild(svg);
  });
  sec.appendChild(stage);
  return { stage, built };
}
if (!only || only === 'scenes') {
  const s = Number(q.get('sscale') || 0.62);
  const sec = section('Scene: office (Málaga foreigners’ office) with props at the documented spots', 'scene-office');
  const { stage, built } = sceneStage(sec, scenes.office, s);
  const F = built.floorY;
  const sp = built.spots;
  const P = (h, x, y = F, a = {}, z = 1, flip) => place(stage, h, x, y, s, a, z, flip);
  P(props.ticketMachine({}), sp.ticketMachine, F - 6);
  P(props.queueScreen({ number: 46 }), sp.queueScreen.x, sp.queueScreen.bottomY);
  P(props.chair({}), sp.firstChair, F - 12);
  P(characters.shadow({}), sp.firstChair + 6, F - 6, { 'data-pose': 'hide', 'data-mood': 'panic' }, 2);
  P(props.chairRow({ count: 4 }), sp.chairRowA, F - 12);
  P(props.chairRow({ count: 4 }), sp.chairRowB, F - 12);
  P(characters.crowd({ variant: 0 }), sp.chairRowA - 92, F - 12, { 'data-pose': 'sit', 'data-mood': 'neutral' }, 2);
  P(characters.crowd({ variant: 1 }), sp.chairRowA + 46, F - 12, { 'data-pose': 'sit', 'data-mood': 'sad' }, 2);
  P(characters.stranger({}), sp.chairRowB - 46, F - 12, { 'data-pose': 'sit', 'data-mood': 'happy' }, 2);
  P(characters.crowd({ variant: 3 }), sp.chairRowB + 92, F - 12, { 'data-pose': 'sleep', 'data-mood': 'neutral' }, 2);
  P(props.vendingMachine({ coin: true }), sp.vendingMachine, F - 8);
  P(props.photoBooth({}), sp.photoBooth, F - 8);
  P(props.plant({}), sp.plant, F - 10);
  P(characters.clerk({}), sp.counter, F - 14, { 'data-pose': 'idle', 'data-mood': 'neutral' }, 1);
  P(props.counter({}), sp.counter, F, {}, 3);
  P(characters.crowd({ variant: 2 }), 1100, F + 6, { 'data-pose': 'walk', 'data-mood': 'neutral' }, 4, true);
  P(characters.shadow({}), sp.customerSpot - 30, F + 2, { 'data-pose': 'idle', 'data-mood': 'smug' }, 4);
  P(characters.devil({}), sp.customerSpot, F + 4, { 'data-pose': 'talk', 'data-mood': 'nervous' }, 5);
  P(characters.ex({}), 1420, F + 8, { 'data-pose': 'walk', 'data-mood': 'neutral' }, 4, true);
  P(characters.fitna({}), 300, F + 10, { 'data-pose': 'idle' }, 5);

  const sec2 = section('Scene: Casa Diablito (night) with props at the documented spots', 'scene-casa');
  const c = sceneStage(sec2, scenes.casa, s);
  const st2 = c.stage;
  const F2 = c.built.floorY;
  const sp2 = c.built.spots;
  const Q = (h, x, y = F2, a = {}, z = 1, flip) => place(st2, h, x, y, s, a, z, flip);
  Q(props.door({ jasmine: true }), sp2.door, F2 - 4);
  Q(props.smartLock({ state: 'denied' }), sp2.smartLock.x, sp2.smartLock.bottomY, {}, 2);
  Q(props.coatRack({}), sp2.coatRack, F2 - 6);
  Q(props.perfumeShelf({}), sp2.perfumeShelf, F2 - 8);
  Q(props.sofa({}), sp2.sofa, F2 - 6);
  Q(props.sideTable({}), sp2.sideTable, F2 - 8);
  Q(props.speaker({}), sp2.speaker.x, sp2.speaker.bottomY, {}, 2);
  Q(characters.glitch({}), sp2.speaker.x, sp2.speaker.bottomY - 18, { 'data-pose': 'idle', 'data-mood': 'smug' }, 3);
  Q(props.desk({}), sp2.desk, F2 - 6);
  Q(props.deskLamp({}), sp2.deskLamp.x, sp2.deskLamp.bottomY, {}, 2);
  Q(props.fan({ on: true }), sp2.fan.x, sp2.fan.bottomY, { 'data-state': 'on' });
  Q(props.balconyDoor({ cafe: 'CAFÉ LUCÍA' }), sp2.balconyDoor, F2 - 4);
  Q(props.plant({}), sp2.plant, F2 - 8);
  Q(characters.fitna({}), sp2.balconyDoor - 40, F2 + 4, { 'data-pose': 'walk' }, 4, true);
  Q(characters.shadow({}), sp2.sofa - 140, F2 + 2, { 'data-pose': 'hide', 'data-mood': 'panic' }, 2);
  Q(characters.devil({}), sp2.landing, F2 + 6, { 'data-pose': 'idle', 'data-mood': 'nervous' }, 5);
  Q(characters.devil({}), sp2.sofa + 260, F2 + 6, { 'data-pose': 'scared', 'data-mood': 'panic' }, 5);
  Q(props.phone({ screen: 'violet' }), sp2.sofa + 330, F2 + 2, {}, 6);
}

// ---- UI icons
if (!only || only === 'ui') {
  const sec = section('HUD icons (48px, cream / dark)', 'ui');
  const r = row(sec);
  r.classList.add('grid-ui');
  Object.keys(ui).forEach((k) => r.appendChild(cell(sized(ui[k]({}), 1), k)));
  const r2 = row(sec);
  r2.classList.add('grid-ui');
  Object.keys(ui).forEach((k) => r2.appendChild(cell(sized(ui[k]({}), 1), k, {}, true)));
}

// ======================= ROUND 2 =======================
const R2 = ['mama', 'tanteSoad', 'omar', 'rashid', 'karim', 'brad', 'vali', 'dash', 'officer'];
if (!only || only === 'r2cast') {
  const sec = section('Round 2 cast lineup (with the devil, Lucía and the clerk for scale)', 'r2-lineup');
  const r = row(sec);
  ['devil', 'lucia', ...R2].forEach((k) => r.appendChild(cell(sized(make(k)), k, { 'data-pose': q.get('pose') || 'idle', 'data-mood': q.get('mood') || 'neutral' })));
  ['es', 'ae', 'eg', 'airport'].forEach((c) => r.appendChild(cell(sized(characters.clerk({ country: c })), `clerk ${c}`, { 'data-pose': 'idle', 'data-mood': 'neutral' })));
  const r2 = row(sec);
  R2.forEach((k) => r2.appendChild(cell(sized(make(k), scale * 0.9), `${k} walk`, { 'data-pose': 'walk', 'data-mood': 'neutral' })));
  const r3 = row(sec);
  R2.forEach((k) => r3.appendChild(cell(sized(make(k), scale * 0.9), `${k} sit`, { 'data-pose': 'sit', 'data-mood': 'happy' })));
  const r4 = row(sec);
  ['smug', 'nervous', 'panic', 'happy', 'sad'].forEach((m, i) => r4.appendChild(cell(sized(make(R2[(i * 2) % R2.length]), scale * 1.4), `${R2[(i * 2) % R2.length]} ${m}`, { 'data-pose': 'talk', 'data-mood': m })));
  ['celebrate', 'point', 'scared', 'sneeze'].forEach((p, i) => r4.appendChild(cell(sized(make(R2[(i * 2 + 1) % R2.length]), scale * 1.1), `${R2[(i * 2 + 1) % R2.length]} ${p}`, { 'data-pose': p, 'data-mood': 'neutral' })));
}
if (!only || only === 'wardrobe') {
  const sec = section('Wardrobe (outfits) on the devil, Brad and Omar', 'wardrobe');
  const r = row(sec);
  OUTFIT_KEYS.forEach((k) => r.appendChild(cell(sized(characters.devil({ outfit: [k] }), scale * 0.95), k, { 'data-pose': 'idle', 'data-mood': 'neutral' })));
  const r2 = row(sec);
  [['coat', 'scarf', 'beanie'], ['cardigan-open', 'sneakers-white'], ['suit', 'sneakers-white'], ['halos-off-hoodie', 'cap', 'two-sides-socks'], ['mom-shirt', 'cardigan-shoulders'], ['nice-guy-tee', 'sneakers-chunky']].forEach((o) => r2.appendChild(cell(sized(characters.devil({ outfit: o }), scale * 0.95), o.join(' + '), { 'data-pose': 'idle', 'data-mood': 'smug' })));
  [['cardigan-buttoned'], ['cardigan-open'], ['cardigan-shoulders'], ['coat', 'scarf', 'beanie']].forEach((o) => r2.appendChild(cell(sized(characters.brad({ outfit: ['beige-set', ...o] }), scale * 0.95), `brad ${o.join('+')}`, { 'data-pose': 'idle', 'data-mood': 'neutral' })));
  [['halos-off-hoodie', 'cap'], ['suit']].forEach((o) => r2.appendChild(cell(sized(characters.omar({ outfit: o }), scale * 0.95), `omar ${o.join('+')}`, { 'data-pose': 'idle', 'data-mood': 'neutral' })));
  const r3 = row(sec);
  ['walk', 'spray', 'sit', 'celebrate'].forEach((p) => r3.appendChild(cell(sized(characters.devil({ outfit: ['coat', 'scarf', 'beanie', 'sneakers-chunky'] }), scale * 0.95), `layers ${p}`, { 'data-pose': p, 'data-mood': 'happy' })));
}
if (!only || only === 'r2props') {
  const sec = section('Round 2 props (scale 1.4)', 'r2-props');
  const r = row(sec);
  [['videoCall', { who: 'mama', label: 'Mama' }], ['videoCall', { who: 'rashid', device: 'laptop', label: 'Mr Rashid' }], ['videoCall', { who: 'tanteSoad' }], ['cameraBehind', {}], ['diablito', {}], ['diablito', { lights: true, cable: false }],
    ['suitcase', { bulging: true }], ['suitcase', { color: 'purple' }], ['luggageScale', { kg: 32 }], ['securityScanner', {}], ['securityScanner', { state: 'ok' }], ['lectern', {}], ['projector', { glitchy: true }], ['ringLight', {}], ['clothesRail', {}], ['mirror', {}],
    ['kahkBox', { open: true }], ['kahkBox', {}], ['tablet', {}], ['evCharger', { busy: true }], ['goat', {}], ['goat', { cap: true }], ['cafeTable', { menu: 'DIABLITO' }], ['examDesk', {}], ['balloonK', {}], ['balloonK', { deflated: true }], ['stageScreen', { text: 'PINCH' }], ['stageScreen', { safe: true, text: 'SAFE MODE' }],
  ].forEach(([k, o]) => r.appendChild(cell(sized(props[k](o), 1.4), `${k} ${Object.values(o).join(' ')}`.trim(), { 'data-pose': 'talk', 'data-mood': 'happy' })));
}
if (!only || only === 'r2scenes') {
  const s = Number(q.get('sscale') || 0.5);
  const keys = q.get('scene') ? [q.get('scene')] : ['valladolidHall', 'examHall', 'alexFlat', 'eidAlex', 'diablitoInterior', 'road', 'desertSunset', 'alexAirport', 'abuDhabiTower', 'demoStage', 'malagaNight', 'cafeLucia', 'residencyOffice', 'rooftopStudio', 'showSet'];
  const DEV = (st, x, F, pose = 'idle', mood = 'neutral', o = {}) => place(st, characters.devil(o), x, F + 4, s, { 'data-pose': pose, 'data-mood': mood }, 5);
  keys.forEach((k) => {
    const sec = section(`Scene: ${k}`, `s2-${k}`);
    const { stage, built } = sceneStage(sec, scenes[k], s);
    const F = built.floorY;
    const sp = built.spots;
    const P = (h, x, y = F, a = {}, z = 2, flip) => place(stage, h, x, y, s, a, z, flip);
    const C = (key, x, pose = 'idle', mood = 'neutral', o = {}, z = 4) => P(characters[key](o), x, F + 4, { 'data-pose': pose, 'data-mood': mood }, z);
    switch (k) {
      case 'valladolidHall': P(props.lectern({}), sp.lectern, F - 6); P(props.projector({ glitchy: true }), sp.projector.x, sp.projector.bottomY); C('omar', sp.omarSeat, 'sit', 'neutral'); DEV(stage, sp.lectern + 90, F, 'talk', 'nervous'); break;
      case 'examHall': P(props.examDesk({}), sp.omarDesk, F - 4); C('omar', sp.omarDesk, 'sit'); P(props.examDesk({}), sp.emptyDesk, F - 4); DEV(stage, sp.proctorDesk, F, 'point', 'smug'); break;
      case 'alexFlat': C('mama', sp.diningTable - 80, 'talk', 'happy'); C('tanteSoad', sp.sofa - 60, 'sit', 'happy'); DEV(stage, sp.sofa + 60, F - 6, 'sit', 'nervous'); break;
      case 'eidAlex': P(props.kahkBox({ open: true }), sp.kahkTable, F - 82); C('mama', sp.kahkTable + 120, 'celebrate', 'happy'); DEV(stage, sp.door + 160, F, 'walk', 'happy'); break;
      case 'diablitoInterior': P(characters.glitch({}), sp.dashScreen.x, sp.dashScreen.bottomY - 10, { 'data-pose': 'idle', 'data-mood': 'smug' }, 3); break;
      case 'road': P(props.evCharger({ busy: true }), sp.charger, F - 66); P(props.diablito({}), sp.start + 150, F); sp.goats.forEach((x, i) => P(props.goat({ cap: i === 1 }), x, F - 76 - i * 6)); C('karim', sp.charger + 90, 'talk', 'smug'); break;
      case 'desertSunset': P(props.diablito({}), sp.car, F); P(characters.shadow({}), sp.stopPoint, F + 2, { 'data-pose': 'idle', 'data-mood': 'sad' }, 4); DEV(stage, sp.stopPoint - 120, F, 'idle', 'sad'); break;
      case 'alexAirport': P(props.luggageScale({ kg: 32 }), sp.scale, F - 6); P(props.suitcase({ bulging: true }), sp.scale - 6, F - 22, {}, 3); C('clerk', sp.checkIn, 'talk', 'neutral', { country: 'airport' }, 1); P(props.securityScanner({}), sp.security, F - 4); DEV(stage, sp.scale + 110, F, 'scared', 'panic'); break;
      case 'abuDhabiTower': C('rashid', sp.rashidSeat, 'sit', 'happy', {}, 1); DEV(stage, sp.heroSeat + 80, F, 'talk', 'nervous'); break;
      case 'demoStage': P(props.stageScreen({ text: 'PINCH' }), sp.stageScreen.x, sp.stageScreen.bottomY); P(props.lectern({}), sp.podium, F - 6); P(props.balloonK({}), sp.karimBooth, F - 10); DEV(stage, sp.centreStage - 160, F, 'point', 'smug'); C('karim', sp.karimBooth - 100, 'idle', 'smug'); C('rashid', sp.rashidSeat, 'sit', 'neutral', {}, 6); break;
      case 'malagaNight': P(props.cafeTable({}), sp.cafeTerrace, F - 4); C('lucia', sp.cafeDoor, 'idle', 'smug'); DEV(stage, sp.cafeTerrace - 160, F, 'walk', 'neutral'); break;
      case 'cafeLucia': sp.tables.forEach((x) => P(props.cafeTable({}), x, F - 4)); C('lucia', sp.lucia, 'idle', 'smug', {}, 1); C('brad', sp.tables[1] + 70, 'idle', 'happy'); DEV(stage, sp.counter - 200, F, 'talk', 'happy'); break;
      case 'residencyOffice': P(props.ticketMachine({}), sp.ticketMachine, F - 6); C('officer', sp.officerCounter, 'talk', 'happy', {}, 1); C('clerk', sp.printShopDoor, 'idle', 'neutral', { country: 'ae' }, 3); DEV(stage, sp.officerCounter - 160, F, 'celebrate', 'happy'); break;
      case 'rooftopStudio': P(props.clothesRail({}), sp.clothesRail, F - 6); P(props.mirror({}), sp.mirror, F - 6); P(props.ringLight({}), sp.softbox[1], F - 6); C('ex', sp.modelMark, 'idle', 'neutral', {}, 3); P(characters.shadow({}), 420, F + 2, { 'data-pose': 'hide', 'data-mood': 'panic' }, 4); DEV(stage, 560, F, 'scared', 'panic'); break;
      case 'showSet': P(props.ringLight({}), sp.ringLight, F - 6); P(props.cameraBehind({}), sp.cameraBehind, F - 4, {}, 6); P(props.clothesRail({}), sp.clothesRail, F - 6); P(props.mirror({}), sp.mirror, F - 6); P(props.speaker({}), sp.speaker.x, sp.speaker.bottomY); C('vali', sp.guest, 'talk', 'smug'); DEV(stage, sp.host, F, 'point', 'smug', { outfit: ['cardigan-open'] }); break;
      default: break;
    }
  });
}
window.__galleryReady = true;
