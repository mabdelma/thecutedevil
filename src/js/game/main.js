// The Cute Devil game: the app. Episode select → title card (manga page) → part → end card.
// Lazy-loaded by boot.js on play.html only. Owner: game.
import { gt as t, applyGame, reloadForLang, usePack, peekPack, knowPack } from './engine/strings.js';
import { logoMark } from '../logo.js';
import { getById, artFor } from '../products.js';
import { series as SERIES, findEpisode, allEpisodes } from './episodes/registry.js';
import { voice } from './engine/voice.js';
import { setPackArt } from './engine/art.js';
import { playPart } from './engine/play.js';
import { audio } from './engine/audio.js';
import * as saves from './engine/save.js';
import { icons } from './engine/icons.js';
import { artHTML, attr, tx } from './engine/ui.js';
import { reducedMotion, esc, scopeIds } from './engine/util.js';

// ART's stylesheet joins the bundle as soon as it exists (no build error while it does not).
import.meta.glob('../../css/game-art.css', { eager: true });

const FOCUS = window.matchMedia('(max-width: 56em), (max-height: 32em)');
const PART_LABEL = { a: 'game.ui.partA', b: 'game.ui.partB', c: 'game.ui.partC' };
const FACE = logoMark.replace(/<g id="d04-shadow"[\s\S]*?<\/g>\s*/, '');

export function mount(root) {
  const store = {
    data: saves.load(),
    write() { saves.save(this.data); },
    ep(id) { return saves.ep(this.data, id); },
  };
  const reduced = reducedMotion();
  root.dataset.reduced = reduced ? 'true' : 'false';
  root.classList.add('gm-ready');
  audio.set(!!store.data.sound);
  voice.set(!!store.data.voice);
  const settings = { get auto() { return !!store.data.auto; } };
  const wake = () => { if (audio.on) audio.resume(); };
  document.addEventListener('pointerdown', wake, { once: true });
  document.addEventListener('keydown', wake, { once: true });

  let current = null; // { ctrl, episode, partId }
  let pauseEl = null;
  const debug = /[?&]gamedebug=1/.test(window.location.search);
  if (debug) window.__tcdGame = { get current() { return current; }, store };

  const screen = (cls, html) => {
    root.innerHTML = '';
    const n = document.createElement('div');
    n.className = `gm-screen ${cls}`;
    n.innerHTML = html;
    root.appendChild(n);
    return n;
  };
  const focusFirst = (n, sel = '[data-autofocus]') => setTimeout(() => { const f = n.querySelector(sel); if (f) f.focus({ preventScroll: true }); }, 40);

  function toggleVoice() {
    store.data.voice = !voice.on;
    store.write();
    voice.set(store.data.voice);
    if (current) current.ctrl.setVoice(voice.on);
    root.querySelectorAll('[data-voice-toggle]').forEach((b) => b.setAttribute('aria-pressed', voice.on ? 'true' : 'false'));
  }
  function toggleAuto() {
    store.data.auto = !store.data.auto;
    store.write();
    root.querySelectorAll('[data-auto-toggle]').forEach((b) => b.setAttribute('aria-pressed', store.data.auto ? 'true' : 'false'));
  }
  function toggleSound() {
    store.data.sound = !audio.on;
    store.write();
    audio.set(store.data.sound);
    if (audio.on) audio.cue('select');
    if (current) current.ctrl.setSound(audio.on);
    root.querySelectorAll('[data-sound-toggle]').forEach((b) => {
      b.setAttribute('aria-pressed', audio.on ? 'true' : 'false');
      const i = b.querySelector('[data-sound-icon]'); if (i) i.innerHTML = artHTML(audio.on ? 'ui:soundOn' : 'ui:soundOff');
    });
  }
  const soundBtn = (cls = 'c-btn c-btn--ghost c-btn--sm') => `<button type="button" class="${cls}" data-sound-toggle aria-pressed="${audio.on ? 'true' : 'false'}"><span data-sound-icon aria-hidden="true">${artHTML(audio.on ? 'ui:soundOn' : 'ui:soundOff')}</span><span ${tx('game.ui.sound')}</span></button>`;

  const momentsOf = (ep) => (ep.moments || []).filter((m) => store.data.moments[`${ep.id}.${m.id}`]).length;

  /* ---------------------------------------------------------------- episode select: both series */
  async function showSelect() {
    stopPart();
    // load every playable pack (small data files) so cards can show part titles and moments
    const playable = allEpisodes().filter((e) => e.load);
    await Promise.all(playable.map((e) => loadEp(e.id).catch((err) => console.warn('[game] pack', e.id, err))));
    let firstPlay = true;
    const card = (meta) => {
      const ep = epCache[meta.id];
      const live = !!(meta.load && ep);
      let action = '';
      if (live) {
        const prog = store.ep(ep.id);
        const order = Object.keys(ep.parts);
        const cont = prog.cur ? prog.cur.part : (prog.next && !prog.done[prog.next] ? prog.next : null);
        const parts = order.map((p, i) => {
          const open = i === 0 || prog.done[order[i - 1]] || prog.done[p];
          return `<button type="button" class="gm-chip${prog.done[p] ? ' is-done' : ''}" data-ep="${ep.id}" data-part="${p}" ${open ? '' : 'disabled'}><span ${tx(PART_LABEL[p] || 'game.ui.partA')}</span><span class="gm-chip__name" ${tx(ep.parts[p].title)}</span>${prog.done[p] ? `<span class="gm-chip__tick" aria-hidden="true">${icons.starFill}</span>` : ''}</button>`;
        }).join('');
        action = `<div class="gm-ep__actions">
  <button type="button" class="c-btn c-btn--primary gm-ep__play" data-ep="${ep.id}" data-play="${cont || order[0]}" ${firstPlay ? 'data-autofocus' : ''}>${icons.play}<span ${tx(cont ? 'game.ui.continue' : 'game.ui.play')}</span>${cont ? `<span class="gm-ep__cont" ${tx(PART_LABEL[cont])}</span>` : ''}</button>
  <div class="gm-ep__parts">${parts}</div>
  <p class="gm-ep__count"><span aria-hidden="true">${icons.star}</span> <span>${t('game.ui.momentsCount', { n: momentsOf(ep), total: ep.moments.length })}</span></p>
</div>`;
        firstPlay = false;
      }
      return `<li class="gm-ep${live ? ' gm-ep--live' : ' gm-ep--locked'}" style="--i:${meta.n}">
  <p class="gm-ep__n" aria-hidden="true">${String(meta.n).padStart(2, '0')}</p>
  <h4 class="gm-ep__title"><span class="u-sr">${esc(t('game.ui.episodeN', { n: meta.n }))}: </span><span ${tx(meta.title)}</span></h4>
  <p class="gm-ep__place" ${tx(meta.place)}</p>
  ${live ? action : `<p class="gm-ep__soon"><span aria-hidden="true">${artHTML('ui:lock')}</span><span ${tx('game.ui.soon')}</span></p>`}
</li>`;
    };
    const sections = SERIES.map((sr) => {
      const eps = sr.episodes;
      const done = eps.filter((e) => { const ep = epCache[e.id]; return ep && Object.keys(ep.parts).every((p) => store.ep(ep.id).done[p]); }).length;
      const moments = eps.reduce((a, e) => a + (epCache[e.id] ? momentsOf(epCache[e.id]) : 0), 0);
      return `<section class="gm-series gm-series--${sr.id}" aria-labelledby="gm-s-${sr.id}">
  <header class="gm-series__head"><h3 class="gm-series__title" id="gm-s-${sr.id}" ${tx(sr.title)}</h3><p class="gm-series__tag" ${tx(sr.tag)}</p>
  <p class="gm-series__prog">${esc(t('game.series.progress', { done, total: eps.length, moments }))}</p></header>
  <ol class="gm-eps">${eps.map(card).join('')}</ol>
</section>`;
    }).join('');
    const n = screen('gm-select', `
<div class="gm-select__inner">
  <header class="gm-select__head">
    <div class="gm-select__mark" aria-hidden="true">${scopeIds(logoMark)}</div>
    <div class="u-stack">
      <p class="c-eyebrow" ${tx('game.select.eyebrow')}</p>
      <h2 class="gm-select__title" ${tx('game.select.title')}</h2>
      <p class="gm-select__lede" ${tx('game.select.lede')}</p>
    </div>
    <div class="gm-select__tools">${soundBtn()}</div>
  </header>
  ${sections}
  <p class="gm-select__keys"><span ${tx('game.select.keys')}</span></p>
</div>`);
    const go = (b, part) => { const ep = epCache[b.dataset.ep]; const prog = store.ep(ep.id); startEpisodePart(ep, part, !!(prog.cur && prog.cur.part === part)); };
    n.querySelectorAll('[data-play]').forEach((b) => b.addEventListener('click', () => go(b, b.dataset.play)));
    n.querySelectorAll('[data-part]').forEach((b) => b.addEventListener('click', () => go(b, b.dataset.part)));
    n.querySelectorAll('[data-sound-toggle]').forEach((b) => b.addEventListener('click', toggleSound));
    focusFirst(n);
  }

  const epCache = {};
  async function loadEp(id) {
    if (epCache[id]) return epCache[id];
    const meta = findEpisode(id);
    if (!meta || !meta.load) throw new Error(`no pack ${id}`);
    const pack = await meta.load();
    pack.talking = pack.talking != null ? pack.talking : meta.talking;
    pack.series = meta.series;
    pack.seriesTitle = (SERIES.find((x) => x.id === meta.series) || {}).title;
    pack.base = meta.base;
    if (!pack.title) pack.title = meta.title;
    knowPack(meta.base);
    await peekPack(meta.base);
    epCache[id] = pack;
    return pack;
  }

  /* ---------------------------------------------------------------- title card */
  function startEpisodePart(ep, partId, resume) {
    const prog = store.ep(ep.id);
    const log = resume && prog.cur && prog.cur.part === partId ? prog.cur.log || [] : [];
    if (!log.length) { prog.cur = { part: partId, log: [] }; store.write(); }
    showTitle(ep, partId, log);
  }

  function showTitle(ep, partId, log) {
    stopPart();
    const part = ep.parts[partId];
    const resuming = log.length > 0;
    const n = screen('gm-title', `
<div class="gm-page" role="dialog" aria-modal="false" aria-labelledby="gm-title-h">
  <div class="gm-p gm-p--main">
    <p class="gm-p__ep"><span ${tx(ep.seriesTitle || 'game.ui.episodeLabel')}</span> · <span ${tx('game.ui.episodeLabel')}</span> ${ep.n} · <span ${tx(PART_LABEL[partId])}</span></p>
    <h2 class="gm-p__title" id="gm-title-h" ${tx(part.title)}</h2>
    <p class="gm-p__place" ${tx(part.place)}</p>
  </div>
  <div class="gm-p gm-p--face" aria-hidden="true"><div class="gm-p__face">${scopeIds(FACE)}</div><span class="gm-p__sweat">${icons.sweat}</span></div>
  <div class="gm-p gm-p--sfx" aria-hidden="true">${part.sfx ? `<span class="gm-p__sfx" ${tx(part.sfx)}</span>` : '<span></span>'}<div class="gm-p__prop">${artHTML(part.titleArt || 'prop:door')}</div></div>
  <div class="gm-p gm-p--go">
    <button type="button" class="c-btn c-btn--primary c-btn--lg" data-go data-autofocus>${icons.play}<span ${tx(resuming ? 'game.ui.resume' : 'game.ui.start')}</span></button>
    <button type="button" class="c-btn c-btn--text" data-back>${icons.back}<span ${tx('game.ui.episodes')}</span></button>
  </div>
</div>`);
    n.querySelector('[data-go]').addEventListener('click', () => startPart(ep, partId, log));
    n.querySelector('[data-back]').addEventListener('click', showSelect);
    focusFirst(n);
  }

  /* ---------------------------------------------------------------- the part */
  async function startPart(ep, partId, log) {
    stopPart();
    await usePack(ep.base);
    setPackArt(ep.art);
    root.innerHTML = '';
    const stageRoot = document.createElement('div');
    stageRoot.className = 'gm-screen gm-playscreen';
    root.appendChild(stageRoot);
    const ctrl = playPart({
      root: stageRoot, episode: ep, partId, audio, voice, settings, reduced, store, log,
      onPause: () => openPause(),
      onSound: toggleSound,
      onVoice: toggleVoice,
      onEnd: (r) => { setTimeout(() => showEnd(ep, partId, r), reduced ? 200 : 700); },
    });
    current = { ctrl, episode: ep, partId };
    document.documentElement.classList.add('gm-playing');
    if (FOCUS.matches) window.scrollTo(0, 0);
    stageRoot.setAttribute('tabindex', '-1');
    stageRoot.focus({ preventScroll: true });
    const top = root.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 64);
    if (Math.abs(window.scrollY - top) > 4 && window.scrollY > top) window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
  }
  function stopPart() {
    document.documentElement.classList.remove('gm-playing');
    closePause(false);
    if (current) { current.ctrl.destroy(); current = null; }
  }

  /* ---------------------------------------------------------------- pause */
  function openPause() {
    if (!current || pauseEl) { if (pauseEl) closePause(); return; }
    current.ctrl.pause(true);
    const { episode, partId } = current;
    pauseEl = document.createElement('div');
    pauseEl.className = 'gm-pause';
    pauseEl.setAttribute('role', 'dialog');
    pauseEl.setAttribute('aria-modal', 'true');
    pauseEl.setAttribute('aria-labelledby', 'gm-pause-h');
    pauseEl.innerHTML = `<div class="gm-pause__box">
  <h2 class="gm-pause__title" id="gm-pause-h" ${tx('game.pause.title')}</h2>
  <div class="gm-pause__btns">
    <button type="button" class="c-btn c-btn--primary" data-resume data-autofocus>${icons.play}<span ${tx('game.pause.resume')}</span></button>
    ${soundBtn('c-btn c-btn--ghost')}
    ${episode.talking ? `<button type="button" class="c-btn c-btn--ghost" data-voice-toggle aria-pressed="${voice.on ? 'true' : 'false'}">${icons.talk}<span ${tx('game.ui.voice')}</span></button>
    <button type="button" class="c-btn c-btn--ghost" data-auto-toggle aria-pressed="${store.data.auto ? 'true' : 'false'}">${icons.play}<span ${tx('game.ui.auto')}</span></button>` : ''}
    <button type="button" class="c-btn c-btn--ghost" data-restart>${icons.replay}<span ${tx('game.pause.restart')}</span></button>
    <button type="button" class="c-btn c-btn--ghost" data-quit>${icons.back}<span ${tx('game.ui.episodes')}</span></button>
    <a class="c-btn c-btn--text" href="index.html" data-exit>${icons.close}<span ${tx('game.pause.site')}</span></a>
  </div>
  <dl class="gm-pause__keys">
    <div><dt ${tx('game.pause.kWalk')}</dt><dd ${tx('game.pause.vWalk')}</dd></div>
    <div><dt ${tx('game.pause.kAct')}</dt><dd ${tx('game.pause.vAct')}</dd></div>
    <div><dt ${tx('game.pause.kChoose')}</dt><dd ${tx('game.pause.vChoose')}</dd></div>
    <div><dt ${tx('game.pause.kHurry')}</dt><dd ${tx('game.pause.vHurry')}</dd></div>
  </dl>
  <p class="gm-pause__note" ${tx('game.pause.note')}</p>
</div>`;
    root.appendChild(pauseEl);
    pauseEl.querySelector('[data-resume]').addEventListener('click', () => closePause());
    pauseEl.querySelector('[data-sound-toggle]').addEventListener('click', toggleSound);
    const vt = pauseEl.querySelector('[data-voice-toggle]'); if (vt) vt.addEventListener('click', toggleVoice);
    const at = pauseEl.querySelector('[data-auto-toggle]'); if (at) at.addEventListener('click', toggleAuto);
    pauseEl.querySelector('[data-restart]').addEventListener('click', () => { const prog = store.ep(episode.id); prog.cur = { part: partId, log: [] }; store.write(); startPart(episode, partId, []); });
    pauseEl.querySelector('[data-quit]').addEventListener('click', () => showSelect());
    pauseEl.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') { e.preventDefault(); e.stopPropagation(); closePause(); return; }
      if (e.key !== 'Tab') return;
      const f = Array.from(pauseEl.querySelectorAll('button, a[href]'));
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
    focusFirst(pauseEl);
  }
  function closePause(resume = true) {
    if (!pauseEl) return;
    pauseEl.remove(); pauseEl = null;
    if (resume && current) {
      current.ctrl.pause(false);
      const s = root.querySelector('.gm-playscreen');
      const c = root.querySelector('.gm-choice');
      (c || s).focus({ preventScroll: true });
    }
  }

  /* ---------------------------------------------------------------- end card */
  function showEnd(ep, partId, result) {
    stopPart();
    const prog = store.ep(ep.id);
    const order = Object.keys(ep.parts);
    const last = partId === order[order.length - 1];
    const list = (ep.moments || []).filter((m) => last || m.part === partId);
    const foundNow = new Set(result.found || []);
    const cards = list.map((m) => {
      const have = !!store.data.moments[`${ep.id}.${m.id}`];
      return `<li class="gm-moment${have ? ' is-found' : ''}${foundNow.has(m.id) ? ' is-new' : ''}">
  <span class="gm-moment__art" aria-hidden="true">${have ? artHTML(m.icon) : icons.question}</span>
  <span class="gm-moment__title"${have ? ` ${tx(m.title)}` : ` ${tx('game.end.hidden')}`}</span>
  ${have ? `<span class="gm-moment__text" ${tx(m.text)}</span>` : ''}
</li>`;
    }).join('');
    const seen = store.data.seen || {};
    const choiceIds = [];
    order.forEach((p) => {
      const walkSteps = (steps) => (steps || []).forEach((s) => {
        if (s.do === 'choice') { choiceIds.push({ id: s.id, n: s.options.length }); s.options.forEach((o) => walkSteps(o.steps)); }
        if (s.do === 'pick5') { choiceIds.push({ id: s.id, n: s.options.length }); s.options.forEach((o) => walkSteps(o.steps)); }
        if (s.do === 'reacts') (s.cards || []).forEach((c, i) => { choiceIds.push({ id: `${s.id}_${i + 1}`, n: c.options.length }); c.options.forEach((o) => walkSteps(o.steps)); });
        if (s.do === 'court') (s.comments || []).forEach((c, i) => { choiceIds.push({ id: `${s.id}_${i + 1}`, n: c.options.length }); c.options.forEach((o) => walkSteps(o.steps)); });
        if (s.do === 'outfit') (s.slots || []).filter((sl) => sl.options).forEach((sl) => { choiceIds.push({ id: `${s.id}_${sl.id}`, n: sl.options.length }); sl.options.forEach((o) => walkSteps(o.steps)); });
        if (s.steps) walkSteps(s.steps);
        if (s.then) walkSteps(s.then);
        if (s.else) walkSteps(s.else);
      });
      if (last || p === partId) ep.parts[p].beats.forEach((b) => walkSteps(b.steps));
    });
    const tried = choiceIds.reduce((a, c) => a + Math.min(c.n, (seen[`${ep.id}.${c.id}`] || []).length), 0);
    const totalWays = choiceIds.reduce((a, c) => a + c.n, 0);
    const products = last ? Array.from(new Set([...(ep.products || []), ...(result.featured || [])])).slice(0, 8).map((id) => getById(id)).filter(Boolean) : [];
    const strip = products.length ? `<section class="gm-from" aria-labelledby="gm-from-h">
  <h3 class="gm-from__h" id="gm-from-h" ${tx('game.end.from')}</h3>
  <ul class="gm-from__list">${products.map((p, i) => `<li><a class="gm-from__item" href="product.html?id=${encodeURIComponent(p.id)}"><span class="gm-from__art" aria-hidden="true">${artFor(p, `gm${i}`)}</span><span class="gm-from__name" translate="no">${esc(p.name)}</span></a></li>`).join('')}</ul>
  <p class="gm-from__more"><a class="c-btn c-btn--text" href="shop.html" ${tx('game.end.shop')}</a></p>
</section>` : '';
    const next = result.next;
    const n = screen('gm-end', `
<div class="gm-end__inner">
  <header class="gm-end__head">
    <p class="c-eyebrow"><span ${tx('game.ui.episodeLabel')}</span> ${ep.n} · <span ${tx(last ? 'game.end.episodeDone' : PART_LABEL[partId])}</span></p>
    <h2 class="gm-end__title" ${tx(last ? ep.title : ep.parts[partId].title)}</h2>
    ${(last ? ep.endStamp : ep.parts[partId].endStamp) ? `<p class="gm-end__stamp" aria-hidden="true" ${tx(last ? ep.endStamp : ep.parts[partId].endStamp)}</p>` : ''}
    <p class="gm-end__stats"><span>${t('game.end.found', { n: foundNow.size })}</span> <span aria-hidden="true">·</span> <span>${t('game.ui.momentsCount', { n: momentsOf(ep), total: ep.moments.length })}</span> <span aria-hidden="true">·</span> <span>${t('game.end.ways', { n: tried, total: totalWays })}</span></p>
  </header>
  <div class="gm-end__btns">
    ${next ? `<button type="button" class="c-btn c-btn--primary c-btn--lg" data-next data-autofocus>${icons.play}<span ${tx('game.end.next')}</span><span class="gm-ep__cont" ${tx(PART_LABEL[next])}</span></button>` : ''}
    <button type="button" class="c-btn ${next ? 'c-btn--ghost' : 'c-btn--primary c-btn--lg'}" data-replay ${next ? '' : 'data-autofocus'}>${icons.replay}<span ${tx(last ? 'game.end.replayEp' : 'game.end.replay')}</span></button>
    <button type="button" class="c-btn c-btn--ghost" data-eps>${icons.back}<span ${tx('game.ui.episodes')}</span></button>
  </div>
  <ul class="gm-moments">${cards}</ul>
  <p class="gm-end__hint" ${tx('game.end.replayHint')}</p>
  ${strip}
</div>`);
    const nb = n.querySelector('[data-next]');
    if (nb) nb.addEventListener('click', () => startEpisodePart(ep, next, false));
    n.querySelector('[data-replay]').addEventListener('click', () => startEpisodePart(ep, last ? order[0] : partId, false));
    n.querySelector('[data-eps]').addEventListener('click', showSelect);
    if (prog.cur) { prog.cur = null; store.write(); }
    root.scrollIntoView({ block: 'start', behavior: 'instant' });
    focusFirst(n);
  }

  /* ---------------------------------------------------------------- boot: resume where the player was */
  (async () => {
    // resume the episode the player was in (most recent first)
    const live = allEpisodes().filter((e) => e.load && store.data.eps[e.id] && store.data.eps[e.id].cur && store.data.eps[e.id].cur.part);
    live.sort((a, b) => (store.data.eps[b.id].cur.at || 0) - (store.data.eps[a.id].cur.at || 0));
    for (const meta of live) {
      try {
        const ep = await loadEp(meta.id);
        const cur = store.ep(ep.id).cur;
        if (ep.parts[cur.part]) { await usePack(ep.base); showTitle(ep, cur.part, cur.log || []); return; }
      } catch (err) { console.warn('[game]', err); }
    }
    showSelect();
  })();

  window.addEventListener('pagehide', () => { if (current) audio.suspend(); voice.cancel(); });
  // language change: reload pack strings in the new language, then re-translate the game's own nodes
  document.addEventListener('tcd:lang', async () => { await reloadForLang(); applyGame(root); });
}
