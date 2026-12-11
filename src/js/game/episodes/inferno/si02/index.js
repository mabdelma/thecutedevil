// Style Inferno — Episode 2 "Mom Mode" (Málaga). Talking series. Data only.
// Mama arrives unannounced from Alexandria with a (purple!) suitcase full of clothes "for the show".
// Part 1 "the suitcase" (Casa Diablito): Ex false alarm — purple through the peephole… it is Mama's suitcase ·
//   "Did you eat?" · Devil's Advice with Mama as the audience · POV: Your Mom Chooses Your Outfit (literally his own
//   mom; her hand-knitted scarf ALWAYS stays) · The Devil Made Me Buy It (Two Sides Socks vs Mama's matching socks).
// Part 2 "the show" (the Style Inferno set): Mama is the guest · Devil Reacts with Mama · Brad gets a scarf too and
//   The Devil Challenge styles the same scarf 3 ways (time-up: Mama picks) · Comment Court with Brie off camera ·
//   the suitcase rolls by itself (Fitna inside) · "Don't dress normal… be The Cute Devil!"
// Every visible word is a key in ./strings/en.json (other languages: ./strings/<lang>.json).
import {
  walk, tp, face, pose, mood, emote, sfx, wait, moment, choice, opt, all, spawn, remove, set, carry, drop, move,
  detach, attach, notify, theme, near, line, meow, segment, outfit, pick5, reacts, court, buyit, panel, cloud,
} from '../../../engine/dsl.js';
import { props2 } from '../../../art/props2.js';

const K = (k) => `game.si2.${k}`;
const SHADOW = (text) => line('shadow', K(text));
const MAMA = (text, o) => line('mama', K(text), o);
const DEV = (text, o) => line('devil', K(text), o);

// Mama's suitcase: ART's suitcase, purple and bulging (the Ex false alarm). Pack-only prop key.
const purpleCase = (opts = {}) => props2.suitcase({ ...opts, color: 'purple', bulging: true });

/* Devil Reacts looks (kit/look.js); fictional clothes, no brands */
const PJ = { skin: '#E8B98F', hair: '#3B2418', top: { type: 'tee', color: '#9DB7D5' }, bottom: { type: 'sweatpants', color: '#9DB7D5' }, shoes: { type: 'slippers', color: '#F2D27A' }, extra: { type: 'tote', color: '#E9DCC4' } };
const BEACH = { skin: '#C98E66', hair: '#1F1F24', top: { type: 'tee', color: '#FFFFFF' }, layer: { type: 'puffer', color: '#3D4250' }, bottom: { type: 'shorts', color: '#F2A65A' }, shoes: { type: 'sandals', color: '#8A6240' } };
const MUSTARD = { skin: '#F0CDAE', hair: '#B08850', top: { type: 'shirt', color: '#E3B23C' }, bottom: { type: 'chinos', color: '#E3B23C' }, shoes: { type: 'loafers', color: '#E3B23C' }, extra: { type: 'cap', color: '#E3B23C' } };
const MAMA_LOOK = ['suit', 'scarf', 'beanie'];

const part1 = {
  title: K('p1.title'),
  place: K('p1.place'),
  sfx: K('p1.sfx'),
  titleArt: 'prop:purpleCase',
  scene: 'casa',
  theme: 'charming',
  bounds: ['@door+90', '@balconyDoor+120'],
  // fallbacks only: ART's casa spots win (landing 215, door 520, coatRack 700, perfumeShelf 900, sofa 1380, …)
  anchors: { landing: 215, door: 520, coatRack: 700, perfumeShelf: 900, sofa: 1380, sideTable: 1550, speaker: { x: 1550, y: 56 }, desk: 1780, deskLamp: 1830, balconyDoor: 2310 },
  props: [
    { id: 'door', key: 'door', x: '@door', z: 6 },
    { id: 'coatRack', key: 'coatRack', x: '@coatRack' },
    { id: 'perfumeShelf', key: 'perfumeShelf', x: '@perfumeShelf' },
    { id: 'sofa', key: 'sofa', x: '@sofa', z: 12 },
    { id: 'sideTable', key: 'sideTable', x: '@sideTable', y: 0, z: 9 },
    { id: 'speaker', key: 'speaker', x: '@speaker' },
    { id: 'desk', key: 'desk', x: '@desk', y: 0, z: 9 },
    { id: 'deskLamp', key: 'deskLamp', x: '@deskLamp', opts: { on: true } },
    { id: 'balconyDoor', key: 'balconyDoor', x: '@balconyDoor', z: 4, opts: { cafe: 't:game.sign.cafe' } },
    { id: 'case', key: 'purpleCase', x: '@landing+60', z: 26 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@speaker', y: '@speaker+18', face: 'l', z: 31 },
    { id: 'fitna', key: 'fitna', x: '@sofa+110', pose: 'sit', face: 'l', z: 33 },
    { id: 'mama', key: 'mama', x: '@landing-40', face: 'r', z: 27 },
    { id: 'shadow', key: 'shadow', x: '@desk-120', z: 29 },
    { id: 'devil', key: 'devil', x: '@desk-100', face: 'l' },
  ],
  hotspots: {
    door: { target: 'door', icon: 'ui:hand', label: K('hs.door'), stand: 130, range: 190 },
    desk: { target: 'desk', icon: 'ui:eye', label: K('hs.desk'), stand: -110, range: 170 },
    case: { target: 'case', icon: 'ui:hand', label: K('hs.case'), dist: 110, range: 170 },
    rack: { target: 'coatRack', icon: 'ui:hood', label: K('hs.rack'), stand: 90, range: 160 },
    fitna: { target: 'fitna', icon: 'ui:hand', label: K('hs.fitna'), dist: 70 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('hs.glitch'), stand: -110, range: 160 },
    shelf: { target: 'perfumeShelf', icon: 'prop:perfume:secret', label: K('hs.shelf'), dist: 90 },
  },
  beats: [
    {
      id: 'intro', auto: true,
      steps: [
        theme('charming'),
        line('glitch', K('l.recording')),
        line('glitch', K('l.topic')),
        DEV('l.basic', { mood: 'smug' }),
        notify(K('n.mama1'), { from: 'game.name.mama', icon: 'char:mama', ms: 1800 }),
        DEV('l.yesMama'),
        SHADOW('l.proteinBar'),
        notify(K('n.mama2'), { from: 'game.name.mama', icon: 'char:mama', ms: 1800 }),
        DEV('l.whatDoor', { mood: 'nervous' }),
        sfx('knock', K('cap.knock')),
        line('glitch', K('l.visitor')),
        mood('devil', 'panic'),
      ],
    },
    {
      id: 'door', hotspot: 'door', goal: K('g.door'),
      steps: [
        sfx('heels', K('cap.clack')),
        panel('photo', [{ art: 'prop:purpleCase', cls: 'gm-cell--photo' }], K('cap.peephole'), 2000),
        // the Shadow is first behind the sofa, as always
        detach(), walk('shadow', '@sofa-30', { speed: 460 }), pose('shadow', 'hide'),
        SHADOW('l.hideFirst'),
        choice('alarm', K('q.alarm'), [
          opt('hood', 'ui:hood', K('c.hood'), [
            pose('devil', 'hide'), DEV('l.hood', { pose: 'hide' }), MAMA('l.momHood'), pose('devil', 'idle'),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud(near('devil'), 'alibi', { y: 120, size: 180, ms: 2400 }), wait(500),
            DEV('l.alibi'), MAMA('l.momAlibi'), pose('devil', 'idle'),
          ]),
          opt('peek', 'ui:eye', K('c.peek'), [
            emote('devil', 'ui:eye', { ms: 900 }), DEV('l.peek'), MAMA('l.momPeek'),
          ]),
        ]),
        // reveal: it was never her. It was Mama, and Mama's suitcase.
        carry('case', 'mama', 70, 0),
        walk('mama', '@door+170', { speed: 200 }),
        drop('case'),
        panel('reveal', [{ art: 'char:mama' }, { art: 'prop:purpleCase' }], K('cap.reveal'), 2000),
        MAMA('l.surprise', { mood: 'happy' }),
        MAMA('l.onSale'),
        walk('shadow', '@devil-20', { speed: 300 }), pose('shadow', 'idle'), attach(),
        SHADOW('l.notScared'),
        moment('purple'),
        face('mama', 'r'),
        MAMA('l.lookAtYou'),
        MAMA('l.didYouEat'),
        choice('ate', K('q.ate'), [
          opt('yes', 'ui:starFill', K('c.yes'), [DEV('l.yes'), MAMA('l.whatFood'), DEV('l.food', { mood: 'nervous' }), MAMA('l.mahshi')]),
          opt('coffee', 'ui:drop', K('c.coffee'), [DEV('l.coffee'), MAMA('l.coffeeNo')]),
          opt('define', 'ui:question', K('c.define'), [DEV('l.define', { mood: 'smug' }), MAMA('l.defineEat')]),
        ]),
        emote('mama', 'ui:heart', { ms: 900 }),
        moment('ate'),
        MAMA('l.forShow'),
        DEV('l.myStyle', { mood: 'nervous' }),
        MAMA('l.exactly'),
      ],
    },
    {
      id: 'advice', hotspot: 'desk', goal: K('g.desk'),
      steps: [
        walk('mama', '@sofa-20'), pose('mama', 'sit'),
        line('glitch', K('l.mamaInFrame')),
        segment(K('seg.advice'), K('seg.adviceSub')),
        DEV('l.adviceIntro'),
        choice('advice', K('q.advice'), [
          opt('socks', 'prop:sock:red', K('c.socks'), [
            DEV('l.socks'),
            panel('socks', [{ art: 'prop:sock:red' }, { art: 'prop:sock:cream' }], K('cap.ownSocks'), 1600),
            MAMA('l.momSocks', { mood: 'happy' }),
            SHADOW('l.weAreSocks'),
          ]),
          opt('big', 'ui:hood', K('c.big'), [DEV('l.big'), MAMA('l.momBig'), DEV('l.thirtyFour'), MAMA('l.grow')]),
          opt('wrinkles', 'ui:sparkle', K('c.wrinkles'), [DEV('l.wrinkles'), MAMA('l.momIron'), DEV('l.howBig', { mood: 'panic' })]),
        ]),
        notify(K('n.likes'), { ms: 2000 }),
        line('glitch', K('l.likesDry')),
        moment('advice'),
      ],
    },
    {
      id: 'pov', hotspot: 'case', goal: K('g.case'),
      steps: [
        pose('mama', 'idle'), walk('mama', '@case+80'), face('mama', 'l'),
        MAMA('l.putThisOn'),
        sfx('whoosh', K('cap.dressed')),
        set('devil', { outfit: MAMA_LOOK }),
        panel('photo', [{ art: { char: 'devil', outfit: MAMA_LOOK }, cls: 'gm-cell--photo' }], K('cap.mamaLook'), 2200),
        DEV('l.siberia', { mood: 'sad' }),
        MAMA('l.doctor', { mood: 'happy' }),
        DEV('l.intervention', { mood: 'smug' }),
        segment(K('seg.pov'), K('seg.povSub')),
        MAMA('l.scarfStays'),
        outfit('pov', {
          char: 'devil',
          title: K('seg.povCard'),
          slots: [
            { id: 'neck', locked: true, wear: 'scarf' },
            { id: 'top', prompt: K('q.top'), options: [
              { id: 'hoodie', label: K('c.hoodie'), wear: 'halos-off-hoodie', steps: [MAMA('l.momHoodie')] },
              { id: 'tee', label: K('c.tee'), wear: 'nice-guy-tee', steps: [MAMA('l.momTee')] },
              { id: 'coat', label: K('c.coat'), wear: 'coat', steps: [MAMA('l.momCoat')] },
            ] },
            { id: 'head', prompt: K('q.head'), options: [
              { id: 'beanie', label: K('c.beanie'), wear: 'beanie', steps: [MAMA('l.momBeanie', { mood: 'happy' }), DEV('l.onePiece')] },
              { id: 'cap', label: K('c.cap'), wear: 'cap', steps: [MAMA('l.momCap')] },
              { id: 'hair', label: K('c.hair'), wear: null, steps: [DEV('l.hairHat', { mood: 'smug' })] },
            ] },
            { id: 'shoes', prompt: K('q.shoes'), options: [
              { id: 'white', label: K('c.white'), wear: 'sneakers-white', steps: [MAMA('l.momWhite')] },
              { id: 'chunky', label: K('c.chunky'), wear: 'sneakers-chunky' },
              { id: 'high', label: K('c.high'), wear: 'sneakers-high' },
            ] },
          ],
        }),
        MAMA('l.theScarfStays', { mood: 'happy' }),
        DEV('l.tooCool', { mood: 'smug' }),
        MAMA('l.tooWarm'),
        moment('scarf'),
      ],
    },
    {
      id: 'buyit', hotspot: 'rack', goal: K('g.rack'),
      steps: [
        MAMA('l.matchingSocks'),
        panel('socks', [{ art: 'prop:sock:cream' }, { art: 'prop:sock:cream' }, { art: 'prop:sock:cream' }], K('cap.twelve'), 1600),
        segment(K('seg.buy'), K('seg.buySub')),
        buyit('two-sides-socks', {
          title: K('seg.buy'),
          caption: K('buy.caption'),
          steps: [
            DEV('l.buy1'),
            choice('buy', K('q.buy'), [
              opt('show', 'ui:eye', K('c.show'), [DEV('l.show'), MAMA('l.momShow'), DEV('l.yesPay'), MAMA('l.forFather')]),
              opt('wear', 'prop:sock:red', K('c.wear'), [pose('devil', 'celebrate', { ms: 900 }), DEV('l.wear', { mood: 'happy' }), MAMA('l.momWear')]),
              opt('cat', 'char:fitna', K('c.cat'), [DEV('l.cat'), meow(K('l.meowSock'))]),
            ]),
          ],
        }),
        moment('buyit'),
      ],
    },
    {
      id: 'end1', auto: true,
      steps: [
        MAMA('l.tomorrow', { mood: 'happy' }),
        DEV('l.onTheShow', { mood: 'panic' }),
        line('glitch', K('l.booked')),
        SHADOW('l.ratings'),
        MAMA('l.nowEat'),
        DEV('l.needsMama', { mood: 'happy' }),
        walk('fitna', '@case+20', { speed: 220 }), pose('fitna', 'sleep'),
        sfx('purr', K('cap.purr')),
      ],
    },
  ],
  sides: [
    {
      id: 'fitna1', hotspot: 'fitna', after: 'door',
      steps: [pose('devil', 'point', { ms: 500 }), MAMA('l.feedCat'), meow(K('l.meowMahshi')), DEV('l.traitor')],
    },
    {
      id: 'glitch1', hotspot: 'glitch', after: 'door',
      steps: [MAMA('l.askGlitch'), line('glitch', K('l.glitchTells')), MAMA('l.standingUp', { mood: 'sad' }), DEV('l.thanksGlitch'), line('glitch', K('l.herSide'))],
    },
    {
      id: 'shelf1', hotspot: 'shelf', after: 'door',
      steps: [MAMA('l.pharmacy'), DEV('l.perfumeBar'), MAMA('l.smellsLike'), DEV('l.secret'), MAMA('l.noSecret', { mood: 'smug' })],
    },
  ],
};

const part2 = {
  title: K('p2.title'),
  place: K('p2.place'),
  sfx: K('p2.sfx'),
  titleArt: { char: 'devil', outfit: ['scarf'] },
  scene: 'showSet',
  theme: 'charming',
  bounds: ['@door+60', '@mirror'],
  anchors: { door: 120, sofa: 300, speaker: { x: 300, y: 56 }, ringLight: 620, host: 900, guest: 1180, cameraBehind: 1500, clothesRail: 1820, mirror: 2120 },
  props: [
    { id: 'door', key: 'door', x: '@door', z: 6 },
    { id: 'sofa', key: 'sofa', x: '@sofa', z: 12 },
    { id: 'ringLight', key: 'ringLight', x: '@ringLight' },
    { id: 'cameraBehind', key: 'cameraBehind', x: '@cameraBehind' },
    { id: 'clothesRail', key: 'clothesRail', x: '@clothesRail' },
    { id: 'mirror', key: 'mirror', x: '@mirror' },
    { id: 'speaker', key: 'speaker', x: '@sofa+150', y: 0 },
    { id: 'case', key: 'purpleCase', x: '@clothesRail+130', z: 26 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@sofa+150', y: 40, face: 'r', z: 31 },
    { id: 'mama', key: 'mama', x: '@guest', face: 'l', z: 27 },
    { id: 'fitna', key: 'fitna', x: '@sofa-90', pose: 'sit', z: 33 },
    { id: 'shadow', key: 'shadow', x: '@host-20', z: 29 },
    { id: 'devil', key: 'devil', x: '@host', face: 'r', opts: { outfit: ['scarf'] } },
  ],
  hotspots: {
    mama: { target: 'mama', icon: 'ui:talk', label: K('hs.mama'), dist: 120, range: 180 },
    door: { target: 'door', icon: 'ui:hand', label: K('hs.door2'), stand: 120, range: 180 },
    camera: { target: 'cameraBehind', icon: 'ui:talk', label: K('hs.camera'), stand: -130, range: 170 },
    case: { target: 'case', icon: 'ui:eye', label: K('hs.case2'), dist: 110, range: 170 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('hs.glitch'), stand: 110, range: 160 },
    brad: { target: 'brad', icon: 'ui:talk', label: K('hs.brad'), dist: 90 },
  },
  beats: [
    {
      id: 'intro2', auto: true,
      steps: [
        theme('charming'),
        line('glitch', K('l.recording')),
        line('glitch', K('l.guest')),
        emote('mama', 'ui:hand', { ms: 900 }),
        MAMA('l.helloAll', { mood: 'happy' }),
        line('brie', K('l.brieAte')),
        DEV('l.welcome', { mood: 'smug' }),
        MAMA('l.myWatch', { mood: 'smug' }),
        SHADOW('l.stoleIt'),
      ],
    },
    {
      id: 'reacts', hotspot: 'mama', goal: K('g.mama'),
      steps: [
        face('mama', 'l'),
        segment(K('seg.reacts'), K('seg.reactsSub')),
        reacts('reacts', {
          title: K('seg.reactsShort'),
          cards: [
            { look: PJ, caption: K('r.card1'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c1a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c1b')]),
              opt('mama', 'char:mama', K('r.askMama'), [MAMA('r.c1m')]),
            ] },
            { look: BEACH, caption: K('r.card2'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c2a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c2b')]),
              opt('mama', 'char:mama', K('r.askMama'), [MAMA('r.c2m')]),
            ] },
            { look: MUSTARD, caption: K('r.card3'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c3a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c3b'), MAMA('r.c3bm')]),
              opt('mama', 'char:mama', K('r.askMama'), [MAMA('r.c3m', { mood: 'happy' }), DEV('r.c3mDev')]),
            ] },
          ],
        }),
        DEV('l.golden'),
        MAMA('l.feedPerson'),
        moment('reacts'),
      ],
    },
    {
      id: 'brad', hotspot: 'door', goal: K('g.door2'),
      steps: [
        sfx('knock', K('cap.knock')),
        spawn({ id: 'brad', kind: 'char', key: 'brad', x: '@door', face: 'r', z: 28 }),
        walk('brad', '@door+440'), face('brad', 'l'),
        line('brad', K('l.brad1')),
        walk('mama', '@door+590', { speed: 260 }), face('mama', 'l'),
        MAMA('l.bread'),
        line('brad', K('l.oatmeal')),
        MAMA('l.glue'),
        set('brad', { outfit: ['beige-set', 'scarf'] }),
        sfx('sparkle', K('cap.scarf2')),
        line('brad', K('l.comfy')),
        DEV('l.sameScarf'),
        segment(K('seg.challenge'), K('seg.challengeSub')),
        pick5('scarf', {
          char: 'brad',
          base: ['beige-set', 'scarf'],
          title: K('seg.challengeCard'),
          prompt: K('q.pick'),
          seconds: 5,
          autoPick: 0,
          options: [
            { id: 'coat', label: K('c.pcoat'), wear: ['coat'], steps: [DEV('l.pcoat')] },
            { id: 'cardigan', label: K('c.pcardigan'), wear: ['cardigan-open'], steps: [DEV('l.pcardigan')] },
            { id: 'skate', label: K('c.pskate'), wear: ['beanie', 'sneakers-high'], steps: [DEV('l.pskate')] },
          ],
          timeUp: [MAMA('l.mamaPicks', { mood: 'smug' })],
        }),
        line('brad', K('l.nicest')),
        MAMA('l.friday', { mood: 'happy' }),
        moment('pick5'),
      ],
    },
    {
      id: 'court', hotspot: 'camera', goal: K('g.camera'),
      steps: [
        line('brie', K('l.brie1')),
        SHADOW('l.reverse'),
        segment(K('seg.court'), K('seg.courtSub')),
        court('court', {
          comments: [
            { user: K('cm.u1'), text: K('cm.t1'), likes: 1204, options: [
              opt('agree', 'ui:heart', K('cm.r1a'), [DEV('cm.l1a')]),
              opt('mama', 'char:mama', K('cm.r1b'), [MAMA('cm.l1b', { mood: 'happy' })]),
            ] },
            { user: K('cm.u2'), text: K('cm.t2'), likes: 342, options: [
              opt('rule', 'ui:lock', K('cm.r2a'), [DEV('cm.l2a')]),
              opt('taste', 'ui:sparkle', K('cm.r2b'), [DEV('cm.l2b', { mood: 'smug' })]),
              opt('cat', 'char:fitna', K('cm.r2c'), [meow(K('l.meowReport'))]),
            ] },
            { user: K('cm.u3'), text: K('cm.t3'), likes: 88, options: [
              opt('kind', 'ui:heart', K('cm.r3a'), [DEV('cm.l3a')]),
              opt('mama', 'char:mama', K('cm.r3b'), [MAMA('cm.l3b')]),
            ] },
          ],
        }),
        line('brie', K('l.brie2')),
        DEV('l.thanksBrie', { mood: 'sad' }),
        moment('court'),
      ],
    },
    {
      id: 'finale', auto: true,
      steps: [
        notify(K('n.views'), { ms: 1800 }),
        all(walk('mama', near('devil', -150), { speed: 260 }), walk('brad', near('devil', -290), { speed: 260 })), face('mama', 'r'), face('brad', 'r'), face('devil', 'l'),
        MAMA('l.goHome'),
        DEV('l.degrees'),
        MAMA('l.stays'),
        DEV('l.staysToo', { mood: 'happy' }),
        line('glitch', K('l.adorable')),
        notify(K('n.mama3'), { from: 'game.name.mama', icon: 'char:mama', ms: 1800 }),
        DEV('l.rightHere'),
        DEV('l.iAte', { mood: 'happy' }),
        SHADOW('l.heAte'),
        MAMA('l.sayIt'),
        MAMA('l.wrongEnding', { mood: 'happy' }),
        DEV('l.close', { mood: 'happy' }),
        pose('devil', 'celebrate', { mood: 'happy' }),
        all(pose('mama', 'celebrate'), pose('brad', 'celebrate')),
        DEV('l.ending', { mood: 'happy' }),
        moment('finale'),
      ],
    },
  ],
  sides: [
    {
      // the second purple alarm: the suitcase rolls across the floor by itself… it's Fitna
      id: 'stowaway', hotspot: 'case', after: 'intro2',
      steps: [
        sfx('heels', K('cap.rolls')),
        move('case', '@clothesRail-60', { ms: 1400 }),
        detach(), walk('shadow', '@ringLight', { speed: 460 }), pose('shadow', 'hide'),
        SHADOW('l.itsMoving'),
        emote('devil', 'ui:bang', { ms: 800 }),
        tp('fitna', '@clothesRail-60'), pose('fitna', 'sit'),
        meow(K('l.meowCase')),
        MAMA('l.handLuggage', { mood: 'happy' }),
        walk('shadow', '@devil-20', { speed: 300 }), pose('shadow', 'idle'), attach(),
        moment('stowaway'),
      ],
    },
    {
      id: 'glitch2', hotspot: 'glitch', after: 'intro2',
      steps: [
        MAMA('l.callSoad'),
        line('glitch', K('l.calling')),
        spawn({ id: 'call', key: 'videoCall', x: '@sofa+150', y: 120, z: 40, opts: { who: 'tanteSoad', device: 'phone', label: 't:game.name.soad' } }),
        line('soad', K('l.soad1')),
        DEV('l.badSignal', { mood: 'nervous' }),
        line('glitch', K('l.signalPerfect')),
        remove('call'),
      ],
    },
    {
      id: 'brad2', hotspot: 'brad', after: 'brad',
      steps: [DEV('l.askBrad'), line('brad', K('l.coupons')), SHADOW('l.brother')],
    },
  ],
};

export default {
  id: 'si02',
  n: 2,
  talking: true,
  title: 'game.si.ep.2.title',
  place: 'game.si.ep.2.place',
  endStamp: K('stamp'),
  parts: { a: part1, b: part2 },
  art: { props: { purpleCase } },
  moments: [
    { id: 'purple', part: 'a', icon: 'prop:purpleCase', title: K('m.purple'), text: K('m.purple.t') },
    { id: 'ate', part: 'a', icon: 'char:mama', title: K('m.ate'), text: K('m.ate.t') },
    { id: 'advice', part: 'a', icon: 'ui:sparkle', title: K('m.advice'), text: K('m.advice.t') },
    { id: 'scarf', part: 'a', icon: { char: 'devil', outfit: ['scarf'] }, title: K('m.scarf'), text: K('m.scarf.t') },
    { id: 'buyit', part: 'a', icon: 'prop:sock:red', title: K('m.buyit'), text: K('m.buyit.t') },
    { id: 'reacts', part: 'b', icon: { look: MUSTARD }, title: K('m.reacts'), text: K('m.reacts.t') },
    { id: 'pick5', part: 'b', icon: { char: 'brad', outfit: ['beige-set', 'scarf', 'coat'] }, title: K('m.pick5'), text: K('m.pick5.t') },
    { id: 'court', part: 'b', icon: 'ui:talk', title: K('m.court'), text: K('m.court.t') },
    { id: 'stowaway', part: 'b', icon: 'char:fitna', title: K('m.stowaway'), text: K('m.stowaway.t') },
    { id: 'finale', part: 'b', icon: 'ui:heart', title: K('m.finale'), text: K('m.finale.t') },
  ],
  products: ['two-sides-socks', 'halos-off-hoodie', 'nice-guy-long-story-tee', 'horns-down-cap', 'morning-alibi'],
};
