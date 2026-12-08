import React from 'react';
import {Composition} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Figtree';
import {FPS, H, W} from './tokens';
import {VideoComp, VideoSpec, buildVideo} from './lib/timeline';
import {intro} from './videos/intro';
import {principios} from './videos/principios';
import {compras} from './videos/compras';
import {instalacion} from './videos/instalacion';
import {sensores} from './videos/sensores';
import {avisos} from './videos/avisos';

loadFont('normal', {weights: ['400', '500', '600', '700', '800'], subsets: ['latin', 'latin-ext']});

const specs: VideoSpec[] = [intro, principios, compras, instalacion, sensores, avisos];
const comps = specs.map((s) => ({s, Comp: () => <VideoComp spec={s} />}));

export const Root: React.FC = () => (
  <>
    {comps.map(({s, Comp}) => (
      <Composition key={s.id} id={s.id} component={Comp} durationInFrames={buildVideo(s).frames} fps={FPS} width={W} height={H} />
    ))}
  </>
);
