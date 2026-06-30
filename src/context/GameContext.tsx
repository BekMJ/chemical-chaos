import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translate, type TranslationKey } from '../i18n';
import { loadGame, saveGame } from '../lib/storage';
import type { Brightness, GameSettings, Language, PlayerProfile, ProductItem, Route, Volume } from '../types';

interface GameContextValue {
  route: Route; navigate: (route: Route) => void; profile: PlayerProfile; settings: GameSettings;
  t: (key: TranslationKey) => string; setName: (name: string) => void; setLanguage: (value: Language) => void;
  setVolume: (value: Volume) => void; setBrightness: (value: Brightness) => void; recordWin: (product: ProductItem) => void; recordLoss: () => void;
  restartCampaign: () => void;
  creatorPhotos: [string | null, string | null]; setCreatorPhoto: (index: 0 | 1, value: string | null) => void;
}
const GameContext = createContext<GameContextValue | null>(null);
const readRoute = (): Route => ['md1','md2','info','library'].includes(location.hash.slice(2)) ? location.hash.slice(2) as Route : 'start';

export function GameProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState(loadGame); const [route, setRoute] = useState(readRoute);
  useEffect(() => { const handler = () => setRoute(readRoute()); addEventListener('hashchange', handler); return () => removeEventListener('hashchange', handler); }, []);
  useEffect(() => saveGame(saved), [saved]);
  const navigate = useCallback((next: Route) => { location.hash = next === 'start' ? '#/' : `#/${next}`; setRoute(next); }, []);
  const updateSettings = useCallback((patch: Partial<GameSettings>) => setSaved(value => ({ ...value, settings: { ...value.settings, ...patch } })), []);
  const value = useMemo<GameContextValue>(() => ({
    route, navigate, profile: saved.profile, settings: saved.settings, creatorPhotos: saved.creatorPhotos, t: key => translate(saved.settings.language, key),
    setName: name => setSaved(value => ({ ...value, profile: { ...value.profile, name: name.slice(0, 20) } })),
    setLanguage: value => updateSettings({ language: value }), setVolume: value => updateSettings({ volume: value }), setBrightness: value => updateSettings({ brightness: value }),
    recordWin: product => setSaved(value => ({ ...value, profile: { ...value.profile, wins: value.profile.wins + 1, rating: value.profile.rating + 100, discoveries: value.profile.discoveries.includes(product) ? value.profile.discoveries : [...value.profile.discoveries, product] } })),
    recordLoss: () => setSaved(value => ({ ...value, profile: { ...value.profile, losses: value.profile.losses + 1, rating: Math.max(0, value.profile.rating - 15) } })),
    restartCampaign: () => setSaved(value => ({ ...value, profile: { ...value.profile, rating: 0 } })),
    setCreatorPhoto: (index, photo) => setSaved(value => { const creatorPhotos: [string | null, string | null] = [...value.creatorPhotos]; creatorPhotos[index] = photo; return { ...value, creatorPhotos }; }),
  }), [navigate, route, saved, updateSettings]);
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}
export function useGame() { const value = useContext(GameContext); if (!value) throw new Error('GameProvider missing'); return value; }
