// The Cute Devil game art: public entry (contract in /home/claude/tcd-committee/BRIEF.md + BRIEF-SEASON.md).
// Round 1: characters / props / scenes / ui. Round 2 adds the rest of the cast, wardrobe (outfits), props and scenes;
// everything is merged into the same four objects so GAME keeps one import.
import { characters as cast1, CHARACTER_SIZES } from './characters.js';
import { cast2 } from './cast2.js';
import { props as props1, PROP_SIZES as P1 } from './props.js';
import { props2, PROP2_SIZES } from './props2.js';
import { scenes as scenes1 } from './scenes.js';
import { scenes2 } from './scenes2.js';

export const characters = { ...cast1, ...cast2 };
export const props = { ...props1, ...props2 };
export const scenes = { ...scenes1, ...scenes2 };
export const PROP_SIZES = { ...P1, ...PROP2_SIZES };
export { CHARACTER_SIZES };
export { ui } from './ui.js';
export { outfits, OUTFIT_KEYS, OUTFIT_GROUPS } from './outfits.js';
