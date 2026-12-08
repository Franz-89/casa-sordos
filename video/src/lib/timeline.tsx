import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {C, FONT, FPS} from '../tokens';
import {Caption, AbsCap} from '../components/Caption';
import {SceneTitle} from '../components/SceneTitle';
import {EndCard} from '../components/EndCard';

export type SceneCtx = {dur: number; caps: {start: number; dur: number; text: string}[]};
export type SceneSpec = {
  title?: string; // small title, top-left
  caps?: string[]; // subtitles, shown one after another
  capAt?: number; // offset of the first subtitle (s)
  min?: number; // minimum scene duration (s)
  dark?: boolean;
  render: (c: SceneCtx) => React.ReactNode;
};
export type VideoSpec = {id: string; scenes: SceneSpec[]; endLabel: string};

export const MIN_CAP = 3.5;
/** Timing rule: at least 3.5 s, and ~0.25 s per word + 1.5 s for long ones. */
export const capDuration = (text: string) => Math.max(MIN_CAP, text.trim().split(/\s+/).length * 0.25 + 1.5);
const GAP = 0.15;
const TAIL = 0.5;
export const END_SECONDS = 3;

export const buildVideo = (spec: VideoSpec) => {
  let cursor = 0;
  const scenes = spec.scenes.map((s) => {
    let t = s.capAt ?? 0.4;
    const caps = (s.caps ?? []).map((text) => {
      const dur = capDuration(text);
      const c = {start: t, dur, text};
      t += dur + GAP;
      return c;
    });
    const dur = Math.max(s.min ?? 0, caps.length ? t - GAP + TAIL : 0);
    const out = {spec: s, caps, dur, start: cursor};
    cursor += dur;
    return out;
  });
  const total = cursor + END_SECONDS;
  const absCaps: AbsCap[] = scenes.flatMap((s) => s.caps.map((c) => ({text: c.text, start: s.start + c.start, dur: c.dur})));
  return {scenes, absCaps, total, endStart: cursor, frames: Math.round(total * FPS)};
};

export const VideoComp: React.FC<{spec: VideoSpec}> = ({spec}) => {
  const v = React.useMemo(() => buildVideo(spec), [spec]);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.ink}}>
      {v.scenes.map((s, i) => (
        <Sequence key={i} from={Math.round(s.start * FPS)} durationInFrames={Math.round(s.dur * FPS)}>
          <AbsoluteFill style={{background: s.spec.dark ? C.invBg : undefined}}>
            {s.spec.render({dur: s.dur, caps: s.caps})}
            {s.spec.title ? <SceneTitle text={s.spec.title} /> : null}
          </AbsoluteFill>
        </Sequence>
      ))}
      <Caption caps={v.absCaps} />
      <Sequence from={Math.round(v.endStart * FPS)} durationInFrames={Math.round(END_SECONDS * FPS)}>
        <EndCard label={spec.endLabel} />
      </Sequence>
    </AbsoluteFill>
  );
};
