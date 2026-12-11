// The Cute Devil game: every sound is synthesised with WebAudio (no audio files). Off by default.
// cue(name) plays a short effect; theme('charming'|'mysterious'|null) loops a tiny two-part theme.
let ctx = null;
let master = null;
let on = false;
let themeTimer = 0;
let themeName = null;

function ac() {
  if (!ctx) {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A) return null;
    ctx = new A();
    master = ctx.createGain();
    master.gain.value = 0.35;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function tone(freq, at, dur, { type = 'triangle', vol = 0.3, slide = 0 } = {}) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(); const g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, at);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g); g.connect(master); o.start(at); o.stop(at + dur + 0.02);
}
function noise(at, dur, { vol = 0.25, freq = 1200, q = 0.8, type = 'bandpass' } = {}) {
  const c = ac(); if (!c) return;
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource(); src.buffer = buf;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f); f.connect(g); g.connect(master); src.start(at); src.stop(at + dur);
}

const CUES = {
  blip: (t) => tone(880, t, 0.08, { type: 'square', vol: 0.12 }),
  select: (t) => { tone(660, t, 0.07, { type: 'square', vol: 0.1 }); tone(990, t + 0.06, 0.09, { type: 'square', vol: 0.1 }); },
  moment: (t) => [523, 659, 784, 1047].forEach((f, i) => tone(f, t + i * 0.08, 0.22, { vol: 0.18 })),
  spray: (t) => noise(t, 0.35, { freq: 5000, q: 0.5, vol: 0.18, type: 'highpass' }),
  sparkle: (t) => [1568, 2093, 2637].forEach((f, i) => tone(f, t + i * 0.05, 0.15, { type: 'sine', vol: 0.12 })),
  heels: (t) => { for (let i = 0; i < 6; i += 1) noise(t + i * 0.28, 0.05, { freq: 3200 + (i % 2) * 600, q: 6, vol: 0.5 }); },
  slot: (t) => { for (let i = 0; i < 14; i += 1) tone(400 + (i % 5) * 120, t + i * 0.06, 0.06, { type: 'square', vol: 0.08 }); [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + 0.9 + i * 0.1, 0.25, { vol: 0.15 })); },
  paper: (t) => noise(t, 1.1, { freq: 2500, q: 1.5, vol: 0.12 }),
  lowbat: (t) => { tone(440, t, 0.15, { type: 'square', vol: 0.08, slide: -200 }); tone(330, t + 0.25, 0.25, { type: 'square', vol: 0.08, slide: -150 }); },
  beep: (t) => { tone(1200, t, 0.08, { type: 'square', vol: 0.1 }); tone(1200, t + 0.16, 0.08, { type: 'square', vol: 0.1 }); },
  hush: (t) => noise(t, 0.8, { freq: 300, q: 0.3, vol: 0.1, type: 'lowpass' }),
  crackle: (t) => { for (let i = 0; i < 8; i += 1) noise(t + Math.random() * 1.2, 0.03, { freq: 2000, q: 2, vol: 0.2 }); [392, 494, 587].forEach((f, i) => tone(f, t + i * 0.2, 0.6, { type: 'sine', vol: 0.08 })); },
  whoosh: (t) => noise(t, 0.4, { freq: 800, q: 0.6, vol: 0.2 }),
  cough: (t) => { noise(t, 0.12, { freq: 500, q: 1, vol: 0.3 }); noise(t + 0.25, 0.12, { freq: 450, q: 1, vol: 0.3 }); },
  knit: (t) => { for (let i = 0; i < 6; i += 1) noise(t + i * 0.18, 0.03, { freq: 4200, q: 8, vol: 0.25 }); },
  coin: (t) => { tone(1800, t, 0.08, { type: 'sine', vol: 0.15 }); tone(2400, t + 0.07, 0.12, { type: 'sine', vol: 0.12 }); noise(t + 0.2, 0.6, { freq: 1500, q: 4, vol: 0.06 }); },
  stretch: (t) => tone(200, t, 0.7, { type: 'sawtooth', vol: 0.06, slide: 500 }),
  camera: (t) => { noise(t, 0.08, { freq: 2000, q: 1, vol: 0.3 }); tone(2000, t + 0.02, 0.2, { type: 'sine', vol: 0.06, slide: -1500 }); },
  ding: (t) => { tone(1047, t, 0.5, { type: 'sine', vol: 0.2 }); tone(1319, t + 0.18, 0.6, { type: 'sine', vol: 0.16 }); },
  sneeze: (t) => { tone(500, t, 0.35, { type: 'sine', vol: 0.06, slide: 400 }); noise(t + 0.45, 0.3, { freq: 2200, q: 0.6, vol: 0.4 }); },
  stamp: (t) => { tone(90, t, 0.25, { type: 'sine', vol: 0.5, slide: -40 }); noise(t, 0.12, { freq: 400, q: 0.5, vol: 0.4 }); },
  clap: (t) => { for (let i = 0; i < 10; i += 1) noise(t + i * 0.12 + Math.random() * 0.05, 0.05, { freq: 1500, q: 0.8, vol: 0.25 }); },
  click: (t) => noise(t, 0.03, { freq: 3000, q: 3, vol: 0.4 }),
  deny: (t) => { tone(220, t, 0.18, { type: 'square', vol: 0.1 }); tone(180, t + 0.2, 0.25, { type: 'square', vol: 0.1 }); },
  ok: (t) => { tone(660, t, 0.1, { type: 'sine', vol: 0.14 }); tone(880, t + 0.1, 0.18, { type: 'sine', vol: 0.14 }); },
  chime: (t) => [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.12, 0.5, { type: 'sine', vol: 0.12 })),
  knock: (t) => { [0, 0.22, 0.44].forEach((d) => tone(140, t + d, 0.1, { type: 'sine', vol: 0.4, slide: -60 })); },
  fan: (t) => noise(t, 1.8, { freq: 600, q: 0.4, vol: 0.15, type: 'lowpass' }),
  ring: (t) => { for (let i = 0; i < 4; i += 1) { tone(740, t + i * 0.5, 0.18, { type: 'square', vol: 0.07 }); tone(622, t + i * 0.5 + 0.2, 0.18, { type: 'square', vol: 0.07 }); } },
  bang: (t) => { [0, 0.3, 0.6].forEach((d) => { tone(70, t + d, 0.22, { type: 'sine', vol: 0.6, slide: -30 }); noise(t + d, 0.08, { freq: 200, q: 0.5, vol: 0.4 }); }); },
  purr: (t) => { for (let i = 0; i < 12; i += 1) noise(t + i * 0.09, 0.07, { freq: 120, q: 0.6, vol: 0.25, type: 'lowpass' }); },
  meow: (t) => tone(700, t, 0.35, { type: 'triangle', vol: 0.12, slide: 300 }),
  whistle: (t) => { tone(1400, t, 0.18, { type: 'sine', vol: 0.12, slide: 500 }); tone(1900, t + 0.2, 0.22, { type: 'sine', vol: 0.12, slide: -700 }); },
  glitch: (t) => { for (let i = 0; i < 5; i += 1) tone(200 + Math.random() * 1200, t + i * 0.04, 0.04, { type: 'square', vol: 0.07 }); },
  oops: (t) => tone(520, t, 0.35, { type: 'triangle', vol: 0.15, slide: -300 }),
};

// a two-part theme: "charming" (major) and "mysterious" (minor). 8 notes, soft, loops every few seconds.
const THEMES = {
  charming: [523, 659, 784, 880, 784, 659, 587, 659],
  mysterious: [440, 523, 659, 698, 659, 523, 494, 415],
};
function playTheme() {
  const c = ac(); if (!c || !themeName) return;
  const notes = THEMES[themeName];
  const t = c.currentTime + 0.05;
  notes.forEach((f, i) => {
    tone(f, t + i * 0.32, 0.3, { type: 'sine', vol: 0.05 });
    if (i % 4 === 0) tone(f / 2, t + i * 0.32, 1.2, { type: 'triangle', vol: 0.035 });
  });
}

export const audio = {
  get on() { return on; },
  set(v) {
    on = !!v;
    if (on) { ac(); this.theme(themeName); } else { clearInterval(themeTimer); themeTimer = 0; }
  },
  cue(name) {
    if (!on || !CUES[name]) return;
    const c = ac(); if (!c) return;
    try { CUES[name](c.currentTime + 0.01); } catch (err) { /* ignore */ }
  },
  theme(name) {
    themeName = name || null;
    clearInterval(themeTimer); themeTimer = 0;
    if (!on || !themeName) return;
    playTheme();
    themeTimer = setInterval(playTheme, 6400);
  },
  suspend() { clearInterval(themeTimer); themeTimer = 0; if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {}); },
  resume() { if (on) { ac(); this.theme(themeName); } },
};
