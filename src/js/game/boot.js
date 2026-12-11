// The Cute Devil game: page script of play.html. Waits for the site shell (app.js: language, theme,
// header), then lazy-loads the game itself (main.js and everything under engine/ and episodes/).
import { ready } from '../app.js';

const root = document.querySelector('[data-game]');
if (root) {
  ready
    .then(() => import('./main.js'))
    .then((m) => m.mount(root))
    .catch((err) => {
      console.warn('[game]', err);
      root.classList.add('gm-failed');
    });
}
