import React from 'react';
import {C} from '../tokens';

// Simple, generic device shapes. No brand logos.
type P = {size?: number; glow?: string | null; style?: React.CSSProperties};
const S: React.FC<{size: number; style?: React.CSSProperties; vb?: string; children: React.ReactNode}> = ({size, style, vb = '0 0 100 100', children}) => (
  <svg width={size} height={size} viewBox={vb} style={{overflow: 'visible', ...style}}>{children}</svg>
);
const stroke = '#b9c4c9';

/** Brain: white box with a status LED */
export const Brain: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="12" y="24" width="76" height="56" rx="12" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <rect x="12" y="68" width="76" height="12" rx="6" fill="#e9eef0" />
    <circle cx="50" cy="48" r="7" fill={C.accent} />
    <circle cx="50" cy="48" r="12" fill="none" stroke={C.accent} strokeWidth="2" opacity="0.4" />
  </S>
);
/** Zigbee antenna: black bar with an antenna */
export const Antenna: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="30" y="44" width="40" height="42" rx="7" fill="#1b2328" />
    <rect x="40" y="86" width="20" height="6" rx="2" fill="#6b777d" />
    <rect x="47" y="8" width="6" height="38" rx="3" fill="#1b2328" />
    <circle cx="50" cy="8" r="4" fill="#1b2328" />
    <circle cx="50" cy="60" r="3.5" fill={C.verde} />
    <path d="M32 26 q-8 -12 0 -24 M68 26 q8 -12 0 -24" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
  </S>
);
export const Router: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="22" y="8" width="5" height="34" rx="2.5" fill="#34444c" transform="rotate(-12 24 42)" />
    <rect x="73" y="8" width="5" height="34" rx="2.5" fill="#34444c" transform="rotate(12 76 42)" />
    <rect x="8" y="46" width="84" height="34" rx="8" fill="#e8edf0" stroke={stroke} strokeWidth="2.5" />
    <circle cx="26" cy="63" r="3.5" fill={C.verde} /><circle cx="38" cy="63" r="3.5" fill={C.verde} /><circle cx="50" cy="63" r="3.5" fill="#9aa7ad" />
    <rect x="62" y="59" width="22" height="8" rx="3" fill="#c5ced3" />
  </S>
);
export const Bulb: React.FC<P & {color?: string; on?: boolean; rainbow?: boolean}> = ({size = 120, color = '#fff', on = false, rainbow = false, style}) => (
  <S size={size} style={style}>
    <defs>
      <linearGradient id="rgbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={C.rojo} /><stop offset="0.35" stopColor={C.amarillo} /><stop offset="0.65" stopColor={C.verde} /><stop offset="1" stopColor={C.azul} />
      </linearGradient>
    </defs>
    {on ? <circle cx="50" cy="38" r="40" fill={color} opacity="0.3" /> : null}
    <path d="M50 8 C28 8 18 24 18 38 C18 52 30 58 34 68 L66 68 C70 58 82 52 82 38 C82 24 72 8 50 8 Z" fill={rainbow ? 'url(#rgbg)' : color} stroke={stroke} strokeWidth="2.5" />
    <rect x="34" y="70" width="32" height="8" rx="3" fill="#aab5ba" />
    <rect x="37" y="80" width="26" height="8" rx="3" fill="#8f9ba1" />
    <rect x="43" y="89" width="14" height="5" rx="2.5" fill="#6f7c83" />
  </S>
);
export const Plug: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="14" y="14" width="72" height="72" rx="20" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <circle cx="50" cy="50" r="22" fill="#eef2f4" stroke={stroke} strokeWidth="2" />
    <circle cx="41" cy="50" r="3.5" fill="#6f7c83" /><circle cx="59" cy="50" r="3.5" fill="#6f7c83" />
  </S>
);
export const SensorDoor: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="10" y="30" width="48" height="36" rx="7" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <rect x="66" y="30" width="22" height="36" rx="7" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <circle cx="34" cy="48" r="4" fill={C.accent} />
  </S>
);
export const SensorButton: React.FC<P & {ledOn?: boolean; pressed?: boolean}> = ({size = 120, ledOn = false, pressed = false, style}) => (
  <S size={size} style={style}>
    <circle cx="50" cy="52" r="40" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <circle cx="50" cy="52" r={pressed ? 22 : 24} fill="#f1f4f5" stroke={stroke} strokeWidth="2" />
    <circle cx="50" cy="22" r="5" fill={ledOn ? C.verde : '#c9d1d5'} />
    {ledOn ? <circle cx="50" cy="22" r="12" fill={C.verde} opacity="0.3" /> : null}
  </S>
);
export const SensorWater: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="12" y="62" width="76" height="22" rx="11" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <path d="M50 10 C50 10 30 36 30 48 a20 20 0 0 0 40 0 C70 36 50 10 50 10 Z" fill={C.azul} />
    <rect x="34" y="84" width="6" height="8" rx="2" fill="#6f7c83" /><rect x="60" y="84" width="6" height="8" rx="2" fill="#6f7c83" />
  </S>
);
export const SensorMotion: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="14" y="14" width="72" height="72" rx="20" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <circle cx="50" cy="50" r="19" fill="#eef2f4" stroke={stroke} strokeWidth="2" />
    <path d="M38 52 q12 -18 24 0" fill="none" stroke={C.accent} strokeWidth="3" strokeLinecap="round" />
    <circle cx="50" cy="56" r="3.5" fill={C.accent} />
  </S>
);
export const SensorVibration: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <circle cx="50" cy="50" r="30" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <path d="M36 50 l7 -12 l7 24 l7 -24 l7 12" fill="none" stroke={C.accent} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 36 v28 M90 36 v28 M2 42 v16 M98 42 v16" stroke={C.muted} strokeWidth="3.5" strokeLinecap="round" />
  </S>
);
export const Phone: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="28" y="6" width="44" height="88" rx="10" fill="#1b2328" />
    <rect x="33" y="16" width="34" height="68" rx="4" fill="#e8f2f4" />
    <rect x="44" y="9" width="12" height="3" rx="1.5" fill="#4c5a61" />
  </S>
);
export const Usb: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <rect x="30" y="38" width="56" height="26" rx="6" fill="#34444c" />
    <rect x="8" y="42" width="24" height="18" rx="2" fill="#aab5ba" />
    <rect x="13" y="47" width="5" height="8" fill="#34444c" /><rect x="22" y="47" width="5" height="8" fill="#34444c" />
    <circle cx="74" cy="51" r="4" fill={C.accent} />
  </S>
);
export const Smoke: React.FC<P & {strobe?: number}> = ({size = 120, strobe = 0, style}) => (
  <S size={size} style={style}>
    {strobe > 0 ? <circle cx="50" cy="50" r="46" fill="#fff" opacity={strobe * 0.9} /> : null}
    <circle cx="50" cy="50" r="36" fill="#fff" stroke={stroke} strokeWidth="2.5" />
    <circle cx="50" cy="50" r="22" fill="#f1f4f5" stroke={stroke} strokeWidth="2" />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={50 + 12 * Math.cos((i * Math.PI) / 3)} cy={50 + 12 * Math.sin((i * Math.PI) / 3)} r="2.4" fill="#aab5ba" />)}
    <circle cx="50" cy="50" r="4" fill={C.rojo} opacity={0.5 + strobe * 0.5} />
  </S>
);
export const Bell: React.FC<P & {color?: string}> = ({size = 120, color = C.amarillo, style}) => (
  <S size={size} style={style}>
    <path d="M50 12 C32 12 28 28 28 44 C28 58 20 64 16 72 L84 72 C80 64 72 58 72 44 C72 28 68 12 50 12 Z" fill={color} stroke="#1f3038" strokeWidth="4" strokeLinejoin="round" />
    <circle cx="50" cy="82" r="8" fill="#1f3038" />
  </S>
);
export const Drop: React.FC<P & {color?: string}> = ({size = 120, color = C.azul, style}) => (
  <S size={size} style={style}><path d="M50 8 C50 8 24 40 24 60 a26 26 0 0 0 52 0 C76 40 50 8 50 8 Z" fill={color} /></S>
);
export const Check: React.FC<{size?: number; color?: string; stroke?: number; progress?: number}> = ({size = 80, color = C.verde, stroke: sw = 9, progress = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <circle cx="50" cy="50" r="44" fill={color} opacity={progress} />
    <path d="M28 52 L44 68 L74 34" fill="none" stroke="#fff" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset={100 * (1 - progress)} />
  </svg>
);
export const Cross: React.FC<{size?: number; color?: string; progress?: number}> = ({size = 80, color = C.rojo, progress = 1}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <circle cx="50" cy="50" r="44" fill={color} opacity={progress} />
    <path d="M32 32 L68 68 M68 32 L32 68" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity={progress} />
  </svg>
);
export const Cloud: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <path d="M26 70 a16 16 0 0 1 2 -32 a22 22 0 0 1 42 -6 a18 18 0 0 1 4 38 Z" fill="#e8edf0" stroke={stroke} strokeWidth="3" />
  </S>
);
export const Finger: React.FC<{size?: number}> = ({size = 120}) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{overflow: 'visible'}}>
    <rect x="38" y="6" width="24" height="64" rx="12" fill="#f0c9a8" stroke="#c99a74" strokeWidth="2.5" />
    <rect x="28" y="52" width="44" height="46" rx="16" fill="#f0c9a8" stroke="#c99a74" strokeWidth="2.5" />
  </svg>
);
export const Clock: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <circle cx="50" cy="50" r="40" fill="#fff" stroke={C.ink} strokeWidth="6" />
    <path d="M50 24 V52 L68 62" fill="none" stroke={C.ink} strokeWidth="6" strokeLinecap="round" />
  </S>
);
export const House: React.FC<P> = ({size = 120, style}) => (
  <S size={size} style={style}>
    <path d="M10 48 L50 14 L90 48 V88 H10 Z" fill="#fff" stroke={C.accent} strokeWidth="5" strokeLinejoin="round" />
    <rect x="40" y="58" width="20" height="30" fill={C.accent} />
  </S>
);
