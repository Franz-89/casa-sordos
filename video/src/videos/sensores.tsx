import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, flash, lin, typed, useT} from '../lib/anim';
import {BigTitle} from '../components/SceneTitle';
import {Antenna, Brain, Bulb, Check, Finger, Plug, SensorButton, SensorDoor} from '../components/DeviceIcons';
import {At, Label, Layer, Line, Zoom} from '../lib/shapes';
import {Btn, Card, Cursor, Field, Spinner, Win} from '../components/HaMock';

const Order: React.FC = () => {
  const t = useT();
  const Badge: React.FC<{n: number}> = ({n}) => <div style={{width: 84, height: 84, borderRadius: 42, background: C.accent, color: '#fff', fontFamily: FONT, fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>;
  const pulse = (k: number) => ap(t, k, 0.5);
  return (
    <AbsoluteFill><Zoom s={1.2} oy={450}>
      <At x={620} y={400} opacity={ap(t, 0.4)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Badge n={1} />
        <div style={{display: 'flex', gap: 30}}><Bulb size={190} color={C.amarillo} on /><Plug size={170} /></div>
        <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800}}>Bombillas y enchufes</div>
      </At>
      <Layer><Line x1={900} y1={420} x2={1080} y2={420} p={pulse(1.8)} w={12} arrow /></Layer>
      <At x={1300} y={400} opacity={ap(t, 2.0)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <Badge n={2} />
        <div style={{display: 'flex', gap: 30}}><SensorDoor size={190} /><SensorButton size={170} /></div>
        <div style={{fontFamily: FONT, fontSize: 46, fontWeight: 800}}>Sensores</div>
      </At>
    </Zoom></AbsoluteFill>
  );
};

const Pairing: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const press = ap(t, 1.8, 0.3) * (1 - ap(t, 2.1, 0.3));
  const searching = t > 2.3;
  return (
    <AbsoluteFill><Zoom s={1.18}>
      <div style={{position: 'absolute', left: 260, top: 200}}>
        <Win width={1400} height={580} title="Zigbee Home Automation">
          {!searching ? (
            <div style={{paddingTop: 110, textAlign: 'center'}}><Btn label="Añadir dispositivo" pressed={press} size={52} style={{padding: '30px 70px'}} /></div>
          ) : (
            <Appear at={2.3} style={{paddingTop: 80, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 36}}>
              <Spinner t={t} size={150} />
              <div style={{fontFamily: FONT, fontSize: 56, fontWeight: 700, color: C.ink}}>Buscando dispositivos Zigbee…</div>
            </Appear>
          )}
        </Win>
      </div>
      {t < 2.2 ? <Cursor x={1130 - ap(t, 0.8, 1.0) * 120} y={390 + ap(t, 0.8, 1.0) * 80} click={ap(t, 1.8, 0.5)} /> : null}
    </Zoom></AbsoluteFill>
  );
};

const HoldButton: React.FC<{caps: {start: number; dur: number}[]}> = ({caps}) => {
  const t = useT();
  const s0 = caps[0].start + 0.8;
  const el = Math.max(0, Math.min(5, t - s0));
  const counting = t >= s0 && t < s0 + 5;
  const led = flash(t, s0 + 4.0, caps[0].start + caps[0].dur, 1.5);
  const sleep = t >= caps[1].start;
  const tapPhase = ((t - caps[1].start - 0.6) % 2.2);
  const tapping = sleep && tapPhase > 0 && tapPhase < 0.5;
  const pressed = (t >= s0 && t < s0 + 5.2 && !sleep) || tapping;
  const ledOn = sleep ? tapping : led > 0.5;
  return (
    <AbsoluteFill>
      <At x={760} y={480}><SensorButton size={420} ledOn={ledOn} pressed={pressed} /></At>
      <At x={760 + 30} y={pressed ? 460 : 400} opacity={ap(t, 0.3)}><Finger size={260} /></At>
      {!sleep ? (
        <>
          <svg width="1920" height="1080" style={{position: 'absolute', left: 0, top: 0}}>
            <circle cx="1400" cy="470" r="150" fill="none" stroke={C.line} strokeWidth="22" />
            <circle cx="1400" cy="470" r="150" fill="none" stroke={C.accent} strokeWidth="22" strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 150}`} strokeDashoffset={2 * Math.PI * 150 * (1 - el / 5)} transform="rotate(-90 1400 470)" />
          </svg>
          <Label x={1400} y={470} text={`${Math.ceil(5 - el) || 0}`} size={150} weight={800} color={C.accent} opacity={counting || t > s0 + 5 ? 1 : 0.4} />
          <Label x={1400} y={690} text="segundos" size={44} color={C.muted} weight={600} />
        </>
      ) : (
        <>
          <Label x={1010} y={250} text="z z Z" size={90} color={C.muted} weight={800} opacity={ap(t, caps[1].start + 0.2)} />
          <At x={1480} y={470} opacity={ap(t, caps[1].start + 0.3)}>
            <Card style={{width: 520, textAlign: 'center'}}><Spinner t={t} size={90} /><div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, marginTop: 10}}>Buscando dispositivos Zigbee…</div></Card>
          </At>
        </>
      )}
    </AbsoluteFill>
  );
};

const Naming: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Zoom s={1.18}>
      <div style={{position: 'absolute', left: 260, top: 200}}>
        <Win width={1400} height={560} title="Dispositivo encontrado">
          <div style={{display: 'flex', gap: 60, alignItems: 'center', paddingTop: 20}}>
            <SensorDoor size={230} />
            <div style={{display: 'flex', flexDirection: 'column', gap: 30}}>
              <Field width={720} label="Nombre" value={typed('Puerta entrada', t, 0.8, 7)} caret active />
              <Btn label="Añadir" pressed={ap(t, 3.3, 0.3) * (1 - ap(t, 3.6, 0.3))} style={{alignSelf: 'flex-start'}} />
            </div>
          </div>
        </Win>
      </div>
    </Zoom></AbsoluteFill>
  );
};

const COLORS = [C.rojo, C.azul, C.verde, C.violeta, C.amarillo];
const Test: React.FC = () => {
  const t = useT();
  const idx = Math.min(4, Math.max(0, Math.floor((t - 1.2) / 1.1)));
  const col = t < 1.0 ? C.amarillo : COLORS[idx];
  const open = ap(t, 6.0, 0.8);
  const isOpen = t > 6.4;
  return (
    <AbsoluteFill><Zoom s={1.08} oy={470}>
      <Card style={{position: 'absolute', left: 150, top: 190, width: 760, height: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20}}>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800}}>Luz salón</div>
        <Bulb size={240} color={col} on />
        <div style={{display: 'flex', gap: 22, marginTop: 10}}>
          {COLORS.map((c, i) => <div key={c} style={{width: 78, height: 78, borderRadius: 39, background: c, border: `5px solid ${col === c && t >= 1.0 ? C.ink : 'transparent'}`, transform: col === c && t >= 1.0 ? 'scale(1.15)' : 'none'}} />)}
        </div>
      </Card>
      <Card style={{position: 'absolute', left: 1010, top: 190, width: 760, height: 560, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
        <div style={{fontFamily: FONT, fontSize: 44, fontWeight: 800}}>Puerta entrada</div>
        <svg width="260" height="260" viewBox="0 0 100 100">
          <rect x="22" y="8" width="56" height="86" fill="#e8edf0" stroke={C.line} strokeWidth="3" />
          <g transform={`translate(22 8) scale(${1 - open * 0.55} 1) skewY(${open * 8})`}><rect x="0" y="0" width="56" height="86" fill="#c9a67a" stroke="#9a7a52" strokeWidth="3" /><circle cx="46" cy="46" r="3.5" fill="#6b5436" /></g>
          <rect x="60" y="6" width="14" height="6" rx="2" fill={C.accent} />
        </svg>
        <div style={{fontFamily: FONT, fontSize: 56, fontWeight: 800, padding: '8px 40px', borderRadius: 40, background: isOpen ? C.rojo : C.verde, color: '#fff'}}>{isOpen ? 'Abierta' : 'Cerrada'}</div>
      </Card>
    </Zoom></AbsoluteFill>
  );
};

export const sensores: VideoSpec = {
  id: 'sensores',
  endLabel: 'Paso 5: Avisos',
  scenes: [
    {min: 5, render: () => <BigTitle title="Paso 4 · Sensores" sub="Añadir bombillas y sensores" subAt={1.2} />},
    {title: 'El orden', caps: ['Primero las bombillas y los enchufes: repiten la señal.'], min: 6, render: () => <Order />},
    {title: 'Añadir dispositivo', caps: ['Pulsa Añadir dispositivo.'], min: 6, render: ({caps}) => <Pairing caps={caps} />},
    {title: 'Emparejar', caps: ['Mantén pulsado el botón del sensor unos 5 segundos, hasta que parpadee.', 'Los sensores Aqara se duermen: pulsa el botón cada pocos segundos hasta que termine.'], render: ({caps}) => <HoldButton caps={caps} />},
    {title: 'El nombre', caps: ['Ponle un nombre claro.'], min: 6, capAt: 2.4, render: () => <Naming />},
    {title: 'Prueba', caps: ['Comprueba que todo responde.'], min: 9, capAt: 0.4, render: () => <Test />},
  ],
};
