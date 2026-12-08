import React from 'react';
import {interpolate} from 'remotion';
import {FONT} from '../tokens';
import {useT} from '../lib/anim';

export type AbsCap = {text: string; start: number; dur: number};

/** Bottom subtitles: >= 52 px, max 2 lines, dark translucent background. */
export const Caption: React.FC<{caps: AbsCap[]}> = ({caps}) => {
  const t = useT();
  const c = caps.find((x) => t >= x.start && t < x.start + x.dur);
  if (!c) return null;
  const op = interpolate(t, [c.start, c.start + 0.3, c.start + c.dur - 0.3, c.start + c.dur], [0, 1, 1, 0]);
  const dy = interpolate(t, [c.start, c.start + 0.3], [14, 0], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 60, display: 'flex', justifyContent: 'center', opacity: op, transform: `translateY(${dy}px)`}}>
      <div
        style={{
          fontFamily: FONT, fontWeight: 600, fontSize: 56, lineHeight: 1.22, color: '#fff', textAlign: 'center',
          background: 'rgba(31,48,56,0.9)', padding: '20px 44px', borderRadius: 22, maxWidth: 1560,
          textWrap: 'balance' as any, boxShadow: '0 8px 30px rgba(0,0,0,0.18)',
        }}
      >
        {c.text}
      </div>
    </div>
  );
};
