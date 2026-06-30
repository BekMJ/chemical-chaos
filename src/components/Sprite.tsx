import type { CSSProperties } from 'react';
export function Sprite({ name, label, className = '', style }: { name: string; label?: string; className?: string; style?: CSSProperties }) {
  return <img className={`sprite ${className}`} src={`/assets/sprites/${name}.png`} alt={label ?? ''} draggable={false} style={style} />;
}
