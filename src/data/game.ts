import type { BaseItem, ItemId, ProductItem, ReactionRecipe, Tier, TierId } from '../types';

export const BASE_ITEMS: BaseItem[] = [
  'water','salt','potion','hat','paper','hf','hydrogen','oxygen','crystal','boiler','hot-water',
  'carbon','iron','copper','indicator','catalyst','magnesium','nitrogen','sulfur','calcium','zinc',
];

const stable = (reactants: readonly [ItemId, ItemId], product: ProductItem, explanationKey: string, tiers: TierId[] = ['easy']): ReactionRecipe => ({ reactants, product, tiers, explanationKey, animation: 'bubble', sound: 'reaction', stability: 'stable' });
const unstable = (reactants: readonly [ItemId, ItemId], product: ProductItem, tiers: TierId[] = ['easy']): ReactionRecipe => ({ reactants, product, tiers, explanationKey: 'wrong', animation: 'spark', sound: 'reaction', stability: 'unstable' });

export const RECIPES: ReactionRecipe[] = [
  stable(['water','salt'],'product-salt','reactionSalt',['easy','standard']),
  stable(['product-salt','hot-water'],'product-crystal','reactionRecrystal',['standard']),
  stable(['product-crystal','water'],'product-salt','reactionDissolve',['standard']),
  stable(['hydrogen','oxygen'],'product-water','reactionWater',['medium']),
  stable(['product-water','boiler'],'product-vapor','reactionSteam',['medium']),
  stable(['product-vapor','water'],'product-water','reactionCondense',['medium']),
  stable(['paper','potion'],'product-slime','reactionSlime',['difficult']),
  stable(['product-slime','potion'],'product-slime','reactionSlime',['difficult']),
  stable(['iron','oxygen'],'product-rust','reactionRust',['hard']),
  stable(['product-rust','water'],'product-rust','reactionRust',['hard']),
  stable(['carbon','oxygen'],'product-carbon-dioxide','reactionCarbonDioxide',['extreme']),
  stable(['product-carbon-dioxide','catalyst'],'product-carbon-dioxide','reactionCarbonDioxide',['extreme']),
  stable(['copper','oxygen'],'product-copper-oxide','reactionCopperOxide',['insane']),
  stable(['product-copper-oxide','catalyst'],'product-copper-oxide','reactionCopperOxide',['insane']),
  stable(['crystal','hot-water'],'product-crystal','reactionCrystal',['difficult']),
  stable(['boiler','water'],'product-vapor','reactionSteam',['easy','medium']),
  stable(['indicator','product-salt'],'product-indicator','reactionIndicator',['standard']),
  stable(['product-indicator','water'],'product-indicator','reactionIndicator',['standard']),
  stable(['magnesium','oxygen'],'product-crystal','reactionMagnesium',['difficult']),
  stable(['nitrogen','hydrogen'],'product-ammonia','reactionAmmonia',['hard']),
  stable(['sulfur','oxygen'],'product-sulfur-dioxide','reactionSulfurDioxide',['extreme']),
  stable(['calcium','product-carbon-dioxide'],'product-calcium-carbonate','reactionCalciumCarbonate',['extreme']),
  stable(['zinc','oxygen'],'product-zinc-oxide','reactionZincOxide',['insane']),
  stable(['product-water','salt'],'product-salt','reactionSalt',['standard']),
  stable(['product-slime','product-water'],'product-slime','reactionSlime',['difficult']),

  unstable(['hf','water'],'product-vapor'),
  unstable(['hf','salt'],'product-vapor'),
  unstable(['hf','potion'],'product-slime'),
  unstable(['hf','paper'],'product-vapor'),
  unstable(['hf','hydrogen'],'product-vapor'),
  unstable(['hf','oxygen'],'product-vapor'),
  unstable(['hf','boiler'],'product-vapor'),
  unstable(['hf','hot-water'],'product-vapor'),
  unstable(['hf','carbon'],'product-carbon-dioxide'),
  unstable(['hf','iron'],'product-rust'),
  unstable(['hf','copper'],'product-copper-oxide'),
  unstable(['hf','indicator'],'product-indicator'),
  unstable(['hf','catalyst'],'product-vapor'),
  unstable(['hf','magnesium'],'product-crystal'),
  unstable(['hf','nitrogen'],'product-ammonia'),
  unstable(['hf','sulfur'],'product-sulfur-dioxide'),
  unstable(['hf','calcium'],'product-calcium-carbonate'),
  unstable(['hf','zinc'],'product-zinc-oxide'),
  unstable(['product-water','hf'],'product-vapor'),
  unstable(['product-salt','hf'],'product-vapor'),
  unstable(['product-slime','boiler'],'product-vapor'),
  unstable(['product-rust','hf'],'product-rust'),
  unstable(['product-carbon-dioxide','hf'],'product-vapor'),
  unstable(['product-copper-oxide','hf'],'product-copper-oxide'),
  unstable(['product-indicator','hf'],'product-indicator'),
];

export const TIERS: Tier[] = [
  { id:'easy', minimum:0, icon:'tier-easy', target:'product-salt', goalNameKey:'goalSalt', requiredMerges:1 },
  { id:'standard', minimum:100, icon:'tier-standard', target:'product-crystal', goalNameKey:'goalCrystal', requiredMerges:2 },
  { id:'medium', minimum:200, icon:'tier-medium', target:'product-water', goalNameKey:'goalWater', requiredMerges:3 },
  { id:'difficult', minimum:300, icon:'tier-difficult', target:'product-slime', goalNameKey:'goalPolymer', requiredMerges:4 },
  { id:'hard', minimum:400, icon:'tier-hard', target:'product-rust', goalNameKey:'goalRust', requiredMerges:5 },
  { id:'extreme', minimum:500, icon:'tier-extreme', target:'product-carbon-dioxide', goalNameKey:'goalCarbonDioxide', requiredMerges:6 },
  { id:'insane', minimum:600, icon:'tier-insane', target:'product-copper-oxide', goalNameKey:'goalCopperOxide', requiredMerges:7 },
];

export function findReaction(a: ItemId, b: ItemId) { return RECIPES.find(({ reactants }) => reactants.includes(a) && reactants.includes(b) && a !== b); }

export function nextStableReactant(product: ItemId, cycle: number): BaseItem {
  const candidates = RECIPES.filter(recipe => recipe.stability === 'stable' && recipe.reactants.includes(product));
  const continuing = candidates.filter(recipe => recipe.product === product);
  const options = (continuing.length ? continuing : candidates).flatMap(recipe => {
    const other = recipe.reactants.find(item => item !== product);
    return other && BASE_ITEMS.includes(other as BaseItem) ? [other as BaseItem] : [];
  });
  return options.length ? options[(cycle - 1) % options.length] : seededBoard(1337 + cycle, 1)[0];
}

export const levelSeed = (tierMinimum: number) => 1337 + tierMinimum * 17;
export const nextLevelIndex = (current: number) => current >= TIERS.length - 1 ? 0 : current + 1;
export const isGoalComplete = (tier: Tier, mergeCount: number, product: ProductItem) => mergeCount >= tier.requiredMerges && product === tier.target;
export function tierForRating(rating: number) { for (let i=TIERS.length-1;i>=0;i-=1) if(rating>=TIERS[i].minimum) return TIERS[i]; return TIERS[0]; }

export function seededBoard(seed: number, count=25): BaseItem[] {
  let state=seed>>>0; const random=()=>((state=(state*1664525+1013904223)>>>0)/4294967296);
  return Array.from({length:count},()=>BASE_ITEMS[Math.floor(random()*BASE_ITEMS.length)]);
}

const GOAL_REACTANTS: Record<TierId, readonly [BaseItem, BaseItem]> = {
  easy:['water','salt'], standard:['water','salt'], medium:['hydrogen','oxygen'], difficult:['paper','potion'], hard:['iron','oxygen'], extreme:['carbon','oxygen'], insane:['copper','oxygen'],
};

export function boardForTier(tier: Tier): ItemId[] {
  const oxygenPartners: BaseItem[] = ['hydrogen','iron','carbon','copper','magnesium','sulfur','zinc'];
  const tierOffset = TIERS.indexOf(tier);
  const board: ItemId[] = Array.from({length:25},(_,index) => {
    const row=Math.floor(index/5); const column=index%5;
    return (row+column)%2===0 ? 'oxygen' : oxygenPartners[(index+tierOffset*2)%oxygenPartners.length];
  });
  [board[0],board[1]]=GOAL_REACTANTS[tier.id];
  // Keep one clearly reachable unstable catalyst in every fixed level layout.
  // Its four neighbours are tier-varied oxygen partners, so the danger pairing
  // stays predictable without taking away the board's many stable matches.
  board[12]='hf';
  return board;
}
