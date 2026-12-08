import React from 'react';
import {C, FONT} from '../tokens';

/** Absolutely positioned full-canvas SVG layer for lines */
export const Layer: React.FC<{children: React.ReactNode}> = ({children}) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>{children}</svg>
);
export const Line: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dash?: string; arrow?: boolean}> = ({
  x1, y1, x2, y2, p = 1, color = C.accent, w = 8, dash, arrow,
}) => {
  const ex = x1 + (x2 - x1) * p, ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  return (
    <g opacity={p > 0 ? 1 : 0}>
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      {arrow && p >= 1 ? <path d={`M${x2 - 26 * Math.cos(ang - 0.5)} ${y2 - 26 * Math.sin(ang - 0.5)} L${x2} ${y2} L${x2 - 26 * Math.cos(ang + 0.5)} ${y2 - 26 * Math.sin(ang + 0.5)}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /> : null}
    </g>
  );
};
export const Label: React.FC<{x: number; y: number; text: string; size?: number; color?: string; weight?: number; bg?: string; align?: 'center' | 'left'; opacity?: number}> = ({
  x, y, text, size = 40, color = C.ink, weight = 700, bg, align = 'center', opacity = 1,
}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: align === 'center' ? 'translate(-50%, -50%)' : 'translate(0,-50%)', fontFamily: FONT, fontSize: size, fontWeight: weight, color, background: bg, padding: bg ? '6px 18px' : 0, borderRadius: 12, whiteSpace: 'nowrap', opacity}}>{text}</div>
);
export const At: React.FC<{x: number; y: number; children: React.ReactNode; scale?: number; opacity?: number; style?: React.CSSProperties}> = ({x, y, children, scale = 1, opacity = 1, style}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${scale})`, opacity, ...style}}>{children}</div>
);
export const Zoom: React.FC<{s: number; ox?: number; oy?: number; children: React.ReactNode}> = ({s, ox = 960, oy = 490, children}) => (
  <div style={{position: 'absolute', inset: 0, transform: `scale(${s})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</div>
);
export const pointOn = (pts: [number, number][], p: number): [number, number] => {
  const seg = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let d = Math.max(0, Math.min(1, p)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const k = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
