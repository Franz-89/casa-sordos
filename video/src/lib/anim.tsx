import React from 'react';
import {Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const useT = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return f / fps;
};
export const ap = (t: number, s: number, d = 0.6) =>
  interpolate(t, [s, s + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
export const lin = (t: number, s: number, d: number) =>
  interpolate(t, [s, s + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
/** Smooth light pulse between s and e. hz <= 1.5 so it never exceeds 2 flashes per second. */
export const flash = (t: number, s: number, e: number, hz = 1.5) => {
  if (t < s || t > e) return 0;
  const k = 0.5 - 0.5 * Math.cos(2 * Math.PI * hz * (t - s));
  return k * ap(t, s, 0.3) * (1 - ap(t, e - 0.3, 0.3));
};
export const typed = (text: string, t: number, s: number, cps = 9) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((t - s) * cps))));

/** Fade + slide in */
export const Appear: React.FC<{at: number; dur?: number; y?: number; x?: number; scale?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({
  at, dur = 0.6, y = 24, x = 0, scale = 1, style, children,
}) => {
  const t = useT();
  const p = ap(t, at, dur);
  return (
    <div style={{opacity: p, transform: `translate(${(1 - p) * x}px, ${(1 - p) * y}px) scale(${scale + (1 - scale) * p})`, ...style}}>
      {children}
    </div>
  );
};
