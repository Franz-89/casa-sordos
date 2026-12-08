import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {ap, flash, useT} from '../lib/anim';

/**
 * Room image + pulsing colour layer.
 * The room starts "off" (desaturated, dim); the lit image fades in with the pulse and a colour wash is blended on top.
 * mode "flash": smooth pulse (<= 1.5 flashes/s) between onAt and offAt. mode "steady": stays lit from onAt.
 */
export const AlertOverlay: React.FC<{
  image: string; color: string; mode: 'flash' | 'steady'; onAt: number; offAt?: number; hz?: number; zoomFrom?: number;
}> = ({image, color, mode, onAt, offAt = 999, hz = 1.5, zoomFrom = 1.0}) => {
  const t = useT();
  const level = mode === 'flash' ? flash(t, onAt, offAt, hz) : ap(t, onAt, 0.8) * (1 - ap(t, offAt, 0.8));
  const scale = zoomFrom + Math.min(t, 20) * 0.003;
  const imgStyle: React.CSSProperties = {width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`};
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#222'}}>
      <Img src={staticFile(`img/${image}.jpg`)} style={{...imgStyle, filter: 'grayscale(0.7) brightness(0.84) contrast(0.95)'}} />
      <AbsoluteFill style={{opacity: level}}>
        <Img src={staticFile(`img/${image}.jpg`)} style={imgStyle} />
      </AbsoluteFill>
      <AbsoluteFill style={{background: color, mixBlendMode: 'overlay', opacity: level * 0.55}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 55% 35%, ${color}55 0%, transparent 60%)`, opacity: level * 0.7}} />
    </AbsoluteFill>
  );
};
