// The Cute Devil game — Episode 2 "Small Change" (Valladolid, with calls from Abu Dhabi and Alexandria).
// Data only; the engine plays it. Every visible word is an i18n key in ./strings/en.json.
// Part A "El Circuito Humano": a lecture in the old stone hall against Omar's AI shortcuts (the moody projector,
//   the frozen Secret crown, the late student in a purple coat, the shadow yanks Omar's charger, the lamp ring
//   lights over his head, 30 students make a human circuit, the AI says "Ask your teacher", "Teacher · 34" → "Legend").
// Part B "Small Change": 2 a.m. Mr Rashid's "small change" from Abu Dhabi + Mama (and Tante Soad) from Alexandria,
//   one earbud per city, Midnight vs incense, the pinch, the biscuit relay, Mama's purple-flower photo, page 34,
//   "Yes!" in the wrong ear, the shadow introduces the two screens, "Mama: did you eat?".
// Spoken words (bible: under 5 per part) — A: "¿Qué?" (one option only). B: "Small change." (Mr Rashid), "Yes!", "Tamam."
import {
  state, walk, tp, face, pose, mood, say, emote, sfx, wait, cam, follow, meter, flag, moment, choice, opt, when, all, bg,
  show, hide, set, swap, spawn, remove, z, cls, uncls, move, carry, drop, detach, attach, ritual, panel, stamp,
  cloud, dark, light, notify, theme, near,
} from '../../../engine/dsl.js';
import { scenes, props, logoCard, pinch, folderPage, purpleCall, circuit } from './scenes.js';

const K = (k) => `game.e2.${k}`;
const ROW = ['st1', 'st2', 'st3', 'st4', 'st5', 'st6'];
const rowAll = (fn) => all(...ROW.map(fn));
const S = (svg) => ({ svg });

/* ==================================================================== PART A — El Circuito Humano */
const partA = {
  title: K('a.title'),
  place: K('a.place'),
  sfx: K('a.sfx'),
  titleArt: 'prop:projector',
  endStamp: K('a.sign.circuit'),
  scene: 'valladolidHall',
  theme: 'charming',
  viewH: 560,
  bounds: [60, '@stoneStairs'],
  // ART's valladolidHall spots win (entrance 110, lectern 640, projector {1180,300}, window1 360, stoneStairs 2290…)
  anchors: { entrance: 110, lectern: 640, projector: { x: 1180, y: 90 }, window1: 360, stoneStairs: 2290, rowA: 1440, rowB: 1900, strip: 1260, board: { x: 560, y: 150 }, radiator: 360, badge: 215, chainStart: 720 },
  props: [
    { id: 'badgeReader', key: 'e2BadgeReader', x: '@badge', y: 0, z: 8 },
    { id: 'radiator', key: 'e2Radiator', x: '@radiator', y: 4, z: 6 },
    { id: 'boardSpot', key: 'gmSpot', x: '@board', y: 140, opts: { w: 190, h: 100 } },
    { id: 'lectern', key: 'lectern', x: '@lectern', y: 0, z: 14 },
    { id: 'projector', key: 'projector', x: '@projector', opts: { on: false } },
    { id: 'strip', key: 'e2PowerStrip', x: '@strip', y: 0, z: 16 },
    { id: 'rowA', key: 'chairRow', x: '@rowA', y: 0, opts: { count: 4 } },
    { id: 'rowB', key: 'chairRow', x: '@rowB', y: 0, opts: { count: 4 } },
  ],
  cast: [
    { id: 'st1', key: 'crowd', opts: { variant: 1 }, x: '@rowA-138', pose: 'sit', face: 'l' },
    { id: 'st2', key: 'crowd', opts: { variant: 2 }, x: '@rowA-46', pose: 'sit', face: 'l' },
    { id: 'omar', key: 'omar', x: '@rowA+46', pose: 'sit', face: 'l', mood: 'neutral' },
    { id: 'st3', key: 'crowd', opts: { variant: 3, outfit: ['beanie'] }, x: '@rowA+138', pose: 'sit', face: 'l' },
    { id: 'st4', key: 'crowd', opts: { variant: 4, outfit: ['scarf'] }, x: '@rowB-138', pose: 'sit', face: 'l' },
    { id: 'st5', key: 'crowd', opts: { variant: 1, outfit: ['coat'] }, x: '@rowB+46', pose: 'sleep', face: 'l' },
    { id: 'st6', key: 'crowd', opts: { variant: 2, outfit: ['beanie', 'scarf'] }, x: '@rowB+138', pose: 'sit', face: 'l' },
    { id: 'shadow', key: 'shadow', x: 60, z: 29 },
    { id: 'devil', key: 'devil', x: 80, face: 'r' },
  ],
  hotspots: {
    lectern: { target: 'lectern', icon: 'ui:talk', label: K('a.hs.lectern'), stand: -80, range: 170 },
    projector: { target: 'projector', icon: 'ui:bulb', label: K('a.hs.projector'), stand: -90, range: 170 },
    bag: { target: 'lectern', icon: 'prop:deskLamp', label: K('a.hs.bag'), stand: -80, range: 170 },
    students: { target: 'st1', icon: 'ui:hand', label: K('a.hs.students'), dist: 90, range: 170 },
    omar: { target: 'omar', icon: 'ui:hand', label: K('a.hs.omar'), dist: 80, range: 170 },
    badge: { target: 'badgeReader', icon: 'ui:eye', label: K('a.hs.badge'), dist: 50 },
    radiator: { target: 'radiator', icon: 'ui:hand', label: K('a.hs.radiator'), dist: 60 },
    board: { target: 'boardSpot', icon: 'ui:eye', label: K('a.hs.board'), stand: 40, tagY: 0 },
    peek: { target: 'omar', icon: 'ui:eye', label: K('a.hs.peek'), dist: 80 },
  },
  beats: [
    {
      id: 'intro', auto: true,
      steps: [
        theme('charming'),
        sfx('whoosh', K('cap.wind')),
        walk('devil', 250), face('devil', 'r'),
        mood('devil', 'nervous'), cls('devil', 'is-windy', 900),
        cloud(near('devil', 24), 'alibi', { y: 160, size: 30, ms: 1100 }), sfx('hush', K('cap.brr')),
        emote('devil', 'ui:sweat', { ms: 900 }),
        // the ritual… and the Secret freezes in the Castilian cold and lands on his hair: an ice crown
        ritual('secret'),
        sfx('ding', K('cap.tink')),
        spawn({ id: 'crown', key: 'e2IceCrown', x: near('devil'), y: 260, z: 34, opts: { w: 54, h: 31 } }),
        move('crown', near('devil'), { y: 158, ms: 500 }),
        carry('crown', 'devil', 0, 158),
        mood('devil', 'panic'), emote('devil', 'ui:bang', { ms: 700 }),
        panel('crown', [{ art: 'face', cls: 'gm-cell--sparkle' }, { art: 'prop:e2IceCrown' }], K('a.cap.crown'), 2200),
        emote('shadow', 'ui:note', { ms: 900 }),
        mood('devil', 'smug'), meter(8),
        moment('icecrown'),
      ],
    },
    {
      id: 'lecture', hotspot: 'lectern', goal: K('a.goal.lecture'),
      steps: [
        face('devil', 'r'),
        rowAll((id) => face(id, 'l')), face('omar', 'l'),
        choice('start', K('a.q.start'), [
          opt('chalk', 'ui:hand', K('a.c.chalk'), [
            walk('devil', '@board+40'), face('devil', 'l'), pose('devil', 'point'), sfx('paper', K('cap.chalk')), wait(700), pose('devil', 'idle'),
            emote('devil', 'ui:bulb', { ms: 900 }), walk('devil', '@lectern-80'), face('devil', 'r'),
          ]),
          opt('question', 'ui:question', K('a.c.question'), [
            pose('devil', 'point', { mood: 'happy' }), emote('devil', 'ui:question', { ms: 1100 }),
          ]),
          opt('clicker', 'ui:bulb', K('a.c.clicker'), [
            pose('devil', 'point'), sfx('click', K('cap.click')), wait(400), sfx('click', K('cap.click')),
            emote('projector', 'ui:zzz', { ms: 1000 }), pose('devil', 'idle'),
          ]),
        ]),
        // Omar answers with his AI before the teacher finishes the question
        cam('@rowA', 800),
        pose('omar', 'point', { mood: 'neutral' }), emote('omar', 'ui:sparkle', { ms: 1000 }), sfx('beep', K('cap.ai')),
        rowAll((id) => face(id, 'r')),
        all(emote('st2', 'ui:heart', { ms: 900, wait: false }), emote('st3', 'ui:sparkle', { ms: 900 })),
        pose('omar', 'sit'),
        rowAll((id) => face(id, 'l')),
        cam(near('devil'), 800), follow(),
        mood('devil', 'sad'), emote('devil', 'ui:dots', { ms: 900 }),
        // the crown melts
        sfx('hush', K('cap.drip')), emote('devil', 'ui:drop', { ms: 900 }),
        drop('crown'), move('crown', near('devil', 10), { y: 0, ms: 500 }), remove('crown'),
        meter(10),
      ],
    },
    {
      id: 'exalarm', auto: true,
      steps: [
        wait(500),
        sfx('heels', K('cap.heels')), theme('mysterious'),
        cam('@stoneStairs-120', 900),
        spawn({ id: 'ex', kind: 'char', key: 'ex', x: 2420, face: 'l', z: 26 }),
        walk('ex', '@stoneStairs-60', { speed: 110 }),
        wait(300),
        cam(near('devil'), 800), follow(),
        pose('devil', 'idle', { mood: 'panic' }), meter(28), emote('devil', 'ui:bang', { ms: 800 }),
        // both of them behind the lectern — the shadow first
        detach(), sfx('whoosh', K('cap.whoosh')), walk('shadow', '@lectern+6', { speed: 900 }), z('shadow', 12), pose('shadow', 'hide', { mood: 'panic' }),
        emote('shadow', 'ui:sweat', { ms: 800 }),
        choice('exalarm', K('a.q.exalarm'), [
          opt('lectern', 'prop:lectern', K('a.c.lectern'), [
            walk('devil', '@lectern-10', { speed: 460 }), z('devil', 13), pose('devil', 'hide'),
            emote('shadow', 'ui:bang', { ms: 700 }), cls('devil', 'is-squish', 700), wait(500),
          ]),
          opt('hood', 'ui:hood', K('a.c.hood'), [
            cls('devil', 'is-hood'), pose('devil', 'hide'), rowAll((id) => face(id, 'l')), emote('st2', 'ui:question', { ms: 900 }),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('a.c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')),
            cloud(near('devil'), 'alibi', { y: 110, size: 240, ms: 3200 }), wait(800),
            sfx('cough', K('cap.cough')), emote('st1', 'ui:sweat', { ms: 800 }), pose('devil', 'hide'),
          ]),
        ]),
        // …it was a late student. In a purple coat. She sits down quietly.
        sfx('heels', K('cap.heels')),
        walk('ex', '@rowB-46', { speed: 130 }),
        swap('ex', 'crowd'), set('ex', { variant: 3 }), face('ex', 'l'), pose('ex', 'sit', { mood: 'happy' }),
        panel('reveal', [{ art: 'char:crowd:3' }], K('a.cap.late'), 1900),
        theme('charming'),
        uncls('devil', 'is-hood'), z('devil', 30), pose('devil', 'idle', { mood: 'sad' }), emote('devil', 'ui:dots', { ms: 900 }),
        when('pick_exalarm', 'lectern', [walk('devil', '@lectern-80'), face('devil', 'r')]),
        z('shadow', 29), pose('shadow', 'idle'), attach(),
        meter(-22),
        moment('late'),
      ],
    },
    {
      id: 'projector', hotspot: 'projector', goal: K('a.goal.projector'),
      steps: [
        face('devil', 'r'),
        choice('projector', K('a.q.projector'), [
          opt('tap', 'ui:hand', K('a.c.tap'), [
            pose('devil', 'point', { ms: 500 }), sfx('bang', K('cap.tap')), cls('projector', 'is-shake', 500), wait(300),
          ]),
          opt('replug', 'prop:cable', K('a.c.replug'), [
            pose('devil', 'hide', { ms: 700 }), sfx('click', K('cap.plug')), emote('devil', 'prop:cable', { ms: 900 }),
          ]),
          opt('please', 'ui:heart', K('a.c.please'), [
            mood('devil', 'happy'), emote('devil', 'ui:heart', { ms: 1000 }), emote('projector', 'ui:dots', { ms: 900 }),
          ]),
        ]),
        // the moody projector wakes… and GLITCH is on the screen (she lives on every screen)
        set('projector', { on: true, glitchy: true }), sfx('glitch', K('cap.flicker')),
        cam('@projector-220', 800),
        spawn({ id: 'glitch', kind: 'char', key: 'glitch', x: 960, y: 120, face: 'r', z: 5, cls: 'is-glitching', opts: { w: 84, h: 152 } }),
        wait(500), uncls('glitch', 'is-glitching'),
        pose('glitch', 'whistle', { mood: 'smug' }), sfx('whistle', K('cap.whistle')),
        notify(K('a.n.screen')),
        pose('glitch', 'idle'),
        when('pick_projector', 'please', [notify(K('a.n.please'))]),
        cls('glitch', 'is-glitching'), sfx('glitch'), wait(400), remove('glitch'),
        set('projector', { on: false, glitchy: true }),
        cam(near('devil'), 700), follow(),
        // the second try fails harder: Omar answers again, the hall applauds Omar
        pose('omar', 'point'), emote('omar', 'ui:sparkle', { ms: 900 }), sfx('beep', K('cap.ai')),
        rowAll((id) => face(id, 'r')),
        all(...['st1', 'st2', 'st3', 'st4', 'st6'].map((id) => pose(id, 'celebrate', { ms: 900 }))), sfx('clap', K('cap.clapOmar')),
        rowAll((id) => pose(id, 'sit')), pose('st5', 'sleep'), pose('omar', 'sit'),
        rowAll((id) => face(id, 'l')),
        mood('devil', 'sad'), meter(12),
      ],
    },
    {
      id: 'betray', auto: true,
      steps: [
        wait(400),
        // the shadow betrays him: out of jealousy it yanks Omar's charger… and the whole strip goes off
        detach(), pose('shadow', 'sneak', { mood: 'smug' }), sfx('stretch', K('cap.sneak')),
        walk('shadow', '@strip-40', { speed: 240 }), face('shadow', 'r'),
        emote('shadow', 'ui:note', { ms: 700 }),
        pose('shadow', 'betray'), wait(500),
        set('strip', { off: true, yanked: true }), sfx('deny', K('cap.clunk')),
        dark(0.5, 300), set('projector', { on: false, glitchy: false }),
        all(...['st1', 'st2', 'st3', 'st4', 'st6', 'omar'].map((id) => emote(id, 'prop:phone:off', { ms: 1200, wait: false }))), wait(1000),
        panel('signal', [{ art: 'prop:phone:off', text: K('a.cap.nosignal') }, { art: S(props.e2PowerStrip({ off: true, yanked: true })) }], K('a.cap.stone'), 2200),
        mood('omar', 'sad'),
        pose('shadow', 'idle'), emote('shadow', 'ui:note', { ms: 800 }),
        mood('devil', 'panic'), meter(16),
        choice('blackout', K('a.q.blackout'), [
          opt('que', 'ui:talk', K('a.c.que'), [say('devil', 'game.say.que', { ms: 1200 })]),
          opt('hide', 'prop:lectern', K('a.c.hide'), [walk('devil', '@lectern-10', { speed: 420 }), z('devil', 13), pose('devil', 'hide', { ms: 900 }), z('devil', 30), walk('devil', '@lectern-80'), face('devil', 'r')]),
          opt('point', 'char:shadow', K('a.c.point'), [face('devil', 'shadow'), pose('devil', 'point', { ms: 700 }), emote('st1', 'ui:question', { ms: 900, wait: false }), emote('st6', 'ui:question', { ms: 900 })]),
        ]),
        attach(),
        light('window', '@window1', 260, 200),
        moment('blackout'),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'lamp', hotspot: 'bag', goal: K('a.goal.lamp'),
      steps: [
        face('devil', 'r'),
        // the engineering trick: the desk lamp and the tail cable, out of his bag
        spawn({ id: 'lamp', key: 'deskLamp', x: '@lectern', y: 142, z: 16 }),
        spawn({ id: 'tail', key: 'cable', x: '@lectern+20', y: 142, z: 15 }),
        sfx('paper', K('cap.bag')), emote('devil', 'prop:deskLamp', { ms: 800 }),
        choice('lamp', K('a.q.lamp'), [
          opt('switch', 'ui:hand', K('a.c.switch'), [
            pose('devil', 'point', { ms: 400 }), sfx('click', K('cap.click')), wait(300), sfx('click', K('cap.click')), emote('devil', 'ui:dots', { ms: 800 }),
          ]),
          opt('powerbank', 'prop:powerBank', K('a.c.powerbank'), [
            emote('devil', 'prop:powerBank', { ms: 900 }), sfx('blip'), emote('devil', 'prop:cable', { ms: 800 }), sfx('click', K('cap.click')), emote('devil', 'ui:question', { ms: 800 }),
          ]),
          opt('raise', 'ui:bulb', K('a.c.raise'), [
            mood('devil', 'smug'), pose('devil', 'celebrate', { ms: 600 }), sfx('click', K('cap.click')), emote('devil', 'ui:dots', { ms: 800 }),
          ]),
        ]),
        // he lifts the lamp to look at it…
        remove('tail'),
        move('lamp', near('devil', 6), { y: 170, arc: 30, ms: 600 }), carry('lamp', 'devil', 6, 170),
        mood('devil', 'sad'),
        // the shadow saves him: it touches the ring in the base by mistake — the lamp lights over his head
        detach(), pose('shadow', 'rescue'), cls('shadow', 'is-reach-up'), wait(500),
        sfx('ding', K('cap.ring')), set('lamp', { on: true }), cls('lamp', 'is-fire'),
        light('idea', near('devil'), 220, 220), dark(0.3, 500),
        uncls('shadow', 'is-reach-up'), pose('shadow', 'idle', { mood: 'happy' }), attach(),
        mood('devil', 'happy'), emote('devil', 'ui:bulb', { ms: 1400 }),
        panel('idea', [{ art: 'face', cls: 'gm-cell--sparkle' }, { art: 'ui:bulb' }], K('a.cap.idea'), 2200),
        panel('plan', [{ art: S(circuit(false)) }], K('a.cap.plan'), 2400),
        emote('devil', 'ui:sparkle', { ms: 800 }), meter(-14),
        moment('idea'),
        drop('lamp'), uncls('lamp', 'is-fire'), set('lamp', { on: false }), light('idea', 0, 0),
        move('lamp', '@lectern', { y: 142, arc: 30, ms: 600 }),
      ],
    },
    {
      id: 'circuit', hotspot: 'students', goal: K('a.goal.circuit'),
      steps: [
        face('devil', 'r'),
        choice('invite', K('a.q.invite'), [
          opt('hand', 'ui:hand', K('a.c.hand'), [pose('devil', 'point', { mood: 'happy' }), emote('devil', 'ui:hand', { ms: 900 })]),
          opt('clap', 'ui:note', K('a.c.clap'), [pose('devil', 'celebrate', { ms: 600 }), sfx('clap', K('cap.clap')), emote('st5', 'ui:bang', { ms: 700 })]),
          opt('demo', 'prop:deskLamp', K('a.c.demo'), [
            walk('devil', '@lectern-60'), face('devil', 'r'), pose('devil', 'point', { ms: 400 }), sfx('ding', K('cap.ring')),
            set('lamp', { on: true }), wait(500), set('lamp', { on: false }), rowAll((id) => emote(id, 'ui:eye', { ms: 700, wait: false })), wait(700),
          ]),
        ]),
        // the students stand up and make a chain of hands from the lamp to the benches
        walk('devil', '@lectern+50'), face('devil', 'r'),
        pose('st5', 'idle'), rowAll((id) => pose(id, 'idle')),
        sfx('stretch', K('cap.shuffle')),
        all(
          walk('st1', '@lectern+130'), walk('st2', '@lectern+210'), walk('st3', '@lectern+290'),
          walk('ex', '@lectern+370'), walk('st4', '@lectern+450'), walk('st5', '@lectern+530'), walk('st6', '@lectern+610'),
        ),
        all(...[...ROW, 'ex'].map((id) => face(id, 'l'))),
        all(...[...ROW, 'ex'].map((id) => pose(id, 'point'))),
        pose('devil', 'point'),
        cam('@lectern+500', 900),
        panel('chain', [{ art: S(circuit(false)) }], K('a.cap.chain'), 2200),
        emote('omar', 'prop:phone:off', { ms: 1100 }),
        cam(near('devil', 300), 800),
        meter(8),
      ],
    },
    {
      id: 'omar', hotspot: 'omar', goal: K('a.goal.omar'),
      steps: [
        face('devil', 'r'),
        choice('omar', K('a.q.omar'), [
          opt('offer', 'ui:hand', K('a.c.offer'), [pose('devil', 'point', { mood: 'happy' }), emote('devil', 'ui:hand', { ms: 1000 }), emote('omar', 'ui:dots', { ms: 900 })]),
          opt('wait', 'ui:eye', K('a.c.wait'), [mood('devil', 'smug'), wait(900), emote('omar', 'ui:sweat', { ms: 900 }), emote('devil', 'ui:eye', { ms: 900 })]),
          opt('charge', 'prop:powerBank', K('a.c.charge'), [
            emote('devil', 'prop:powerBank', { ms: 900 }), mood('omar', 'happy'), emote('omar', 'ui:heart', { ms: 900 }), flag({ omarPB: true }),
          ]),
        ]),
        // Omar puts the phone down and takes the hand… the circuit closes
        pose('omar', 'idle'), emote('omar', 'prop:phone:off', { ms: 700 }),
        all(walk('devil', '@lectern+50', { speed: 360 }), walk('omar', '@lectern+690')),
        face('devil', 'l'), pose('devil', 'point'), face('omar', 'l'), pose('omar', 'point'),
        cam('@lectern+300', 900),
        sfx('ding', K('cap.zap')),
        bg(...[...ROW, 'ex', 'omar'].map((id) => cls(id, 'is-hot', 380))),
        set('lamp', { on: true }), cls('lamp', 'is-fire'),
        set('strip', { off: false, yanked: false }), set('projector', { on: true, glitchy: false }),
        dark(0, 900), light('window', 0, 0),
        panel('lit', [{ art: S(circuit(true)) }], K('a.cap.lit'), 2200),
        sfx('stamp', K('cap.stamp')),
        stamp('@lectern+340', K('a.sign.circuit'), { y: 250, ms: 2600 }),
        all(...[...ROW, 'ex'].map((id) => pose(id, 'celebrate'))), pose('devil', 'celebrate', { mood: 'happy' }), sfx('clap', K('cap.clapAll')),
        mood('omar', 'happy'),
        meter(-40),
        moment('circuit'),
        wait(800),
        all(...[...ROW, 'ex'].map((id) => pose(id, 'idle'))), pose('devil', 'idle'),
        cam(near('devil'), 800), follow(),
      ],
    },
    {
      id: 'outro', auto: true,
      steps: [
        // Omar asks his AI one more time… with one bar by the window
        walk('omar', '@lectern+760'), face('omar', 'r'), pose('omar', 'talk', { mood: 'neutral' }),
        sfx('beep', K('cap.ai')),
        notify(K('a.n.ai'), { from: K('a.n.aiFrom'), icon: 'char:omar', ms: 2600 }),
        emote('omar', 'ui:dots', { ms: 900 }), face('omar', 'l'),
        panel('legend', [{ big: K('a.sign.teacher'), text: K('a.cap.before') }, { big: K('a.sign.legend'), text: K('a.cap.after') }], K('a.cap.renamed'), 2800),
        pose('omar', 'idle'), emote('omar', 'ui:heart', { ms: 900 }),
        when('omarPB', true, [emote('omar', 'prop:powerBank', { ms: 900 })]),
        mood('devil', 'happy'), emote('devil', 'ui:sparkle', { ms: 800 }),
        moment('legend'),
        walk('devil', '@stoneStairs-40'),
        emote('devil', 'ui:note', { ms: 700 }),
      ],
    },
  ],
  sides: [
    {
      // recurring gag from Episode 1: the photo with horns is now on his staff badge
      id: 'badge', hotspot: 'badge', before: 'lecture',
      steps: [
        face('devil', 'l'), pose('devil', 'point', { ms: 500 }),
        set('badgeReader', { state: 'denied' }), sfx('deny', K('cap.deny')),
        panel('badge', [{ art: 'logo', cls: 'gm-cell--photo' }, { art: 'horns' }], K('a.cap.badge'), 2200),
        cls('devil', 'is-hood'), pose('devil', 'hide', { ms: 700 }), sfx('blip'), set('badgeReader', { state: 'denied' }), sfx('deny', K('cap.deny')),
        uncls('devil', 'is-hood'), pose('devil', 'idle'),
        detach(), pose('shadow', 'celebrate', { ms: 600 }), set('badgeReader', { state: 'ok' }), sfx('ok', K('cap.ok')), attach(),
        mood('devil', 'nervous'), emote('devil', 'ui:question', { ms: 800 }),
        moment('badge'), mood('devil', 'neutral'),
      ],
    },
    {
      id: 'radiator', hotspot: 'radiator',
      steps: [
        face('devil', 'r'), pose('devil', 'hide'), sfx('hush', K('cap.cold')), wait(700),
        emote('devil', 'ui:sweat', { ms: 800 }), cls('devil', 'is-windy', 900),
        detach(), walk('shadow', '@radiator+30', { speed: 220 }), pose('shadow', 'hide'), emote('shadow', 'ui:sweat', { ms: 800 }),
        pose('shadow', 'idle'), attach(), pose('devil', 'idle', { mood: 'sad' }),
        moment('radiator'), mood('devil', 'neutral'),
      ],
    },
    {
      id: 'board', hotspot: 'board', after: 'lecture',
      steps: [
        face('devil', 'l'), pose('devil', 'point'), sfx('paper', K('cap.chalk')), wait(600), pose('devil', 'idle'),
        emote('devil', 'ui:bulb', { ms: 800 }),
        cam('@rowA', 700), pose('omar', 'point'), sfx('camera', K('cap.snap')), emote('omar', 'ui:sparkle', { ms: 900 }), pose('omar', 'sit'),
        cam(near('devil'), 700), follow(),
        detach(), walk('shadow', '@board', { speed: 260 }), pose('shadow', 'point'), sfx('paper', K('cap.chalk')), wait(500),
        panel('board', [{ art: 'horns', cls: 'gm-cell--photo' }], K('a.cap.board'), 1900),
        pose('shadow', 'idle'), attach(), emote('st2', 'ui:heart', { ms: 800 }),
        mood('devil', 'nervous'), moment('chalk'), mood('devil', 'neutral'),
      ],
    },
    {
      id: 'peek', hotspot: 'peek', after: 'betray', before: 'circuit',
      steps: [
        face('devil', 'r'), emote('devil', 'ui:eye', { ms: 800 }),
        panel('fan', [{ art: 'logo', cls: 'gm-cell--photo' }], K('a.cap.fan'), 2000),
        pose('omar', 'hide', { ms: 700 }), emote('omar', 'ui:sweat', { ms: 800 }), pose('omar', 'sit'),
        mood('devil', 'happy'), emote('devil', 'ui:heart', { ms: 800 }),
        moment('fan'), mood('devil', 'neutral'),
      ],
    },
  ],
};

/* ==================================================================== PART B — Small Change (2 a.m.) */
const partB = {
  title: K('b.title'),
  place: K('b.place'),
  sfx: K('b.sfx'),
  titleArt: 'prop:e2Clock',
  endStamp: K('b.sign.yes'),
  scene: 'valladolidRoom',
  theme: 'mysterious',
  viewH: 560,
  dark: 0.6,
  bounds: ['@door+60', '@bookshelf'],
  anchors: { door: 105, bed: 430, window: 800, desk: 1180, laptop: 1150, phoneStand: 1300, speaker: { x: 1480, y: 154 }, kitchen: 1760, kettle: 1700, bookshelf: 2100 },
  props: [
    { id: 'desk', key: 'desk', x: '@desk', y: 0, z: 9 },
    { id: 'chair', key: 'chair', x: '@desk-110', y: 0, z: 7 },
    { id: 'sideTable', key: 'sideTable', x: '@phoneStand', y: 0, z: 9 },
    { id: 'rashidCall', key: 'videoCall', x: '@laptop', y: 77, z: 11, opts: { who: 'rashid', device: 'laptop', label: 't:game.e2.b.lbl.rashid', w: 180, h: 116 } },
    { id: 'mamaCall', key: 'videoCall', x: '@phoneStand', y: 56, z: 11, opts: { who: 'mama', label: 't:game.e2.b.lbl.mama', w: 60, h: 97 } },
    { id: 'speaker', key: 'speaker', x: '@speaker' },
    { id: 'clock', key: 'e2Clock', x: '@speaker+46', y: '@speaker', opts: { time: '01:59' } },
    { id: 'kettle', key: 'e2Kettle', x: '@kettle', y: 160, z: 8 },
    { id: 'tin', key: 'e2Tin', x: '@kettle-70', y: 160, z: 8 },
    { id: 'lump', key: 'e2Lump', x: '@bed+30', y: 124, z: 6 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@speaker', y: '@speaker+18', face: 'l', z: 31 },
    { id: 'shadow', key: 'shadow', x: 494, z: 29, hidden: true },
    { id: 'devil', key: 'devil', x: 510, face: 'r', hidden: true },
  ],
  hotspots: {
    desk: { target: 'rashidCall', icon: 'ui:talk', label: K('b.hs.desk'), stand: -150, range: 180 },
    laptop: { target: 'rashidCall', icon: 'ui:hand', label: K('b.hs.laptop'), stand: -150, range: 180 },
    phone: { target: 'mamaCall', icon: 'ui:talk', label: K('b.hs.phone'), stand: -170, range: 200 },
    approve: { target: 'rashidCall', icon: 'ui:talk', label: K('b.hs.approve'), stand: -150, range: 180 },
    bed: { target: 'lump', icon: 'ui:moon', label: K('b.hs.bed'), stand: 80, range: 200 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('b.hs.glitch'), stand: -90, range: 160 },
    kettle: { target: 'kettle', icon: 'ui:drop', label: K('b.hs.kettle'), stand: -70, range: 160 },
  },
  beats: [
    {
      id: 'ring', auto: true,
      steps: [
        theme('mysterious'),
        light('glitchglow', '@speaker', 150, 160),
        light('moon', '@window', 260, 220),
        wait(700),
        sfx('ding', K('cap.tick')), set('clock', { time: '02:00' }), cls('clock', 'is-pop', 600),
        // two calls at once: Abu Dhabi on the laptop, Alexandria on the phone
        sfx('ring', K('cap.ringAD')), cls('rashidCall', 'is-shake'),
        light('laptop', '@laptop', 220, 170),
        wait(500),
        sfx('ring', K('cap.ringAlex')), cls('mamaCall', 'is-shake'),
        light('phone', '@phoneStand', 150, 140),
        cls('lump', 'is-shake', 500), wait(500), cls('lump', 'is-shake', 500), wait(400),
        // he shoots out from under the blanket
        set('lump', { flat: true }), show('devil'), show('shadow'), pose('devil', 'scared', { mood: 'panic' }), cls('devil', 'is-pop', 500),
        emote('devil', 'ui:bang', { ms: 800 }), meter(20),
        sfx('bang', K('cap.thud')), pose('devil', 'idle', { mood: 'panic' }), attach(),
        notify(K('b.n.two')),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'desk', hotspot: 'desk', goal: K('b.goal.desk'),
      steps: [
        face('devil', 'r'),
        // the ritual: Midnight, to wake up for Mr Rashid
        ritual('midnight'),
        cam('@desk-30', 600),
        choice('first', K('b.q.first'), [
          opt('rashid', 'char:rashid', K('b.c.rashid'), [
            uncls('rashidCall', 'is-shake'), pose('rashidCall', 'talk', { mood: 'happy' }), emote('devil', 'ui:hand', { ms: 800 }),
            sfx('ring', K('cap.ringAlex')), emote('mamaCall', 'ui:bang', { ms: 900 }),
          ]),
          opt('mama', 'char:mama', K('b.c.mama'), [
            uncls('mamaCall', 'is-shake'), pose('mamaCall', 'talk', { mood: 'happy' }), emote('devil', 'ui:heart', { ms: 800 }),
            sfx('ring', K('cap.ringAD')), emote('rashidCall', 'ui:question', { ms: 900 }),
          ]),
          opt('decline', 'ui:close', K('b.c.decline'), [
            pose('devil', 'point', { ms: 500 }), sfx('deny', K('cap.deny')), emote('mamaCall', 'ui:heart', { ms: 900 }),
          ]),
        ]),
        uncls('rashidCall', 'is-shake'), uncls('mamaCall', 'is-shake'),
        pose('glitch', 'whistle', { mood: 'smug' }), sfx('whistle', K('cap.whistle')),
        notify(K('b.n.decline')), pose('glitch', 'idle'),
        // one earbud per city
        spawn({ id: 'budL', key: 'e2Earbud', x: '@laptop', y: 120, z: 40 }),
        spawn({ id: 'budR', key: 'e2Earbud', x: '@phoneStand', y: 100, z: 40 }),
        all(move('budL', near('devil', -10), { y: 160, arc: 40, ms: 700 }), move('budR', near('devil', 10), { y: 160, arc: 40, ms: 700 })),
        remove('budL'), remove('budR'),
        panel('buds', [{ art: 'char:rashid', text: K('b.cap.earL') }, { art: 'prop:e2Earbud' }, { art: 'char:mama', text: K('b.cap.earR') }], K('b.cap.buds'), 2400),
        pose('rashidCall', 'talk', { mood: 'happy' }), pose('mamaCall', 'talk', { mood: 'happy' }),
        say('rashidCall', K('say.small'), { ms: 1600 }),
        emote('mamaCall', 'ui:heart', { ms: 900 }),
        mood('devil', 'nervous'), meter(10),
      ],
    },
    {
      id: 'duel', auto: true,
      steps: [
        wait(400),
        // hospitality duel: incense from Abu Dhabi, a plate from Alexandria
        emote('rashidCall', 'prop:e2Incense', { ms: 1000 }), cloud('@laptop', 'alibi', { y: 140, size: 70, ms: 1800 }), sfx('hush', K('cap.incense')),
        emote('mamaCall', 'ui:heart', { ms: 900 }), sfx('paper', K('cap.plate')),
        choice('duel', K('b.q.duel'), [
          opt('midnight', 'prop:perfume:midnight', K('b.c.midnight'), [
            pose('devil', 'spray'), sfx('spray', K('cap.midnight')), cloud(near('devil', 30), 'midnight', { y: 140, size: 110, ms: 2000 }), wait(700),
            pose('devil', 'idle', { mood: 'smug' }), emote('rashidCall', 'ui:heart', { ms: 900 }), emote('mamaCall', 'ui:question', { ms: 900 }),
          ]),
          opt('biscuit', 'prop:e2Biscuit', K('b.c.biscuit'), [
            spawn({ id: 'cookie', key: 'e2Biscuit', x: near('devil', 30), y: 130, z: 40 }), pose('devil', 'point'), wait(700),
            emote('mamaCall', 'ui:dots', { ms: 900 }), emote('rashidCall', 'ui:dots', { ms: 900 }), remove('cookie'), pose('devil', 'idle', { mood: 'sad' }),
          ]),
          opt('bow', 'ui:heart', K('b.c.bow'), [
            pose('devil', 'hide', { ms: 700 }), emote('rashidCall', 'ui:heart', { ms: 800, wait: false }), emote('mamaCall', 'ui:heart', { ms: 800 }),
          ]),
        ]),
        panel('duel', [{ art: 'prop:e2Incense', text: K('b.cap.ad') }, { art: 'char:mama', text: K('b.cap.alex') }, { art: 'prop:e2Biscuit', text: K('b.cap.him') }], K('b.cap.duel'), 2400),
        moment('duel'),
        mood('devil', 'nervous'),
        follow(),
      ],
    },
    {
      id: 'edit', hotspot: 'laptop', goal: K('b.goal.edit'),
      steps: [
        face('devil', 'r'), cam('@desk-30', 600),
        panel('logo', [{ art: S(logoCard(1)), text: K('b.cap.v1') }], K('b.cap.logo'), 1800),
        choice('edit', K('b.q.edit'), [
          opt('shrink', 'ui:hand', K('b.c.shrink'), [pose('devil', 'point', { ms: 500 }), sfx('click', K('cap.click')), emote('rashidCall', 'ui:dots', { ms: 900 })]),
          opt('nudge', 'ui:left', K('b.c.nudge'), [pose('devil', 'point', { ms: 500 }), sfx('click', K('cap.click')), emote('rashidCall', 'ui:question', { ms: 900 })]),
          opt('warmer', 'ui:sparkle', K('b.c.warmer'), [pose('devil', 'point', { ms: 500 }), sfx('click', K('cap.click')), emote('rashidCall', 'ui:eye', { ms: 900 })]),
        ]),
        // "small" shrinks until the fingers touch
        pose('rashidCall', 'point', { mood: 'neutral' }),
        panel('pinch', [{ art: S(pinch(30)) }, { art: S(pinch(12)) }, { art: S(pinch(0)) }], K('b.cap.pinch'), 2600),
        when('pick_edit', 'shrink', [panel('e1', [{ art: S(logoCard(0.55)) }], K('b.cap.tiny'), 1500)]),
        when('pick_edit', 'nudge', [panel('e1', [{ art: S(logoCard(1, -18)) }], K('b.cap.nudged'), 1500)]),
        when('pick_edit', 'warmer', [panel('e1', [{ art: S(logoCard(1)) }], K('b.cap.same'), 1500)]),
        mood('devil', 'sad'), meter(8),
        // the second small change… puts the logo back exactly as it was
        pose('rashidCall', 'talk'), say('rashidCall', K('say.small'), { ms: 1400 }),
        sfx('click', K('cap.click')),
        panel('v3', [{ art: S(logoCard(1)), text: K('b.cap.v1') }, { art: S(logoCard(1)), text: K('b.cap.v3') }], K('b.cap.v3same'), 2600),
        pose('rashidCall', 'idle', { mood: 'happy' }), emote('rashidCall', 'ui:heart', { ms: 1000 }),
        mood('devil', 'nervous'), emote('devil', 'ui:dots', { ms: 900 }),
        moment('smallchange'),
        follow(),
      ],
    },
    {
      id: 'relay', auto: true,
      steps: [
        wait(300),
        // Mama: "eat!" — the shadow takes the trackpad while he eats a biscuit for Mama, and they pass it like a baton
        pose('mamaCall', 'point', { mood: 'neutral' }), emote('mamaCall', 'ui:drop', { ms: 900 }), sfx('chime', K('cap.eat')),
        spawn({ id: 'biscuit', key: 'e2Biscuit', x: '@kettle-70', y: 180, z: 40 }),
        move('biscuit', near('devil', 20), { y: 140, arc: 80, ms: 800 }), carry('biscuit', 'devil', 20, 140),
        detach(), walk('shadow', '@laptop-90', { speed: 300 }), face('shadow', 'r'), pose('shadow', 'talk', { mood: 'happy' }),
        walk('devil', '@phoneStand-110'), face('devil', 'r'),
        pose('devil', 'talk', { ms: 700 }), sfx('paper', K('cap.crunch')), emote('mamaCall', 'ui:heart', { ms: 800 }),
        choice('relay', K('b.q.relay'), [
          opt('pass', 'prop:e2Biscuit', K('b.c.pass'), []),
          opt('spin', 'ui:replay', K('b.c.spin'), [pose('devil', 'celebrate', { ms: 500 }), cls('devil', 'is-windy', 600)]),
          opt('both', 'ui:hand', K('b.c.both'), [pose('devil', 'point', { ms: 500 }), emote('devil', 'ui:sweat', { ms: 700 })]),
        ]),
        // the baton passes: biscuit → shadow, laptop → hero, and back, and…
        drop('biscuit'),
        all(move('biscuit', '@laptop-90', { y: 140, arc: 40, ms: 500 }), walk('devil', '@laptop-140', { speed: 420 })),
        carry('biscuit', 'shadow', 20, 140), sfx('click', K('cap.click')),
        drop('biscuit'),
        all(move('biscuit', '@phoneStand-110', { y: 140, arc: 40, ms: 500 }), walk('devil', '@phoneStand-110', { speed: 420 })),
        carry('biscuit', 'devil', 20, 140), sfx('paper', K('cap.crunch')),
        flag({ swapped: true }), sfx('click', K('cap.swap')),
        drop('biscuit'),
        // …the shadow betrays him: it eats the last bite, right when Mama is watching
        move('biscuit', near('shadow', 10), { y: 150, arc: 40, ms: 500 }),
        pose('shadow', 'betray', { mood: 'smug' }), sfx('paper', K('cap.gulp')), remove('biscuit'), emote('shadow', 'ui:heart', { ms: 800 }),
        face('devil', 'r'), pose('devil', 'point'), emote('devil', 'ui:hand', { ms: 800 }),
        mood('mamaCall', 'sad'), emote('mamaCall', 'ui:question', { ms: 1000 }),
        choice('crumbs', K('b.q.crumbs'), [
          opt('crumbs', 'ui:dots', K('b.c.crumbs'), [emote('devil', 'ui:dots', { ms: 900 }), emote('mamaCall', 'ui:eye', { ms: 900 })]),
          opt('chew', 'ui:talk', K('b.c.chew'), [pose('devil', 'talk', { ms: 900 }), emote('mamaCall', 'ui:eye', { ms: 900 })]),
          opt('blame', 'char:shadow', K('b.c.blame'), [face('devil', 'shadow'), pose('devil', 'point', { ms: 700 }), emote('mamaCall', 'ui:question', { ms: 900 })]),
        ]),
        pose('mamaCall', 'talk', { mood: 'happy' }), emote('mamaCall', 'ui:heart', { ms: 900 }), sfx('chime', K('cap.bigger')),
        panel('bigger', [{ art: 'char:mama', text: K('b.cap.plate2') }], K('b.cap.relay'), 2000),
        pose('shadow', 'idle'), attach(),
        mood('devil', 'sad'), meter(10),
        moment('relay'),
      ],
    },
    {
      id: 'exalarm', auto: true,
      steps: [
        wait(500),
        // Mama's call drops… and the phone lights up purple at 2 a.m.
        sfx('blip', K('cap.drop')), hide('mamaCall'), light('phone', 0, 0),
        spawn({ id: 'purple', key: 'phone', x: '@phoneStand', y: 56, z: 12, opts: { screen: 'violet', w: 44, h: 54 }, cls: 'is-ringing' }),
        sfx('ring', K('cap.ringPurple')), theme('mysterious'),
        mood('devil', 'panic'), meter(26), emote('devil', 'ui:bang', { ms: 800 }),
        detach(), sfx('whoosh', K('cap.whoosh')), walk('shadow', '@desk+20', { speed: 900 }), z('shadow', 8), pose('shadow', 'hide', { mood: 'panic' }),
        panel('phone', [{ art: S(purpleCall(false)), cls: 'gm-cell--phone' }], K('b.cap.purple'), 1800),
        choice('exalarm', K('b.q.exalarm'), [
          opt('desk', 'prop:desk', K('b.c.under'), [
            walk('devil', '@desk-30', { speed: 460 }), z('devil', 8), pose('devil', 'hide'), emote('shadow', 'ui:bang', { ms: 700 }), wait(500),
          ]),
          opt('hood', 'ui:hood', K('b.c.hood'), [cls('devil', 'is-hood'), pose('devil', 'hide'), wait(800)]),
          opt('alibi', 'prop:perfume:alibi', K('b.c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud('@phoneStand', 'alibi', { y: 90, size: 140, ms: 2400 }), wait(800), pose('devil', 'hide'),
          ]),
        ]),
        // …it is Mama, calling back. New profile photo: purple flowers.
        uncls('purple', 'is-ringing'),
        panel('flowers', [{ art: S(purpleCall(true)), cls: 'gm-cell--phone' }], K('b.cap.flowers'), 2400),
        remove('purple'), show('mamaCall'), light('phone', '@phoneStand', 150, 140),
        pose('mamaCall', 'talk', { mood: 'happy' }), emote('mamaCall', 'ui:heart', { ms: 900 }),
        theme('charming'),
        z('devil', 30), uncls('devil', 'is-hood'), pose('devil', 'idle', { mood: 'sad' }), emote('devil', 'ui:dots', { ms: 900 }),
        walk('devil', '@phoneStand-170'), face('devil', 'r'),
        z('shadow', 29), pose('shadow', 'idle'), attach(),
        meter(-20),
        moment('flowers'),
      ],
    },
    {
      id: 'soad', hotspot: 'phone', goal: K('b.goal.soad'),
      steps: [
        face('devil', 'r'),
        // Mama turns the camera: Tante Soad, with the golden folder
        sfx('sparkle', K('cap.harp')),
        set('mamaCall', { who: 'tanteSoad', label: 't:game.e2.b.lbl.soad' }), cls('mamaCall', 'is-pop', 600),
        pose('mamaCall', 'talk', { mood: 'happy' }),
        emote('mamaCall', 'ui:heart', { ms: 900 }), emote('mamaCall', 'ui:question', { ms: 1100 }),
        mood('devil', 'panic'), meter(16),
        panel('file', [{ art: S(folderPage()) }], K('b.cap.file'), 2200),
        panel('socks', [{ art: 'prop:sock:red' }, { art: 'prop:sock:cream' }], K('b.cap.socks'), 1800),
        choice('soad', K('b.q.soad'), [
          opt('hide', 'ui:hood', K('b.c.hideLaptop'), [walk('devil', '@laptop-60', { speed: 400 }), pose('devil', 'hide', { ms: 900 }), emote('mamaCall', 'ui:eye', { ms: 900 })]),
          opt('mute', 'prop:e2Earbud', K('b.c.mute'), [pose('devil', 'point', { ms: 500 }), sfx('click', K('cap.click')), emote('mamaCall', 'ui:heart', { ms: 900 }), emote('devil', 'ui:sweat', { ms: 800 })]),
          opt('clock', 'prop:e2Clock', K('b.c.clock'), [face('devil', 'clock'), pose('devil', 'point', { ms: 700 }), emote('mamaCall', 'ui:heart', { ms: 900 }), face('devil', 'r')]),
        ]),
        pose('mamaCall', 'idle'),
        mood('devil', 'nervous'),
        moment('file34'),
        walk('devil', '@laptop-150'), face('devil', 'r'),
      ],
    },
    {
      id: 'final', hotspot: 'approve', goal: K('b.goal.approve'),
      steps: [
        cam('@desk-30', 600),
        pose('rashidCall', 'talk', { mood: 'happy' }), emote('rashidCall', 'ui:question', { ms: 1000 }),
        choice('approve', K('b.q.approve'), [
          opt('yes', 'ui:talk', K('b.c.yes'), [pose('devil', 'celebrate', { ms: 400 })]),
          opt('thumb', 'ui:hand', K('b.c.thumb'), [pose('devil', 'point', { ms: 500 })]),
          opt('tap', 'prop:e2Earbud', K('b.c.tap'), [pose('devil', 'point', { ms: 400 }), sfx('click', K('cap.click'))]),
        ]),
        // the earbuds are in the wrong ears: "Yes!" goes to Alexandria
        say('devil', K('say.yes'), { ms: 1300 }),
        emote('rashidCall', 'ui:dots', { ms: 800 }),
        sfx('slot', K('cap.zaghrouta')),
        pose('mamaCall', 'celebrate', { mood: 'happy' }), cls('mamaCall', 'is-pop', 600),
        sfx('stamp', K('cap.stamp')),
        stamp('@phoneStand', K('b.sign.yes'), { y: 210, ms: 2200 }),
        mood('devil', 'panic'), emote('devil', 'ui:bang', { ms: 800 }), meter(24),
        panel('wrong', [{ art: 'char:tanteSoad', text: K('b.cap.wrongL') }, { art: 'prop:e2Earbud' }, { art: 'char:rashid', text: K('b.cap.wrongR') }], K('b.cap.wrong'), 2200),
        // the shadow saves him: it whispers the two screens to each other
        detach(), walk('shadow', '@desk+60', { speed: 300 }), face('shadow', 'r'), pose('shadow', 'talk', { mood: 'smug' }),
        sfx('stretch', K('cap.whisper')),
        all(move('rashidCall', '@laptop+10', { ms: 600 }), move('mamaCall', '@phoneStand-30', { ms: 600 })),
        pose('shadow', 'idle'), emote('shadow', 'ui:hand', { ms: 700 }),
        pose('rashidCall', 'talk', { mood: 'happy' }), emote('rashidCall', 'ui:eye', { ms: 800 }),
        panel('consult', [{ art: S(folderPage()) }, { art: 'char:rashid' }], K('b.cap.consult'), 2600),
        emote('rashidCall', 'ui:heart', { ms: 900, wait: false }), emote('mamaCall', 'ui:heart', { ms: 900 }),
        pose('mamaCall', 'talk', { mood: 'happy' }),
        attach(),
        mood('devil', 'happy'), say('devil', 'game.say.tamam', { ms: 1200 }),
        meter(-40),
        moment('consultant'),
        follow(),
      ],
    },
    {
      id: 'outro', auto: true,
      steps: [
        // he falls asleep on both voice notes
        walk('devil', '@desk-110'), face('devil', 'r'), z('devil', 12),
        pose('devil', 'sit', { mood: 'happy' }), sfx('chime', K('cap.notes')),
        emote('rashidCall', 'ui:note', { ms: 900, wait: false }), emote('mamaCall', 'ui:note', { ms: 900 }),
        pose('devil', 'sleep'), emote('devil', 'ui:zzz', { ms: 1400 }), bg(emote('shadow', 'ui:zzz', { ms: 2400 })),
        set('clock', { time: '02:47' }),
        light('laptop', 0, 0), light('phone', 0, 0), dark(0.7, 900),
        light('cosy', '@desk', 220, 120),
        pose('glitch', 'idle', { mood: 'happy' }),
        notify(K('b.n.ate'), { from: 'game.name.mama', icon: 'char:mama', cue: 'chime', ms: 3000 }),
        moment('ate'),
        theme('charming'),
        wait(900),
      ],
    },
  ],
  sides: [
    {
      id: 'snooze', hotspot: 'bed', before: 'desk',
      steps: [
        hide('devil'), hide('shadow'), set('lump', { flat: false }), cls('lump', 'is-pop', 500), sfx('hush', K('cap.blanket')), wait(900),
        sfx('ring', K('cap.louder')), cls('rashidCall', 'is-shake', 700), cls('mamaCall', 'is-shake', 700),
        pose('glitch', 'whistle', { mood: 'smug' }), notify(K('b.n.volume')), pose('glitch', 'idle'),
        cls('lump', 'is-shake', 600), wait(600), set('lump', { flat: true }), show('devil'), show('shadow'),
        pose('devil', 'scared', { ms: 600 }), pose('devil', 'idle', { mood: 'sad' }),
        moment('snooze'), mood('devil', 'nervous'),
        cls('rashidCall', 'is-shake'), cls('mamaCall', 'is-shake'),
      ],
    },
    {
      id: 'glitch', hotspot: 'glitch', after: 'desk',
      steps: [
        choice('poke', K('b.q.poke'), [
          opt('declineM', 'char:mama', K('b.c.declineM'), [pose('glitch', 'talk', { mood: 'smug' }), notify(K('b.n.declineM'))]),
          opt('coffee', 'ui:drop', K('b.c.coffee'), [pose('glitch', 'talk', { mood: 'smug' }), notify(K('b.n.coffee'))]),
          opt('time', 'ui:moon', K('b.c.time'), [pose('glitch', 'whistle', { mood: 'smug' }), sfx('whistle', K('cap.whistle')), notify(K('b.n.time'))]),
        ]),
        pose('glitch', 'idle'), mood('devil', 'sad'), emote('devil', 'ui:dots', { ms: 800 }),
        moment('glitchpoke'), mood('devil', 'neutral'),
      ],
    },
    {
      id: 'kettle', hotspot: 'kettle', after: 'desk', before: 'final',
      steps: [
        face('devil', 'r'), pose('devil', 'point', { ms: 400 }), sfx('click', K('cap.click')),
        set('kettle', { on: true }), wait(900), sfx('whistle', K('cap.kettle')),
        pose('glitch', 'whistle', { mood: 'smug' }), sfx('whistle', K('cap.whistle')), pose('glitch', 'idle'),
        emote('mamaCall', 'ui:heart', { ms: 900, wait: false }), emote('rashidCall', 'ui:drop', { ms: 900 }),
        set('kettle', { on: false }), mood('devil', 'happy'),
        moment('kettle'), mood('devil', 'neutral'),
      ],
    },
  ],
};

export default {
  id: 'ep02',
  n: 2,
  title: 'game.ep.2.title',
  place: 'game.ep.2.place',
  talking: false,
  endStamp: K('b.sign.yes'),
  parts: { a: partA, b: partB },
  art: { scenes, props },
  // collectible "moments": 10 per part (6 on the main path + 4 for explorers)
  moments: [
    { id: 'icecrown', part: 'a', icon: 'prop:e2IceCrown', title: K('m.icecrown'), text: K('m.icecrown.t') },
    { id: 'late', part: 'a', icon: 'char:crowd:3', title: K('m.late'), text: K('m.late.t') },
    { id: 'blackout', part: 'a', icon: 'prop:e2PowerStrip', title: K('m.blackout'), text: K('m.blackout.t') },
    { id: 'idea', part: 'a', icon: 'prop:deskLamp', title: K('m.idea'), text: K('m.idea.t') },
    { id: 'circuit', part: 'a', icon: 'ui:hand', title: K('m.circuit'), text: K('m.circuit.t') },
    { id: 'legend', part: 'a', icon: 'char:omar', title: K('m.legend'), text: K('m.legend.t') },
    { id: 'badge', part: 'a', icon: 'horns', title: K('m.badge'), text: K('m.badge.t') },
    { id: 'radiator', part: 'a', icon: 'prop:e2Radiator', title: K('m.radiator'), text: K('m.radiator.t') },
    { id: 'chalk', part: 'a', icon: 'char:shadow', title: K('m.chalk'), text: K('m.chalk.t') },
    { id: 'fan', part: 'a', icon: 'prop:phone:off', title: K('m.fan'), text: K('m.fan.t') },
    { id: 'snooze', part: 'b', icon: 'ui:moon', title: K('m.snooze'), text: K('m.snooze.t') },
    { id: 'duel', part: 'b', icon: 'prop:perfume:midnight', title: K('m.duel'), text: K('m.duel.t') },
    { id: 'smallchange', part: 'b', icon: 'char:rashid', title: K('m.smallchange'), text: K('m.smallchange.t') },
    { id: 'relay', part: 'b', icon: 'prop:e2Biscuit', title: K('m.relay'), text: K('m.relay.t') },
    { id: 'flowers', part: 'b', icon: 'prop:phone:violet', title: K('m.flowers'), text: K('m.flowers.t') },
    { id: 'file34', part: 'b', icon: 'char:tanteSoad', title: K('m.file34'), text: K('m.file34.t') },
    { id: 'consultant', part: 'b', icon: S(folderPage()), title: K('m.consultant'), text: K('m.consultant.t') },
    { id: 'ate', part: 'b', icon: 'char:mama', title: K('m.ate'), text: K('m.ate.t') },
    { id: 'glitchpoke', part: 'b', icon: 'char:glitch', title: K('m.glitchpoke'), text: K('m.glitchpoke.t') },
    { id: 'kettle', part: 'b', icon: 'prop:e2Kettle', title: K('m.kettle'), text: K('m.kettle.t') },
  ],
  // "from this episode": A — Secret No. 1, the lamp & the tail cable (one trick), the power bank;
  // B — After Midnight, the earbuds (one per city), the mismatched socks (page 34)
  products: ['secret-no-1', 'night-shift-lamp', 'the-tail-cable', 'hot-head-power-bank', 'after-midnight', 'little-devil-earbuds', 'two-sides-socks'],
};
