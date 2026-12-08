import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, lin, useT} from '../lib/anim';
import {BigTitle} from '../components/SceneTitle';
import {Antenna, Brain, Bulb, Check, Cross, Plug, Router, SensorDoor, SensorVibration, Usb} from '../components/DeviceIcons';
import {At, Label, Zoom} from '../lib/shapes';

const ROWS: {icon: React.ReactNode; label: string; price: string; amount: number}[] = [
  {icon: <Brain size={76} />, label: 'Cerebro: Home Assistant Green', price: '179 €', amount: 179},
  {icon: <Antenna size={76} />, label: 'Antena Zigbee: SLZB-06P10U', price: '46 €', amount: 46},
  {icon: <Bulb size={76} rainbow />, label: '2 bombillas de colores', price: '73 €', amount: 73},
  {icon: <SensorDoor size={76} />, label: 'Sensores', price: 'unos 140 €', amount: 140},
  {icon: <Usb size={76} />, label: 'Memoria USB para copias', price: '10 €', amount: 10},
  {icon: <Router size={76} />, label: 'Router (solo si no tienes)', price: '25 €', amount: 25},
];

const Ticket: React.FC = () => {
  const t = useT();
  const rowT = (i: number) => 0.6 + i * 1.0;
  const sum = ROWS.reduce((a, r, i) => a + (t > rowT(i) + 0.4 ? r.amount : 0), 0);
  const done = t > rowT(5) + 1.0;
  return (
    <AbsoluteFill style={{alignItems: 'center', paddingTop: 145}}>
      <div style={{width: 1560, background: '#fff', borderRadius: 26, border: `3px solid ${C.line}`, boxShadow: '0 18px 50px rgba(31,48,56,0.14)', padding: '14px 50px 14px', fontFamily: FONT}}>
        {ROWS.map((r, i) => (
          <Appear key={i} at={rowT(i)} dur={0.5} y={16}>
            <div style={{display: 'flex', alignItems: 'center', gap: 26, height: 86, borderBottom: i < 5 ? `3px dashed ${C.line}` : 'none', fontSize: 46, fontWeight: 600}}>
              {r.icon}
              <div style={{flex: 1}}>{r.label}</div>
              <div style={{fontWeight: 800, color: C.accent}}>{r.price}</div>
            </div>
          </Appear>
        ))}
        <div style={{borderTop: `5px solid ${C.ink}`, marginTop: 8, paddingTop: 6, height: 104, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 800}}>
          <span style={{fontSize: 46, color: C.muted, fontWeight: 700}}>Total</span>
          <span style={{fontSize: done ? 88 : 70, color: done ? C.accent : C.ink}}>{done ? 'Unos 470 €' : `${sum} €`}</span>
        </div>
        <div style={{fontSize: 32, color: C.muted, textAlign: 'right', opacity: ap(t, rowT(5) + 1.4), marginTop: 0}}>Precios aproximados, diciembre 2026.</div>
      </div>
    </AbsoluteFill>
  );
};

const Bulbs: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Zoom s={1.25} oy={450}>
      <At x={640} y={440} opacity={ap(t, 0.4)}><Bulb size={300} color="#fff" /></At>
      <At x={640} y={440} opacity={ap(t, 1.4)} scale={0.6 + 0.4 * ap(t, 1.4)}><Cross size={190} /></At>
      <At x={1280} y={440} opacity={ap(t, 0.8)}><Bulb size={300} rainbow on color={C.amarillo} /></At>
      <At x={1280} y={440} opacity={ap(t, 2.0)} scale={0.6 + 0.4 * ap(t, 2.0)} style={{marginLeft: 150, marginTop: 120}}><Check size={150} /></At>
      <Label x={1280} y={660} text="RGB" size={64} color={C.accent} opacity={ap(t, 1.8)} />
    </Zoom></AbsoluteFill>
  );
};

const SENS: {label: string; x: number; y: number; r: number; ring?: boolean}[] = [
  {label: 'Puerta', x: 620, y: 320, r: 120}, {label: 'Botón (timbre)', x: 1195, y: 320, r: 110},
  {label: 'Vibración (telefonillo)', x: 397, y: 615, r: 135, ring: false}, {label: 'Agua', x: 397, y: 615, r: 150},
  {label: 'Enchufe (lavadora)', x: 1315, y: 735, r: 160}, {label: 'Movimiento (bebé)', x: 900, y: 590, r: 135},
];
const Sensors: React.FC = () => {
  const t = useT();
  const K = 0.5417, OX = 110, OY = 175;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: OX, top: OY, width: 975, height: 650, borderRadius: 24, overflow: 'hidden', boxShadow: '0 14px 40px rgba(31,48,56,.2)', opacity: ap(t, 0.1)}}>
        <Img src={staticFile('img/sensores.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <svg width="975" height="650" style={{position: 'absolute', left: 0, top: 0}}>
          {SENS.map((s, i) => {
            const p = ap(t, 0.6 + i * 0.9, 0.5);
            const on = s.ring !== false && t > 0.6 + i * 0.9 && t < 0.6 + (i + 1) * 0.9 + 0.3;
            return <circle key={i} cx={s.x * K} cy={s.y * K} r={s.r * K * (1.3 - 0.3 * p)} fill="none" stroke={C.accent} strokeWidth={on ? 8 : 0} opacity={on ? p : 0} />;
          })}
        </svg>
      </div>
      <div style={{position: 'absolute', left: 1140, top: 175, width: 700, display: 'flex', flexDirection: 'column', gap: 12}}>
        {SENS.map((s, i) => (
          <Appear key={i} at={0.6 + i * 0.9} dur={0.5} x={40} y={0}>
            <div style={{height: 92, borderRadius: 20, background: '#fff', border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', fontFamily: FONT, fontSize: 40, fontWeight: 700}}>
              <div style={{width: 24, height: 24, borderRadius: 12, background: C.accent}} />
              {s.label}
              {s.ring === false ? <div style={{marginLeft: 'auto'}}><SensorVibration size={64} /></div> : null}
            </div>
          </Appear>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const RouterScene: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill>
      <At x={960} y={440} opacity={ap(t, 0.3)}><Router size={540} /></At>
      <At x={1230} y={250} opacity={ap(t, 1.4)} scale={0.5 + 0.5 * ap(t, 1.4)}><Check size={200} /></At>
      <Label x={960} y={740} text="Router de tu compañía" size={56} color={C.muted} weight={600} opacity={ap(t, 0.8)} />
    </AbsoluteFill>
  );
};

export const compras: VideoSpec = {
  id: 'compras',
  endLabel: 'Paso 3: Instalación',
  scenes: [
    {min: 5, render: () => <BigTitle title="Paso 2 · Compras" sub="Qué comprar" subAt={1.2} />},
    {title: 'Qué comprar', caps: ['Esto es todo lo que necesitas.', 'Sin cuotas mensuales.'], min: 9, render: () => <Ticket />},
    {title: 'Bombillas', caps: ['Las bombillas tienen que ser de colores (RGB).'], render: () => <Bulbs />},
    {title: 'Sensores', caps: ['Compra solo los sensores que necesites.'], min: 7, render: () => <Sensors />},
    {title: 'Router', caps: ['Si ya tienes el router de tu compañía de internet, sirve.'], render: () => <RouterScene />},
  ],
};
