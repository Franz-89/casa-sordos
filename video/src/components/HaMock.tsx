import React from 'react';
import {C, FONT} from '../tokens';

// Generic UI mockups with Spanish labels. They do not imitate any real logo.
export const Win: React.FC<{width: number; height: number; title?: string; children?: React.ReactNode; style?: React.CSSProperties; sidebar?: React.ReactNode}> = ({
  width, height, title, children, style, sidebar,
}) => (
  <div style={{width, height, borderRadius: 24, background: '#fff', boxShadow: '0 20px 60px rgba(31,48,56,0.18)', border: `2px solid ${C.line}`, overflow: 'hidden', display: 'flex', flexDirection: 'column', fontFamily: FONT, ...style}}>
    <div style={{height: 76, background: C.accent, color: '#fff', display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', flexShrink: 0}}>
      <svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" /></svg>
      <div style={{fontSize: 36, fontWeight: 600}}>{title}</div>
    </div>
    <div style={{flex: 1, display: 'flex', minHeight: 0}}>
      {sidebar}
      <div style={{flex: 1, background: C.bg, padding: 36, position: 'relative'}}>{children}</div>
    </div>
  </div>
);

export const Sidebar: React.FC<{items: string[]; active: string}> = ({items, active}) => (
  <div style={{width: 280, background: '#fff', borderRight: `2px solid ${C.line}`, padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: 8, flexShrink: 0}}>
    {items.map((it) => (
      <div key={it} style={{display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 14, fontSize: 34, fontWeight: 600, background: it === active ? '#d9eef0' : 'transparent', color: it === active ? C.accent : C.muted}}>
        <div style={{width: 22, height: 22, borderRadius: 6, background: it === active ? C.accent : C.line}} />
        {it}
      </div>
    ))}
  </div>
);

export const Btn: React.FC<{label: string; pressed?: number; ghost?: boolean; style?: React.CSSProperties; size?: number}> = ({label, pressed = 0, ghost, style, size = 34}) => (
  <div style={{display: 'inline-block', padding: '16px 36px', borderRadius: 14, fontSize: size, fontWeight: 700, fontFamily: FONT, background: ghost ? 'transparent' : C.accent, color: ghost ? C.accent : '#fff', border: ghost ? `3px solid ${C.accent}` : 'none', transform: `scale(${1 - pressed * 0.06})`, boxShadow: pressed ? `0 0 0 ${pressed * 10}px rgba(13,116,128,0.25)` : 'none', ...style}}>{label}</div>
);

export const Field: React.FC<{label: string; value: string; caret?: boolean; width?: number; active?: boolean; size?: number}> = ({label, value, caret, width = 700, active, size = 38}) => (
  <div style={{width, fontFamily: FONT}}>
    <div style={{fontSize: 32, fontWeight: 600, color: C.muted, marginBottom: 8}}>{label}</div>
    <div style={{height: 76, borderRadius: 14, background: '#fff', border: `3px solid ${active ? C.accent : C.line}`, display: 'flex', alignItems: 'center', padding: '0 24px', fontSize: size, fontWeight: 500, color: C.ink}}>
      {value}
      {caret ? <span style={{display: 'inline-block', width: 3, height: 44, background: C.accent, marginLeft: 3}} /> : null}
    </div>
  </div>
);

export const Card: React.FC<{children?: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => (
  <div style={{background: '#fff', borderRadius: 20, border: `2px solid ${C.line}`, padding: 28, fontFamily: FONT, ...style}}>{children}</div>
);

/** Mouse pointer */
export const Cursor: React.FC<{x: number; y: number; click?: number}> = ({x, y, click = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, pointerEvents: 'none', zIndex: 20}}>
    {click > 0 && click < 1 ? <div style={{position: 'absolute', left: -30, top: -30, width: 60, height: 60, borderRadius: 30, border: `4px solid ${C.accent}`, opacity: 1 - click, transform: `scale(${0.5 + click})`}} /> : null}
    <svg width="54" height="54" viewBox="0 0 24 24" style={{filter: 'drop-shadow(0 3px 4px rgba(0,0,0,.3))'}}><path d="M4 2 L4 19 L8.5 15 L11.5 22 L14.5 20.8 L11.6 14 L17.5 14 Z" fill="#1f3038" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" /></svg>
  </div>
);

export const Spinner: React.FC<{t: number; size?: number}> = ({t, size = 90}) => (
  <svg width={size} height={size} viewBox="0 0 50 50" style={{transform: `rotate(${t * 240}deg)`}}>
    <circle cx="25" cy="25" r="20" fill="none" stroke={C.line} strokeWidth="5" />
    <path d="M25 5 a20 20 0 0 1 20 20" fill="none" stroke={C.accent} strokeWidth="5" strokeLinecap="round" />
  </svg>
);
