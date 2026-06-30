import type { SavedGame } from '../types';

export const DEFAULT_GAME: SavedGame = {
  version: 1,
  profile: { name: '', rating: 0, wins: 0, losses: 0, discoveries: [] },
  settings: { language: 'en', volume: 'moderate', brightness: 'normal' },
  creatorPhotos: [null, null],
};
const KEY = 'chemical-chaos:v1';

export function loadGame(): SavedGame {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<SavedGame> | null;
    if (!value || value.version !== 1) return DEFAULT_GAME;
    return {
      version: 1,
      profile: { ...DEFAULT_GAME.profile, ...value.profile, rating: Math.max(0, Number(value.profile?.rating) || 0) },
      settings: { ...DEFAULT_GAME.settings, ...value.settings },
      creatorPhotos: Array.isArray(value.creatorPhotos) ? [value.creatorPhotos[0] ?? null, value.creatorPhotos[1] ?? null] : [null, null],
    };
  } catch { return DEFAULT_GAME; }
}
export function saveGame(game: SavedGame) { localStorage.setItem(KEY, JSON.stringify(game)); }
