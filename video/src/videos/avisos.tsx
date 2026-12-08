import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, lin, typed, useT} from '../lib/anim';
import {BigTitle} from '../components/SceneTitle';
import {AlertOverlay} from '../components/AlertOverlay';
import {Bell, Check, Phone} from '../components/DeviceIcons';
import {Label, Zoom} from '../lib/shapes';
import {Btn, Card, Cursor, Field, Win} from '../components/HaMock';

const ImportScene: React.FC = () => {
  const t = useT();
  const click = ap(t, 3.0, 0.3) * (1 - ap(t, 3.3, 0.3));
  const toHA = ap(t, 3.8, 0.6);
  return (
    <AbsoluteFill>
      <Zoom s={1.4} oy={330}>
      <div style={{position: 'absolute', left: 560, top: 200, opacity: 1 - toHA, transform: `translateX(${-toHA * 80}px)`}}>
        <Card style={{width: 800, padding: 0, overflow: 'hidden', boxShadow: '0 18px 50px rgba(31,48,56,.16)'}}>
          <div style={{height: 150, background: C.rojo, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: FONT, fontSize: 60, fontWeight: 800, color: '#fff'}}>Puerta abierta</div>
          <div style={{padding: 40}}><Btn label="Importar" pressed={click} size={40} /></div>
        </Card>
      </div>
      {t < 3.9 ? <Cursor x={745 + (1 - ap(t, 1.0, 1.6)) * 600} y={455 + (1 - ap(t, 1.0, 1.6)) * 250} click={ap(t, 3.0, 0.5)} /> : null}
      </Zoom>
      <Zoom s={1.25} oy={400}>
      <div style={{position: 'absolute', left: 260, top: 200, opacity: toHA, transform: `translateX(${(1 - toHA) * 80}px)`}}>
        <Win width={1400} height={470} title="Importar blueprint">
          <div style={{display: 'flex', flexDirection: 'column', gap: 26}}>
            <Field width={1300} size={34} label="Dirección del blueprint" value="github.com/Franz-89/casa-sordos/blob/main/blueprints/open_door.yaml" />
            <div style={{display: 'flex', gap: 24}}>
              <Btn ghost label="Vista previa" pressed={ap(t, 6.0, 0.3) * (1 - ap(t, 6.3, 0.3))} />
              <Btn label="Importar blueprint" pressed={ap(t, 8.0, 0.3) * (1 - ap(t, 8.3, 0.3))} />
            </div>
          </div>
        </Win>
      </div>
      </Zoom>
    </AbsoluteFill>
  );
};

const FormScene: React.FC = () => {
  const t = useT();
  const fields: [string, string, number][] = [['Sensor', 'Puerta entrada', 1.0], ['Luces de aviso', 'Luz salón', 3.0], ['Móviles', 'Mi móvil', 5.0]];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 210, top: 185}}>
        <Win width={1500} height={650} title="Puerta abierta">
          <div style={{display: 'flex', flexDirection: 'column', gap: 14}}>
            {fields.map(([l, v, s], i) => <Field key={l} width={1300} label={l} value={typed(v, t, s, 9)} active={t >= s && t < s + 2} />)}
            <Btn label="Guardar" pressed={ap(t, 7.4, 0.3) * (1 - ap(t, 7.7, 0.3))} style={{alignSelf: 'flex-start', marginTop: 6}} />
          </div>
        </Win>
      </div>
    </AbsoluteFill>
  );
};

const Demo: React.FC<{caps: {start: number; dur: number}[]}> = ({caps}) => {
  const t = useT();
  const c0 = caps[0], c1 = caps[1], c2 = caps[2];
  const clockStart = c0.start + 0.3;
  const remain = Math.max(0, 300 * (1 - lin(t, clockStart, c0.dur - 0.6)));
  const mm = Math.floor(remain / 60), ss = Math.floor(remain % 60);
  const note = ap(t, c1.start + 0.6, 0.6) * (1 - ap(t, c2.start + 1.5, 0.6));
  return (
    <AbsoluteFill>
      <AlertOverlay image="aviso-rojo" color={C.rojo} mode="flash" onAt={c1.start + 0.1} offAt={c2.start + 0.4} />
      <div style={{position: 'absolute', left: 96, top: 170, opacity: ap(t, 0.2)}}>
        <div style={{background: 'rgba(247,249,250,0.95)', borderRadius: 24, padding: '16px 36px', display: 'flex', alignItems: 'center', gap: 22, fontFamily: FONT, boxShadow: '0 8px 26px rgba(0,0,0,.25)'}}>
          <div style={{fontSize: 40, fontWeight: 700, color: C.muted}}>Puerta abierta</div>
          <div style={{fontSize: 84, fontWeight: 800, color: C.ink, fontVariantNumeric: 'tabular-nums', minWidth: 190, textAlign: 'center'}}>{mm}:{String(ss).padStart(2, '0')}</div>
        </div>
      </div>
      <div style={{position: 'absolute', right: 96, top: 80 + (1 - note) * -40, opacity: note}}>
        <div style={{width: 600, background: 'rgba(255,255,255,0.97)', borderRadius: 28, padding: '24px 30px', display: 'flex', alignItems: 'center', gap: 24, fontFamily: FONT, boxShadow: '0 12px 36px rgba(0,0,0,.3)'}}>
          <div style={{width: 86, height: 86, borderRadius: 22, background: C.rojo, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Bell size={56} color="#fff" /></div>
          <div><div style={{fontSize: 46, fontWeight: 800, color: C.ink}}>Puerta abierta</div><div style={{fontSize: 34, color: C.muted, fontWeight: 600}}>ahora</div></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ALERTS: [string, string][] = [
  ['Puerta abierta', C.rojo], ['Fuga de agua', C.azul], ['Lavadora', C.verde], ['Lavavajillas', C.verde],
  ['Bebé', C.violeta], ['Timbre', C.amarillo], ['Telefonillo', C.blanco],
];
const Grid: React.FC = () => (
  <AbsoluteFill style={{padding: '170px 110px 0', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridAutoRows: 310, gap: 28, alignContent: 'start'}}>
    {ALERTS.map(([n, col], i) => (
      <Appear key={n} at={0.4 + i * 0.35} dur={0.5} y={30}>
        <div style={{height: 300, borderRadius: 28, background: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden', boxShadow: '0 10px 28px rgba(31,48,56,0.1)', display: 'flex', flexDirection: 'column'}}>
          <div style={{flex: 1, background: col, borderBottom: `3px solid ${C.line}`}} />
          <div style={{height: 110, display: 'flex', alignItems: 'center', padding: '0 28px', fontFamily: FONT, fontSize: 44, fontWeight: 800}}>{n}</div>
        </div>
      </Appear>
    ))}
  </AbsoluteFill>
);

export const avisos: VideoSpec = {
  id: 'avisos',
  endLabel: 'Extra: copias de seguridad',
  scenes: [
    {caps: ['Cada aviso es una receta lista para usar.'], min: 6, render: () => <BigTitle title="Paso 5 · Avisos" sub="Activar los avisos" subAt={1.2} />},
    {title: 'Importar', caps: ['Pulsa Importar en el aviso que quieras.'], min: 10, render: () => <ImportScene />},
    {title: 'La receta', caps: ['Elige el sensor, las luces y tu móvil. Guarda.'], min: 9, capAt: 0.4, render: () => <FormScene />},
    {caps: ['Si la puerta sigue abierta 5 minutos…', '…las luces parpadean en rojo y te llega un aviso.', 'Después, las luces vuelven como estaban.'], render: ({caps}) => <Demo caps={caps} />},
    {title: 'Los avisos', caps: ['Hay 7 avisos. Activa solo los que necesites.'], min: 6.5, render: () => <Grid />},
  ],
};
