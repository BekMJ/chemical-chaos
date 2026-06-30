import type { ReactNode } from 'react';
export function ExitButton({ onClick, label }: { onClick: () => void; label: string }) { return <button className="exit-button" onClick={onClick} aria-label={label}>×</button>; }
export function ClearButton({ onClick, children, green = false }: { onClick: () => void; children: ReactNode; green?: boolean }) { return <button className={`clear-button ${green ? 'green' : ''}`} onClick={onClick}>{children}</button>; }
export function PlayButton({ label, onClick }: { label: string; onClick: () => void }) { return <button className="play-group" onClick={onClick}><span>{label}</span><span className="play-circle"><i /></span></button>; }
