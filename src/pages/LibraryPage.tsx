import { ExitButton } from '../components/Controls';
import { Sprite } from '../components/Sprite';
import { useGame } from '../context/GameContext';
import { BASE_ITEMS, findReaction, RECIPES } from '../data/game';
import type { ItemId, ReactionRecipe } from '../types';

const products = [...new Set(RECIPES.map(recipe => recipe.product))];
const allItems: ItemId[] = [...BASE_ITEMS,...products];
const noReactionPairs = allItems.flatMap((left,leftIndex)=>allItems.slice(leftIndex).flatMap(right=>findReaction(left,right) ? [] : [[left,right] as const]));

function ReactionRow({ recipe, showProduct }: { recipe: ReactionRecipe; showProduct: boolean }) {
  const [left,right] = recipe.reactants;
  return <li className={`reaction-card ${recipe.stability}`}>
    <div className="reaction-formula"><Sprite name={left} label={left} /><b>+</b><Sprite name={right} label={right} /><b>{showProduct ? '→' : '!'}</b>{showProduct ? <Sprite name={recipe.product} label={recipe.product} /> : <span className="danger-mark">×</span>}</div>
    <small>{left.replaceAll('-',' ')} + {right.replaceAll('-',' ')}</small>
  </li>;
}

function NoReactionRow({ pair }: { pair: readonly [ItemId,ItemId] }) { return <li className="reaction-card no-reaction"><div className="reaction-formula"><Sprite name={pair[0]} label={pair[0]} /><b>+</b><Sprite name={pair[1]} label={pair[1]} /><b>∅</b></div><small>{pair[0].replaceAll('-',' ')} + {pair[1].replaceAll('-',' ')}</small></li>; }

export function LibraryPage() {
  const { navigate, t } = useGame();
  const stable = RECIPES.filter(recipe => recipe.stability === 'stable');
  const unstable = RECIPES.filter(recipe => recipe.stability === 'unstable');
  return <main className="screen library-screen">
    <header className="library-header"><ExitButton onClick={() => navigate('start')} label={t('back')} /><h1>{t('library')}</h1></header>
    <div className="library-columns">
      <section><h2>{t('correctReactions')}</h2><p>{t('correctHint')}</p><ul>{stable.map((recipe,index)=><ReactionRow key={`stable-${index}`} recipe={recipe} showProduct />)}</ul></section>
      <section className="unstable-list"><h2>{t('incorrectReactions')}</h2><p>{t('incorrectHint')}</p><h3>{t('unstableCombinations')}</h3><ul>{unstable.map((recipe,index)=><ReactionRow key={`unstable-${index}`} recipe={recipe} showProduct={false} />)}</ul><h3>{t('noReactionCombinations')} ({noReactionPairs.length})</h3><ul>{noReactionPairs.map((pair,index)=><NoReactionRow key={`none-${index}`} pair={pair} />)}</ul></section>
    </div>
  </main>;
}
