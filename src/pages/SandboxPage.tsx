import { useMemo, useRef, useState } from 'react';
import { ClearButton, ExitButton } from '../components/Controls';
import { Sprite } from '../components/Sprite';
import { useGame } from '../context/GameContext';
import { BASE_ITEMS, findReaction } from '../data/game';
import { playTone } from '../lib/audio';
import type { ItemId } from '../types';

interface Piece { id: number; item: ItemId; x: number; y: number }
interface DragState { id: number; offsetX: number; offsetY: number; originX: number; originY: number }
const makePieces = (): Piece[] => BASE_ITEMS.map((item,index)=>({id:index,item,x:10+(index%5)*20,y:10+Math.floor(index/5)*20}));

export function SandboxPage() {
  const { navigate, settings, t } = useGame();
  const [pieces,setPieces] = useState(makePieces); const [wrong,setWrong]=useState(false); const [message,setMessage]=useState('');
  const canvas=useRef<HTMLElement>(null); const drag=useRef<DragState|null>(null); const keyboardOrigins=useRef(new Map<number,{x:number;y:number}>()); const wrongTimer=useRef<number|null>(null);
  const byId=useMemo(()=>new Map(pieces.map(piece=>[piece.id,piece])),[pieces]);
  const drop=(id:number)=>{const moving=byId.get(id);if(!moving)return;const target=pieces.find(piece=>piece.id!==id&&Math.hypot(piece.x-moving.x,piece.y-moving.y)<10);if(!target)return;
    const found=findReaction(moving.item,target.item);if(!found||found.stability==='unstable'){const pointerOrigin=drag.current;const keyboardOrigin=keyboardOrigins.current.get(id);const origin=pointerOrigin?{x:pointerOrigin.originX,y:pointerOrigin.originY}:keyboardOrigin;if(origin)setPieces(value=>value.map(piece=>piece.id===id?{...piece,x:origin.x,y:origin.y}:piece));keyboardOrigins.current.delete(id);setWrong(true);playTone('wrong',settings.volume);if(wrongTimer.current)clearTimeout(wrongTimer.current);wrongTimer.current=window.setTimeout(()=>setWrong(false),2000);return;}
    keyboardOrigins.current.delete(id);setPieces(value=>value.filter(piece=>piece.id!==id&&piece.id!==target.id).concat({...target,item:found.product}));setMessage(t(found.explanationKey as never));playTone('reaction',settings.volume);};
  const move=(event:React.PointerEvent)=>{if(!drag.current||!canvas.current)return;const rect=canvas.current.getBoundingClientRect();const x=Math.max(4,Math.min(96,((event.clientX-rect.left-drag.current.offsetX)/rect.width)*100));const y=Math.max(4,Math.min(96,((event.clientY-rect.top-drag.current.offsetY)/rect.height)*100));setPieces(value=>value.map(piece=>piece.id===drag.current?.id?{...piece,x,y}:piece));};
  return <main className="screen sandbox-screen"><header className="game-bar"><ExitButton onClick={()=>navigate('start')} label={t('back')} /><ClearButton green onClick={()=>{setPieces(makePieces());setMessage('');setWrong(false);}}>{t('clear')}</ClearButton></header><p className="mode-help">{t('sandboxHelp')}</p>
    <section ref={canvas} className="sandbox" onPointerMove={move} onPointerUp={()=>{if(drag.current)drop(drag.current.id);drag.current=null;}} onPointerCancel={()=>{const origin=drag.current;if(origin)setPieces(value=>value.map(piece=>piece.id===origin.id?{...piece,x:origin.originX,y:origin.originY}:piece));drag.current=null;}}>
      {pieces.map(piece=><button key={piece.id} className="sandbox-piece" style={{left:`${piece.x}%`,top:`${piece.y}%`}} onPointerDown={event=>{const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.setPointerCapture(event.pointerId);drag.current={id:piece.id,offsetX:event.clientX-(rect.left+rect.width/2),offsetY:event.clientY-(rect.top+rect.height/2),originX:piece.x,originY:piece.y};}} onKeyDown={event=>{const delta:Record<string,[number,number]>={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]};if(delta[event.key]){event.preventDefault();if(!keyboardOrigins.current.has(piece.id))keyboardOrigins.current.set(piece.id,{x:piece.x,y:piece.y});const[x,y]=delta[event.key];setPieces(value=>value.map(item=>item.id===piece.id?{...item,x:Math.max(4,Math.min(96,item.x+x)),y:Math.max(4,Math.min(96,item.y+y))}:item));}if(event.key==='Enter')drop(piece.id);}}><Sprite name={piece.item} label={piece.item}/></button>)}
    </section><div className="reaction-message">{message}</div>{wrong?<div className="wrong-x" role="alert">×</div>:null}</main>;
}
