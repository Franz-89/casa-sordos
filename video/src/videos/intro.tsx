import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, lin, useT} from '../lib/anim';
import {AlertOverlay} from '../components/AlertOverlay';
import {BigTitle} from '../components/SceneTitle';
import {Bell, Bulb, Brain, Drop, Check, Phone, SensorDoor} from '../components/DeviceIcons';
import {At, Label, Layer, Line, Zoom} from '../lib/shapes';

const Badge: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => (
  <div style={{position: 'absolute', right: 110, top: 70}}>
    <Appear at={at} dur={0.5} scale={0.6} y={0}>
      <div style={{width: 190, height: 190, borderRadius: 95, background: 'rgba(255,255,255,0.94)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 30px rgba(0,0,0,0.25)'}}>{children}</div>
    </Appear>
  </div>
);

const Schema: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const pulse = (i: number) => 1 + 0.12 * Math.sin(Math.PI * Math.min(1, Math.max(0, (t - caps[i].start) / 1.6)));
  const p1 = lin(t, caps[0].start + 0.2, 1.2), p2 = lin(t, caps[1].start + 0.2, 1.2), p3 = lin(t, caps[2].start + 0.2, 1.2);
  const SX = 380, CX = 960, LX = 1520;
  return (
    <AbsoluteFill><Zoom s={1.12} ox={960} oy={470}>
      <Layer>
        <Line x1={SX + 130} y1={450} x2={CX - 140} y2={450} p={p1} w={10} />
        <Line x1={CX + 140} y1={450} x2={LX - 140} y2={330} p={p2} w={10} />
        <Line x1={CX + 140} y1={470} x2={LX - 120} y2={590} p={p3} w={10} dash="4 20" />
      </Layer>
      <At x={SX} y={440} scale={pulse(0)} opacity={ap(t, 0.2)}><SensorDoor size={230} /></At>
      <Label x={SX} y={610} text="Sensor" size={48} opacity={ap(t, 0.2)} />
      <At x={CX} y={440} scale={pulse(1)} opacity={ap(t, caps[1].start - 0.4)}><Brain size={270} /></At>
      <Label x={CX} y={640} text="Cerebro" size={48} opacity={ap(t, caps[1].start - 0.4)} />
      <At x={LX} y={320} scale={pulse(2)} opacity={ap(t, caps[2].start - 0.4)}><Bulb size={200} color={C.amarillo} on /></At>
      <Label x={LX} y={450} text="Luces" size={48} opacity={ap(t, caps[2].start - 0.4)} />
      <At x={LX} y={590} scale={pulse(2)} opacity={ap(t, caps[2].start + 0.8)}><Phone size={150} /></At>
      <Label x={LX} y={700} text="Móvil" size={48} opacity={ap(t, caps[2].start + 0.8)} />
    </Zoom></AbsoluteFill>
  );
};

const Facts: React.FC = () => {
  const items = ['Sin internet', 'Sin cuotas mensuales', 'Unos 525 €'];
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 44, paddingBottom: 140}}>
      {items.map((s, i) => (
        <Appear key={s} at={0.5 + i * 1.5} dur={0.7} y={50}>
          <div style={{width: 520, height: 300, borderRadius: 32, background: i === 2 ? C.accent : '#fff', color: i === 2 ? '#fff' : C.ink, border: `3px solid ${i === 2 ? C.accent : C.line}`, boxShadow: '0 14px 40px rgba(31,48,56,0.12)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, fontFamily: FONT, fontWeight: 800, fontSize: 68, textAlign: 'center', padding: '0 24px', lineHeight: 1.1}}>
            <div style={{width: 70, height: 8, borderRadius: 4, background: i === 2 ? '#fff' : C.accent}} />
            {s}
          </div>
        </Appear>
      ))}
    </AbsoluteFill>
  );
};

export const intro: VideoSpec = {
  id: 'intro',
  endLabel: 'Empieza por el paso 1: Principios',
  scenes: [
    {min: 6, render: () => <BigTitle title="Tu casa puede avisarte con luz" sub="Una guía para personas sordas." subAt={1.4} />},
    {
      caps: ['Alguien llama al timbre.', 'Las luces parpadean en amarillo.'],
      render: ({caps}) => (<><AlertOverlay image="hero-salon-amarillo" color={C.amarillo} mode="flash" onAt={caps[1].start + 0.1} offAt={caps[1].start + caps[1].dur} /><Badge at={caps[0].start}><Bell size={120} /></Badge></>),
    },
    {
      caps: ['Hay agua en el suelo.', 'Azul: fuga de agua.'],
      render: ({caps}) => (<><AlertOverlay image="aviso-azul" color={C.azul} mode="flash" onAt={caps[0].start + 1.6} offAt={caps[1].start + caps[1].dur} /><Badge at={caps[0].start}><Drop size={120} /></Badge></>),
    },
    {
      caps: ['La lavadora ha terminado.', 'Verde fijo: tarea terminada.'],
      render: ({caps}) => (<><AlertOverlay image="aviso-verde" color={C.verde} mode="steady" onAt={caps[0].start + 1.2} /><Badge at={caps[0].start}><Check size={120} /></Badge></>),
    },
    {caps: ['Los sensores notan algo.', 'El cerebro decide qué hacer.', 'Las luces te avisan. Y el móvil, si quieres.'], render: ({caps}) => <Schema caps={caps} />},
    {caps: ['Paso a paso, sin técnicos.'], min: 7, capAt: 3.2, render: () => <Facts />},
  ],
};
