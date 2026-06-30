import { useRef } from 'react';
import { PlayButton } from '../components/Controls';
import { Sprite } from '../components/Sprite';
import { useGame } from '../context/GameContext';

export function StartPage() {
  const { navigate, profile, setName, t } = useGame(); const input = useRef<HTMLInputElement>(null); const lastTap = useRef(0);
  const activate = () => { const now = Date.now(); if (now - lastTap.current < 350) input.current?.focus(); lastTap.current = now; };
  return <main className="screen start-screen">
    <section className="brand-lockup"><h1><span>Chemical</span><span>Chaos</span></h1></section>
    <nav className="main-actions"><PlayButton label={t('game')} onClick={() => navigate('md1')} /><PlayButton label={t('experiments')} onClick={() => navigate('md2')} /></nav>
    <button className="library-button" onClick={() => navigate('library')}><span aria-hidden="true">⚗</span>{t('library')}</button>
    <button className="info-button" onClick={() => navigate('info')}><span className="info-dot">i</span><Sprite name="gear" /> <span>{t('info')}</span></button>
    <label className="profile-box" onPointerDown={activate} title={t('profileHint')}><span className="profile-avatar" />
      <input ref={input} value={profile.name} onChange={event => setName(event.target.value)} placeholder={t('profile')} maxLength={20} aria-label={t('profile')} />
    </label>
  </main>;
}
