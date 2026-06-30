import { useEffect, type CSSProperties } from 'react';
import { useGame } from './context/GameContext';
import { setBackgroundVolume, startBackgroundMusic } from './lib/audio';
import { GamePage } from './pages/GamePage';
import { InfoPage } from './pages/InfoPage';
import { LibraryPage } from './pages/LibraryPage';
import { SandboxPage } from './pages/SandboxPage';
import { StartPage } from './pages/StartPage';
const pages = { start: StartPage, md1: GamePage, md2: SandboxPage, info: InfoPage, library: LibraryPage };
const floatingItems = ['water','crystal','oxygen','potion','carbon','hot-water','indicator','copper'];
function FloatingScience() { const base = import.meta.env.BASE_URL; return <div className="floating-science" aria-hidden="true">{floatingItems.map((item,index)=><img key={item} src={`${base}assets/sprites/${item}.png`} alt="" style={{'--float-index':index} as CSSProperties} />)}</div>; }
export default function App() { const { route, settings } = useGame(); const Page = pages[route]; useEffect(()=>{const begin=()=>startBackgroundMusic(settings.volume);addEventListener('pointerdown',begin,{once:true});return()=>removeEventListener('pointerdown',begin)},[settings.volume]); useEffect(()=>setBackgroundVolume(settings.volume),[settings.volume]); return <div className={`app brightness-${settings.brightness} ${route === 'start' ? '' : 'secondary-page'}`}><FloatingScience /><Page /></div>; }
