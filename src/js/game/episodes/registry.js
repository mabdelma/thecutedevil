// The Cute Devil game: episode registry. Nothing to edit here when an episode is added:
//   - a series is a folder with series.json (its 12-episode catalogue: n, id, title, place keys)
//   - an episode pack is a folder <series>/<id>/ with index.js (+ scenes.js, strings/<lang>.json)
// A catalogue entry whose pack folder exists is playable; the others show as "coming soon".
// Packs and their strings load lazily, per episode and per language.
const SERIES = import.meta.glob('./*/series.json', { eager: true, import: 'default' });
const PACKS = import.meta.glob('./*/*/index.js');

export const series = Object.values(SERIES).sort((a, b) => (a.order || 0) - (b.order || 0)).map((s) => ({
  ...s,
  episodes: s.episodes.map((e) => {
    const path = `./${s.id}/${e.id}/index.js`;
    return { ...e, series: s.id, talking: !!s.talking, base: `${s.id}/${e.id}`, load: PACKS[path] ? async () => (await PACKS[path]()).default : null };
  }),
}));

/** Packs present on disk but missing from a catalogue still play (listed after the catalogue). */
Object.keys(PACKS).forEach((path) => {
  const [, sid, id] = path.split('/');
  const s = series.find((x) => x.id === sid);
  if (s && !s.episodes.some((e) => e.id === id)) {
    s.episodes.push({ n: s.episodes.length + 1, id, title: `game.${sid}.${id}.title`, place: '', series: sid, talking: !!s.talking, base: `${sid}/${id}`, load: async () => (await PACKS[path]()).default });
  }
});

export const allEpisodes = () => series.flatMap((s) => s.episodes);
export const findEpisode = (id) => allEpisodes().find((e) => e.id === id) || null;
