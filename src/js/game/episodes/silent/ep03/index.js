// The Cute Devil game — Episode 3 "Candidate No. 7" (Alexandria). Data only; the engine plays it.
// Part A "Tante Soad": her visit with the golden "candidates" folder in the family flat (the nylon sofa, six cards,
//   GLITCH's "Residents: 2 ❤", the cream sock that proves his partner is Fitna, the neighbours' laundry).
// Part B "Friday lunch": the hoodie-and-towels decoy, the service stairs, a café on the Corniche; the Shadow eats
//   everything and says yes six times; candidate No. 7 turns out to be escaping too; the family photo: him, hugging a towel.
// The family is written with love: the joke is on his fear of "any news on the love front?", never on Mama or Tante Soad.
// Candidate No. 7 is a fictional woman, shown respectfully: a friendly nod over tea, no romance, no judging.
// Spoken words (bible: under 5 per part) — A: "Mm-hmm!" (a hum), "No!" (one option), "Tamam." (one option)
//   · B: "Tamam."
// Recurring gags: RESIDENTS: 2 + the mismatched socks (ep. 1), the "34" card and "Mama: did you eat?" (ep. 2).
import {
  walk, tp, face, pose, mood, say, emote, sfx, wait, cam, follow, meter, moment, choice, opt, when, all,
  show, hide, set, spawn, remove, z, cls, uncls, move, detach, attach, ritual, panel, stamp,
  cloud, fx, notify, count, theme, near,
} from '../../../engine/dsl.js';
import { scenes, props } from './scenes.js';

const K = (k) => `game.e3.${k}`;
const FAMILY_B = ['uncle', 'cousin', 'soad', 'kid'];

/* ==================================================================== PART A — Tante Soad */
const partA = {
  title: K('a.title'),
  place: K('a.place'),
  sfx: K('a.sfx'),
  titleArt: 'prop:candidateCard:7',
  endStamp: K('a.sign.friday'),
  scene: 'alexFlat',
  theme: 'charming',
  viewH: 560,
  bounds: [60, '@kitchenDoor+40'],
  // fallbacks only: ART's alexFlat spots win (door 100, shoeRack 225, sofa 620, familyPhotos 640, diningTable 1150,
  // window 1660, kitchenDoor 2005, serviceStairs 2290)
  anchors: { door: 100, shoeRack: 225, sofa: 620, familyPhotos: 640, diningTable: 1150, window: 1660, kitchenDoor: 2005 },
  props: [
    { id: 'sofa', key: 'nylonSofa', x: '@sofa', y: 0, z: 12 },
    { id: 'sideTable', key: 'sideTable', x: '@sofa+215', y: 0, z: 9 },
    { id: 'phone', key: 'phone', x: '@sofa+215', y: 52, z: 13, opts: { screen: 'off' } },
    { id: 'dishes', key: 'dishes', x: '@diningTable', y: 140, z: 4 },
    { id: 'photos', key: 'gmSpot', x: '@familyPhotos', y: 150, opts: { w: 140, h: 80 } },
    { id: 'shoeRack', key: 'gmSpot', x: '@shoeRack', y: 0, opts: { w: 90, h: 80 } },
    { id: 'kitchen', key: 'gmSpot', x: '@kitchenDoor', y: 0, opts: { w: 110, h: 210 } },
  ],
  cast: [
    { id: 'mama', key: 'mama', x: 400, face: 'l' },
    { id: 'shadow', key: 'shadow', x: 50, z: 29 },
    { id: 'devil', key: 'devil', x: 60, face: 'r' },
  ],
  hotspots: {
    soad: { target: 'soad', icon: 'ui:talk', label: K('a.hs.soad'), stand: 95, range: 170 },
    sofa: { target: 'sofa', icon: 'ui:hand', label: K('a.hs.sofa'), stand: -150, range: 180 },
    kitchen: { target: 'kitchen', icon: 'ui:hand', label: K('a.hs.kitchen'), stand: -90, range: 160 },
    no: { target: 'soad', icon: 'ui:talk', label: K('a.hs.no'), stand: -125, range: 200 },
    bye: { target: 'soad', icon: 'ui:hand', label: K('a.hs.bye'), stand: 95, range: 170 },
    photos: { target: 'photos', icon: 'ui:eye', label: K('a.hs.photos'), dist: 60 },
    shoes: { target: 'shoeRack', icon: 'prop:sock:red', label: K('a.hs.shoes'), dist: 60 },
    mahshi: { target: 'dishes', icon: 'prop:perfume:alibi', label: K('a.hs.mahshi'), stand: -150, range: 170 },
    mama: { target: 'mama', icon: 'ui:heart', label: K('a.hs.mama'), dist: 70 },
  },
  beats: [
    {
      id: 'intro', auto: true,
      steps: [
        theme('charming'),
        wait(400),
        walk('devil', 250), face('devil', 'r'),
        sfx('chime', K('cap.accordion')),
        walk('mama', near('devil', 70)), face('mama', 'l'),
        pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), pose('devil', 'celebrate', { mood: 'happy', ms: 900 }),
        emote('mama', 'ui:heart', { ms: 1000, wait: false }), emote('devil', 'ui:heart', { ms: 1000 }),
        emote('mama', 'prop:plate', { ms: 1300 }),
        notify(K('a.n.humid')),
        walk('mama', '@diningTable-140'), face('mama', 'l'),
        // the ritual before the important moment… the doorbell
        ritual('sweet'),
        sfx('chime', K('cap.doorbell')),
        mood('devil', 'nervous'),
        sfx('sparkle', K('cap.harp')),
        spawn({ id: 'soad', kind: 'char', key: 'tanteSoad', x: -40, face: 'r', z: 28 }),
        walk('soad', '@door+90', { speed: 160 }), face('soad', 'r'),
        panel('soad', [{ art: 'char:tanteSoad', mood: 'happy' }, { art: 'prop:candidateCard:1' }], K('a.cap.soad'), 2200),
        mood('devil', 'panic'), meter(20), emote('devil', 'ui:bang', { ms: 800 }),
        detach(), emote('shadow', 'ui:sweat', { ms: 900 }), attach(),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'greet', hotspot: 'soad', goal: K('a.goal.greet'),
      steps: [
        face('devil', 'l'),
        choice('greet', K('a.q.greet'), [
          opt('wave', 'ui:hand', K('a.c.wave'), [
            pose('devil', 'celebrate', { mood: 'happy', ms: 700 }),
            pose('soad', 'point', { mood: 'happy' }), sfx('blip', K('cap.pinch')), cls('devil', 'is-squish', 700), wait(500), pose('soad', 'idle'),
            emote('soad', 'ui:heart', { ms: 1000 }), mood('devil', 'nervous'),
          ]),
          opt('sweet', 'prop:perfume:sweet', K('a.c.sweet'), [
            pose('devil', 'spray', { mood: 'smug' }), sfx('spray', K('cap.sweet')), cloud(near('devil', -30), 'sweet', { y: 130, size: 110, ms: 1800 }), wait(700), pose('devil', 'idle'),
            emote('soad', 'ui:sparkle', { ms: 900 }), pose('soad', 'celebrate', { mood: 'happy', ms: 800 }),
            sfx('sparkle', K('cap.harp')),
            panel('folder2', [{ art: 'char:tanteSoad', mood: 'happy' }, { art: 'prop:candidateCard:1' }, { art: 'prop:candidateCard:1' }], K('a.cap.folder2'), 2200),
            mood('devil', 'sad'), meter(6),
          ]),
          opt('door', 'ui:eye', K('a.c.door'), [
            walk('devil', '@door+20', { speed: 380 }), face('devil', 'r'), pose('devil', 'scared', { mood: 'panic' }), wait(500),
            face('soad', 'l'), emote('soad', 'ui:eye', { ms: 900 }), walk('soad', '@door+70', { speed: 140 }),
            pose('soad', 'point', { mood: 'happy' }), sfx('blip', K('cap.pinch')), cls('devil', 'is-squish', 700), wait(500), pose('soad', 'idle'),
            pose('devil', 'idle', { mood: 'sad' }), walk('soad', '@door+90', { speed: 140 }),
          ]),
        ]),
        // to the sofa, please
        pose('soad', 'point', { mood: 'happy' }), emote('soad', 'prop:nylonSofa', { ms: 1200 }), pose('soad', 'idle'),
        walk('soad', '@sofa+65', { speed: 200 }), face('soad', 'l'), z('soad', 13), pose('soad', 'sit', { mood: 'happy' }),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'sofa', hotspot: 'sofa', goal: K('a.goal.sofa'),
      steps: [
        choice('sit', K('a.q.sit'), [
          opt('careful', 'ui:hand', K('a.c.careful'), [
            walk('devil', '@sofa-60'), face('devil', 'r'), z('devil', 13),
            pose('devil', 'sit', { mood: 'nervous' }), sfx('paper', K('cap.squeak')), cls('devil', 'is-squish', 1200), wait(1300),
            emote('soad', 'ui:dots', { ms: 900 }),
          ]),
          opt('edge', 'ui:eye', K('a.c.edge'), [
            walk('devil', '@sofa-110'), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'smug' }), wait(500),
            sfx('whoosh', K('cap.slide')), move('devil', '@sofa-170', { ms: 400 }), pose('devil', 'scared', { mood: 'panic' }), fx('shake'), wait(500),
            emote('soad', 'ui:heart', { ms: 900 }), pose('devil', 'idle', { mood: 'sad' }),
          ]),
          opt('flop', 'ui:sparkle', K('a.c.flop'), [
            walk('devil', '@sofa-60'), face('devil', 'r'), z('devil', 13),
            pose('devil', 'sit', { mood: 'smug' }), sfx('bang', K('cap.crinkle')), fx('shake'),
            move('soad', '@sofa+65', { y: 16, ms: 200 }), move('soad', '@sofa+65', { y: 0, ms: 240 }),
            emote('soad', 'ui:bang', { ms: 800 }),
          ]),
        ]),
        tp('devil', '@sofa-60'), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'nervous' }),
        // the golden folder opens: card No. 1
        sfx('sparkle', K('cap.harp')),
        spawn({ id: 'card', key: 'candidateCard', x: '@sofa+20', y: 112, z: 40, opts: { n: 1 } }),
        panel('card1', [{ art: 'prop:candidateCard:1', big: K('a.big.card') }], K('a.cap.card1'), 1900),
        mood('devil', 'panic'), meter(12),
        choice('escape1', K('a.q.escape1'), [
          opt('ceiling', 'ui:eye', K('a.c.ceiling'), [
            emote('devil', 'ui:eye', { ms: 1100 }), emote('devil', 'ui:note', { ms: 900 }),
            sfx('paper', K('cap.flip')), count('card', 1, 2, 500, { key: 'n' }), emote('soad', 'ui:heart', { ms: 800 }),
          ]),
          opt('call', 'prop:phone:off', K('a.c.call'), [
            pose('devil', 'talk'), emote('devil', 'prop:phone:off', { ms: 1200 }),
            emote('soad', 'ui:eye', { ms: 800 }), emote('soad', 'prop:phone:off', { ms: 900 }), emote('soad', 'ui:question', { ms: 900 }),
            pose('devil', 'sit', { mood: 'sad' }), emote('devil', 'ui:sweat', { ms: 800 }),
            sfx('paper', K('cap.flip')), count('card', 1, 2, 500, { key: 'n' }),
          ]),
          opt('eat', 'prop:plate', K('a.c.eat'), [
            emote('devil', 'prop:plate', { ms: 1000 }),
            walk('mama', '@sofa-150', { speed: 340 }), face('mama', 'r'), emote('mama', 'ui:heart', { ms: 900 }),
            mood('devil', 'happy'), emote('devil', 'ui:heart', { ms: 800 }),
            sfx('paper', K('cap.flip')), count('card', 1, 3, 700, { key: 'n' }), emote('soad', 'ui:sparkle', { ms: 800 }),
            mood('devil', 'panic'), walk('mama', '@diningTable-140', { speed: 340 }), face('mama', 'l'),
          ]),
        ]),
        sfx('paper', K('cap.flip')), set('card', { n: 3 }),
        panel('card3', [{ art: 'prop:candidateCard:2' }, { art: 'prop:candidateCard:3' }], K('a.cap.card3'), 1700),
        mood('devil', 'nervous'), meter(10),
      ],
    },
    {
      id: 'kitchen', hotspot: 'kitchen', goal: K('a.goal.kitchen'),
      steps: [
        face('devil', 'r'),
        tp('mama', '@kitchenDoor+10'), face('mama', 'l'), show('mama'),
        emote('mama', 'ui:heart', { ms: 800 }),
        choice('kitchen', K('a.q.kitchen'), [
          opt('tea', 'ui:drop', K('a.c.tea'), [
            emote('mama', 'ui:drop', { ms: 900 }), pose('devil', 'point', { mood: 'happy', ms: 600 }),
            sfx('ding', K('cap.tea')), emote('devil', 'ui:drop', { ms: 900 }),
          ]),
          opt('wash', 'ui:hand', K('a.c.wash'), [
            pose('devil', 'point', { mood: 'happy', ms: 600 }),
            pose('mama', 'celebrate', { mood: 'happy', ms: 700 }), emote('mama', 'ui:heart', { ms: 900 }),
            pose('mama', 'point'), move('devil', '@kitchenDoor-160', { ms: 400 }), pose('mama', 'idle'),
            emote('devil', 'ui:dots', { ms: 800 }),
          ]),
          opt('hide', 'ui:eye', K('a.c.hide'), [
            walk('devil', '@kitchenDoor', { speed: 300 }), hide('devil'), hide('shadow'), wait(900),
            pose('soad', 'idle'), z('soad', 28), walk('soad', '@kitchenDoor-70', { speed: 700 }), face('soad', 'r'),
            emote('soad', 'prop:candidateCard:4', { ms: 1200 }),
            show('devil'), show('shadow'), tp('devil', '@kitchenDoor-120'), face('devil', 'l'), pose('devil', 'scared', { mood: 'panic', ms: 700 }),
            walk('soad', '@sofa+65', { speed: 700 }), face('soad', 'l'), z('soad', 13), pose('soad', 'sit', { mood: 'happy' }),
          ]),
        ]),
        // all roads lead back to the sofa
        walk('devil', '@sofa-60', { speed: 420 }), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'nervous' }),
        walk('mama', '@diningTable-140'), face('mama', 'l'),
        sfx('paper', K('cap.flip')), set('card', { n: 4 }), emote('soad', 'ui:heart', { ms: 900 }),
        meter(8),
      ],
    },
    {
      id: 'no', hotspot: 'no', goal: K('a.goal.no'),
      steps: [
        choice('no', K('a.q.no'), [
          opt('word', 'ui:talk', K('a.c.word'), [
            pose('devil', 'talk', { mood: 'nervous' }), wait(300),
          ]),
          opt('shake', 'ui:close', K('a.c.shake'), [
            emote('devil', 'ui:close', { ms: 1000 }), cls('devil', 'is-shake', 600), wait(300),
          ]),
          opt('hum', 'ui:note', K('a.c.hum'), [
            emote('devil', 'ui:note', { ms: 1200 }), emote('soad', 'ui:dots', { ms: 800 }),
          ]),
        ]),
        // the Shadow betrays him: greed for one more mahshi, delivered straight into his mouth
        detach(), sfx('whoosh', K('cap.whoosh')), walk('shadow', '@diningTable-60', { speed: 900 }), face('shadow', 'r'),
        pose('shadow', 'rescue', { mood: 'smug' }), wait(400), emote('shadow', 'prop:plate', { ms: 700 }),
        walk('shadow', near('devil', 40), { speed: 900 }), face('shadow', 'l'), pose('shadow', 'betray', { mood: 'smug' }),
        cls('devil', 'is-squish', 600), emote('devil', 'ui:bang', { ms: 600 }),
        say('devil', K('say.mmhm'), { ms: 1300 }),
        pose('soad', 'celebrate', { mood: 'happy', ms: 900 }), sfx('clap', K('cap.zaghrouta')),
        when('pick_no', 'word', [emote('devil', 'ui:sweat', { ms: 800 })]),
        sfx('paper', K('cap.flip')), count('card', 4, 6, 800, { key: 'n' }),
        panel('card6', [{ art: 'prop:candidateCard:5' }, { art: 'prop:candidateCard:6' }], K('a.cap.mmhm'), 2300),
        pose('shadow', 'idle'), emote('shadow', 'ui:heart', { ms: 900 }), attach(),
        mood('devil', 'panic'), meter(15),
        moment('mmhm'),
        pose('soad', 'sit', { mood: 'happy' }),
      ],
    },
    {
      id: 'residents', auto: true,
      steps: [
        wait(700),
        set('phone', { screen: 'glitch' }), cls('phone', 'is-ringing'), sfx('chime', K('cap.notif')),
        notify(K('a.sign.residents'), { icon: 'char:glitch', ms: 2600 }),
        panel('res', [{ art: 'prop:phone:glitch', cls: 'gm-cell--phone' }, { big: K('a.sign.residents') }], K('a.cap.res'), 2200),
        uncls('phone', 'is-ringing'),
        walk('mama', '@sofa+190', { speed: 520 }), face('mama', 'l'),
        all(pose('mama', 'celebrate', { mood: 'happy', ms: 1000 }), pose('soad', 'celebrate', { mood: 'happy', ms: 1000 })),
        sfx('clap', K('cap.zaghrouta')),
        move('card', '@sofa+30', { y: 0, ms: 400 }),
        all(emote('mama', 'ui:heart', { ms: 1000, wait: false }), emote('soad', 'ui:heart', { ms: 1000 })),
        pose('soad', 'sit', { mood: 'happy' }),
        mood('devil', 'panic'), meter(25),
        choice('residents', K('a.q.residents'), [
          opt('grab', 'ui:hand', K('a.c.grab'), [
            pose('devil', 'point', { mood: 'panic' }), wait(200),
            pose('mama', 'point'), move('phone', '@sofa+190', { y: 120, arc: 30, ms: 500 }), pose('mama', 'idle'),
            emote('mama', 'ui:heart', { ms: 900 }), emote('devil', 'ui:sweat', { ms: 800 }),
          ]),
          opt('no', 'ui:talk', K('a.c.no'), [
            say('devil', K('say.no'), { ms: 1100 }),
            all(emote('mama', 'ui:sparkle', { ms: 1000, wait: false }), emote('soad', 'ui:sparkle', { ms: 1000 })),
            emote('devil', 'ui:dots', { ms: 800 }),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('a.c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud('@sofa+215', 'alibi', { y: 80, size: 150, ms: 2400 }), wait(700), pose('devil', 'sit'),
            notify(K('a.n.alibi'), { icon: 'char:glitch' }), sfx('cough', K('cap.cough')),
          ]),
        ]),
        pose('soad', 'point', { mood: 'happy' }), emote('soad', 'ui:question', { ms: 1000 }), pose('soad', 'sit'),
        emote('mama', 'ui:eye', { ms: 900 }),
        // the Shadow saves him: it tugs up his trouser leg — the cream sock — and the phone shows its match
        detach(), pose('shadow', 'rescue', { mood: 'happy' }), cls('shadow', 'is-reach', 900), sfx('whoosh', K('cap.whoosh')),
        emote('devil', 'prop:sock:cream', { ms: 1000 }),
        set('phone', { screen: 'glitch' }),
        panel('partner', [{ art: 'prop:sock:cream', text: K('a.cap.his') }, { art: 'char:fitna', mood: 'happy', text: K('a.cap.hers') }, { art: 'prop:sock:red' }], K('a.cap.partner'), 3000),
        sfx('purr', K('cap.purr')),
        all(pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), pose('soad', 'celebrate', { mood: 'happy', ms: 900 })),
        sfx('clap', K('cap.laugh')),
        emote('mama', 'ui:heart', { ms: 1000 }),
        pose('shadow', 'idle'), emote('shadow', 'ui:heart', { ms: 800 }), attach(),
        mood('devil', 'happy'), meter(-30),
        moment('residents'),
        // tea break: everybody to the table, the folder closes for now
        remove('card'), move('phone', '@sofa+215', { y: 52, ms: 300 }), set('phone', { screen: 'off' }),
        pose('soad', 'idle'), z('soad', 28),
        all(walk('soad', '@diningTable-40', { speed: 220 }), walk('mama', '@diningTable-120', { speed: 220 })),
        face('soad', 'l'), face('mama', 'r'),
        pose('devil', 'idle', { mood: 'neutral' }), z('devil', 30),
      ],
    },
    {
      id: 'exalarm', reach: { gt: '@window-260' }, goal: K('a.goal.window'),
      steps: [
        face('devil', 'r'),
        spawn({ id: 'laundry', key: 'laundryLine', x: '@window', y: 140, z: 2 }),
        cls('laundry', 'is-shake', 1500),
        sfx('heels', K('cap.pegs')), theme('mysterious'),
        panel('coat', [{ art: 'prop:laundryLine' }], K('a.cap.coat'), 1700),
        mood('devil', 'panic'), meter(30), emote('devil', 'ui:bang', { ms: 800 }),
        // the Shadow is the first to hide: behind the sofa
        detach(), sfx('whoosh', K('cap.whoosh')), walk('shadow', '@sofa+80', { speed: 1000 }), z('shadow', 5), pose('shadow', 'hide', { mood: 'panic' }),
        choice('exalarm', K('a.q.exalarm'), [
          opt('nylon', 'prop:nylonSofa', K('a.c.nylon'), [
            walk('devil', '@sofa', { speed: 560 }), face('devil', 'r'),
          ]),
          opt('curtain', 'ui:hand', K('a.c.curtain'), [
            walk('devil', '@window+125', { speed: 420 }), face('devil', 'l'), pose('devil', 'scared', { mood: 'panic' }), wait(500),
            emote('devil', 'ui:sweat', { ms: 800 }), walk('devil', '@sofa', { speed: 600 }), face('devil', 'r'),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('a.c.alibi2'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud(near('devil'), 'alibi', { y: 110, size: 260, ms: 3000 }), wait(800),
            sfx('cough', K('cap.cough')), walk('devil', '@sofa', { speed: 600 }), face('devil', 'r'),
          ]),
        ]),
        // under the transparent nylon. completely visible.
        z('devil', 30), set('sofa', { bare: true }), pose('devil', 'hide', { mood: 'panic' }),
        spawn({ id: 'sheet', key: 'nylonSheet', x: '@sofa', y: 0, z: 41 }), sfx('paper', K('cap.crinkle')),
        all(walk('mama', '@sofa-150', { speed: 260 }), walk('soad', '@sofa+150', { speed: 260 })),
        face('mama', 'r'), face('soad', 'l'),
        all(emote('mama', 'ui:eye', { ms: 1000, wait: false }), emote('soad', 'ui:eye', { ms: 1000 })),
        pose('mama', 'celebrate', { mood: 'happy', ms: 700 }), emote('mama', 'ui:hand', { ms: 900 }),
        panel('visible', [{ art: 'prop:nylonSheet' }], K('a.cap.visible'), 1800),
        // …the wind turns the coat: it was the neighbours' laundry
        cam('@window', 800), set('laundry', { turned: true }), cls('laundry', 'is-shake', 900),
        panel('laundry', [{ art: 'prop:laundryLine' }], K('a.cap.laundry'), 2300),
        sfx('oops', K('cap.trombone')), theme('charming'),
        cam(near('devil'), 800), follow(),
        remove('sheet'), set('sofa', { bare: false }), sfx('paper', K('cap.crinkle')),
        pose('devil', 'idle', { mood: 'sad' }), emote('devil', 'ui:dots', { ms: 800 }),
        pose('soad', 'point', { mood: 'happy' }), emote('soad', 'ui:heart', { ms: 900 }), pose('soad', 'idle'),
        z('shadow', 29), pose('shadow', 'idle'), attach(),
        meter(-25),
        moment('laundry'),
        // Tante Soad has to go
        walk('soad', '@door+90', { speed: 220 }), face('soad', 'r'),
        walk('mama', '@diningTable-140'), face('mama', 'l'),
      ],
    },
    {
      id: 'bye', hotspot: 'bye', goal: K('a.goal.bye'),
      steps: [
        face('devil', 'l'),
        choice('bye', K('a.q.bye'), [
          opt('tamam', 'ui:talk', K('a.c.tamam'), [say('devil', 'game.say.tamam', { ms: 1200 }), emote('soad', 'ui:heart', { ms: 900 })]),
          opt('wave', 'ui:hand', K('a.c.wave2'), [pose('devil', 'celebrate', { mood: 'happy', ms: 800 }), emote('soad', 'ui:heart', { ms: 900 })]),
          opt('door', 'ui:hand', K('a.c.opendoor'), [walk('devil', '@door+30', { speed: 300 }), face('devil', 'r'), pose('devil', 'point', { ms: 600 }), sfx('click', K('cap.door')), emote('soad', 'ui:sparkle', { ms: 900 })]),
        ]),
        // …one more thing: card No. 7 has a date
        pose('soad', 'point', { mood: 'happy' }), sfx('sparkle', K('cap.harp')),
        panel('seven', [{ art: 'prop:candidateCard:7' }, { big: K('a.sign.friday') }], K('a.cap.seven'), 2800),
        notify(K('a.n.calendar'), { icon: 'char:glitch' }),
        mood('devil', 'panic'), meter(20), emote('devil', 'ui:bang', { ms: 800 }),
        pose('soad', 'idle'), face('soad', 'l'), walk('soad', -60, { speed: 180 }), remove('soad'),
        // a small warm touch: Mama, a plate, a forehead kiss
        walk('mama', near('devil', 70), { speed: 260 }), face('mama', 'l'),
        pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), emote('mama', 'ui:heart', { ms: 900 }),
        emote('mama', 'prop:plate', { ms: 1100 }), sfx('chime', K('cap.accordion')),
        mood('devil', 'happy'), emote('devil', 'ui:heart', { ms: 1000 }),
        meter(-60),
        moment('friday'),
        wait(700),
      ],
    },
  ],
  sides: [
    {
      id: 'shoes', hotspot: 'shoes', before: 'sofa',
      steps: [
        face('devil', 'l'), pose('devil', 'point', { ms: 500 }),
        emote('devil', 'prop:sock:red', { ms: 900 }), emote('devil', 'prop:sock:cream', { ms: 900 }),
        walk('mama', near('devil', 80), { speed: 300 }), face('mama', 'l'),
        emote('mama', 'ui:question', { ms: 900 }), pose('mama', 'celebrate', { mood: 'happy', ms: 700 }), emote('mama', 'ui:heart', { ms: 800 }),
        mood('devil', 'sad'), emote('devil', 'ui:dots', { ms: 700 }), mood('devil', 'neutral'),
        walk('mama', '@diningTable-140'), face('mama', 'l'),
      ],
    },
    {
      id: 'photos', hotspot: 'photos', after: 'greet',
      steps: [
        face('devil', 'r'), emote('devil', 'ui:eye', { ms: 900 }),
        panel('baby', [{ art: 'face', cls: 'gm-cell--photo', text: K('a.cap.baby') }, { art: 'char:shadow', text: K('a.cap.babyShadow') }], K('a.cap.babyCap'), 2400),
        detach(), emote('shadow', 'ui:note', { ms: 900 }), pose('shadow', 'celebrate', { ms: 600 }), pose('shadow', 'idle'), attach(),
        mood('devil', 'nervous'), emote('devil', 'ui:question', { ms: 800 }), mood('devil', 'neutral'),
        moment('babyphoto'),
      ],
    },
    {
      id: 'mahshi', hotspot: 'mahshi', after: 'no',
      steps: [
        face('devil', 'r'), pose('devil', 'point', { mood: 'smug', ms: 600 }), emote('devil', 'prop:plate', { ms: 900 }),
        mood('devil', 'happy'), wait(300),
        face('mama', 'devil'), emote('mama', 'ui:eye', { ms: 800 }),
        pose('devil', 'spray', { mood: 'nervous' }), sfx('spray', K('cap.alibi')), cloud(near('devil', 20), 'alibi', { y: 110, size: 120, ms: 1800 }), wait(700), pose('devil', 'idle'),
        emote('mama', 'ui:question', { ms: 900 }), emote('mama', 'ui:heart', { ms: 900 }),
        mood('devil', 'smug'), emote('devil', 'ui:sparkle', { ms: 700 }), mood('devil', 'neutral'),
        face('mama', 'l'),
      ],
    },
    {
      id: 'mama', hotspot: 'mama', after: 'residents', before: 'bye',
      steps: [
        emote('devil', 'ui:heart', { ms: 700 }),
        emote('mama', 'prop:plate', { ms: 900 }), pose('mama', 'celebrate', { mood: 'happy', ms: 700 }),
        emote('devil', 'prop:plate', { ms: 800 }), mood('devil', 'happy'),
        detach(), pose('shadow', 'celebrate', { mood: 'happy', ms: 600 }), emote('shadow', 'ui:heart', { ms: 700 }), attach(),
        mood('devil', 'neutral'),
      ],
    },
  ],
};

/* ==================================================================== PART B — Friday lunch */
const decoyAt = (variant) => spawn({ id: 'decoy', key: 'decoy', x: '@seat', y: 0, z: 13, opts: { variant } });
const sixYes = () => {
  const out = [];
  for (let i = 1; i <= 6; i++) {
    out.push(emote('soad', `prop:candidateCard:${i}`, { ms: 420, wait: false }));
    out.push(pose('shadow', 'point', { ms: 200 }), cls('decoy', 'is-bump', 300), sfx('blip'), wait(260));
  }
  return out;
};

const partB = {
  title: K('b.title'),
  place: K('b.place'),
  sfx: K('b.sfx'),
  titleArt: 'prop:decoy',
  endStamp: K('b.sign.yes6'),
  scene: 'alexFriday',
  theme: 'charming',
  viewH: 560,
  bounds: [60, '@edge'],
  anchors: { door: 100, diningTable: 1150, kitchenDoor: 2005, serviceStairs: 2290, wallEnd: 2430, street: 2560, cafeTable: 2860, waiter: 3020, no7Table: 3170, railing: 3560, palm: 3720, edge: 3820, seat: 1170 },
  props: [
    { id: 'chair1', key: 'chair', x: 1010, y: 0, z: 8 },
    { id: 'chair2', key: 'chair', x: 1090, y: 0, z: 8 },
    { id: 'seat', key: 'chair', x: '@seat', y: 0, z: 8 },
    { id: 'chair4', key: 'chair', x: 1250, y: 0, z: 8 },
    { id: 'chair5', key: 'chair', x: 1330, y: 0, z: 8 },
    { id: 'dishes', key: 'dishes', x: '@diningTable', y: 140, z: 4 },
    { id: 'towels', key: 'towelBasket', x: '@kitchenDoor-110', y: 0, z: 10 },
    { id: 'stairs', key: 'gmSpot', x: '@serviceStairs', y: 0, opts: { w: 120, h: 200 } },
    { id: 'tableA', key: 'cafeTable', x: '@cafeTable', y: 0, z: 10 },
    { id: 'tableB', key: 'cafeTable', x: '@no7Table', y: 0, z: 10 },
    { id: 'railing', key: 'gmSpot', x: '@railing', y: 40, opts: { w: 140, h: 80 } },
  ],
  cast: [
    { id: 'mama', key: 'mama', x: 930, face: 'r' },
    { id: 'uncle', key: 'crowd', opts: { variant: 3 }, x: 1010, pose: 'sit', face: 'r', z: 14 },
    { id: 'cousin', key: 'crowd', opts: { variant: 1 }, x: 1090, pose: 'sit', face: 'r', z: 14 },
    { id: 'soad', key: 'tanteSoad', x: 1250, pose: 'sit', face: 'l', z: 14 },
    { id: 'kid', key: 'crowd', opts: { variant: 2, w: 52, h: 124 }, x: 1330, pose: 'sit', face: 'l', z: 14 },
    { id: 'waiter', key: 'crowd', opts: { variant: 0 }, x: '@waiter', face: 'l', z: 20 },
    { id: 'no7', key: 'crowd', opts: { variant: 4 }, x: '@no7Table+46', pose: 'sit', face: 'l', z: 14 },
    { id: 'shadow', key: 'shadow', x: 50, z: 29 },
    { id: 'devil', key: 'devil', x: 60, face: 'r' },
  ],
  hotspots: {
    seat: { target: 'seat', icon: 'ui:hand', label: K('b.hs.seat'), stand: 0, range: 180 },
    towels: { target: 'towels', icon: 'ui:hand', label: K('b.hs.towels'), stand: -70 },
    stairs: { target: 'stairs', icon: 'ui:eye', label: K('b.hs.stairs'), stand: -90, range: 170 },
    cafe: { target: 'tableA', icon: 'ui:hand', label: K('b.hs.cafe'), stand: -80, range: 170 },
    railing: { target: 'railing', icon: 'ui:eye', label: K('b.hs.railing'), stand: -60, range: 160 },
    kid: { target: 'kid', icon: 'ui:hand', label: K('b.hs.kid'), dist: 70 },
    uncle: { target: 'uncle', icon: 'ui:talk', label: K('b.hs.uncle'), dist: 70 },
    waiter: { target: 'waiter', icon: 'ui:talk', label: K('b.hs.waiter'), dist: 70 },
  },
  beats: [
    {
      id: 'arrive', auto: true,
      steps: [
        theme('charming'),
        walk('devil', '@door+160'), face('devil', 'r'),
        sfx('chime', K('cap.accordion')),
        all(...FAMILY_B.map((id) => emote(id, 'ui:heart', { ms: 900, wait: false })), emote('mama', 'ui:heart', { ms: 900 })),
        notify(K('b.n.lunch'), { icon: 'char:glitch', ms: 2600 }),
        pose('soad', 'point', { mood: 'happy' }), emote('soad', 'prop:candidateCard:7', { ms: 1400 }), pose('soad', 'sit'),
        mood('devil', 'panic'), meter(20), emote('devil', 'ui:bang', { ms: 800 }),
        detach(), emote('shadow', 'prop:plate', { ms: 1000 }), attach(),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'table', hotspot: 'seat', goal: K('b.goal.seat'),
      steps: [
        choice('greet', K('b.q.greet'), [
          opt('wave', 'ui:hand', K('b.c.wave'), [
            pose('devil', 'celebrate', { mood: 'happy', ms: 800 }),
            all(...FAMILY_B.map((id) => emote(id, 'ui:hand', { ms: 800, wait: false })), wait(800)),
          ]),
          opt('kiss', 'ui:heart', K('b.c.kiss'), [
            walk('devil', near('mama', 60), { speed: 300 }), face('devil', 'l'),
            pose('devil', 'celebrate', { mood: 'happy', ms: 700 }), pose('mama', 'celebrate', { mood: 'happy', ms: 700 }),
            emote('mama', 'ui:heart', { ms: 1000 }), meter(-6),
          ]),
          opt('eat', 'prop:plate', K('b.c.eat'), [
            emote('devil', 'prop:plate', { ms: 900 }), mood('devil', 'happy'),
            emote('mama', 'prop:plate', { ms: 900 }), emote('mama', 'prop:plate', { ms: 700 }),
          ]),
        ]),
        walk('devil', '@seat'), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'happy' }),
        walk('mama', '@seat+250', { speed: 260 }), face('mama', 'l'), emote('mama', 'prop:plate', { ms: 900 }),
        // Tante Soad slides card No. 7 across the table
        spawn({ id: 'card7', key: 'candidateCard', x: '@seat+46', y: 150, z: 40, opts: { n: 7 } }),
        move('card7', '@seat+16', { ms: 600 }), sfx('paper', K('cap.slide2')),
        panel('seven', [{ art: 'prop:candidateCard:7' }, { big: K('b.big.two') }], K('b.cap.seven'), 2300),
        notify(K('b.n.clock'), { icon: 'char:glitch' }),
        remove('card7'),
        mood('devil', 'panic'), meter(18), emote('devil', 'ui:bang', { ms: 700 }),
        // "I'll just wash my hands…"
        pose('devil', 'idle'), z('devil', 30), emote('devil', 'ui:drop', { ms: 900 }),
        emote('mama', 'ui:heart', { ms: 800 }),
        walk('mama', '@seat+250', { speed: 260 }), face('mama', 'l'),
        mood('devil', 'nervous'),
      ],
    },
    {
      id: 'decoy', hotspot: 'towels', goal: K('b.goal.towels'),
      steps: [
        face('devil', 'r'),
        choice('head', K('b.q.head'), [
          opt('towel', 'prop:towelBasket', K('b.c.towel'), [emote('devil', 'prop:towelBasket', { ms: 900 }), mood('devil', 'smug')]),
          opt('smile', 'ui:sparkle', K('b.c.smile'), [emote('devil', 'ui:sparkle', { ms: 900 }), mood('devil', 'happy')]),
          opt('shades', 'ui:eye', K('b.c.shades'), [emote('devil', 'ui:eye', { ms: 900 }), mood('devil', 'smug')]),
        ]),
        pose('devil', 'point'), sfx('paper', K('cap.towels')), wait(500),
        cls('devil', 'g-hide-jacket'), emote('devil', 'prop:hoodie', { ms: 900 }), pose('devil', 'idle'),
        when('pick_head', 'smile',
          [panel('build', [{ art: 'prop:towelBasket' }, { art: 'prop:hoodie' }, { art: 'prop:decoy:smile' }], K('b.cap.build'), 2400)],
          [when('pick_head', 'shades',
            [panel('build', [{ art: 'prop:towelBasket' }, { art: 'prop:hoodie' }, { art: 'prop:decoy:shades' }], K('b.cap.build'), 2400)],
            [panel('build', [{ art: 'prop:towelBasket' }, { art: 'prop:hoodie' }, { art: 'prop:decoy:towel' }], K('b.cap.build'), 2400)])]),
        // the swap: Mama brings the big tray, every head turns… and the decoy takes his seat
        walk('devil', '@seat+60', { speed: 300 }), face('devil', 'l'),
        tp('mama', '@kitchenDoor'), face('mama', 'l'), sfx('chime', K('cap.tray')),
        all(...FAMILY_B.map((id) => face(id, 'r'))),
        emote('mama', 'prop:plate', { ms: 900 }),
        when('pick_head', 'smile', [decoyAt('smile')], [when('pick_head', 'shades', [decoyAt('shades')], [decoyAt('towel')])]),
        sfx('whoosh', K('cap.whoosh')),
        walk('devil', '@kitchenDoor-200', { speed: 360 }), face('devil', 'r'),
        all(face('uncle', 'r'), face('cousin', 'r'), face('soad', 'l'), face('kid', 'l')),
        walk('mama', '@seat+250', { speed: 240 }), face('mama', 'l'),
        // Alibi covers his tracks
        ritual('alibi'),
        notify(K('b.n.scent'), { icon: 'char:glitch' }),
        // …and the Shadow? it stays. there is food.
        detach(), walk('shadow', '@seat+20', { speed: 500 }), face('shadow', 'r'), z('shadow', 12),
        pose('shadow', 'sit', { mood: 'smug' }), emote('shadow', 'prop:plate', { ms: 1000 }),
        face('devil', 'l'), emote('devil', 'ui:question', { ms: 900 }),
        pose('shadow', 'celebrate', { mood: 'happy', ms: 600 }), pose('shadow', 'sit'),
        emote('devil', 'ui:dots', { ms: 800 }), face('devil', 'r'), mood('devil', 'smug'),
        meter(-10),
        moment('decoy'),
      ],
    },
    {
      id: 'stairs', hotspot: 'stairs', goal: K('b.goal.stairs'),
      steps: [
        choice('sneak', K('b.q.sneak'), [
          opt('tiptoe', 'ui:hand', K('b.c.tiptoe'), [
            pose('devil', 'scared', { mood: 'nervous' }), walk('devil', '@serviceStairs-20', { speed: 90 }), emote('devil', 'ui:sweat', { ms: 800 }),
          ]),
          opt('banister', 'ui:sparkle', K('b.c.banister'), [
            walk('devil', '@serviceStairs-30', { speed: 300 }), sfx('whoosh', K('cap.slideDown')),
            move('devil', '@serviceStairs+40', { y: 40, arc: 30, ms: 500 }), move('devil', '@serviceStairs+60', { y: 0, ms: 300 }),
            pose('devil', 'celebrate', { mood: 'happy', ms: 600 }),
          ]),
          opt('whistle', 'ui:note', K('b.c.whistle'), [
            emote('devil', 'ui:note', { ms: 1000 }), sfx('whistle', K('cap.whistle')),
            face('kid', 'r'), emote('kid', 'ui:eye', { ms: 900 }),
            emote('kid', 'char:shadow', { ms: 1000 }), face('kid', 'l'),
            mood('devil', 'smug'),
          ]),
        ]),
        hide('devil'), sfx('knock', K('cap.steps')),
        cam('@street', 1500),
        tp('devil', '@street-40'), face('devil', 'r'), show('devil'),
        set('devil', { outfit: ['cap'] }), emote('devil', 'ui:sparkle', { ms: 800 }),
        follow(),
        sfx('hush', K('cap.waves')),
        notify(K('b.n.corniche'), { icon: 'char:glitch' }),
        mood('devil', 'happy'), meter(-20),
      ],
    },
    {
      id: 'cafe', hotspot: 'cafe', goal: K('b.goal.cafe'),
      steps: [
        choice('order', K('b.q.order'), [
          opt('tea', 'ui:drop', K('b.c.tea'), [
            walk('waiter', '@cafeTable+60', { speed: 200 }), face('waiter', 'l'), emote('waiter', 'ui:drop', { ms: 900 }), sfx('ding', K('cap.clink')),
          ]),
          opt('lemon', 'ui:sparkle', K('b.c.lemon'), [
            walk('waiter', '@cafeTable+60', { speed: 200 }), face('waiter', 'l'), emote('waiter', 'ui:sparkle', { ms: 900 }), emote('devil', 'ui:heart', { ms: 800 }),
          ]),
          opt('sea', 'ui:heart', K('b.c.sea'), [
            face('devil', 'r'), emote('devil', 'ui:heart', { ms: 1000 }),
            walk('waiter', '@cafeTable+60', { speed: 200 }), face('waiter', 'l'), emote('waiter', 'ui:dots', { ms: 700 }), emote('waiter', 'ui:drop', { ms: 900 }),
          ]),
        ]),
        walk('waiter', '@waiter', { speed: 200 }), face('waiter', 'l'),
        walk('devil', '@cafeTable-46'), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'happy' }),
        sfx('hush', K('cap.waves')), emote('devil', 'ui:heart', { ms: 1000 }), meter(-30),
        // meanwhile, at home: the Shadow betrays him — it eats everything and says yes to six introductions
        cam('@diningTable', 1500),
        pose('shadow', 'betray', { mood: 'smug' }), sfx('crackle', K('cap.munch')), wait(600),
        set('dishes', { empty: true }), cls('dishes', 'is-shake', 500),
        pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), emote('mama', 'ui:heart', { ms: 1000 }),
        emote('mama', 'prop:plate', { ms: 800 }), set('dishes', { empty: false }), pose('shadow', 'betray'), sfx('crackle', K('cap.munch')), wait(500), set('dishes', { empty: true }),
        pose('soad', 'point', { mood: 'happy' }), sfx('sparkle', K('cap.harp')),
        ...sixYes(),
        pose('soad', 'celebrate', { mood: 'happy', ms: 1000 }), sfx('clap', K('cap.zaghrouta')),
        stamp('@seat', K('b.sign.yes6'), { y: 270, ms: 2000 }),
        panel('six', [{ art: 'prop:cardFan' }, { big: K('b.sign.yes6') }], K('b.cap.six'), 2300),
        pose('soad', 'sit'), pose('shadow', 'sit', { mood: 'happy' }),
        cam(near('devil'), 1500), follow(),
        notify(K('b.n.yes6'), { icon: 'char:tanteSoad', ms: 2600 }),
        pose('devil', 'sneeze', { mood: 'panic' }), sfx('sneeze', K('cap.spit')), wait(600), pose('devil', 'sit', { mood: 'panic' }),
        meter(25),
        moment('sixyes'),
        pose('devil', 'idle'), z('devil', 30),
      ],
    },
    {
      id: 'exalarm', hotspot: 'railing', goal: K('b.goal.railing'),
      steps: [
        face('devil', 'r'), emote('devil', 'ui:heart', { ms: 800 }),
        spawn({ id: 'umbrella', key: 'umbrella', x: '@edge+60', y: 0, z: 34 }),
        sfx('heels', K('cap.clack')), theme('mysterious'),
        cls('umbrella', 'is-shake', 1800), move('umbrella', '@railing+70', { ms: 1400, arc: 24 }),
        mood('devil', 'panic'), meter(30), emote('devil', 'ui:bang', { ms: 800 }),
        // the hood… is at home, on the towels
        emote('devil', 'ui:hood', { ms: 900 }),
        panel('nohood', [{ art: 'prop:decoy' }, { art: 'face', mood: 'panic' }], K('b.cap.nohood'), 2000),
        choice('exalarm', K('b.q.exalarm'), [
          opt('table', 'prop:cafeTable', K('b.c.table'), [
            walk('devil', '@cafeTable', { speed: 560 }), z('devil', 9), pose('devil', 'scared', { mood: 'panic' }), emote('devil', 'ui:sweat', { ms: 800 }),
          ]),
          opt('palm', 'ui:hand', K('b.c.palm'), [
            walk('devil', '@palm+6', { speed: 560 }), z('devil', 9), pose('devil', 'scared', { mood: 'panic' }), emote('devil', 'ui:sweat', { ms: 900 }),
          ]),
          opt('freeze', 'ui:eye', K('b.c.freeze'), [
            pose('devil', 'scared', { mood: 'panic' }), cls('devil', 'is-shake', 900), wait(900),
          ]),
        ]),
        // …it is only an umbrella, tumbling in the wind — and it belongs to the lady at the next table
        move('umbrella', '@no7Table+10', { ms: 1200, arc: 30 }), cls('umbrella', 'is-shake', 600),
        pose('no7', 'idle'), walk('no7', '@no7Table+30', { speed: 160 }), face('no7', 'l'),
        pose('no7', 'point', { mood: 'happy' }), remove('umbrella'), pose('no7', 'idle'),
        panel('umbrella', [{ art: 'prop:umbrella' }, { art: 'char:crowd:4', mood: 'happy' }], K('b.cap.umbrella'), 2000),
        sfx('oops', K('cap.trombone')), theme('charming'),
        z('devil', 30), pose('devil', 'idle', { mood: 'sad' }), emote('devil', 'ui:dots', { ms: 700 }),
        walk('devil', '@cafeTable+80', { speed: 300 }), face('devil', 'r'),
        // her own folder card: "34" with a red circle. candidate No. 7, also escaping a family lunch.
        emote('no7', 'prop:candidateCard:34', { ms: 1300 }), emote('devil', 'prop:candidateCard:7', { ms: 1300 }),
        meter(-10),
        choice('no7', K('b.q.no7'), [
          opt('tea', 'ui:drop', K('b.c.cheers'), [
            all(pose('devil', 'celebrate', { mood: 'happy', ms: 800 }), pose('no7', 'celebrate', { mood: 'happy', ms: 800 })), sfx('ding', K('cap.clink')),
          ]),
          opt('nod', 'ui:sparkle', K('b.c.nod'), [
            all(emote('devil', 'ui:sparkle', { ms: 900, wait: false }), emote('no7', 'ui:sparkle', { ms: 900 })),
          ]),
          opt('phone', 'prop:phone:glitch', K('b.c.phone'), [
            emote('devil', 'prop:phone:glitch', { ms: 1000 }), pose('no7', 'celebrate', { mood: 'happy', ms: 800 }), emote('no7', 'prop:phone:glitch', { ms: 1000 }), emote('no7', 'ui:dots', { ms: 700 }),
          ]),
        ]),
        panel('pact', [{ art: 'prop:candidateCard:7', text: K('b.cap.his') }, { art: 'prop:candidateCard:34', text: K('b.cap.hers') }], K('b.cap.pact'), 2600),
        emote('no7', 'ui:hand', { ms: 800 }), walk('no7', '@edge+260', { speed: 180 }), remove('no7'),
        mood('devil', 'happy'), meter(-20),
        moment('no7'),
      ],
    },
    {
      id: 'save', auto: true,
      steps: [
        wait(500),
        // at home: FAMILY PHOTO. the decoy cannot smile.
        cam('@diningTable', 1400),
        pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), sfx('clap', K('cap.photoCall')),
        pose('uncle', 'idle'), walk('uncle', '@seat-260', { speed: 200 }), face('uncle', 'r'), pose('uncle', 'point'),
        notify(K('b.n.photo'), { icon: 'char:mama' }),
        emote('shadow', 'ui:bang', { ms: 800 }),
        // the Shadow saves him: it runs the whole Corniche to fetch him
        pose('shadow', 'idle'), z('shadow', 29), sfx('whoosh', K('cap.whoosh')),
        walk('shadow', '@street', { speed: 1400 }),
        cam(near('devil'), 900), follow(),
        walk('shadow', near('devil', -50), { speed: 1400 }), face('shadow', 'r'),
        pose('shadow', 'rescue', { mood: 'panic' }), emote('shadow', 'prop:familyPhoto', { ms: 1200 }),
        mood('devil', 'panic'), meter(20), emote('devil', 'ui:bang', { ms: 700 }),
        choice('run', K('b.q.run'), [
          opt('sprint', 'ui:sparkle', K('b.c.sprint'), [
            pose('shadow', 'idle'), attach(), walk('devil', '@street-40', { speed: 760 }),
          ]),
          opt('shortcut', 'char:shadow', K('b.c.shortcut'), [
            face('shadow', 'l'), pose('shadow', 'stretch'), cls('shadow', 'is-stretch', 1200), sfx('stretch', K('cap.stretch')), wait(700),
            pose('shadow', 'idle'), attach(), walk('devil', '@street-40', { speed: 1000 }),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('b.c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud(near('devil'), 'alibi', { y: 110, size: 160, ms: 2000 }), wait(600),
            pose('shadow', 'idle'), attach(), walk('devil', '@street-40', { speed: 760 }),
          ]),
        ]),
        hide('devil'), hide('shadow'), sfx('knock', K('cap.stepsUp')),
        cam('@diningTable', 1300),
        tp('devil', '@serviceStairs'), tp('shadow', '@serviceStairs-10'), show('devil'), show('shadow'),
        all(...FAMILY_B.map((id) => face(id, 'r'))),
        walk('devil', '@seat+30', { speed: 900 }), face('devil', 'l'), z('devil', 12),
        sfx('beep', K('cap.timer')), wait(500),
        pose('devil', 'celebrate', { mood: 'happy' }),
        sfx('camera', K('cap.flash')), fx('flash'),
        panel('photo', [{ art: 'prop:familyPhoto' }, { art: 'prop:photoZoom', text: K('b.cap.zoom') }], K('b.cap.photo'), 3400),
        pose('devil', 'idle', { mood: 'happy' }),
        follow(),
        meter(-20),
        moment('towelphoto'),
      ],
    },
    {
      id: 'home', auto: true,
      steps: [
        // the warm ending: Mama knew. the hoodie goes back on, a plate is saved, and the question of the day
        walk('mama', near('devil', 90), { speed: 260 }), face('mama', 'l'),
        emote('mama', 'ui:sparkle', { ms: 900 }),
        remove('decoy'), uncls('devil', 'g-hide-jacket'), set('devil', { outfit: [] }),
        pose('mama', 'celebrate', { mood: 'happy', ms: 900 }), emote('mama', 'ui:heart', { ms: 900 }),
        emote('mama', 'prop:plate', { ms: 1000 }),
        face('devil', 'r'), mood('devil', 'happy'), emote('devil', 'ui:heart', { ms: 900 }),
        pose('soad', 'point', { mood: 'happy' }), emote('soad', 'ui:heart', { ms: 900 }), pose('soad', 'sit'),
        detach(), emote('kid', 'ui:hand', { ms: 900, wait: false }), pose('shadow', 'celebrate', { mood: 'happy', ms: 800 }), emote('shadow', 'ui:hand', { ms: 900 }), attach(),
        notify(K('b.n.eat'), { icon: 'char:mama', ms: 2600 }),
        face('devil', 'r'), emote('devil', 'ui:question', { ms: 900 }), face('devil', 'l'),
        say('devil', 'game.say.tamam', { ms: 1300 }),
        walk('devil', '@seat'), face('devil', 'r'), z('devil', 13), pose('devil', 'sit', { mood: 'happy' }),
        set('dishes', { empty: false }), emote('devil', 'prop:plate', { ms: 1000 }),
        meter(-100),
        wait(900),
      ],
    },
  ],
  sides: [
    {
      id: 'uncle', hotspot: 'uncle', before: 'decoy',
      steps: [
        emote('devil', 'ui:hand', { ms: 700 }),
        emote('uncle', 'ui:eye', { ms: 800 }), emote('uncle', 'prop:candidateCard:7', { ms: 1000 }),
        pose('uncle', 'celebrate', { mood: 'happy', ms: 700 }), emote('uncle', 'ui:heart', { ms: 800 }),
        mood('devil', 'sad'), emote('devil', 'ui:dots', { ms: 800 }), mood('devil', 'nervous'),
      ],
    },
    {
      id: 'kid', hotspot: 'kid', after: 'decoy', before: 'cafe',
      steps: [
        emote('devil', 'ui:hand', { ms: 700 }),
        face('kid', 'r'), emote('kid', 'char:shadow', { ms: 1000 }),
        pose('shadow', 'point', { mood: 'nervous' }), emote('shadow', 'ui:soundOff', { ms: 900 }),
        emote('kid', 'ui:heart', { ms: 900 }), pose('kid', 'celebrate', { ms: 600 }), pose('kid', 'sit'),
        pose('shadow', 'sit', { mood: 'smug' }), emote('shadow', 'prop:plate', { ms: 800 }),
        face('kid', 'l'),
        moment('kidsees'),
      ],
    },
    {
      id: 'waiter', hotspot: 'waiter', after: 'stairs', before: 'save',
      steps: [
        emote('devil', 'ui:hand', { ms: 700 }),
        sfx('whoosh', K('cap.wind')), set('devil', { outfit: [] }), emote('devil', 'ui:bang', { ms: 700 }),
        set('waiter', { outfit: ['cap'] }), emote('waiter', 'ui:sparkle', { ms: 900 }), pose('waiter', 'celebrate', { mood: 'happy', ms: 700 }),
        mood('devil', 'sad'), emote('devil', 'ui:dots', { ms: 800 }),
        emote('waiter', 'ui:heart', { ms: 800 }), mood('devil', 'happy'),
      ],
    },
  ],
};

export default {
  id: 'ep03',
  n: 3,
  title: 'game.ep.3.title',
  place: 'game.ep.3.place',
  talking: false,
  endStamp: K('b.sign.yes6'),
  parts: { a: partA, b: partB },
  art: { scenes, props },
  moments: [
    { id: 'mmhm', part: 'a', icon: 'prop:plate', title: K('m.mmhm'), text: K('m.mmhm.t') },
    { id: 'residents', part: 'a', icon: 'prop:sock:cream', title: K('m.residents'), text: K('m.residents.t') },
    { id: 'laundry', part: 'a', icon: 'prop:nylonSheet', title: K('m.laundry'), text: K('m.laundry.t') },
    { id: 'friday', part: 'a', icon: 'prop:candidateCard:7', title: K('m.friday'), text: K('m.friday.t') },
    { id: 'babyphoto', part: 'a', icon: 'char:shadow', title: K('m.babyphoto'), text: K('m.babyphoto.t') },
    { id: 'decoy', part: 'b', icon: 'prop:decoy', title: K('m.decoy'), text: K('m.decoy.t') },
    { id: 'sixyes', part: 'b', icon: 'prop:candidateCard:6', title: K('m.sixyes'), text: K('m.sixyes.t') },
    { id: 'no7', part: 'b', icon: 'prop:umbrella', title: K('m.no7'), text: K('m.no7.t') },
    { id: 'towelphoto', part: 'b', icon: 'prop:familyPhoto', title: K('m.towelphoto'), text: K('m.towelphoto.t') },
    { id: 'kidsees', part: 'b', icon: 'char:shadow', title: K('m.kidsees'), text: K('m.kidsees.t') },
  ],
  // "from this episode": real product ids from src/js/products.js
  products: ['sweet-nothing', 'morning-alibi', 'two-sides-socks', 'halos-off-hoodie', 'horns-down-cap'],
};
