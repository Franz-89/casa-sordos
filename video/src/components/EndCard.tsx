import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../tokens';
import {Appear} from '../lib/anim';

export const EndCard: React.FC<{label: string}> = ({label}) => (
  <AbsoluteFill style={{background: C.invBg, alignItems: 'center', justifyContent: 'center', fontFamily: FONT}}>
    <Appear at={0.1} dur={0.7} y={30}>
      <div style={{fontWeight: 800, fontSize: 150, letterSpacing: '-0.035em', color: C.invInk, textAlign: 'center'}}>casasordo.es</div>
    </Appear>
    <Appear at={0.6} dur={0.7} y={30} style={{marginTop: 48}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, background: C.accent, color: '#fff', fontSize: 64, fontWeight: 700, padding: '22px 52px', borderRadius: 24}}>
        <svg width="56" height="56" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
        {label}
      </div>
    </Appear>
  </AbsoluteFill>
);
