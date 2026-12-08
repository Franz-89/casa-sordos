import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, flash, lin, useT} from '../lib/anim';
import {BigTitle} from '../components/SceneTitle';
import {Antenna, Bulb, Check, Cloud, Cross, Finger, Plug, Smoke, SensorDoor, SensorWater} from '../components/DeviceIcons';
import {At, Label, Layer, Line, pointOn, Zoom} from '../lib/shapes';

const LEGEND: [string, string, string][] = [
  ['Rojo', 'Puerta abierta', C.rojo], ['Azul', 'Agua', C.azul], ['Verde', 'Tarea terminada', C.verde],
  ['Violeta', 'Bebé', C.violeta], ['Amarillo', 'Timbre', C.amarillo], ['Blanco', 'Telefonillo', C.blanco],
];
const Legend: React.FC = () => (
  <AbsoluteFill style={{padding: '190px 110px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gridAutoRows: 200, gap: '28px 40px', alignContent: 'start'}}>
    {LEGEND.map(([n, d, col], i) => (
      <Appear key={n} at={0.5 + i * 0.7} dur={0.6} x={-40} y={0}>
        <div style={{height: 190, borderRadius: 28, background: '#fff', border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 30, padding: '0 40px', fontFamily: FONT, boxShadow: '0 10px 28px rgba(31,48,56,0.08)'}}>
          <div style={{width: 120, height: 120, borderRadius: 60, background: col, border: `4px solid ${C.ink}`, boxShadow: `0 0 36px ${col}`, flexShrink: 0}} />
          <div style={{fontSize: 56, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{n}<span style={{fontWeight: 500, color: C.muted}}> — {d}</span></div>
        </div>
      </Appear>
    ))}
  </AbsoluteFill>
);

const SmokeScene: React.FC = () => {
  const t = useT();
  const s = flash(t, 1.0, 30, 1.5);
  return (
    <AbsoluteFill><Zoom s={1.12} oy={470}>
      <At x={760} y={440} opacity={ap(t, 0.2)}><Smoke size={380} strobe={s} /></At>
      <Label x={760} y={690} text="Detector certificado con luz" size={44} opacity={ap(t, 0.5)} />
      <At x={1380} y={440} opacity={ap(t, 1.0)} style={{transform: `translate(calc(-50% + ${Math.sin(t * 40) * 5 * (t > 1.2 ? 1 : 0)}px), -50%)`}}>
        <div style={{width: 300, height: 200, borderRadius: 40, background: '#fff', border: `4px solid ${C.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 800, fontFamily: FONT, color: C.ink}}>Vibrador</div>
      </At>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map((i) => <path key={i} d={`M${1210 - i * 18} ${370} q-14 70 0 140`} fill="none" stroke={C.muted} strokeWidth="6" strokeLinecap="round" opacity={ap(t, 1.2)} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${1550 + i * 18} ${370} q14 70 0 140`} fill="none" stroke={C.muted} strokeWidth="6" strokeLinecap="round" opacity={ap(t, 1.2)} />)}
      </svg>
    </Zoom></AbsoluteFill>
  );
};

// ---- Zigbee mesh ----
const MAINS: {id: string; x: number; y: number; kind: 'bulb' | 'plug'}[] = [
  {id: 'M1', x: 560, y: 320, kind: 'bulb'}, {id: 'M2', x: 920, y: 300, kind: 'plug'}, {id: 'M3', x: 1280, y: 340, kind: 'bulb'},
  {id: 'M4', x: 700, y: 650, kind: 'plug'}, {id: 'M5', x: 1090, y: 640, kind: 'bulb'},
];
const A = {x: 1450, y: 650};
const EDGES: [string, string][] = [['M1', 'M2'], ['M2', 'M3'], ['M1', 'M4'], ['M4', 'M5'], ['M2', 'M5'], ['M5', 'A'], ['M3', 'A']];
const SENS = [{x: 440, y: 560, to: 'M4', kind: 'door'}, {x: 1000, y: 400, to: 'M2', kind: 'water'}, {x: 1480, y: 270, to: 'M3', kind: 'door'}];
const pos = (id: string) => (id === 'A' ? A : MAINS.find((m) => m.id === id)!);

const Zigbee: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const meshP = lin(t, caps[1].start + 0.2, 1.4);
  const senP = lin(t, caps[0].start + 1.5, 1.2);
  const route1: [number, number][] = [[440, 560], [700, 650], [1090, 640], [1450, 650]];
  const route2: [number, number][] = [[1000, 400], [920, 300], [1280, 340], [1450, 650]];
  const pulseT = (t - (caps[2].start + 0.2)) / 2.2;
  const pulseOn = t > caps[2].start;
  const dot = (route: [number, number][], off: number) => {
    const k = ((pulseT + off) % 1 + 1) % 1;
    const [x, y] = pointOn(route, k);
    return <circle cx={x} cy={y} r={16} fill={C.amarillo} stroke={C.ink} strokeWidth={4} />;
  };
  return (
    <AbsoluteFill>
      {/* house outline */}
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <g opacity={ap(t, 0.2)} fill="none" stroke={C.line} strokeWidth="10" strokeLinejoin="round">
          <rect x="360" y="190" width="1260" height="600" rx="10" />
          <path d="M800 190 V470 M360 470 H1180 M1180 190 V790 M1180 470 H1620" />
        </g>
      </svg>
      <Layer>
        {EDGES.map(([a, b], i) => <Line key={i} x1={pos(a).x} y1={pos(a).y} x2={pos(b).x} y2={pos(b).y} p={meshP} color={C.accent} w={7} />)}
        {SENS.map((s, i) => <Line key={i} x1={s.x} y1={s.y} x2={pos(s.to).x} y2={pos(s.to).y} p={senP} color={C.muted} w={5} dash="4 14" />)}
        {pulseOn ? <>{dot(route1, 0)}{dot(route2, 0.5)}</> : null}
      </Layer>
      {MAINS.map((m, i) => (
        <At key={m.id} x={m.x} y={m.y} opacity={ap(t, 0.5 + i * 0.12)}>
          {m.kind === 'bulb' ? <Bulb size={135} color={C.amarillo} on /> : <Plug size={120} />}
        </At>
      ))}
      <At x={A.x} y={A.y - 6} opacity={ap(t, 0.4)}><Antenna size={200} /></At>
      {SENS.map((s, i) => (
        <At key={i} x={s.x} y={s.y} opacity={ap(t, caps[0].start + 1.2)}>
          {s.kind === 'door' ? <SensorDoor size={125} /> : <SensorWater size={120} />}
        </At>
      ))}
      <At x={1740} y={250} opacity={ap(t, caps[2].start)}>
        <div style={{position: 'relative', width: 200, height: 160}}>
          <Cloud size={190} style={{position: 'absolute', left: 0, top: 0}} />
          <div style={{position: 'absolute', left: 55, top: 40}}><Cross size={90} /></div>
        </div>
      </At>
      <Label x={1740} y={360} text="Internet" size={40} color={C.muted} opacity={ap(t, caps[2].start)} />
      <Label x={520} y={650} text="Sensor a pila" size={36} color={C.muted} weight={600} opacity={ap(t, caps[0].start + 1.2)} />
      <Label x={A.x} y={770} text="Antena" size={40} opacity={ap(t, 0.5)} />
      <Label x={810} y={740} text="Siempre con corriente" size={38} color={C.accent} weight={700} opacity={ap(t, caps[1].start + 1.0)} />
    </AbsoluteFill>
  );
};

const WallSwitch: React.FC = () => {
  const t = useT();
  const hand = ap(t, 0.6, 1.2);
  const cover = ap(t, 3.0, 1.0);
  const x = ap(t, 2.2, 0.5);
  return (
    <AbsoluteFill><Zoom s={1.25} ox={1130} oy={470}>
      <At x={760} y={470}>
        <div style={{width: 260, height: 380, borderRadius: 28, background: '#fff', border: `5px solid ${C.line}`, boxShadow: '0 10px 30px rgba(31,48,56,.12)', position: 'relative'}}>
          <div style={{position: 'absolute', left: 60, top: 60, width: 140, height: 260, borderRadius: 18, background: '#eef2f4', border: `4px solid ${C.line}`}}>
            <div style={{position: 'absolute', left: 14, top: 14, width: 108, height: 110, borderRadius: 12, background: '#dfe6e9'}} />
          </div>
          {/* cover */}
          <div style={{position: 'absolute', left: -30 + (1 - cover) * 160, top: 30, width: 320, height: 320, borderRadius: 24, background: 'rgba(13,116,128,0.9)', opacity: cover, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 44, fontFamily: FONT}}>Tapa</div>
        </div>
      </At>
      <At x={1180 - (1 - hand) * 200 + cover * 0} y={430} opacity={hand * (1 - cover * 0.0)}>
        <div style={{transform: 'rotate(-90deg)'}}><Finger size={220} /></div>
      </At>
      <At x={1010} y={430} opacity={x} scale={0.6 + 0.4 * x}><Cross size={180} /></At>
      <At x={1500} y={430}><Bulb size={230} color={C.amarillo} on /></At>
      <Label x={1500} y={620} text="Siempre encendida" size={40} />
    </Zoom></AbsoluteFill>
  );
};

const Placement: React.FC = () => {
  const t = useT();
  const cone = ap(t, 1.2, 0.8);
  return (
    <AbsoluteFill>
      <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
        <rect x="300" y="190" width="1320" height="610" rx="10" fill="none" stroke={C.line} strokeWidth="10" />
        {/* window with sun */}
        <rect x="1612" y="300" width="14" height="260" fill={C.azul} opacity="0.5" />
        <circle cx="1740" cy="250" r="58" fill={C.amarillo} opacity={ap(t, 0.4)} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <line key={i} x1={1740 + 74 * Math.cos(i * 0.785)} y1={250 + 74 * Math.sin(i * 0.785)} x2={1740 + 100 * Math.cos(i * 0.785)} y2={250 + 100 * Math.sin(i * 0.785)} stroke={C.amarillo} strokeWidth="9" strokeLinecap="round" opacity={ap(t, 0.4)} />)}
        <path d="M1612 330 L1300 470 L1300 640 L1612 540 Z" fill={C.amarillo} opacity={0.22 * ap(t, 0.5)} />
        {/* view cone from sofa/bed to the good lamp */}
        <path d="M600 340 L1000 250 L1000 400 Z" fill={C.accent} opacity={0.2 * cone} />
        <path d="M560 560 L1000 410 L1000 250 Z" fill={C.accent} opacity={0.0} />
      </svg>
      {/* sofa */}
      <At x={500} y={340} opacity={ap(t, 0.2)}><div style={{width: 290, height: 140, borderRadius: 22, background: '#c9bfae', border: '5px solid #a99d89', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 42, color: '#5b5240'}}>Sofá</div></At>
      {/* bed */}
      <At x={500} y={620} opacity={ap(t, 0.3)}><div style={{width: 300, height: 240, borderRadius: 18, background: '#dbe4e8', border: '5px solid #aebcc2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontWeight: 700, fontSize: 42, color: '#4a5a62'}}>Cama</div></At>
      {/* good lamp */}
      <At x={1000} y={300} opacity={ap(t, 0.6)}><Bulb size={170} color={C.amarillo} on /></At>
      <At x={1110} y={300} opacity={ap(t, 1.8)} scale={0.5 + 0.5 * ap(t, 1.8)}><Check size={120} /></At>
      {/* lamp by the sunny window */}
      <At x={1450} y={420} opacity={ap(t, 0.7)}><Bulb size={170} color={C.amarillo} on /></At>
      <At x={1450} y={580} opacity={ap(t, 3.0)} scale={0.5 + 0.5 * ap(t, 3.0)}><Cross size={120} /></At>
    </AbsoluteFill>
  );
};

export const principios: VideoSpec = {
  id: 'principios',
  endLabel: 'Paso 2: Compras',
  scenes: [
    {min: 5, render: () => <BigTitle title="Paso 1 · Principios" sub="El lenguaje de las luces" subAt={1.2} />},
    {title: 'El lenguaje de las luces', caps: ['Cada color significa siempre lo mismo, en toda la casa.'], min: 6, capAt: 4.6, render: () => <Legend />},
    {title: 'Humo', caps: ['El humo va aparte: detector certificado con luz y vibrador.'], render: () => <SmokeScene />},
    {title: 'Zigbee', caps: ['Zigbee es una red sin cables dentro de casa.', 'Bombillas y enchufes repiten la señal.', 'Funciona sin internet.'], render: ({caps}) => <Zigbee caps={caps} />},
    {title: 'Bombillas', caps: ['No apagues nunca las bombillas desde la pared.'], min: 6, render: () => <WallSwitch />},
    {title: 'Colocación', caps: ['Pon las luces donde las veas desde el sofá y la cama.'], min: 6.5, render: () => <Placement />},
  ],
};
