import React from 'react';
import {C, FONT} from '../tokens';
import {Appear} from '../lib/anim';

export const SceneTitle: React.FC<{text: string}> = ({text}) => (
  <div style={{position: 'absolute', left: 96, top: 60}}>
    <Appear at={0.1} dur={0.5} x={-30} y={0}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: 'rgba(247,249,250,0.94)', padding: '10px 26px 10px 14px', borderRadius: 16, boxShadow: '0 4px 18px rgba(0,0,0,0.10)'}}>
        <div style={{width: 10, height: 44, borderRadius: 5, background: C.accent}} />
        <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 44, color: C.ink, letterSpacing: '-0.02em'}}>{text}</div>
      </div>
    </Appear>
  </div>
);

/** Big opening title */
export const BigTitle: React.FC<{title: string; sub?: string; subAt?: number}> = ({title, sub, subAt = 1.0}) => (
  <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 160px', textAlign: 'center'}}>
    <Appear at={0.2} dur={0.8} y={40}>
      <div style={{width: 120, height: 10, borderRadius: 5, background: C.accent, margin: '0 auto 40px'}} />
      <div style={{fontFamily: FONT, fontWeight: 800, fontSize: 128, lineHeight: 1.05, letterSpacing: '-0.035em', color: C.ink, textWrap: 'balance' as any}}>{title}</div>
    </Appear>
    {sub ? (
      <Appear at={subAt} dur={0.8} y={30}>
        <div style={{fontFamily: FONT, fontWeight: 500, fontSize: 60, color: C.muted, marginTop: 36}}>{sub}</div>
      </Appear>
    ) : null}
  </div>
);
