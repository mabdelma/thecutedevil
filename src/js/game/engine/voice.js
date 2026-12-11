// The Cute Devil game: optional synthetic voice (Web Speech API speechSynthesis). Off by default.
// Speaks a line in the active site language with the character's profile (pitch, rate, gender/age hint).
// If the browser has no voice for that language, it stays silent: subtitles always show, never an error.
const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
let on = false;
let voices = [];
const load = () => { try { voices = synth ? synth.getVoices() : []; } catch (err) { voices = []; } };
if (synth) { load(); try { synth.addEventListener('voiceschanged', load); } catch (err) { /* old Safari */ } }

const FEMALE = /female|woman|zira|samantha|victoria|karen|moira|tessa|fiona|monica|paulina|amelie|anna|alice|ellen|joana|luciana|milena|katya|yuna|kyoko|lekha|mei-?jia|ting-?ting|sin-?ji|hoda|salma|zeina|elsa|helena|sabina|laura|google.*(uk english female|español|français)/i;
const MALE = /male|man\b|david|daniel|alex|fred|jorge|diego|thomas|juan|luca|maged|tarik|rishi|yuri|otoya|xander|markus|google uk english male/i;

/** Best voice for a language and a gender hint, or null. */
export function pickVoice(lang, gender) {
  if (!voices.length) load();
  const want = String(lang || 'en').toLowerCase();
  const list = voices.filter((v) => String(v.lang || '').toLowerCase().replace('_', '-').startsWith(want));
  if (!list.length) return null;
  const score = (v) => {
    let s = 0;
    const n = `${v.name} ${v.voiceURI || ''}`;
    if (gender === 'f' && FEMALE.test(n) && !/\bmale\b/i.test(n.replace(/female/ig, ''))) s += 3;
    if (gender === 'm' && MALE.test(n) && !FEMALE.test(n)) s += 3;
    if (v.localService) s += 1;
    if (/natural|neural|enhanced|premium/i.test(n)) s += 1;
    if (v.default) s += 0.5;
    return s;
  };
  return list.slice().sort((a, b) => score(b) - score(a))[0];
}

export const voice = {
  get available() { return !!synth; },
  get on() { return on; },
  set(v) { on = !!v && !!synth; if (!on) this.cancel(); },
  /** Speak; resolves when done (or at once when off / no voice). Never rejects. */
  speak(text, profile = {}, lang = 'en') {
    if (!on || !synth || !text) return Promise.resolve(false);
    const v = pickVoice(lang, profile.gender);
    if (!v) return Promise.resolve(false);
    return new Promise((resolve) => {
      try {
        const u = new SpeechSynthesisUtterance(text);
        u.voice = v; u.lang = v.lang;
        u.pitch = Math.max(0, Math.min(2, profile.pitch ?? 1));
        u.rate = Math.max(0.5, Math.min(2, profile.rate ?? 1));
        u.volume = 0.9;
        const done = () => resolve(true);
        u.onend = done; u.onerror = () => resolve(false);
        setTimeout(done, 1500 + text.length * 120); // safety: some engines never fire onend
        synth.cancel();
        synth.speak(u);
      } catch (err) { resolve(false); }
    });
  },
  cancel() { try { if (synth) synth.cancel(); } catch (err) { /* ignore */ } },
  pause() { try { if (synth) synth.pause(); } catch (err) { /* ignore */ } },
  resume() { try { if (synth) synth.resume(); } catch (err) { /* ignore */ } },
};
