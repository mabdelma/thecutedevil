// Style Inferno — Episode 4 "Logo Wars" (Málaga). Talking series. Data only.
// Karim (loud rival influencer: "You can see me from space.") brings his flashy brand to the Devil's street:
// seven logos per outfit, pricier gadgets, always outbids, always gets his comeuppance. Fictional logos only.
// Part 1 "the pop-up" (Café Lucía): Karim crashes a quiet plain-tee episode · Lucía: "Two euros." vs Karim's bids ·
//   Devil's Advice with Karim as the walking counter-example · Ex false alarm: a purple coat at the door… Dash
//   delivering Karim's "limited drop" · POV: Your Mom Chooses Your Outfit — Karim's mom calls the live; her
//   zero-logo cardigan ALWAYS stays · The Devil Made Me Buy It (Horns Down Cap vs Karim's seven-logo cap) ·
//   the challenge: battle tomorrow, loser wears the winner's logo.
// Part 2 "the battle" (the Style Inferno set): Devil Reacts to Karim's seven-logo outfit (the clothes, never the man)
//   · The Devil Challenge (same plain tee 3 ways; time-up: Karim "bids" for you) · Karim's round: the extra-large
//   gold balloon deflates on him and his gold power bank dies — the Devil lends his · Comment Court with Brie off
//   camera · Vali judges ("NoLogoCore") · Karim wears the winner's logo: two tiny horns · the ending line.
// Every visible word is a key in ./strings/en.json (other languages: ./strings/<lang>.json).
import {
  walk, tp, face, pose, mood, emote, sfx, wait, moment, choice, opt, all, spawn, remove, set, swap, carry, drop, move,
  detach, attach, notify, z, theme, near, line, meow, segment, outfit, pick5, reacts, court, buyit, panel, cloud, ritual,
} from '../../../engine/dsl.js';
import { characters4, props4 } from './art.js';

const K = (k) => `game.si4.${k}`;
const SHADOW = (text, o) => line('shadow', K(text), o);
const DEV = (text, o) => line('devil', K(text), o);
const KAR = (text, o) => line('karim', K(text), o);
const LUC = (text, o) => line('lucia', K(text), o);
const GL = (text, o) => line('glitch', K(text), o);
const MOM = (text, o) => line('karimmom', K(text), o);

/* Devil Reacts looks (kit/look.js): drawn, fictional clothes; the badge is the logo count, never a brand */
const GOLD = '#E3B23C';
const KARIM7 = { skin: '#D3A27A', hair: '#141417', top: { type: 'hoodie', color: GOLD }, layer: { type: 'blazer', color: '#202228' }, bottom: { type: 'jeans', color: '#33415C' }, shoes: { type: 'sneakers', color: GOLD }, extra: { type: 'cap', color: GOLD }, badge: '×7' };
const ONELOGO = { skin: '#B87A52', hair: '#2A1E18', top: { type: 'tee', color: '#FFFFFF' }, bottom: { type: 'jeans', color: '#4E6A8A' }, shoes: { type: 'sneakers', color: '#FFFFFF' }, badge: '1' };
const BACKUP = { skin: '#D3A27A', hair: '#141417', top: { type: 'tee', color: GOLD }, layer: { type: 'puffer', color: GOLD }, bottom: { type: 'shorts', color: GOLD }, shoes: { type: 'sneakers', color: GOLD }, extra: { type: 'beltbag', color: GOLD }, badge: 'K' };

const part1 = {
  title: K('p1.title'),
  place: K('p1.place'),
  sfx: K('p1.sfx'),
  titleArt: 'prop:kCap',
  scene: 'cafeLucia',
  theme: 'charming',
  bounds: ['@terraceDoor+70', '@backDoor-60'],
  // fallbacks only: ART's cafeLucia spots win (terraceDoor 140, counter 1560, lucia 1600, menuBoard, backDoor 2150)
  anchors: { terraceDoor: 140, karimTable: 520, devilTable: 820, sideTable: 1100, ringLight: 960, counter: 1560, lucia: 1600, backDoor: 2150 },
  props: [
    { id: 'karimTable', key: 'cafeTable', x: '@karimTable', z: 14 },
    { id: 'kCap', key: 'kCap', x: '@karimTable+14', y: 76, z: 15 },
    { id: 'devilTable', key: 'cafeTable', x: '@devilTable', z: 14 },
    { id: 'ringLight', key: 'ringLight', x: '@ringLight', z: 8 },
    { id: 'sideTable', key: 'cafeTable', x: '@sideTable', z: 14 },
    { id: 'speaker', key: 'speaker', x: '@sideTable+12', y: 78, z: 15 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@sideTable+12', y: 96, face: 'l', z: 31 },
    { id: 'lucia', key: 'lucia', x: '@lucia', face: 'l', z: 24 },
    { id: 'fitna', key: 'fitna', x: '@sideTable+90', pose: 'sit', face: 'l', z: 33 },
    { id: 'shadow', key: 'shadow', x: '@devilTable+40', z: 29 },
    { id: 'devil', key: 'devil', x: '@devilTable+60', face: 'r' },
  ],
  hotspots: {
    ring: { target: 'ringLight', icon: 'ui:sparkle', label: K('hs.ring'), stand: -90, range: 170 },
    coat: { target: 'pcoat', icon: 'ui:eye', label: K('hs.coat'), dist: 130, range: 190 },
    karim: { target: 'karim', icon: 'ui:talk', label: K('hs.karim'), dist: 110, range: 180 },
    merch: { target: 'kCap', icon: 'ui:hand', label: K('hs.merch'), dist: 100, range: 170 },
    lucia: { target: 'lucia', icon: 'ui:talk', label: K('hs.lucia'), stand: -110, range: 170 },
    fitna: { target: 'fitna', icon: 'ui:hand', label: K('hs.fitna'), dist: 70 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('hs.glitch'), stand: -100, range: 160 },
  },
  beats: [
    {
      id: 'intro', auto: true,
      steps: [
        theme('charming'),
        GL('l.recording'),
        GL('l.topic'),
        DEV('l.basic', { mood: 'smug' }),
        sfx('ring', K('cap.jingle')),
        spawn({ id: 'karim', kind: 'char', key: 'karimLogo', x: '@terraceDoor', face: 'r', z: 28 }),
        walk('karim', '@karimTable-60', { speed: 240 }), face('karim', 'r'),
        KAR('l.space', { mood: 'smug' }),
        GL('l.satellite'),
        KAR('l.brand'),
        DEV('l.myCafe', { mood: 'nervous' }),
        LUC('l.herCafe'),
        KAR('l.goldCup'),
        LUC('l.twoEuros'),
        KAR('l.twenty', { mood: 'smug' }),
        LUC('l.twoEuros2'),
        SHADOW('l.outbidMenu'),
        moment('space'),
      ],
    },
    {
      id: 'advice', hotspot: 'ring', goal: K('g.ring'),
      steps: [
        GL('l.rolling'),
        segment(K('seg.advice'), K('seg.adviceSub')),
        DEV('l.adviceIntro'),
        choice('advice', K('q.advice'), [
          opt('logos', 'ui:star', K('c.logos'), [
            DEV('l.logos'),
            walk('karim', near('devil', -120), { speed: 300 }), face('karim', 'r'),
            KAR('l.didSomeone', { mood: 'happy' }),
            panel('photo', [{ art: 'char:karimLogo', cls: 'gm-cell--photo' }], K('cap.seven'), 2200),
            DEV('l.shout', { mood: 'sad' }),
            KAR('l.lucky'),
          ]),
          opt('shades', 'ui:eye', K('c.shades'), [
            DEV('l.shades'),
            walk('karim', '@counter-150', { speed: 260 }),
            sfx('bang', K('cap.bonk')), emote('karim', 'ui:bang', { ms: 800 }), pose('karim', 'scared', { ms: 700 }),
            KAR('l.mysterious', { mood: 'nervous' }),
            LUC('l.menuBoard'),
          ]),
          opt('loud', 'ui:soundOn', K('c.loud'), [
            DEV('l.loud'),
            sfx('ring', K('cap.kkk')), emote('karim', 'ui:note', { ms: 900 }),
            KAR('l.bluetooth', { mood: 'smug' }),
            LUC('l.noiseTwo'),
          ]),
        ]),
        notify(K('n.views'), { ms: 2000 }),
        GL('l.rent'),
        moment('advice'),
        // the purple alarm starts here: heels, and a purple coat in the doorway
        sfx('heels', K('cap.heels')),
        spawn({ id: 'pcoat', key: 'purpleCoat', x: '@terraceDoor+20', y: 36, z: 22 }),
        GL('l.purpleDoor'),
        mood('devil', 'panic'),
      ],
    },
    {
      id: 'door', hotspot: 'coat', goal: K('g.coat'),
      steps: [
        panel('photo', [{ art: 'prop:purpleCoat', cls: 'gm-cell--photo' }], K('cap.purple'), 1900),
        // the Shadow is first behind the counter, as always
        detach(), walk('shadow', '@counter+40', { speed: 480 }), pose('shadow', 'hide'),
        SHADOW('l.behindCounter'),
        LUC('l.shadowTwo'),
        choice('alarm', K('q.alarm'), [
          opt('hood', 'ui:hood', K('c.hood'), [
            pose('devil', 'hide'), DEV('l.hood', { pose: 'hide' }), KAR('l.hornsOut'), pose('devil', 'idle'),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('c.alibi'), [
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud(near('devil'), 'alibi', { y: 120, size: 180, ms: 2400 }), wait(500),
            DEV('l.alibi'), LUC('l.lemon'), pose('devil', 'idle'),
          ]),
          opt('wall', 'char:karim', K('c.wall'), [
            z('devil', 25), walk('devil', near('karim', 34), { speed: 380 }), face('devil', 'l'), pose('devil', 'hide'),
            DEV('l.wall', { pose: 'hide' }), KAR('l.finallyWall', { mood: 'happy' }), pose('devil', 'idle'),
            walk('devil', near('karim', 110), { speed: 300 }), z('devil', 30),
          ]),
        ]),
        // reveal: it was never her. It was Dash, delivering Karim's "limited drop".
        spawn({ id: 'dash', kind: 'char', key: 'dash', x: '@terraceDoor-40', face: 'r', z: 27 }),
        carry('pcoat', 'dash', 46, 36),
        walk('dash', '@terraceDoor+170', { speed: 200 }),
        drop('pcoat'),
        panel('reveal', [{ art: 'char:dash' }, { art: 'prop:purpleCoat' }], K('cap.reveal'), 2000),
        line('dash', K('l.package')),
        KAR('l.myDrop', { mood: 'happy' }),
        line('dash', K('l.sneakers')),
        walk('shadow', near('devil', -20), { speed: 300 }), pose('shadow', 'idle'), attach(),
        SHADOW('l.croissants'),
        moment('purple'),
        KAR('l.weirdFeeling', { mood: 'nervous' }),
        line('dash', K('l.returns')),
        KAR('l.returnIt'),
        carry('pcoat', 'dash', 46, 36),
        walk('dash', '@terraceDoor-60', { speed: 240 }),
        remove('pcoat'), remove('dash'),
        DEV('l.breathing', { mood: 'nervous' }),
      ],
    },
    {
      id: 'pov', hotspot: 'karim', goal: K('g.karim'),
      steps: [
        face('karim', 'l'),
        KAR('l.yourStreet', { mood: 'smug' }),
        sfx('ring', K('cap.mom')),
        spawn({ id: 'call', key: 'videoCall', x: '@karim+70', y: 112, z: 40, opts: { who: 'crowd', charOpts: { variant: 4, outfit: ['scarf'] }, device: 'phone', label: 't:game.si4.name.karimmom' } }),
        KAR('l.notNow', { mood: 'panic' }),
        MOM('l.mom1'),
        KAR('l.notOnCamera', { mood: 'panic' }),
        MOM('l.alphabet'),
        DEV('l.mayI'),
        MOM('l.please'),
        DEV('l.intervention', { mood: 'smug' }),
        segment(K('seg.pov'), K('seg.povSub')),
        MOM('l.cardiganStays'),
        sfx('whoosh', K('cap.cardigan')),
        swap('karim', 'karim'),
        set('karim', { outfit: ['cardigan-buttoned'] }),
        KAR('l.zeroLogos', { mood: 'sad' }),
        outfit('pov', {
          char: 'karim',
          title: K('seg.povCard'),
          slots: [
            { id: 'top', locked: true, wear: 'cardigan-buttoned' },
            { id: 'neck', prompt: K('q.neck'), options: [
              { id: 'scarf', label: K('c.scarf'), wear: 'scarf', steps: [MOM('l.momScarf', { mood: 'happy' })] },
              { id: 'none', label: K('c.noneNeck'), wear: null, steps: [KAR('l.karimNeck'), MOM('l.momNeck')] },
            ] },
            { id: 'head', prompt: K('q.head'), options: [
              { id: 'beanie', label: K('c.beanie'), wear: 'beanie', steps: [MOM('l.momBeanie')] },
              { id: 'cap', label: K('c.cap'), wear: 'cap', steps: [KAR('l.karimCap', { mood: 'nervous' }), DEV('l.oneLogo')] },
              { id: 'hair', label: K('c.hair'), wear: null, steps: [MOM('l.momHair', { mood: 'happy' })] },
            ] },
            { id: 'shoes', prompt: K('q.shoes'), options: [
              { id: 'white', label: K('c.white'), wear: 'sneakers-white', steps: [MOM('l.momWhite')] },
              { id: 'chunky', label: K('c.chunky'), wear: 'sneakers-chunky', steps: [KAR('l.karimChunky', { mood: 'happy' })] },
              { id: 'high', label: K('c.high'), wear: 'sneakers-high', steps: [MOM('l.momHigh')] },
            ] },
          ],
        }),
        MOM('l.seeFace', { mood: 'happy' }),
        KAR('l.likeMyFace', { mood: 'nervous' }),
        DEV('l.thatsGood'),
        MOM('l.byeKiss'),
        remove('call'),
        moment('cardigan'),
        KAR('l.challenge', { mood: 'smug' }),
        DEV('l.noLogo'),
        SHADOW('l.faceLogo'),
        KAR('l.deal', { mood: 'smug' }),
      ],
    },
    {
      id: 'buyit', hotspot: 'merch', goal: K('g.merch'),
      steps: [
        KAR('l.capPitch', { mood: 'smug' }),
        panel('photo', [{ art: 'prop:kCap', cls: 'gm-cell--photo' }], K('cap.kcap'), 1800),
        segment(K('seg.buy'), K('seg.buySub')),
        buyit('horns-down-cap', {
          title: K('seg.buy'),
          caption: K('buy.caption'),
          steps: [
            DEV('l.buy1'),
            choice('buy', K('q.buy'), [
              opt('show', 'char:karim', K('c.show'), [DEV('l.show'), KAR('l.buyTen', { mood: 'smug' }), DEV('l.notForSale'), KAR('l.doubleNot')]),
              opt('wear', 'ui:sparkle', K('c.wear'), [set('devil', { outfit: ['cap'] }), pose('devil', 'celebrate', { ms: 900 }), DEV('l.wear', { mood: 'happy' }), LUC('l.lucianods')]),
              opt('cat', 'char:fitna', K('c.cat'), [DEV('l.cat'), meow(K('l.meowCap'))]),
            ]),
          ],
        }),
        moment('buyit'),
      ],
    },
    {
      id: 'end1', auto: true,
      steps: [
        KAR('l.tomorrow', { mood: 'smug' }),
        walk('karim', '@terraceDoor', { speed: 260 }),
        KAR('l.spaceBye', { mood: 'happy' }),
        remove('karim'),
        walk('lucia', near('devil', 110), { speed: 200 }), face('lucia', 'l'), face('devil', 'r'),
        LUC('l.onHouse'),
        DEV('l.threeWords', { mood: 'happy' }),
        LUC('l.dontGetUsed'),
        emote('lucia', 'ui:heart', { ms: 900 }),
        SHADOW('l.halfSmile'),
        DEV('l.needsMe', { mood: 'smug' }),
        walk('fitna', near('devil', -60), { speed: 220 }), pose('fitna', 'sleep'),
        sfx('purr', K('cap.purr')),
      ],
    },
  ],
  sides: [
    {
      id: 'lucia1', hotspot: 'lucia', after: 'intro', before: 'end1',
      steps: [DEV('l.oneCoffee'), LUC('l.twoEuros3'), KAR('l.paysForty', { mood: 'smug' }), LUC('l.fourEuros'), SHADOW('l.wall2')],
    },
    {
      id: 'fitna1', hotspot: 'fitna', after: 'intro', before: 'end1',
      steps: [pose('devil', 'point', { ms: 500 }), meow(K('l.meowFish')), KAR('l.worthMore', { mood: 'panic' }), LUC('l.nothingMore')],
    },
    {
      id: 'glitch1', hotspot: 'glitch', after: 'intro', before: 'end1',
      steps: [KAR('l.hireGlitch'), GL('l.doubleZero'), KAR('l.triple'), GL('l.loyal'), DEV('l.touched', { mood: 'happy' }), GL('l.notWeird')],
    },
    {
      id: 'karim1', hotspot: 'karim', after: 'pov', before: 'end1',
      steps: [DEV('l.gimbal'), KAR('l.followsFace', { mood: 'smug' }), GL('l.atFloor'), KAR('l.artistic', { mood: 'nervous' })],
    },
  ],
};

const part2 = {
  title: K('p2.title'),
  place: K('p2.place'),
  sfx: K('p2.sfx'),
  titleArt: 'char:karimLogo',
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
    { id: 'balloon', key: 'balloonK', x: '@guest+150', z: 10 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@sofa+150', y: 40, face: 'r', z: 31 },
    { id: 'karim', key: 'karimLogo', x: '@guest', face: 'l', z: 27 },
    { id: 'fitna', key: 'fitna', x: '@sofa-90', pose: 'sit', z: 33 },
    { id: 'shadow', key: 'shadow', x: '@host-20', z: 29 },
    { id: 'devil', key: 'devil', x: '@host', face: 'r' },
  ],
  hotspots: {
    karim: { target: 'karim', icon: 'ui:talk', label: K('hs.karim2'), dist: 120, range: 180 },
    rail: { target: 'clothesRail', icon: 'ui:hand', label: K('hs.rail'), stand: -120, range: 180 },
    balloon: { target: 'balloon', icon: 'ui:eye', label: K('hs.balloon'), dist: 110, range: 180 },
    camera: { target: 'cameraBehind', icon: 'ui:talk', label: K('hs.camera'), stand: -130, range: 170 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('hs.glitch'), stand: 110, range: 160 },
    fitna: { target: 'fitna', icon: 'ui:hand', label: K('hs.fitna'), dist: 70 },
    mirror: { target: 'mirror', icon: 'ui:eye', label: K('hs.mirror'), stand: -100, range: 170 },
  },
  beats: [
    {
      id: 'intro2', auto: true,
      steps: [
        theme('charming'),
        GL('l.recording'),
        GL('l.logoWars'),
        line('brie', K('l.brieBalloon')),
        ritual('secret'),
        DEV('l.basic2', { mood: 'smug' }),
        KAR('l.space2', { mood: 'smug' }),
        KAR('l.rules'),
        DEV('l.purpleCoat'),
        KAR('l.returned', { mood: 'nervous' }),
        SHADOW('l.meToo'),
      ],
    },
    {
      id: 'reacts', hotspot: 'karim', goal: K('g.karim2'),
      steps: [
        face('karim', 'l'),
        KAR('l.roundOne', { mood: 'smug' }),
        segment(K('seg.reacts'), K('seg.reactsSub')),
        panel('photo', [{ art: 'char:karimLogo', cls: 'gm-cell--photo' }], K('cap.counted'), 2200),
        reacts('reacts', {
          title: K('seg.reactsShort'),
          cards: [
            { look: KARIM7, caption: K('r.card1'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c1a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c1b'), KAR('r.c1bk', { mood: 'sad' })]),
              opt('karim', 'char:karim', K('r.askKarim'), [KAR('r.c1k', { mood: 'smug' })]),
            ] },
            { look: ONELOGO, caption: K('r.card2'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c2a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c2b', { mood: 'sad' })]),
              opt('karim', 'char:karim', K('r.askKarim'), [KAR('r.c2k', { mood: 'panic' }), DEV('r.c2kDev', { mood: 'smug' })]),
            ] },
            { look: BACKUP, caption: K('r.card3'), options: [
              opt('approve', 'ui:starFill', K('r.approve'), [DEV('r.c3a')]),
              opt('fix', 'ui:hand', K('r.fix'), [DEV('r.c3b')]),
              opt('karim', 'char:karim', K('r.askKarim'), [KAR('r.c3k', { mood: 'smug' }), DEV('r.c3kDev')]),
            ] },
          ],
        }),
        DEV('l.golden'),
        KAR('l.lawyer'),
        moment('logos'),
      ],
    },
    {
      id: 'challenge', hotspot: 'rail', goal: K('g.rail'),
      steps: [
        walk('karim', '@clothesRail-260', { speed: 260 }), face('karim', 'r'),
        KAR('l.roundTwo', { mood: 'smug' }),
        DEV('l.sameTee'),
        segment(K('seg.challenge'), K('seg.challengeSub')),
        pick5('tee', {
          char: 'devil',
          base: ['nice-guy-tee'],
          title: K('seg.challengeCard'),
          prompt: K('q.pick'),
          seconds: 5,
          autoPick: 0,
          options: [
            { id: 'coat', label: K('c.pcoat'), wear: ['coat'], steps: [DEV('l.pcoat')] },
            { id: 'shoulders', label: K('c.pshoulders'), wear: ['cardigan-shoulders'], steps: [DEV('l.pshoulders')] },
            { id: 'beanie', label: K('c.pbeanie'), wear: ['beanie', 'sneakers-high'], steps: [DEV('l.pbeanie')] },
          ],
          timeUp: [KAR('l.bidForYou', { mood: 'smug' }), DEV('l.freeChoice'), KAR('l.paidAnyway')],
        }),
        KAR('l.threeTees', { mood: 'smug' }),
        SHADOW('l.teeCake'),
        DEV('l.tooCool', { mood: 'smug' }),
        moment('pick5'),
      ],
    },
    {
      id: 'karimRound', hotspot: 'balloon', goal: K('g.balloon'),
      steps: [
        walk('karim', '@balloon-90', { speed: 280 }), face('karim', 'r'),
        KAR('l.myTurn', { mood: 'happy' }),
        KAR('l.extraLarge'),
        sfx('whoosh', K('cap.inflate')),
        set('balloon', { deflated: true }),
        sfx('oops', K('cap.deflate')),
        panel('photo', [{ art: 'prop:balloonFlat', cls: 'gm-cell--photo' }, { art: 'char:karimLogo' }], K('cap.deflated'), 1800),
        pose('karim', 'scared', { ms: 800 }),
        KAR('l.designChoice', { mood: 'nervous' }),
        detach(), pose('shadow', 'sneak'),
        SHADOW('l.didntTouch'),
        attach(),
        moment('balloon'),
        sfx('lowbat', K('cap.lowbat')),
        panel('photo', [{ art: 'prop:goldPowerBank' }], K('cap.goldBank'), 1800),
        notify(K('n.karim1'), { from: 'game.name.karim', icon: 'char:karim', ms: 1800 }),
        KAR('l.myLive', { mood: 'panic' }),
        choice('save', K('q.save'), [
          opt('lend', 'prop:powerBank', K('c.lend'), [
            panel('photo', [{ art: 'prop:powerBank', cls: 'gm-cell--photo' }], K('cap.hotHead'), 1600),
            DEV('l.lend'), KAR('l.howMuch'), DEV('l.free'), KAR('l.doubleFree', { mood: 'happy' }),
          ]),
          opt('shadow', 'horns', K('c.shadowSave'), [
            detach(), walk('shadow', near('karim', -40), { speed: 360 }), pose('shadow', 'rescue', { ms: 1200 }),
            SHADOW('l.imNice'), KAR('l.didYourShadow', { mood: 'panic' }), DEV('l.whatShadow', { mood: 'smug' }),
            walk('shadow', near('devil', -20), { speed: 360 }), pose('shadow', 'idle'), attach(),
          ]),
          opt('fitna', 'char:fitna', K('c.fitnaSave'), [
            walk('fitna', near('karim', 60), { speed: 280 }), pose('fitna', 'sit'),
            meow(K('l.meowCharge')), KAR('l.dealCat', { mood: 'happy' }),
          ]),
        ]),
        notify(K('n.karim2'), { from: 'game.name.karim', icon: 'char:karim', ms: 1600 }),
        KAR('l.thanks', { mood: 'sad' }),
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
            { user: K('cm.u1'), text: K('cm.t1'), likes: 4012, options: [
              opt('glitch', 'ui:talk', K('cm.r1a'), [GL('cm.l1a')]),
              opt('karim', 'char:karim', K('cm.r1b'), [KAR('cm.l1b', { mood: 'happy' })]),
            ] },
            { user: K('cm.u2'), text: K('cm.t2'), likes: 977, options: [
              opt('cat', 'char:fitna', K('cm.r2a'), [meow(K('l.meowEight'))]),
              opt('taste', 'ui:sparkle', K('cm.r2b'), [DEV('cm.l2b', { mood: 'smug' })]),
              opt('count', 'ui:question', K('cm.r2c'), [DEV('cm.l2c')]),
            ] },
            { user: K('cm.u3'), text: K('cm.t3'), likes: 2380, options: [
              opt('agree', 'ui:heart', K('cm.r3a'), [DEV('cm.l3a')]),
              opt('kind', 'ui:hand', K('cm.r3b'), [DEV('cm.l3b'), KAR('cm.l3bk', { mood: 'happy' })]),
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
        sfx('knock', K('cap.knock')),
        spawn({ id: 'vali', kind: 'char', key: 'vali', x: '@door', face: 'r', z: 28 }),
        walk('vali', near('devil', -170), { speed: 260 }), face('vali', 'r'),
        all(walk('karim', near('devil', 170), { speed: 260 })), face('karim', 'l'), face('devil', 'l'),
        line('vali', K('l.vali1')),
        DEV('l.sinceMorning'),
        line('vali', K('l.noLogoCore')),
        KAR('l.butSeven', { mood: 'panic' }),
        line('vali', K('l.lotOfOver')),
        notify(K('n.vote'), { ms: 2000 }),
        DEV('l.theRule'),
        sfx('sparkle', K('cap.cap')),
        swap('karim', 'karim'),
        set('karim', { outfit: ['cardigan-buttoned', 'cap', 'sneakers-chunky'] }),
        face('devil', 'r'),
        KAR('l.quiet', { mood: 'happy' }),
        notify(K('n.mom'), { from: 'game.si4.name.karimmom', icon: 'char:crowd:4', ms: 1800 }),
        KAR('l.momWatching', { mood: 'panic' }),
        GL('l.subscribed'),
        KAR('l.rematch', { mood: 'smug' }),
        DEV('l.betterTaste', { mood: 'smug' }),
        GL('l.fairFight'),
        pose('devil', 'celebrate', { mood: 'happy' }),
        all(pose('karim', 'celebrate'), pose('vali', 'celebrate')),
        DEV('l.ending', { mood: 'happy' }),
        KAR('l.fromSpace', { mood: 'happy' }),
        moment('finale'),
      ],
    },
  ],
  sides: [
    {
      id: 'glitch2', hotspot: 'glitch', after: 'intro2',
      steps: [KAR('l.bigScreen'), GL('l.screenBusy'), DEV('l.faceLogo2', { mood: 'smug' })],
    },
    {
      id: 'fitna2', hotspot: 'fitna', after: 'intro2',
      steps: [meow(K('l.meowBird')), KAR('l.notABird', { mood: 'nervous' }), GL('l.sheWaits')],
    },
    {
      id: 'mirror2', hotspot: 'mirror', after: 'intro2',
      steps: [DEV('l.mirrorAsk'), KAR('l.mirrorTeam', { mood: 'smug' }), SHADOW('l.mirrorDayOff')],
    },
  ],
};

export default {
  id: 'si04',
  n: 4,
  talking: true,
  title: 'game.si.ep.4.title',
  place: 'game.si.ep.4.place',
  endStamp: K('stamp'),
  parts: { a: part1, b: part2 },
  cast: {
    karimmom: { name: K('name.karimmom'), offscreen: true, label: K('lbl.videocall'), voice: { pitch: 1.1, rate: 0.95, gender: 'f', age: 'older' } },
  },
  art: { characters: characters4, props: props4 },
  moments: [
    { id: 'space', part: 'a', icon: 'char:karimLogo', title: K('m.space'), text: K('m.space.t') },
    { id: 'advice', part: 'a', icon: 'ui:sparkle', title: K('m.advice'), text: K('m.advice.t') },
    { id: 'purple', part: 'a', icon: 'prop:purpleCoat', title: K('m.purple'), text: K('m.purple.t') },
    { id: 'cardigan', part: 'a', icon: { char: 'karim', outfit: ['cardigan-buttoned', 'scarf'] }, title: K('m.cardigan'), text: K('m.cardigan.t') },
    { id: 'buyit', part: 'a', icon: 'prop:kCap', title: K('m.buyit'), text: K('m.buyit.t') },
    { id: 'logos', part: 'b', icon: { look: KARIM7 }, title: K('m.logos'), text: K('m.logos.t') },
    { id: 'pick5', part: 'b', icon: { char: 'devil', outfit: ['nice-guy-tee', 'coat'] }, title: K('m.pick5'), text: K('m.pick5.t') },
    { id: 'balloon', part: 'b', icon: 'prop:balloonFlat', title: K('m.balloon'), text: K('m.balloon.t') },
    { id: 'court', part: 'b', icon: 'char:fitna', title: K('m.court'), text: K('m.court.t') },
    { id: 'finale', part: 'b', icon: { char: 'karim', outfit: ['cardigan-buttoned', 'cap'] }, title: K('m.finale'), text: K('m.finale.t') },
  ],
  products: ['horns-down-cap', 'hot-head-power-bank', 'morning-alibi', 'secret-no-1', 'nice-guy-long-story-tee'],
};
