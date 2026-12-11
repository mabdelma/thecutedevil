// The Cute Devil game: screen-space UI of a part: HUD (pause, part, goal, Nervous meter, moments, sound),
// choice menus, captions for sound cues, GLITCH notifications, manga close-up panels, moment toasts.
import { gt as t } from './strings.js';
import { logoMark } from '../../logo.js';
import { uiIcon, iconSpec, charSVG } from './art.js';
import { icons } from './icons.js';
import { el, esc, scopeIds } from './util.js';
import { look } from '../kit/look.js';

const tx = (key, extra = '') => `data-gt="${esc(key)}"${extra}>${esc(t(key))}`;
const FACE_ONLY = logoMark.replace(/<g id="d04-shadow"[\s\S]*?<\/g>\s*/, '');

export function artHTML(spec, opts = {}) {
  if (!spec) return '';
  if (typeof spec === 'object') { if (spec.char) return scopeIds(charSVG(spec.char, { outfit: spec.outfit || [] })); return spec.look ? look(spec.look) : (spec.svg || ''); }
  if (spec === 'logo') return scopeIds(logoMark);
  if (spec === 'face') return scopeIds(FACE_ONLY);
  if (spec.startsWith('ui:')) return icons[spec.slice(3)] || uiIcon(spec.slice(3));
  if (spec.startsWith('char:') && opts.head) return scopeIds(charSVG(spec.split(':')[1], {}));
  return scopeIds(iconSpec(spec));
}

export function createUI(root, { onPause, onSound, onVoice, audio, talking = false, voiceOn = false, reduced = false }) {
  root.insertAdjacentHTML('beforeend', `
<div class="gm-hud">
  <div class="gm-hud__group">
    <button type="button" class="gm-iconbtn" data-act="pause" ${attr('aria-label:game.ui.pause;title:game.ui.pause')}>${icons.pause}</button>
    <p class="gm-hud__part"><span class="gm-hud__ep" data-hud-part></span></p>
  </div>
  <p class="gm-goal" data-goal hidden><span class="gm-goal__icon" aria-hidden="true">${icons.right}</span><span data-goal-text></span></p>
  <div class="gm-hud__group gm-hud__group--end">
    <div class="gm-meter" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" ${attr('aria-label:game.ui.nervous')} data-meter>
      <span class="gm-meter__label" aria-hidden="true">${icons.sweat}<span ${tx('game.ui.nervous')}</span></span>
      <span class="gm-meter__bar" aria-hidden="true"><i data-meter-fill></i></span>
    </div>
    <p class="gm-count" data-count ${attr('title:game.ui.moments')}><span aria-hidden="true">${icons.star}</span><span data-count-n>0</span></p>
    ${talking ? `<button type="button" class="gm-iconbtn" data-act="voice" aria-pressed="${voiceOn ? 'true' : 'false'}" ${attr('aria-label:game.ui.voice;title:game.ui.voice')}>${icons.talk}</button>` : ''}
    <button type="button" class="gm-iconbtn" data-act="sound" aria-pressed="false" ${attr('aria-label:game.ui.sound;title:game.ui.sound')}><span data-sound-icon>${uiIcon('soundOff')}</span></button>
  </div>
</div>
<div class="gm-edge" data-edge hidden aria-hidden="true">${icons.right}</div>
<div class="gm-notify" data-notify aria-live="polite"></div>
<div class="gm-panelwrap" data-panel hidden></div>
<div class="gm-toast" data-toast aria-live="polite"></div>
<div class="gm-seg" data-seg hidden></div>
<div class="gm-dock">
  <p class="gm-caption" data-caption aria-live="polite"></p>
  <div class="gm-dlg" data-dlg hidden role="group" aria-live="polite"></div>
  <div class="gm-choices" data-choices hidden></div>
  <p class="gm-hint" data-hint></p>
  <div class="gm-pad" data-pad>
    <button type="button" class="gm-pad__btn" data-pad-key="L" ${attr('aria-label:game.ui.left')}>${icons.left}</button>
    <button type="button" class="gm-pad__btn gm-pad__btn--act" data-pad-key="ACT" ${attr('aria-label:game.ui.act')}>${icons.hand}</button>
    <button type="button" class="gm-pad__btn" data-pad-key="R" ${attr('aria-label:game.ui.right')}>${icons.right}</button>
  </div>
</div>
<p class="u-sr" aria-live="polite" data-sr></p>`);
  const q = (s) => root.querySelector(s);
  const hud = { part: q('[data-hud-part]'), goal: q('[data-goal]'), goalText: q('[data-goal-text]'), meter: q('[data-meter]'), fill: q('[data-meter-fill]'), countN: q('[data-count-n]'), sound: q('[data-act="sound"]'), soundIcon: q('[data-sound-icon]') };
  const choices = q('[data-choices]');
  const caption = q('[data-caption]');
  const notifyBox = q('[data-notify]');
  const panelBox = q('[data-panel]');
  const toastBox = q('[data-toast]');
  const hint = q('[data-hint]');
  const edge = q('[data-edge]');
  const sr = q('[data-sr]');
  q('[data-act="pause"]').addEventListener('click', () => onPause());
  hud.sound.addEventListener('click', () => onSound());
  const voiceBtn = q('[data-act="voice"]');
  if (voiceBtn) voiceBtn.addEventListener('click', () => onVoice && onVoice());
  const dlg = q('[data-dlg]');
  const seg = q('[data-seg]');
  let dlgOpen = null;
  let lineSeq = 0;

  let captionTimer = 0;
  let choiceOpen = null;

  const api = {
    choiceOpen: () => !!choiceOpen,
    setPart(epN, partLabelKey, partKey) {
      hud.part.innerHTML = `<span ${tx('game.ui.episodeLabel')}</span> ${epN} <span class="gm-hud__sep" aria-hidden="true">·</span> <span ${tx(partLabelKey)}</span> <span class="gm-hud__sep" aria-hidden="true">·</span> <span ${tx(partKey)}</span>`;
    },
    setGoal(key) {
      if (!key) { hud.goal.hidden = true; return; }
      hud.goal.hidden = false;
      hud.goalText.setAttribute('data-gt', key);
      hud.goalText.textContent = t(key);
    },
    setGoalDir(dir) { hud.goal.dataset.dir = dir || ''; },
    setMeter(v) {
      const n = Math.round(v);
      hud.meter.setAttribute('aria-valuenow', String(n));
      hud.fill.style.inlineSize = `${n}%`;
      hud.meter.dataset.level = n > 66 ? 'high' : n > 33 ? 'mid' : 'low';
    },
    bumpMeter() { hud.meter.classList.remove('is-bump'); void hud.meter.offsetWidth; hud.meter.classList.add('is-bump'); },
    setCount(n) { hud.countN.textContent = String(n); },
    setSound(on) {
      hud.sound.setAttribute('aria-pressed', on ? 'true' : 'false');
      hud.soundIcon.innerHTML = uiIcon(on ? 'soundOn' : 'soundOff');
    },
    say(text) { sr.textContent = ''; sr.textContent = text; },
    hint(key) {
      if (!key) { hint.textContent = ''; hint.removeAttribute('data-gt'); return; }
      hint.setAttribute('data-gt', key); hint.textContent = t(key);
    },
    edge(dir) {
      if (!dir) { edge.hidden = true; return; }
      edge.hidden = false; edge.dataset.dir = dir;
    },
    caption(key) {
      caption.innerHTML = `<span class="gm-caption__icon" aria-hidden="true">${icons.note}</span><span ${tx(key)}</span>`;
      caption.classList.remove('is-on'); void caption.offsetWidth; caption.classList.add('is-on');
      clearTimeout(captionTimer);
      captionTimer = setTimeout(() => caption.classList.remove('is-on'), 2600);
    },
    setVoice(onv) { if (voiceBtn) voiceBtn.setAttribute('aria-pressed', onv ? 'true' : 'false'); },
    dlgOpen: () => !!dlgOpen,
    /** One dialogue line. Resolves when the player advances (or auto/advance()). */
    lineSeq: () => lineSeq,
    line({ name, text, label, portrait, style, side = 'start', auto = 0 }) {
      lineSeq += 1;
      return new Promise((resolve) => {
        dlg.hidden = false;
        dlg.dataset.style = style || '';
        dlg.dataset.side = side;
        dlg.innerHTML = `<div class="gm-dlg__face" aria-hidden="true">${portrait || ''}</div>
<div class="gm-dlg__body"><p class="gm-dlg__who"><b ${tx(name)}</b>${label ? ` <span class="gm-dlg__label" ${tx(label)}</span>` : ''}</p>
<p class="gm-dlg__text${reduced ? '' : ' is-typing'}" ${tx(text)}</p></div>
<button type="button" class="gm-dlg__next" ${attr('aria-label:game.ui.next;title:game.ui.next')}>${icons.right}</button>`;
        api.say(`${t(name)}: ${t(text)}`);
        let timer = 0;
        const done = () => {
          if (!dlgOpen) return;
          clearTimeout(timer);
          document.removeEventListener('keydown', onKey, true);
          dlgOpen = null;
          resolve();
        };
        const onKey = (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            const a = document.activeElement;
            if (a && a !== document.body && /BUTTON|A/.test(a.tagName) && !a.classList.contains('gm-dlg__next')) return;
            e.preventDefault(); e.stopPropagation(); done();
          }
        };
        dlgOpen = { done };
        dlg.querySelector('.gm-dlg__next').addEventListener('click', (e) => { e.stopPropagation(); done(); });
        dlg.addEventListener('click', done, { once: true });
        document.addEventListener('keydown', onKey, true);
        if (auto > 0) timer = setTimeout(done, auto);
      });
    },
    advance() { if (dlgOpen) dlgOpen.done(); },
    hideLine() { dlg.hidden = true; dlg.innerHTML = ''; },
    /** Segment card (outfit preview, reaction card, comment…) above the dock; null hides it. */
    seg(html, kind = '') { if (html == null) { seg.hidden = true; seg.innerHTML = ''; delete seg.dataset.kind; return; } seg.hidden = false; seg.dataset.kind = kind; seg.innerHTML = html; },
    choice({ prompt, options, timeout = 0, onTimeout = 0 }) {
      api.hideLine();
      return new Promise((resolve) => {
        const ring = timeout ? `<span class="gm-timer" data-timer style="--t:${timeout}ms"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="gm-timer__bg"/><circle cx="18" cy="18" r="15" class="gm-timer__fg${reduced ? ' is-still' : ''}"/></svg><b data-timer-n>${Math.ceil(timeout / 1000)}</b></span>` : '';
        choices.innerHTML = `${prompt || ring ? `<p class="gm-choices__q">${prompt ? `<span ${tx(prompt)}</span>` : ''}${ring}</p>` : ''}<div class="gm-choices__row">${options.map((o, i) => `
<button type="button" class="gm-choice" data-i="${i}" style="--i:${i}">
  <span class="gm-choice__key" aria-hidden="true">${i + 1}</span>
  <span class="gm-choice__icon" aria-hidden="true">${artHTML(o.icon)}</span>
  <span class="gm-choice__label" ${tx(o.label)}</span>
</button>`).join('')}</div>`;
        choices.hidden = false;
        choices.classList.remove('is-timeup');
        root.classList.add('has-choice');
        const btns = Array.from(choices.querySelectorAll('.gm-choice'));
        let tick = 0;
        const done = (i) => {
          if (!choiceOpen) return;
          clearInterval(tick);
          choiceOpen = null;
          document.removeEventListener('keydown', onKey, true);
          audio.cue('select');
          if (btns[i]) btns[i].classList.add('is-picked');
          setTimeout(() => { choices.hidden = true; choices.innerHTML = ''; root.classList.remove('has-choice'); }, 160);
          resolve(i);
        };
        const onKey = (e) => {
          const n = Number(e.key);
          if (n >= 1 && n <= btns.length) { e.preventDefault(); e.stopPropagation(); done(n - 1); return; }
          const at = btns.indexOf(document.activeElement);
          const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
          if (step) {
            e.preventDefault(); e.stopPropagation();
            const dir = document.documentElement.dir === 'rtl' && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') ? -step : step;
            btns[(Math.max(0, at) + dir + btns.length) % btns.length].focus();
          } else if ((e.key === 'Enter' || e.key === ' ') && at < 0) { e.preventDefault(); e.stopPropagation(); done(0); }
        };
        choiceOpen = { done, onKey };
        if (timeout) {
          let elapsed = 0;
          const nEl = choices.querySelector('[data-timer-n]');
          tick = setInterval(() => {
            if (root.classList.contains('is-paused')) return;
            elapsed += 200;
            const left = Math.max(0, timeout - elapsed);
            if (nEl) nEl.textContent = String(Math.ceil(left / 1000));
            if (left <= 0) { choices.classList.add('is-timeup'); done(onTimeout); }
          }, 200);
        }
        btns.forEach((b, i) => b.addEventListener('click', () => done(i)));
        document.addEventListener('keydown', onKey, true);
        setTimeout(() => { if (choiceOpen && btns[0]) btns[0].focus({ preventScroll: true }); }, 30);
        api.say(options.map((o, i) => `${i + 1}: ${t(o.label)}`).join('. '));
      });
    },
    async notify(s, clock) {
      const n = el('div', { class: `gm-note gm-note--${s.kind || 'glitch'}` });
      n.innerHTML = `<span class="gm-note__who" aria-hidden="true">${s.icon ? artHTML(s.icon) : artHTML('char:glitch', { head: true })}</span><span class="gm-note__body"><b ${tx(s.from || 'game.ui.glitch')}</b><span ${tx(s.text)}</span></span>`;
      notifyBox.appendChild(n);
      api.say(`${t(s.from || 'game.ui.glitch')}: ${t(s.text)}`);
      audio.cue(s.cue || 'glitch');
      await clock.wait(s.ms || 2200);
      n.classList.add('is-out');
      await clock.wait(250);
      n.remove();
    },
    async panel(s, clock) {
      const cells = (s.items || []).map((it) => `<div class="gm-cell${it.wide ? ' gm-cell--wide' : ''}${it.cls ? ` ${it.cls}` : ''}">${it.art ? `<div class="gm-cell__art${it.art === 'face' || it.art === 'logo' ? ' gm-cell__art--face' : ''}" data-pose="idle" data-mood="${esc(it.mood || 'neutral')}">${artHTML(it.art)}</div>` : ''}${it.big ? `<p class="gm-cell__big" ${tx(it.big)}</p>` : ''}${it.text ? `<p class="gm-cell__text" ${tx(it.text)}</p>` : ''}</div>`).join('');
      panelBox.innerHTML = `<div class="gm-panel gm-panel--${s.kind || 'plain'}" data-mood="${s.mood || ''}" role="img" ${s.caption ? attr(`aria-label:${s.caption}`) : ''}><div class="gm-panel__cells">${cells}</div>${s.caption ? `<p class="gm-panel__cap" ${tx(s.caption)}</p>` : ''}</div>`;
      panelBox.hidden = false;
      if (s.caption) api.say(t(s.caption));
      await clock.wait(s.ms || 1800);
      panelBox.firstElementChild.classList.add('is-out');
      await clock.wait(220);
      panelBox.hidden = true;
      panelBox.innerHTML = '';
    },
    async fx(kind, clock) {
      root.classList.remove(`fx-${kind}`); void root.offsetWidth; root.classList.add(`fx-${kind}`);
      await clock.wait(kind === 'flash' ? 700 : 500);
      root.classList.remove(`fx-${kind}`);
    },
    toast(m) {
      const n = el('div', { class: 'gm-toastcard' });
      n.innerHTML = `<span class="gm-toastcard__icon" aria-hidden="true">${artHTML(m.icon)}</span><span class="gm-toastcard__body"><b ${tx('game.ui.momentFound')}</b><span ${tx(m.title)}</span></span>`;
      toastBox.appendChild(n);
      setTimeout(() => { n.classList.add('is-out'); setTimeout(() => n.remove(), 400); }, 3200);
    },
    destroy() { if (choiceOpen) document.removeEventListener('keydown', choiceOpen.onKey, true); choiceOpen = null; },
  };
  return api;
}

export function attr(pairs) {
  return `${pairs.split(';').map((pair) => { const [a, k] = pair.split(':'); return `${a}="${esc(t(k))}"`; }).join(' ')} data-gt-attr="${pairs}"`;
}
export { tx };
