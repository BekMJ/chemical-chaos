export type Route = 'start' | 'md1' | 'md2' | 'info' | 'library';
export type Language = 'en' | 'es' | 'zh' | 'fr' | 'de' | 'ko';
export type Volume = 'quiet' | 'moderate' | 'loud';
export type Brightness = 'faint' | 'normal' | 'bright';
export type TierId = 'easy' | 'standard' | 'medium' | 'difficult' | 'hard' | 'extreme' | 'insane';
export type BaseItem = 'water' | 'salt' | 'potion' | 'hat' | 'paper' | 'hf' | 'hydrogen' | 'oxygen' | 'crystal' | 'boiler' | 'hot-water' | 'carbon' | 'iron' | 'copper' | 'indicator' | 'catalyst' | 'magnesium' | 'nitrogen' | 'sulfur' | 'calcium' | 'zinc';
export type ProductItem = 'product-salt' | 'product-water' | 'product-vapor' | 'product-crystal' | 'product-slime' | 'product-rust' | 'product-copper-oxide' | 'product-carbon-dioxide' | 'product-indicator' | 'product-ammonia' | 'product-sulfur-dioxide' | 'product-calcium-carbonate' | 'product-zinc-oxide';
export type ItemId = BaseItem | ProductItem;

export interface ReactionRecipe {
  reactants: readonly [ItemId, ItemId];
  product: ProductItem;
  tiers: TierId[];
  explanationKey: string;
  animation: 'bubble' | 'spark' | 'swirl';
  sound: 'reaction';
  stability: 'stable' | 'unstable';
}

export interface Tier {
  id: TierId;
  minimum: number;
  icon: string;
  target: ProductItem;
  goalNameKey: string;
  requiredMerges: number;
}

export interface GameSettings { language: Language; volume: Volume; brightness: Brightness }
export interface PlayerProfile {
  name: string;
  rating: number;
  wins: number;
  losses: number;
  discoveries: ProductItem[];
}
export interface SavedGame { version: 1; profile: PlayerProfile; settings: GameSettings; creatorPhotos: [string | null, string | null] }
