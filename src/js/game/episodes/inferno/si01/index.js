// Style Inferno — Episode 1 "Basic? Not on My Watch!" (Málaga). Talking series. Data only.
// Launch day: 1000 views before sunset or the channel goes back to the cat. GLITCH is now executive producer.
// Part 1: Omar's LinkedUp photo (Devil's Advice) · new neighbour Brad, POV: mom picks the outfit (the shirt stays)
//         · The Devil Made Me Buy It. Part 2: Vali turns Brad's beige laundry into "OatmealCore" · Devil Reacts
//         · the same cardigan 3 ways in 5 seconds · Comment Court with Brie (off camera) · phone at 1%, the Shadow
//         saves it, Fitna brings view #1000 · "Don't dress normal… be The Cute Devil!"
// Every visible word is a key in ./strings/en.json (other languages: ./strings/<lang>.json).
import {
  walk, face, pose, mood, emote, sfx, wait, cam, follow, meter, moment, choice, opt, when, all, spawn, remove,
  detach, attach, notify, count, theme, near, line, meow, segment, outfit, pick5, reacts, court, buyit, set, z,
} from '../../../engine/dsl.js';
import { scenes } from './scenes.js';

const K = (k) => `game.si1.${k}`;
const SHADOW = (text) => line('shadow', K(text));

/* the looks (kit/look.js); colours are fictional, no brands */
const BRAD = { skin: '#F0CDAE', hair: '#B08850', top: { type: 'shirt', color: '#E9DCC4' }, bottom: { type: 'chinos', color: '#CBB58E' }, shoes: { type: 'loafers', color: '#B08850' } };
const OAT = '#E3D3B5';
const CARDI = { type: 'cardigan', color: '#D8C3A0' };

const part1 = {
  title: K('p1.title'),
  place: K('p1.place'),
  sfx: K('p1.sfx'),
  titleArt: 'prop:ringLight',
  scene: 'showSet',
  theme: 'charming',
  bounds: ['@door+60', '@mirror'],
  // fallbacks only: ART's showSet spots win (host 900, guest 1180, ringLight 620, camera 1500, …)
  anchors: { door: 120, sofa: 300, speaker: { x: 300, y: 56 }, ringLight: 620, host: 900, guest: 1180, cameraBehind: 1500, clothesRail: 1820, mirror: 2120 },
  props: [
    { id: 'door', key: 'door', x: '@door', z: 6 },
    { id: 'sofa', key: 'sofa', x: '@sofa', z: 12 },
    { id: 'ringLight', key: 'ringLight', x: '@ringLight' },
    { id: 'cameraBehind', key: 'cameraBehind', x: '@cameraBehind' },
    { id: 'clothesRail', key: 'clothesRail', x: '@clothesRail' },
    { id: 'mirror', key: 'mirror', x: '@mirror' },
    { id: 'speaker', key: 'speaker', x: '@sofa+150', y: 0 },
  ],
  cast: [
    { id: 'glitch', key: 'glitch', x: '@sofa+150', y: 40, face: 'r', z: 31 },
    { id: 'omar', key: 'omar', x: '@sofa+20', pose: 'sit', face: 'r', z: 14 },
    { id: 'fitna', key: 'fitna', x: '@sofa-90', pose: 'sit', z: 33 },
    { id: 'shadow', key: 'shadow', x: '@host-20', z: 29 },
    { id: 'devil', key: 'devil', x: '@host', face: 'l' },
  ],
  hotspots: {
    omar: { target: 'omar', icon: 'ui:talk', label: K('hs.omar'), dist: 110, range: 170 },
    door: { target: 'door', icon: 'ui:hand', label: K('hs.door'), stand: 120, range: 180 },
    rail: { target: 'clothesRail', icon: 'ui:eye', label: K('hs.desk'), stand: -130, range: 170 },
    fitna: { target: 'fitna', icon: 'ui:hand', label: K('hs.fitna'), dist: 70 },
    glitch: { target: 'glitch', icon: 'ui:talk', label: K('hs.glitch'), stand: 110, range: 160 },
  },
  beats: [
    {
      id: 'launch', auto: true,
      steps: [
        theme('charming'),
        line('glitch', K('l.recording')),
        line('glitch', K('l.rules')),
        line('devil', K('l.basic'), { mood: 'smug' }),
        meow(K('l.meow1')),
        SHADOW('l.views4'),
        mood('devil', 'nervous'),
        notify(K('n.views0'), { ms: 1800 }),
      ],
    },
    {
      id: 'linkedup', hotspot: 'omar', goal: K('g.omar'),
      steps: [
        face('omar', 'l'),
        line('omar', K('l.omar1')),
        line('devil', K('l.omarPhoto'), { mood: 'panic' }),
        segment(K('seg.advice'), K('seg.adviceSub')),
        choice('advice', K('q.advice'), [
          opt('gym', 'ui:eye', K('c.gym'), [line('devil', K('l.gym')), line('omar', K('l.omarGym'))]),
          opt('shades', 'ui:sparkle', K('c.shades'), [line('devil', K('l.shades')), emote('omar', 'ui:dots', { ms: 900 }), line('omar', K('l.omarShades'))]),
          opt('crop', 'ui:hand', K('c.crop'), [line('devil', K('l.crop')), line('omar', K('l.omarCrop'))]),
        ]),
        moment('advice'),
        choice('fix', K('q.fix'), [
          opt('light', 'ui:bulb', K('c.light'), [line('devil', K('l.light'))]),
          opt('shirt', { look: { ...BRAD, skin: '#8D5B3E', hair: '#1F1F24', top: { type: 'shirt', color: '#FFFFFF' } } }, K('c.shirt'), [line('devil', K('l.shirt'))]),
          opt('smile', 'ui:sparkle', K('c.smile'), [line('devil', K('l.smile')), line('omar', K('l.omarSmile'))]),
        ]),
        sfx('ding', 'game.si1.cap.ping'),
        all(notify(K('n.recruiter1'), { ms: 1300, icon: 'char:omar' }), wait(300)),
        notify(K('n.recruiter2'), { ms: 1300, icon: 'char:omar' }),
        line('omar', K('l.seen')),
        SHADOW('l.reverse'),
        mood('devil', 'smug'),
        line('devil', K('l.needsMe')),
        moment('linkedup'),
        face('omar', 'r'),
        notify(K('n.views212'), { ms: 1600 }),
      ],
    },
    {
      id: 'brad', hotspot: 'door', goal: K('g.door'),
      steps: [
        sfx('knock', 'game.si1.cap.knock'),
        spawn({ id: 'brad', kind: 'char', key: 'brad', x: '@door', face: 'r', z: 28 }),
        walk('brad', '@door+60'),
        spawn({ id: 'call', key: 'videoCall', x: '@door+12', y: 110, z: 40, opts: { who: 'crowd', charOpts: { variant: 1 }, device: 'phone', label: 't:game.si1.name.bradmom' } }),
        line('brad', K('l.brad1')),
        line('brad', K('l.brad2')),
        line('bradmom', K('l.mom1')),
        segment(K('seg.pov'), K('seg.povSub')),
        outfit('pov', {
          char: 'brad',
          title: K('seg.povCard'),
          slots: [
            { id: 'top', locked: true, wear: 'mom-shirt' },
            { id: 'layer', prompt: K('q.layer'), options: [
              { id: 'cardigan', label: K('c.cardigan'), wear: 'cardigan-open' },
              { id: 'coat', label: K('c.blazer'), wear: 'coat' },
              { id: 'scarf', label: K('c.overshirt'), wear: 'scarf', steps: [line('bradmom', K('l.momShorts'))] },
            ] },
            { id: 'shoes', prompt: K('q.shoes'), options: [
              { id: 'white', label: K('c.sneakers'), wear: 'sneakers-white' },
              { id: 'chunky', label: K('c.loafers'), wear: 'sneakers-chunky' },
              { id: 'high', label: K('c.boots'), wear: 'sneakers-high' },
            ] },
          ],
        }),
        line('bradmom', K('l.momShirt')),
        line('devil', K('l.shirtStays'), { mood: 'smug' }),
        line('brad', K('l.comfy')),
        moment('shirtstays'),
        remove('call'), walk('brad', '@door'), remove('brad'),
      ],
    },
    {
      id: 'buyit', hotspot: 'rail', goal: K('g.desk'),
      steps: [
        segment(K('seg.buy'), K('seg.buySub')),
        buyit('halos-off-hoodie', {
          title: K('seg.buy'),
          caption: K('buy.caption'),
          steps: [
            line('devil', K('l.buy1')),
            choice('buy', K('q.buy'), [
              opt('pet', 'ui:hand', K('c.pet'), [line('devil', K('l.pet')), meow(K('l.meow2'))]),
              opt('hood', 'ui:hood', K('c.hoodFlip'), [pose('devil', 'hide'), line('devil', K('l.hood')), pose('devil', 'idle')]),
              opt('back', 'ui:back', K('c.back'), [line('devil', K('l.back')), SHADOW('l.backShadow')]),
            ]),
          ],
        }),
        moment('buyit'),
      ],
    },
    {
      id: 'end1', auto: true,
      steps: [
        notify(K('n.views480'), { ms: 1800 }),
        line('glitch', K('l.halfway')),
        line('devil', K('l.outfitNeedsMe'), { mood: 'happy' }),
      ],
    },
  ],
  sides: [
    {
      id: 'fitna1', hotspot: 'fitna',
      steps: [pose('devil', 'point', { ms: 500 }), meow(K('l.meow3')), line('devil', K('l.catNo')), moment('meow')],
    },
    {
      id: 'glitch1', hotspot: 'glitch', after: 'launch',
      steps: [line('devil', K('l.askGlitch')), line('glitch', K('l.glitchDry')), SHADOW('l.glitchShadow')],
    },
  ],
};

const part2 = {
  title: K('p2.title'),
  place: K('p2.place'),
  sfx: K('p2.sfx'),
  titleArt: { char: 'brad', outfit: ['beige-set', 'cardigan-open'] },
  scene: 'laundry',
  theme: 'charming',
  bounds: [220, 1700],
  anchors: { laundryDoor: 140, washerB: 700, dryer: 1000, table: 1250, laundryWindow: 1550 },
  props: [
    { id: 'washerSpot', key: 'gmSpot', x: '@washerB', y: 0, opts: { w: 120, h: 150 } },
    { id: 'tableSpot', key: 'gmSpot', x: '@table', y: 0, opts: { w: 200, h: 90 } },
    { id: 'phone', key: 'phone', x: '@table+40', y: 80, z: 13, opts: { screen: 'glitch' } },
  ],
  cast: [
    { id: 'brad', key: 'brad', x: '@washerB+70', face: 'l', z: 27 },
    { id: 'vali', key: 'vali', x: '@dryer+60', face: 'l', z: 27 },
    { id: 'fitna', key: 'fitna', x: '@laundryWindow', pose: 'sit', z: 33 },
    { id: 'shadow', key: 'shadow', x: 280, z: 29 },
    { id: 'devil', key: 'devil', x: 300, face: 'r' },
  ],
  hotspots: {
    vali: { target: 'vali', icon: 'ui:talk', label: K('hs.vali'), dist: 110, range: 170 },
    washer: { target: 'washerSpot', icon: 'ui:eye', label: K('hs.washer'), stand: -100, range: 150 },
    table: { target: 'tableSpot', icon: 'ui:talk', label: K('hs.table'), stand: -130, range: 170 },
    brad: { target: 'brad', icon: 'ui:talk', label: K('hs.brad'), dist: 90 },
  },
  beats: [
    {
      id: 'oatmeal', auto: true,
      steps: [
        line('vali', K('l.vali1')),
        line('brad', K('l.brad3')),
        line('vali', K('l.core'), { mood: 'happy' }),
        SHADOW('l.coreShadow'),
        line('devil', K('l.intervention'), { mood: 'smug' }),
      ],
    },
    {
      id: 'reacts', hotspot: 'vali', goal: K('g.vali'),
      steps: [
        segment(K('seg.reacts'), K('seg.reactsSub')),
        reacts('reacts', {
          title: K('seg.reactsShort'),
          cards: [
            { look: { top: { type: 'tee', color: OAT }, layer: { type: 'cardigan', color: '#D8C3A0' }, bottom: { type: 'sweatpants', color: '#E3D3B5' }, shoes: { type: 'slippers', color: '#E9DCC4' }, hair: '#B08850', skin: '#F0CDAE' },
              caption: K('r.card1'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c1a'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c1b'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c1c')), line('brad', K('l.comfy'))]),
              ] },
            { look: { top: { type: 'polo', color: '#8FA79A' }, bottom: { type: 'shorts', color: '#3D4250' }, shoes: { type: 'sandals', color: '#8A6240' }, extra: { type: 'socks-sandals', color: '#FFFFFF' }, hair: '#3B2418' },
              caption: K('r.card2'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c2a'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c2b'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c2c'))]),
              ] },
            { look: { top: { type: 'tee', color: '#FFFFFF' }, layer: { type: 'puffer', color: '#B7F34A' }, bottom: { type: 'jeans', color: '#4E6A8A' }, shoes: { type: 'boots', color: '#3A2E28' }, extra: { type: 'beanie', color: '#B7F34A' }, hair: '#2A1E18', skin: '#C98E66' },
              caption: K('r.card3'), options: [
                opt('approve', 'ui:starFill', K('r.approve'), [line('devil', K('r.c3a')), line('vali', K('l.valiYes'))]),
                opt('fix', 'ui:hand', K('r.fix'), [line('devil', K('r.c3b'))]),
                opt('respect', 'ui:heart', K('r.respect'), [line('devil', K('r.c3c'))]),
              ] },
          ],
        }),
        line('devil', K('l.golden')),
        moment('oatmeal'),
      ],
    },
    {
      id: 'challenge', hotspot: 'washer', goal: K('g.washer'),
      steps: [
        line('devil', K('l.sameCardigan')),
        segment(K('seg.challenge'), K('seg.challengeSub')),
        pick5('cardigan', {
          char: 'brad',
          base: ['beige-set'],
          title: K('seg.challengeCard'),
          prompt: K('q.pick'),
          seconds: 5,
          autoPick: 2,
          options: [
            { id: 'open', label: K('c.tucked'), wear: 'cardigan-open', steps: [line('devil', K('l.tucked'))] },
            { id: 'buttoned', label: K('c.belted'), wear: 'cardigan-buttoned', steps: [line('devil', K('l.belted'))] },
            { id: 'shoulders', label: K('c.shoulders'), wear: 'cardigan-shoulders', steps: [line('devil', K('l.shoulders'))] },
          ],
          timeUp: [SHADOW('l.timeUp')],
        }),
        line('brad', K('l.comfy')),
        moment('pick5'),
      ],
    },
    {
      id: 'court', hotspot: 'table', goal: K('g.table'),
      steps: [
        line('brie', K('l.brie1')),
        segment(K('seg.court'), K('seg.courtSub')),
        court('court', {
          comments: [
            { user: K('cm.u1'), text: K('cm.t1'), likes: 214, options: [
              opt('kind', 'ui:heart', K('cm.r1a'), [line('devil', K('cm.l1a'))]),
              opt('sass', 'ui:sparkle', K('cm.r1b'), [line('devil', K('cm.l1b'))]),
            ] },
            { user: K('cm.u2'), text: K('cm.t2'), likes: 87, options: [
              opt('kind', 'ui:heart', K('cm.r2a'), [line('devil', K('cm.l2a'))]),
              opt('sass', 'ui:sparkle', K('cm.r2b'), [line('devil', K('cm.l2b')), line('vali', K('l.valiFair'))]),
              opt('cat', 'char:fitna', K('cm.r2c'), [meow(K('l.meow4'))]),
            ] },
            { user: K('cm.u3'), text: K('cm.t3'), likes: 12, options: [
              opt('kind', 'ui:heart', K('cm.r3a'), [line('devil', K('cm.l3a'))]),
              opt('sass', 'ui:sparkle', K('cm.r3b'), [line('devil', K('cm.l3b'))]),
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
        notify(K('n.views998'), { ms: 1600 }),
        set('phone', { screen: 'off' }),
        notify(K('n.battery'), { ms: 1600 }),
        mood('devil', 'panic'),
        line('devil', K('l.noNo'), { mood: 'panic' }),
        // the Shadow saves it: power bank + cable
        detach(), walk('shadow', '@table+10', { speed: 320 }), pose('shadow', 'rescue'), emote('shadow', 'prop:powerBank', { ms: 900 }), emote('shadow', 'prop:cable', { ms: 800 }),
        set('phone', { screen: 'glitch' }), sfx('ok', 'game.si1.cap.charge'), pose('shadow', 'idle'),
        SHADOW('l.saved'),
        attach(),
        // and Fitna brings view #1000
        walk('fitna', '@table+40', { speed: 260 }), pose('fitna', 'talk'), sfx('click', 'game.si1.cap.tap'),
        notify(K('n.views1000'), { ms: 2200 }),
        meow(K('l.meow5')),
        line('glitch', K('l.impressive')),
        pose('devil', 'celebrate', { mood: 'happy' }),
        all(pose('brad', 'celebrate'), pose('vali', 'celebrate')),
        line('devil', K('l.ending'), { mood: 'happy' }),
        moment('views1000'),
      ],
    },
  ],
  sides: [
    {
      id: 'brad2', hotspot: 'brad', after: 'oatmeal',
      steps: [line('devil', K('l.askBrad')), line('brad', K('l.ohio')), SHADOW('l.ohioShadow'), moment('ohio')],
    },
  ],
};

export default {
  id: 'si01',
  n: 1,
  talking: true,
  title: 'game.si.ep.1.title',
  place: 'game.si.ep.1.place',
  endStamp: K('stamp'),
  parts: { a: part1, b: part2 },
  // extra speaking roles for this episode only (shared cast lives in src/js/game/cast/index.js)
  cast: {
    bradmom: { name: K('name.bradmom'), offscreen: true, label: K('lbl.videocall'), voice: { pitch: 1.15, rate: 1.0, gender: 'f', age: 'older' } },
  },
  art: { scenes },
  moments: [
    { id: 'advice', part: 'a', icon: 'ui:sparkle', title: K('m.advice'), text: K('m.advice.t') },
    { id: 'linkedup', part: 'a', icon: 'char:omar', title: K('m.linkedup'), text: K('m.linkedup.t') },
    { id: 'shirtstays', part: 'a', icon: { char: 'brad', outfit: ['mom-shirt'] }, title: K('m.shirtstays'), text: K('m.shirtstays.t') },
    { id: 'buyit', part: 'a', icon: 'prop:hoodie', title: K('m.buyit'), text: K('m.buyit.t') },
    { id: 'meow', part: 'a', icon: 'char:fitna', title: K('m.meow'), text: K('m.meow.t') },
    { id: 'oatmeal', part: 'b', icon: { look: { top: { type: 'tee', color: OAT }, layer: CARDI, bottom: { type: 'sweatpants', color: OAT } } }, title: K('m.oatmeal'), text: K('m.oatmeal.t') },
    { id: 'pick5', part: 'b', icon: { char: 'brad', outfit: ['beige-set', 'cardigan-shoulders'] }, title: K('m.pick5'), text: K('m.pick5.t') },
    { id: 'court', part: 'b', icon: 'ui:talk', title: K('m.court'), text: K('m.court.t') },
    { id: 'ohio', part: 'b', icon: 'char:brad', title: K('m.ohio'), text: K('m.ohio.t') },
    { id: 'views1000', part: 'b', icon: 'prop:phone:glitch', title: K('m.views1000'), text: K('m.views1000.t') },
  ],
  products: ['halos-off-hoodie', 'nice-guy-long-story-tee', 'two-sides-socks', 'hot-head-power-bank', 'the-tail-cable'],
};
