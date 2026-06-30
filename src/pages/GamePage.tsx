import { useEffect, useMemo, useRef, useState } from 'react';
import { ClearButton, ExitButton } from '../components/Controls';
import { Sprite } from '../components/Sprite';
import { useGame } from '../context/GameContext';
import { boardForTier, findReaction, isGoalComplete, nextLevelIndex, nextStableReactant, tierForRating, TIERS } from '../data/game';
import { playTone } from '../lib/audio';

export function GamePage() {
  const { navigate, profile, recordLoss, recordWin, restartCampaign, settings, t } = useGame();
  const [levelIndex, setLevelIndex] = useState(() => TIERS.findIndex(tier => tier.id === tierForRating(profile.rating).id)); const [bonus, setBonus] = useState(0); const tier = TIERS[levelIndex]; const requiredMerges = tier.requiredMerges + bonus;
  const initial = useMemo(() => boardForTier(tier), [tier]); const [board, setBoard] = useState(initial); const refillCount = useRef(0); const [mergeCount, setMergeCount] = useState(0);
  const [locked, setLocked] = useState(false); const [failed, setFailed] = useState(false); const [levelAnnouncement, setLevelAnnouncement] = useState(''); const [reaction, setReaction] = useState<number | null>(null); const [message, setMessage] = useState(''); const start = useRef<{index:number;x:number;y:number} | null>(null); const redirectTimer = useRef<number | null>(null); const levelTimer = useRef<number | null>(null);
  useEffect(() => () => { if (redirectTimer.current) clearTimeout(redirectTimer.current); if (levelTimer.current) clearTimeout(levelTimer.current); }, []);
  const reset = () => { setBoard(initial); setMessage(''); setReaction(null); setMergeCount(0); setFailed(false); setLevelAnnouncement(''); refillCount.current = 0; };
  const attempt = (from: number, to: number) => {
    if (locked || from === to) return; const rowDelta = Math.abs(Math.floor(from / 5) - Math.floor(to / 5)); const colDelta = Math.abs(from % 5 - to % 5);
    if (rowDelta + colDelta !== 1) return;
    const found = findReaction(board[from], board[to]);
    if (!found) { setMessage(t('noReaction')); playTone('tap', settings.volume); return; }
    if (found.stability === 'unstable') { setLocked(true); setFailed(true); recordLoss(); playTone('wrong', settings.volume); redirectTimer.current = window.setTimeout(() => navigate('start'), 5000); return; }
    refillCount.current += 1; const nextCount = mergeCount + 1; const next = [...board]; next[to] = found.product; next[from] = nextStableReactant(found.product, refillCount.current); setBoard(next); setMergeCount(nextCount); setReaction(to); setMessage(t(found.explanationKey as never)); playTone('reaction', settings.volume);
    if (isGoalComplete({ ...tier, requiredMerges }, nextCount, found.product)) {
      const announcedLevel=nextLevelIndex(levelIndex)+1; setLocked(true); setFailed(false); setLevelAnnouncement(`${t('levelLabel')} ${announcedLevel}`); recordWin(found.product); setMessage(t('levelComplete'));
      levelTimer.current = window.setTimeout(() => {
        const finishedCampaign = levelIndex === TIERS.length - 1; const nextIndex = nextLevelIndex(levelIndex); const nextTier = TIERS[nextIndex];
        if (finishedCampaign) { setBonus(0); restartCampaign(); } setLevelIndex(nextIndex);
        setBoard(boardForTier(nextTier)); setMergeCount(0); refillCount.current = 0; setReaction(null); setMessage(''); setLevelAnnouncement(''); setLocked(false);
      }, 700);
    }
  };
  const pointerUp = (event: React.PointerEvent, index: number) => { if (!start.current) return; const dx = event.clientX - start.current.x; const dy = event.clientY - start.current.y; let target = index;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 18) target += Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : -1) : (dy > 0 ? 5 : -5);
    if (target >= 0 && target < 25) attempt(index, target); start.current = null; };
  return <main className="screen game-screen">
    <header className="game-bar"><ExitButton onClick={() => navigate('start')} label={t('back')} /><div className="goal"><span>{t('goal')}</span><Sprite name={tier.target} label={t(tier.goalNameKey as never)} /><strong>{t('make')} {t(tier.goalNameKey as never)}</strong><small>{t('steps')} {mergeCount}/{requiredMerges} / {profile.rating} pts</small></div><ClearButton onClick={reset}>{t('clear')}</ClearButton></header>
    <p className="mode-help">{t('gameHelp')}</p>
    <section className="game-grid" aria-label="5 by 5 chemical grid">{board.map((item, index) => <button key={index} className={`grid-tile ${reaction === index ? 'reacting' : ''}`} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); start.current = { index, x:event.clientX, y:event.clientY }; }} onPointerUp={event => pointerUp(event, index)} onKeyDown={event => { const offsets: Record<string,number> = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}; if (event.key in offsets) { event.preventDefault(); attempt(index,index+offsets[event.key]); } }}><Sprite name={item} label={item.replace('-', ' ')} /></button>)}</section>
    <div className="reaction-message" aria-live="polite">{message}</div>
    {failed ? <div className="goop-overlay" role="alert"><div className="drip-curtain">{Array.from({length:9},(_,index)=><i key={index} />)}</div><strong>{t('wrong')}</strong><span>5</span></div> : null}
    {levelAnnouncement ? <div className="level-overlay" role="status">{levelAnnouncement}</div> : null}
  </main>;
}
