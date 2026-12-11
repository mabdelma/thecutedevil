// The Cute Devil game: talking + Style Inferno segment steps. Merged into the runner (engine/runner.js).
// All of them are data-driven, never fail, and play in fast-forward (resume) without UI.
//   line   { who, text, mood?, pose?, label?, style? }       one subtitle line (+ voice when on)
//   meow   { text }                                           Fitna meows; GLITCH "translates" (always wrong)
//   segment{ title, sub? , kind? }                            a segment stinger card
//   outfit { id, who, base, slots:[{ id, prompt?, locked?, piece|options:[{ id, label, piece, steps? }] }] }
//   pick5  { id, prompt, seconds?, options:[{ id, label, look, steps? }], timeUp: [steps] }
//   reacts { id, cards:[{ look, caption, options:[{ id, label, stamp?, steps }] }] }
//   court  { id, comments:[{ user, text, likes?, options:[{ id, label, steps }] }] }
//   buyit  { product, caption?, steps? }                      a real product shown through a joke (no price, no link)
import { gt as t, getLang } from '../engine/strings.js';
import { PROFILES } from '../cast/index.js';
import { charSVG, propSVG } from '../engine/art.js';
import { artHTML } from '../engine/ui.js';
import { look } from './look.js';
import { icons } from '../engine/icons.js';
import { esc, scopeIds } from '../engine/util.js';
import { getById, artFor } from '../../products.js';

const CAMERA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="13" height="10" rx="2"/><path d="M16 11l5-3v8l-5-3z"/><circle cx="7" cy="10" r="1" fill="currentColor"/></svg>';
const txk = (key) => `data-gt="${esc(key)}">${esc(t(key))}`;

export function kitSteps(ctx, run) {
  const { ui, clock, stage } = ctx;
  const fast = () => clock.ff;
  const profile = (who) => PROFILES[who] || (ctx.episode.cast || {})[who] || { name: `game.name.${who}`, voice: {} };
  const portraitOf = (who) => {
    const p = profile(who);
    if (p.offscreen) { const cam = propSVG('cameraBehind', {}); return cam ? `<span class="gm-dlg__cam gm-dlg__cam--art">${scopeIds(cam)}</span>` : `<span class="gm-dlg__cam">${CAMERA}</span>`; }
    const svg = p.art || who ? charSVG(p.art || who, {}) : '';
    return svg ? scopeIds(svg) : '';
  };

  async function line(s) {
    if (fast()) return;
    const p = profile(s.who);
    const ent = stage.ents.get(s.who === 'devil' ? 'devil' : s.who);
    const prevPose = ent ? ent.pose() : null;
    if (ent) { if (s.mood) ent.mood(s.mood); ent.pose(s.pose || 'talk'); }
    const text = t(s.text);
    const words = text.split(/\s+/).length;
    const autoMs = ctx.settings.auto ? Math.max(1600, 900 + words * 330) : 0;
    const spoken = ctx.voice.speak(text, p.voice, getLang());
    const shown = ui.line({ name: s.name || p.name, text: s.text, label: s.label || p.label || (p.offscreen ? 'game.dlg.behindCamera' : ''), portrait: portraitOf(s.who), style: s.style || p.style || '', auto: autoMs });
    // with auto on, wait for the voice too (never longer than its safety timeout)
    await (ctx.settings.auto && ctx.voice.on ? Promise.all([shown, spoken]) : shown);
    ctx.voice.cancel();
    // hide the box unless another line follows at once
    const my = ui.lineSeq();
    setTimeout(() => { if (ui.lineSeq() === my && !ui.dlgOpen()) ui.hideLine(); }, 90);
    if (ent && ent.pose() === (s.pose || 'talk')) ent.pose(prevPose === 'talk' ? 'idle' : (prevPose || 'idle'));
  }

  const segCard = (inner, kind) => ui.seg(`<div class="gm-segcard gm-segcard--${kind}">${inner}</div>`, kind);

  // outfit builder with ART's wardrobe: characters.<char>({ outfit: [keys] }); slots hold one key each;
  // a locked slot (the mom's piece) always stays; the character in the scene wears the result.
  async function wardrobe(s) {
    const worn = {};
    (s.slots || []).forEach((sl) => { if (sl.locked || sl.wear) worn[sl.id] = sl.wear; });
    const list = () => Object.values(worn).filter(Boolean);
    const apply = () => { const e = stage.ents.get(s.who || s.char); if (e) e.set({ outfit: list() }); };
    const paint = (slot) => {
      if (fast()) return;
      const locked = (s.slots || []).filter((x) => x.locked).map(() => `<span class="gm-badge">${icons.lock}<span ${txk('game.seg.momStays')}</span></span>`).join('');
      segCard(`<div class="gm-segcard__look gm-segcard__look--char">${artHTML({ char: s.char, outfit: list() })}</div><div class="gm-segcard__side">${s.title ? `<p class="gm-segcard__title" ${txk(s.title)}</p>` : ''}${locked}${slot && slot.prompt ? `<p class="gm-segcard__q" ${txk(slot.prompt)}</p>` : ''}</div>`, 'outfit');
    };
    apply();
    for (const slot of s.slots || []) {
      if (ctx.dead) return;
      if (slot.locked || slot.wear) continue;
      paint(slot);
      const opts = slot.options.map((o) => ({ id: o.id, label: o.label, icon: { char: s.char, outfit: [...list().filter((k) => k !== worn[slot.id]), o.wear].filter(Boolean) }, steps: [{ do: 'call', fn: () => { worn[slot.id] = o.wear; apply(); paint(slot); } }, ...(o.steps || [])] }));
      // eslint-disable-next-line no-await-in-loop
      await run([{ do: 'choice', id: `${s.id}_${slot.id}`, prompt: slot.prompt, options: opts }]);
      // eslint-disable-next-line no-await-in-loop
      if (!fast()) await clock.wait(450);
    }
    paint(null);
    if (!fast()) await clock.wait(s.holdMs || 1400);
    ctx.flags[`outfit_${s.id}`] = list();
    ui.seg(null);
  }

  return {
    line,
    async meow(s) {
      const f = stage.ents.get('fitna');
      if (f && !fast()) { f.pose('talk'); }
      ctx.audio.cue('meow');
      await line({ who: 'fitna', text: s.meow || 'game.dlg.meow' });
      await line({ who: 'glitch', text: s.text, label: 'game.dlg.translation', style: 'glitch' });
      if (f) f.pose('sit');
    },
    async segment(s) {
      if (fast()) return;
      ctx.audio.cue('sparkle');
      await ui.panel({ kind: 'segment', items: [{ big: s.title, text: s.sub }], ms: s.ms || 2000 }, clock);
    },
    async outfit(s) {
      if (s.char) return wardrobe(s);
      let current = { ...(s.base || {}) };
      const paint = (slot) => {
        if (fast()) return;
        const locked = (s.slots || []).filter((x) => x.locked).map((x) => `<span class="gm-badge">${icons.lock}<span ${txk('game.seg.momStays')}</span></span>`).join('');
        segCard(`<div class="gm-segcard__look">${look(current)}</div><div class="gm-segcard__side">${s.title ? `<p class="gm-segcard__title" ${txk(s.title)}</p>` : ''}${locked}${slot && slot.prompt ? `<p class="gm-segcard__q" ${txk(slot.prompt)}</p>` : ''}</div>`, 'outfit');
      };
      for (const slot of s.slots || []) {
        if (ctx.dead) return;
        if (slot.locked || slot.piece) { current = { ...current, [slot.slot || slot.id]: slot.piece }; continue; }
        paint(slot);
        const opts = slot.options.map((o) => ({ id: o.id, label: o.label, icon: { look: { ...current, [slot.slot || slot.id]: o.piece } }, steps: [{ do: 'call', fn: () => { current = { ...current, [slot.slot || slot.id]: o.piece }; paint(slot); } }, ...(o.steps || [])] }));
        // eslint-disable-next-line no-await-in-loop
        await run([{ do: 'choice', id: `${s.id}_${slot.id}`, prompt: slot.prompt, options: opts }]);
        // eslint-disable-next-line no-await-in-loop
        if (!fast()) await clock.wait(500);
      }
      paint(null);
      if (!fast()) await clock.wait(s.holdMs || 1400);
      ctx.flags[`look_${s.id}`] = current;
      ui.seg(null);
    },
    async pick5(s) {
      const secs = s.seconds || 5;
      const artOf = (o) => (s.char ? { char: s.char, outfit: [].concat(s.base || [], o.wear || []) } : { look: o.look });
      if (!fast()) segCard(`<p class="gm-segcard__title" ${txk(s.title || s.prompt)}</p><div class="gm-segcard__row">${s.options.map((o, i) => `<figure class="gm-segcard__pick"><span class="gm-segcard__n">${i + 1}</span>${artHTML(artOf(o))}<figcaption ${txk(o.label)}</figcaption></figure>`).join('')}</div>`, 'pick');
      let idx;
      if (fast()) {
        const want = ctx.replay.shift();
        idx = Math.max(0, s.options.findIndex((o) => o.id === want));
      } else {
        const auto = s.autoPick != null ? s.autoPick : 1;
        idx = await ui.choice({ prompt: s.prompt, options: s.options.map((o) => ({ ...o, icon: artOf(o) })), timeout: secs * 1000, onTimeout: -1 - auto });
        if (idx < 0) { idx = -1 - idx; ctx.flags[`timeup_${s.id}`] = true; await run(s.timeUp || []); }
      }
      const o = s.options[idx] || s.options[0];
      if (s.char) { const e = stage.ents.get(s.who || s.char); if (e) e.set({ outfit: [].concat(s.base || [], o.wear || []) }); }
      ctx.picks.push(o.id); ctx.flags[`pick_${s.id}`] = o.id; ctx.seen(s.id, o.id);
      ui.seg(null);
      await run(o.steps || []);
    },
    async reacts(s) {
      for (let i = 0; i < (s.cards || []).length; i += 1) {
        if (ctx.dead) return;
        const c = s.cards[i];
        if (!fast()) { ctx.audio.cue('blip'); segCard(`<div class="gm-segcard__look gm-segcard__look--card">${look(c.look)}</div><div class="gm-segcard__side"><p class="gm-segcard__kicker"><span ${txk(s.title || 'game.seg.verdict')}</span> · ${i + 1}/${s.cards.length}</p><p class="gm-segcard__title" ${txk(c.caption)}</p></div>`, 'reacts'); }
        // eslint-disable-next-line no-await-in-loop
        await run([{ do: 'choice', id: `${s.id}_${i + 1}`, prompt: c.prompt, options: c.options }]);
        // eslint-disable-next-line no-await-in-loop
        if (!fast()) await clock.wait(300);
      }
      ui.seg(null);
    },
    async court(s) {
      for (let i = 0; i < (s.comments || []).length; i += 1) {
        if (ctx.dead) return;
        const c = s.comments[i];
        if (!fast()) { ctx.audio.cue('beep'); segCard(`<p class="gm-segcard__kicker">${icons.talk}<span ${txk('game.seg.comments')}</span></p><article class="gm-comment"><p class="gm-comment__user" ${txk(c.user)}</p><p class="gm-comment__text" ${txk(c.text)}</p>${c.likes ? `<p class="gm-comment__likes">${icons.heart} ${esc(String(c.likes))}</p>` : ''}</article>`, 'court'); }
        // eslint-disable-next-line no-await-in-loop
        await run([{ do: 'choice', id: `${s.id}_${i + 1}`, prompt: c.prompt, options: c.options }]);
      }
      ui.seg(null);
    },
    async buyit(s) {
      const p = getById(s.product);
      if (!fast()) segCard(`<div class="gm-segcard__look gm-segcard__look--product">${p ? artFor(p, `gmbuy${Date.now()}`) : ''}</div><div class="gm-segcard__side">${s.title ? `<p class="gm-segcard__kicker" ${txk(s.title)}</p>` : ''}<p class="gm-segcard__title" translate="no">${esc(p ? p.name : s.product)}</p>${s.caption ? `<p class="gm-segcard__q" ${txk(s.caption)}</p>` : ''}</div>`, 'buyit');
      if (p) ctx.featured.add(p.id);
      await run(s.steps || []);
      ui.seg(null);
    },
  };
}
