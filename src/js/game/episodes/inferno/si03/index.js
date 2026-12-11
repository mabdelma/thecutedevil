// Style Inferno — Episode 3 "Small Change, Big Fit" (Málaga + Abu Dhabi). Talking series. Data only.
// Mr Rashid (calm, precise, respectful Abu Dhabi client) sends voice notes at 2 a.m.: his tower tries
// "Casual Friday" for the first time and every note is a "small change". The Devil must build one smart-casual
// look that works in a cold-AC Gulf office AND on a Málaga video call.
// Part A (Casa Diablito, 2 a.m.): the voice notes · Devil's Advice (3 things NOT to wear to Casual Friday)
//   · Ex false alarm (the purple glow is HR's "colour of the week: lavender") · POV: Mama picks the striped shirt,
//   the Devil restyles himself, the shirt stays · The Devil Made Me Buy It (Night Shift Lamp) · last note:
//   "Come in person."
// Part B (Abu Dhabi tower, Friday): Arabic coffee with Mr Rashid (the cup shake) · Devil Reacts (the suggestion
//   box) · The Devil Challenge (one cardigan for the AC, 3 ways) · the Málaga call (Brad) + Comment Court with
//   Brie off camera · the final "small change" is the socks: keep them · "Don't dress normal… be The Cute Devil!"
// Respect: Emirati dress and office culture are shown as they are, warmly and accurately; the jokes are on the
// 2 a.m. "small changes", the AC and the hero. Every visible word is a key in ./strings/en.json.
import {
  walk, face, pose, mood, emote, sfx, wait, moment, choice, opt, all, spawn, remove, set, z, cls, uncls,
  detach, attach, notify, theme, line, meow, segment, outfit, pick5, reacts, court, buyit, cloud, panel,
  ritual, light, stamp,
} from '../../../engine/dsl.js';

const K = (k) => `game.si3.${k}`;
const SHADOW = (text) => line('shadow', K(text));
const NOTE = { label: K('lbl.voicenote') };        // Mr Rashid on a voice note (Part A)
const CALL = { label: K('lbl.videocall') };        // someone on a video call
const SHIRT = ['mom-shirt'];                       // Mama's pick: it stays all episode
const SKIN_A = '#C98E66'; const SKIN_B = '#F0CDAE'; const SKIN_C = '#8D5B3E';

/* ------------------------------------------------------------------ Part A: small change (2 a.m.) */
const partA = {
  title: K('a.title'),
  place: K('a.place'),
  sfx: K('a.sfx'),
  titleArt: 'prop:phone:glitch',
  scene: 'casa',
  theme: 'mysterious',
  viewH: 560,
  dark: 0.28,
  bounds: ['@coatRack-40', '@balconyDoor+60'],
  // fallbacks only: ART's casa spots win (coatRack 700, perfumeShelf 900, sofa 1380, speaker 1550, desk 1780, …)
  anchors: { door: 520, coatRack: 700, perfumeShelf: 900, window: 1110, sofa: 1380, sideTable: 1550, speaker: { x: 1550, y: 56 }, desk: 1780, deskLamp: { x: 1830, y: 77 }, balconyDoor: 2310, plant: 2500 },
  props: [
    { id: 'coatRack', key: 'coatRack', x: '@coatRack' },
    { id: 'perfumeShelf', key: 'perfumeShelf', x: '@perfumeShelf' },
    { id: 'windowSpot', key: 'gmSpot', x: '@window', y: 110, opts: { w: 140, h: 120 } },
    { id: 'sofa', key: 'sofa', x: '@sofa', z: 12 },
    { id: 'sideTable', key: 'sideTable', x: '@sideTable', y: 0, z: 9 },
    { id: 'speaker', key: 'speaker', x: '@speaker' },
    { id: 'desk', key: 'desk', x: '@desk', y: 0, z: 9 },
    { id: 'deskLamp', key: 'deskLamp', x: '@deskLamp', opts: { on: false } },
    { id: 'phone', key: 'phone', x: '@desk-60', y: '@deskLamp+0', z: 13, opts: { screen: 'off' } },
    { id: 'balconyDoor', key: 'balconyDoor', x: '@balconyDoor', z: 4, opts: { cafe: 't:game.sign.cafe' } },
    { id: 'plant', key: 'plant', x: '@plant' },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@speaker', y: '@speaker+18', face: 'l', z: 31 },
    { id: 'fitna', key: 'fitna', x: '@balconyDoor-90', pose: 'sleep', face: 'l', z: 33 },
    { id: 'shadow', key: 'shadow', x: '@sofa-20', z: 29 },
    { id: 'devil', key: 'devil', x: '@sofa', pose: 'sit', mood: 'sad', face: 'r', z: 30 },
  ],
  hotspots: {
    phone: { target: 'phone', icon: 'ui:note', label: K('a.hs.phone'), stand: -70, range: 170 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('a.hs.glitch'), stand: -110, range: 160 },
    mama: { target: 'phone', icon: 'ui:talk', label: K('a.hs.mama'), stand: -70, range: 170 },
    lamp: { target: 'deskLamp', icon: 'ui:bulb', label: K('a.hs.lamp'), stand: -80, range: 170 },
    shelf: { target: 'perfumeShelf', icon: 'prop:perfume:midnight', label: K('a.hs.shelf'), dist: 80 },
    fitna: { target: 'fitna', icon: 'ui:hand', label: K('a.hs.fitna'), dist: 70 },
    window: { target: 'windowSpot', icon: 'ui:eye', label: K('a.hs.window'), dist: 50 },
    rack: { target: 'coatRack', icon: 'ui:hood', label: K('a.hs.rack'), dist: 60 },
    glitch2: { target: 'glitch', icon: 'ui:question', label: K('a.hs.glitch2'), stand: -110, range: 160 },
  },
  beats: [
    {
      id: 'wake', auto: true,
      steps: [
        theme('mysterious'),
        light('lampGlow', '@deskLamp', 0, 200),
        emote('devil', 'ui:zzz', { ms: 1200 }),
        set('phone', { screen: 'glitch' }), cls('phone', 'is-ringing'), sfx('ding', K('cap.ding')),
        notify(K('n.note1'), { ms: 1800, icon: 'char:rashid' }),
        uncls('phone', 'is-ringing'),
        line('glitch', K('l.recording')),
        pose('devil', 'scared', { ms: 700 }), mood('devil', 'panic'), pose('devil', 'idle'),
        line('devil', K('l.whoAwake'), { mood: 'panic' }),
        line('glitch', K('l.rashidUp')),
        SHADOW('l.twoAm'),
        line('devil', K('l.goodClient'), { mood: 'nervous' }),
      ],
    },
    {
      id: 'notes', hotspot: 'phone', goal: K('a.g.phone'),
      steps: [
        face('devil', 'r'), sfx('click', K('cap.play')),
        line('rashid', K('l.r1'), NOTE),
        line('rashid', K('l.r2'), NOTE),
        line('rashid', K('l.r3'), NOTE),
        line('rashid', K('l.r4'), NOTE),
        line('devil', K('l.notSmall'), { mood: 'panic' }),
        SHADOW('l.smartCasual'),
        choice('reply', K('a.q.reply'), [
          opt('voice', 'ui:note', K('a.c.voice'), [
            pose('devil', 'talk'), emote('devil', 'ui:dots', { ms: 1400 }),
            line('devil', K('l.longNote')),
            notify(K('n.sent'), { ms: 1600 }),
            line('glitch', K('l.elevenMin')),
          ]),
          opt('summary', 'ui:sparkle', K('a.c.summary'), [
            line('glitch', K('l.summary')),
            line('devil', K('l.accurate'), { mood: 'sad' }),
          ]),
          opt('thanks', 'ui:hand', K('a.c.thanks'), [
            pose('devil', 'point', { ms: 600 }), sfx('blip'),
            line('glitch', K('l.thanksAwake')),
            notify(K('n.typing'), { ms: 1400, icon: 'char:rashid' }),
            line('rashid', K('l.awake'), NOTE),
            emote('devil', 'ui:sweat', { ms: 900 }),
          ]),
        ]),
        sfx('ding', K('cap.ding')),
        notify(K('n.thumb'), { ms: 1600, icon: 'char:rashid' }),
        SHADOW('l.reverse'),
        line('devil', K('l.basic'), { mood: 'smug' }),
        moment('voicenotes'),
      ],
    },
    {
      id: 'advice', hotspot: 'glitch', goal: K('a.g.glitch'),
      steps: [
        line('glitch', K('l.film')),
        segment(K('seg.advice'), K('seg.adviceSub')),
        choice('tip', K('a.q.tip'), [
          opt('shorts', 'ui:eye', K('a.c.shorts'), [
            line('devil', K('l.tipShorts')),
            line('glitch', K('l.knees')),
            pose('shadow', 'scared', { ms: 900 }),
          ]),
          opt('slogan', 'prop:hoodie', K('a.c.slogan'), [
            line('devil', K('l.tipSlogan')),
            line('rashid', K('l.longStory'), { label: K('lbl.imagined') }),
            SHADOW('l.hasTime'),
          ]),
          opt('half', 'ui:bang', K('a.c.half'), [
            line('devil', K('l.tipHalf')),
            SHADOW('l.ducks'),
            pose('devil', 'scared', { ms: 900 }),
          ]),
        ]),
        choice('todo', K('a.q.todo'), [
          opt('collar', 'ui:sparkle', K('a.c.collar'), [line('devil', K('l.collar'))]),
          opt('layer', 'ui:drop', K('a.c.layer'), [line('devil', K('l.layer')), line('glitch', K('l.layerG'))]),
          opt('fit', 'ui:starFill', K('a.c.fit'), [line('devil', K('l.fit')), SHADOW('l.fitS')]),
        ]),
        moment('advice'),
      ],
    },
    {
      // Ex false alarm: the phone glows purple at 2:31 a.m. … it is HR's "colour of the week"
      id: 'lavender', auto: true,
      steps: [
        wait(700),
        set('phone', { screen: 'violet' }), cls('phone', 'is-ringing'), sfx('ring', K('cap.ring')),
        mood('devil', 'panic'), emote('devil', 'ui:bang', { ms: 800 }),
        detach(), sfx('whoosh', K('cap.whoosh')), walk('shadow', '@sofa+70', { speed: 900 }), z('shadow', 5), pose('shadow', 'hide', { mood: 'panic' }),
        line('devil', K('l.purple'), { mood: 'panic' }),
        choice('exalarm', K('a.q.ex'), [
          opt('sofa', 'prop:sofa', K('a.c.sofa'), [
            walk('devil', '@sofa+30', { speed: 460 }), z('devil', 7), pose('devil', 'hide'),
            SHADOW('l.taken'), wait(400),
          ]),
          opt('alibi', 'prop:perfume:alibi', K('a.c.alibi'), [
            walk('devil', '@phone-90'), face('devil', 'r'),
            pose('devil', 'spray'), sfx('spray', K('cap.alibi')), cloud('@phone', 'alibi', { y: 80, size: 160, ms: 2600 }), wait(700),
            pose('fitna', 'sneeze'), sfx('sneeze', K('cap.sneeze')), wait(500), pose('fitna', 'sleep'), pose('devil', 'idle'),
          ]),
          opt('hood', 'ui:hood', K('a.c.hood'), [
            cls('devil', 'is-hood'), pose('devil', 'hide'), wait(600),
            line('glitch', K('l.hornsShow')),
          ]),
        ]),
        panel('phone', [{ art: 'prop:phone:violet', cls: 'gm-cell--phone' }, { big: K('a.sign.lavender') }], K('a.cap.lavender'), 2600),
        uncls('phone', 'is-ringing'),
        pose('glitch', 'whistle', { mood: 'smug' }), sfx('whistle', K('cap.whistle')),
        line('glitch', K('l.lavender')),
        pose('glitch', 'idle'),
        z('devil', 30), uncls('devil', 'is-hood'), pose('devil', 'idle', { mood: 'sad' }),
        pose('shadow', 'idle'), attach(), z('shadow', 29),
        SHADOW('l.notHiding'),
        set('phone', { screen: 'off' }),
        moment('lavender'),
      ],
    },
    {
      id: 'pov', hotspot: 'mama', goal: K('a.g.mama'),
      steps: [
        set('phone', { screen: 'glitch' }), sfx('ring', K('cap.mamaRing')),
        spawn({ id: 'call', key: 'videoCall', x: '@phone', y: 100, z: 40, opts: { who: 'mama', device: 'phone', label: 't:game.name.mama' } }),
        line('mama', K('l.m1'), CALL),
        line('devil', K('l.mWhy'), { mood: 'nervous' }),
        line('mama', K('l.m2'), CALL),
        line('mama', K('l.m3'), CALL),
        segment(K('seg.pov'), K('seg.povSub')),
        outfit('pov', {
          char: 'devil',
          title: K('seg.povCard'),
          slots: [
            { id: 'top', locked: true, wear: 'mom-shirt' },
            { id: 'layer', prompt: K('a.q.layer'), options: [
              { id: 'cardigan', label: K('a.c.cardigan'), wear: 'cardigan-open', steps: [line('mama', K('l.mCardigan'), CALL)] },
              { id: 'coat', label: K('a.c.coat'), wear: 'coat', steps: [line('mama', K('l.mCoat'), CALL), line('devil', K('l.inside17'))] },
              { id: 'scarf', label: K('a.c.scarf'), wear: 'scarf', steps: [line('mama', K('l.mScarf'), CALL)] },
            ] },
            { id: 'shoes', prompt: K('a.q.shoes'), options: [
              { id: 'white', label: K('a.c.white'), wear: 'sneakers-white', steps: [line('mama', K('l.mWhite'), CALL)] },
              { id: 'chunky', label: K('a.c.chunky'), wear: 'sneakers-chunky', steps: [SHADOW('l.chunky')] },
              { id: 'high', label: K('a.c.high'), wear: 'sneakers-high', steps: [line('mama', K('l.mHigh'), CALL)] },
            ] },
          ],
        }),
        line('mama', K('l.mStays'), CALL),
        line('devil', K('l.shirtStays'), { mood: 'smug' }),
        SHADOW('l.noHoodie'),
        line('mama', K('l.mEat'), CALL),
        line('devil', K('l.ate'), { mood: 'nervous' }),
        remove('call'), set('phone', { screen: 'off' }),
        moment('shirtstays'),
      ],
    },
    {
      id: 'buyit', hotspot: 'lamp', goal: K('a.g.lamp'),
      steps: [
        line('glitch', K('l.grey')),
        segment(K('seg.buy'), K('seg.buySub')),
        buyit('night-shift-lamp', {
          title: K('seg.buy'),
          caption: K('buy.caption'),
          steps: [
            line('devil', K('l.buy1')),
            set('deskLamp', { on: true }), light('lampGlow', '@deskLamp', 230, 200), sfx('click', K('cap.click')),
            choice('buy', K('a.q.buy'), [
              opt('soft', 'ui:bulb', K('a.c.soft'), [line('devil', K('l.soft')), line('glitch', K('l.softG'))]),
              opt('chin', 'ui:moon', K('a.c.chin'), [pose('devil', 'scared', { ms: 900 }), line('devil', K('l.chin')), SHADOW('l.chinS')]),
              opt('cat', 'char:fitna', K('a.c.cat'), [walk('fitna', '@deskLamp+40', { speed: 240 }), pose('fitna', 'sleep'), meow(K('l.meowLamp')), line('devil', K('l.catLamp'))]),
            ]),
          ],
        }),
        moment('buyit'),
      ],
    },
    {
      id: 'endA', auto: true,
      steps: [
        wait(600),
        set('phone', { screen: 'glitch' }), cls('phone', 'is-ringing'), sfx('ding', K('cap.ding')),
        notify(K('n.note3'), { ms: 1600, icon: 'char:rashid' }),
        uncls('phone', 'is-ringing'),
        line('rashid', K('l.oneMore'), NOTE),
        line('rashid', K('l.inPerson'), NOTE),
        pose('devil', 'scared', { ms: 900 }),
        SHADOW('l.topHalf'),
        line('glitch', K('l.flight')),
        line('devil', K('l.needsMe'), { mood: 'smug' }),
        set('phone', { screen: 'off' }),
      ],
    },
  ],
  sides: [
    {
      id: 'shelf', hotspot: 'shelf', after: 'wake',
      steps: [
        line('devil', K('l.midnight')),
        ritual('midnight'),
        SHADOW('l.midnightS'),
      ],
    },
    {
      id: 'fitnaA', hotspot: 'fitna', after: 'wake',
      steps: [pose('devil', 'point', { ms: 500 }), meow(K('l.meowA')), line('devil', K('l.catA'))],
    },
    {
      id: 'window', hotspot: 'window', after: 'wake',
      steps: [line('devil', K('l.window')), line('glitch', K('l.windowG'))],
    },
    {
      id: 'rack', hotspot: 'rack', after: 'pov',
      steps: [line('devil', K('l.rack')), SHADOW('l.rackS')],
    },
    {
      id: 'glitchA', hotspot: 'glitch2', after: 'advice',
      steps: [line('devil', K('l.askTime')), line('glitch', K('l.time')), SHADOW('l.timeS')],
    },
  ],
};

/* ------------------------------------------------------------------ Part B: big fit (Abu Dhabi, Friday) */
const LOOK_DEVIL = [...SHIRT, 'sneakers-white'];
const partB = {
  title: K('b.title'),
  place: K('b.place'),
  sfx: K('b.sfx'),
  titleArt: { char: 'rashid' },
  scene: 'abuDhabiTower',
  theme: 'charming',
  viewH: 560,
  bounds: ['@door+70', '@coffeeTable+130'],
  // fallbacks only: ART's abuDhabiTower spots win (door 120, meetingTable 1000, rashidSeat 860, screen 1680, …)
  anchors: { door: 120, meetingTable: 1000, rashidSeat: 860, heroSeat: 1140, screen: { x: 1680, y: 140 }, acVent: 680, coffeeTable: 2100 },
  props: [
    { id: 'windowSpot', key: 'gmSpot', x: 420, y: 120, opts: { w: 160, h: 140 } },
    { id: 'acSpot', key: 'gmSpot', x: '@acVent', y: 230, opts: { w: 160, h: 90 } },
    { id: 'screenSpot', key: 'gmSpot', x: 1680, y: 140, opts: { w: 280, h: 140 } },
    { id: 'coffeeSpot', key: 'gmSpot', x: '@coffeeTable', y: 0, opts: { w: 140, h: 110 } },
    { id: 'laptop', key: 'videoCall', x: '@meetingTable+200', y: 112, z: 14, opts: { who: 'brad', device: 'laptop', label: 't:game.si3.lbl.malaga' } },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: 1680, y: 150, face: 'l', z: 8 },
    { id: 'team1', key: 'crowd', x: '@meetingTable-330', face: 'r', z: 20, opts: { variant: 0 } },
    { id: 'team2', key: 'crowd', x: '@meetingTable-200', face: 'r', z: 20, opts: { variant: 4 } },
    { id: 'rashid', key: 'rashid', x: '@rashidSeat-130', face: 'l', z: 26 },
    { id: 'hessa', key: 'officer', x: '@screen-170', y: 0, face: 'l', z: 24 },
    { id: 'shadow', key: 'shadow', x: 180, z: 29 },
    { id: 'devil', key: 'devil', x: 200, face: 'r', opts: { outfit: LOOK_DEVIL } },
  ],
  hotspots: {
    coffee: { target: 'coffeeSpot', icon: 'ui:hand', label: K('b.hs.coffee'), stand: -110, range: 170 },
    screen: { target: 'screenSpot', icon: 'ui:eye', label: K('b.hs.screen'), stand: -170, range: 200 },
    rashid: { target: 'rashid', icon: 'ui:talk', label: K('b.hs.rashid'), stand: -110, range: 170 },
    laptop: { target: 'laptop', icon: 'ui:talk', label: K('b.hs.laptop'), stand: -110, range: 170 },
    window: { target: 'windowSpot', icon: 'ui:eye', label: K('b.hs.window'), dist: 60 },
    ac: { target: 'acSpot', icon: 'ui:drop', label: K('b.hs.ac'), dist: 60 },
    hessa: { target: 'hessa', icon: 'ui:talk', label: K('b.hs.hessa'), dist: 100 },
    team: { target: 'team2', icon: 'ui:talk', label: K('b.hs.team'), dist: 90 },
  },
  beats: [
    {
      id: 'arrive', auto: true,
      steps: [
        theme('charming'),
        line('glitch', K('l.bRecording')),
        emote('devil', 'ui:sweat', { ms: 900 }),
        line('devil', K('l.bBasic'), { mood: 'smug' }),
        SHADOW('l.bSea'),
        walk('rashid', '@rashidSeat-200'), face('rashid', 'l'),
        line('rashid', K('l.welcome')),
        line('devil', K('l.thanksCame')),
        line('rashid', K('l.coffeeFirst')),
        walk('rashid', '@coffeeTable+60'), face('rashid', 'l'),
      ],
    },
    {
      id: 'gahwa', hotspot: 'coffee', goal: K('b.g.coffee'),
      steps: [
        face('devil', 'r'),
        line('rashid', K('l.pour')),
        sfx('chime', K('cap.pour')),
        choice('gahwa', K('b.q.gahwa'), [
          opt('drink', 'ui:hand', K('b.c.drink'), [
            line('devil', K('l.drink1')),
            sfx('chime', K('cap.pour')), notify(K('n.cup2'), { ms: 1000 }),
            sfx('chime', K('cap.pour')), notify(K('n.cup4'), { ms: 1000 }),
            emote('devil', 'ui:sweat', { ms: 900 }),
            line('devil', K('l.drink2'), { mood: 'nervous' }),
            // the Shadow saves him: it learns the little shake and does it for him
            detach(), walk('shadow', '@devil+30', { speed: 300 }), pose('shadow', 'rescue', { ms: 900 }), sfx('click', K('cap.shake')),
            pose('shadow', 'idle'), attach(),
            line('rashid', K('l.oneOfUs')),
            SHADOW('l.shakeS'),
          ]),
          opt('shake', 'ui:sparkle', K('b.c.shake'), [
            pose('devil', 'celebrate', { ms: 900 }), sfx('clap', K('cap.shakeHard')),
            line('rashid', K('l.notDance')),
            line('devil', K('l.dance'), { mood: 'nervous' }),
          ]),
          opt('ask', 'ui:question', K('b.c.ask'), [
            line('devil', K('l.askCoffee')),
            line('rashid', K('l.cardamom')),
            line('devil', K('l.smellsBetter'), { mood: 'happy' }),
            SHADOW('l.perfumesJealous'),
          ]),
        ]),
        line('rashid', K('l.datesToo')),
        line('rashid', K('l.smallStart')),
        moment('gahwa'),
      ],
    },
    {
      id: 'reacts', hotspot: 'screen', goal: K('b.g.screen'),
      steps: [
        line('hessa', K('l.h1')),
        line('hessa', K('l.h2')),
        line('devil', K('l.intervention'), { mood: 'smug' }),
        segment(K('seg.reacts'), K('seg.reactsSub')),
        reacts('reacts', {
          title: K('seg.reactsShort'),
          cards: [
            { look: { skin: SKIN_B, hair: '#3B2418', top: { type: 'tank', color: '#7DD3FC' }, bottom: { type: 'shorts', color: '#F2A65A' }, shoes: { type: 'sandals', color: '#8A6240' }, extra: { type: 'tote', color: '#FDE68A' } },
              caption: K('r.card1'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c1a'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c1b')), line('glitch', K('r.c1g'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c1c'))]),
              ] },
            { look: { skin: SKIN_A, hair: '#1F1F24', top: { type: 'shirt', color: '#FFFFFF' }, layer: { type: 'blazer', color: '#2B2F38' }, bottom: { type: 'chinos', color: '#2B2F38' }, shoes: { type: 'loafers', color: '#1F1F24' }, extra: { type: 'tote', color: '#3A2E28' } },
              caption: K('r.card2'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c2a')), line('rashid', K('r.c2r'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c2b'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c2c'))]),
              ] },
            { look: { skin: SKIN_C, hair: '#2A1E18', top: { type: 'hoodie', color: '#A3E635' }, bottom: { type: 'sweatpants', color: '#9CA3AF' }, shoes: { type: 'slippers', color: '#F9A8D4' } },
              caption: K('r.card3'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c3a'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c3b'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c3c')), line('hessa', K('r.c3h'))]),
              ] },
          ],
        }),
        line('devil', K('l.golden')),
        moment('reacts'),
      ],
    },
    {
      id: 'challenge', hotspot: 'rashid', goal: K('b.g.rashid'),
      steps: [
        face('rashid', 'l'),
        line('rashid', K('l.showUs')),
        line('devil', K('l.oneCardigan')),
        segment(K('seg.challenge'), K('seg.challengeSub')),
        pick5('cardigan', {
          char: 'devil',
          base: LOOK_DEVIL,
          title: K('seg.challengeCard'),
          prompt: K('b.q.pick'),
          seconds: 5,
          autoPick: 0,
          options: [
            { id: 'open', label: K('b.c.open'), wear: 'cardigan-open', steps: [line('devil', K('l.open'))] },
            { id: 'buttoned', label: K('b.c.buttoned'), wear: 'cardigan-buttoned', steps: [line('devil', K('l.buttoned'))] },
            { id: 'shoulders', label: K('b.c.shoulders'), wear: 'cardigan-shoulders', steps: [line('devil', K('l.shoulders'))] },
          ],
          timeUp: [SHADOW('l.timeUp')],
        }),
        line('rashid', K('l.smallChange')),
        all(pose('devil', 'scared'), pose('shadow', 'hide', { mood: 'panic' })),
        wait(500),
        line('rashid', K('l.noChange')),
        all(pose('devil', 'idle', { mood: 'happy' }), pose('shadow', 'idle')),
        moment('pick5'),
      ],
    },
    {
      id: 'court', hotspot: 'laptop', goal: K('b.g.laptop'),
      steps: [
        sfx('ring', K('cap.call')),
        line('brad', K('l.brad1'), CALL),
        line('brad', K('l.comfy'), CALL),
        line('rashid', K('l.bradSmall')),
        line('brad', K('l.bradWhat'), CALL),
        line('brie', K('l.brie1')),
        segment(K('seg.court'), K('seg.courtSub')),
        court('court', {
          comments: [
            { user: K('cm.u1'), text: K('cm.t1'), likes: 318, options: [
              opt('facts', 'ui:drop', K('cm.r1a'), [line('devil', K('cm.l1a'))]),
              opt('sass', 'ui:sparkle', K('cm.r1b'), [line('devil', K('cm.l1b')), line('glitch', K('cm.g1'))]),
            ] },
            { user: K('cm.u2'), text: K('cm.t2'), likes: 154, options: [
              opt('mama', 'ui:heart', K('cm.r2a'), [line('devil', K('cm.l2a'))]),
              opt('cool', 'ui:sparkle', K('cm.r2b'), [line('devil', K('cm.l2b'))]),
              opt('cat', 'char:fitna', K('cm.r2c'), [meow(K('l.meowCourt'))]),
            ] },
            { user: K('cm.u3'), text: K('cm.t3'), likes: 41, options: [
              opt('taste', 'ui:starFill', K('cm.r3a'), [line('devil', K('cm.l3a'))]),
              opt('kind', 'ui:heart', K('cm.r3b'), [line('devil', K('cm.l3b')), line('brad', K('cm.b3'), CALL)]),
            ] },
          ],
        }),
        line('brie', K('l.brie2')),
        moment('court'),
      ],
    },
    {
      id: 'finale', auto: true,
      steps: [
        walk('rashid', '@devil-130'), face('rashid', 'r'), face('devil', 'l'),
        line('rashid', K('l.final')),
        line('rashid', K('l.smallChange')),
        detach(), walk('shadow', '@devil+40', { speed: 600 }), pose('shadow', 'hide', { mood: 'panic' }),
        mood('devil', 'panic'),
        line('rashid', K('l.socks')),
        line('rashid', K('l.remember')),
        pose('shadow', 'idle'), attach(),
        line('devil', K('l.socksYes'), { mood: 'happy' }),
        line('hessa', K('l.approved')),
        sfx('stamp', K('cap.stamp')), stamp('@devil+60', K('stampOk'), { y: 230 }),
        set('laptop', { who: 'mama', label: 't:game.name.mama' }), sfx('ring', K('cap.mamaRing')),
        line('mama', K('l.mFinal'), CALL),
        line('rashid', K('l.heAte')),
        line('mama', K('l.mHappy'), CALL),
        notify(K('n.thanks'), { ms: 1800, icon: 'char:rashid' }),
        line('rashid', K('l.thankYou'), NOTE),
        line('glitch', K('l.record')),
        all(pose('devil', 'celebrate', { mood: 'happy' }), pose('team1', 'celebrate'), pose('team2', 'celebrate'), pose('hessa', 'celebrate')),
        line('devil', K('l.ending'), { mood: 'happy' }),
        moment('approved'),
      ],
    },
  ],
  sides: [
    {
      id: 'windowB', hotspot: 'window', after: 'arrive',
      steps: [line('devil', K('l.bWindow')), SHADOW('l.bWindowS')],
    },
    {
      id: 'ac', hotspot: 'ac', after: 'arrive',
      steps: [emote('devil', 'ui:sweat', { ms: 800 }), line('devil', K('l.ac')), SHADOW('l.acS')],
    },
    {
      id: 'hessa', hotspot: 'hessa', after: 'gahwa',
      steps: [line('devil', K('l.askHessa')), line('hessa', K('l.hessaPlan')), line('hessa', K('l.hessaKind'))],
    },
    {
      id: 'team', hotspot: 'team', after: 'arrive',
      steps: [line('devil', K('l.askTeam')), emote('team2', 'ui:heart', { ms: 900 }), emote('team1', 'ui:sparkle', { ms: 900 }), line('glitch', K('l.teamG'))],
    },
  ],
};

export default {
  id: 'si03',
  n: 3,
  talking: true,
  title: 'game.si.ep.3.title',
  place: 'game.si.ep.3.place',
  endStamp: K('stamp'),
  parts: { a: partA, b: partB },
  // extra speaking role for this episode: Ms Hessa, HR at Mr Rashid's company (ART's officer drawing)
  cast: {
    hessa: { name: K('name.hessa'), art: 'officer', voice: { pitch: 1.05, rate: 0.95, gender: 'f', age: 'adult' } },
  },
  moments: [
    { id: 'voicenotes', part: 'a', icon: 'char:rashid', title: K('m.voicenotes'), text: K('m.voicenotes.t') },
    { id: 'advice', part: 'a', icon: 'ui:sparkle', title: K('m.advice'), text: K('m.advice.t') },
    { id: 'lavender', part: 'a', icon: 'prop:phone:violet', title: K('m.lavender'), text: K('m.lavender.t') },
    { id: 'shirtstays', part: 'a', icon: { char: 'devil', outfit: ['mom-shirt'] }, title: K('m.shirtstays'), text: K('m.shirtstays.t') },
    { id: 'buyit', part: 'a', icon: 'prop:deskLamp', title: K('m.buyit'), text: K('m.buyit.t') },
    { id: 'gahwa', part: 'b', icon: 'char:rashid', title: K('m.gahwa'), text: K('m.gahwa.t') },
    { id: 'reacts', part: 'b', icon: { look: { top: { type: 'tank', color: '#7DD3FC' }, bottom: { type: 'shorts', color: '#F2A65A' }, shoes: { type: 'sandals', color: '#8A6240' } } }, title: K('m.reacts'), text: K('m.reacts.t') },
    { id: 'pick5', part: 'b', icon: { char: 'devil', outfit: [...LOOK_DEVIL, 'cardigan-shoulders'] }, title: K('m.pick5'), text: K('m.pick5.t') },
    { id: 'court', part: 'b', icon: 'ui:talk', title: K('m.court'), text: K('m.court.t') },
    { id: 'approved', part: 'b', icon: 'prop:sock:red', title: K('m.approved'), text: K('m.approved.t') },
  ],
  products: ['night-shift-lamp', 'after-midnight', 'morning-alibi', 'nice-guy-long-story-tee', 'two-sides-socks'],
};
