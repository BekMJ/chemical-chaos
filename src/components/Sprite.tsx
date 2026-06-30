import type { CSSProperties } from 'react';
const BASE_URL = import.meta.env.BASE_URL;
export function Sprite({ name, label, className = '', style }: { name: string; label?: string; className?: string; style?: CSSProperties }) {
  return <img className={`sprite ${className}`} src={`${BASE_URL}assets/sprites/${name}.png`} alt={label ?? ''} draggable={false} style={style} />
}
