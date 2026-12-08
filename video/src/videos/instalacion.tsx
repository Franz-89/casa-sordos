import React from 'react';
import {AbsoluteFill} from 'remotion';
import {VideoSpec} from '../lib/timeline';
import {C, FONT} from '../tokens';
import {Appear, ap, lin, typed, useT} from '../lib/anim';
import {BigTitle} from '../components/SceneTitle';
import {Antenna, Brain, Check, Clock, Plug, Router} from '../components/DeviceIcons';
import {At, Label, Layer, Line, Zoom} from '../lib/shapes';
import {Btn, Card, Cursor, Field, Sidebar, Win} from '../components/HaMock';

const Wiring: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const R = {x: 400, y: 480}, B = {x: 1000, y: 290}, A = {x: 1000, y: 650}, P = {x: 1560, y: 290};
  const p = (i: number) => lin(t, caps[i].start + 0.3, 1.3);
  return (
    <AbsoluteFill><Zoom s={1.1} oy={470}>
      <Layer>
        <Line x1={R.x + 110} y1={R.y - 20} x2={B.x - 150} y2={B.y + 20} p={p(0)} color={C.accent} w={12} />
        <Line x1={B.x + 150} y1={B.y} x2={P.x - 90} y2={P.y} p={p(1)} color={C.ink} w={12} />
        <Line x1={R.x + 110} y1={R.y + 40} x2={A.x - 130} y2={A.y - 10} p={p(2)} color={C.accent} w={12} />
        <Line x1={B.x} y1={B.y + 125} x2={A.x} y2={A.y - 120} p={p(3)} color="#e07b00" w={12} />
      </Layer>
      <At x={R.x} y={R.y} opacity={ap(t, 0.2)}><Router size={230} /></At>
      <Label x={R.x} y={R.y + 150} text="Router" size={42} opacity={ap(t, 0.2)} />
      <At x={B.x} y={B.y} opacity={ap(t, 0.2)}><Brain size={270} /></At>
      <Label x={B.x - 230} y={B.y - 100} text="Cerebro" size={42} opacity={ap(t, 0.2)} />
      <At x={A.x} y={A.y} opacity={ap(t, caps[2].start - 0.3)}><Antenna size={250} /></At>
      <Label x={A.x + 190} y={A.y} text="Antena" size={42} opacity={ap(t, caps[2].start - 0.3)} />
      <At x={P.x} y={P.y} opacity={ap(t, caps[1].start - 0.3)}><Plug size={150} /></At>
      <Label x={P.x} y={P.y + 110} text="Corriente" size={38} opacity={ap(t, caps[1].start - 0.3)} />
      <Label x={(R.x + B.x) / 2 - 60} y={(R.y + B.y) / 2 - 36} text="Cable de red" size={34} color={C.accent} bg="#fff" opacity={p(0) >= 1 ? 1 : 0} />
      <Label x={(R.x + A.x) / 2 - 20} y={(R.y + A.y) / 2 + 50} text="Cable de red" size={34} color={C.accent} bg="#fff" opacity={p(2) >= 1 ? 1 : 0} />
      <Label x={A.x + 100} y={(B.y + A.y) / 2} text="USB-C" size={34} color="#b36200" bg="#fff" opacity={p(3) >= 1 ? 1 : 0} />
      <At x={1480} y={540} opacity={ap(t, caps[1].start + 1.8)} style={{display: 'flex', alignItems: 'center', gap: 18, width: 'max-content'}}>
        <Clock size={90} /><span style={{fontFamily: FONT, fontWeight: 800, fontSize: 52, color: C.ink, whiteSpace: 'nowrap'}}>5 min</span>
      </At>
    </Zoom></AbsoluteFill>
  );
};

const Browser: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const url1 = 'homeassistant.local:8123';
  const url2 = '192.168.1.50:8123';
  const second = t > caps[1].start + 0.6;
  const shown = second ? typed(url2, t, caps[1].start + 0.8, 8) : typed(url1, t, 0.8, 9);
  const doneTyping = !second && shown.length === url1.length;
  return (
    <AbsoluteFill><Zoom s={1.18}>
      <div style={{position: 'absolute', left: 250, top: 200, width: 1420, height: 560, borderRadius: 26, background: '#fff', border: `3px solid ${C.line}`, boxShadow: '0 20px 60px rgba(31,48,56,.18)', overflow: 'hidden'}}>
        <div style={{height: 100, background: C.surface, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 20}}>
          {['#e57373', '#ffd54f', '#81c784'].map((c) => <div key={c} style={{width: 24, height: 24, borderRadius: 12, background: c}} />)}
          <div style={{flex: 1, height: 64, borderRadius: 32, background: '#fff', border: `3px solid ${C.accent}`, display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: FONT, fontSize: 38, fontWeight: 500}}>
            {shown}<span style={{display: 'inline-block', width: 3, height: 40, background: C.accent, marginLeft: 3}} />
          </div>
        </div>
        <div style={{position: 'relative', height: 460, background: C.bg}}>
          <div style={{position: 'absolute', left: 60, top: 70, display: 'flex', alignItems: 'center', gap: 30, opacity: doneTyping || second ? 1 : 0.3}}>
            <svg width="110" height="110" viewBox="0 0 24 24"><path d="M3 12 L12 4 L21 12 V20 H3 Z" fill="none" stroke={C.accent} strokeWidth="1.6" strokeLinejoin="round" /></svg>
            <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 700, color: C.muted}}>Cargando…</div>
          </div>
          {second ? (
            <Appear at={caps[1].start + 0.4} dur={0.6} style={{position: 'absolute', right: 50, top: 150}}>
              <Card style={{width: 560}}>
                <div style={{fontSize: 34, fontWeight: 700, color: C.muted, marginBottom: 12}}>Router</div>
                <div style={{display: 'flex', justifyContent: 'space-between', gap: 28, fontSize: 38, fontWeight: 700, background: '#d9eef0', borderRadius: 12, padding: '14px 20px'}}><span>homeassistant</span><span>192.168.1.50</span></div>
              </Card>
            </Appear>
          ) : null}
        </div>
      </div>
    </Zoom></AbsoluteFill>
  );
};

const Account: React.FC = () => {
  const t = useT();
  const formAt = 3.0;
  const f = ap(t, formAt, 0.6);
  return (
    <AbsoluteFill><Zoom s={1.18}>
      <div style={{position: 'absolute', left: 250, top: 200, opacity: 1 - ap(t, formAt - 0.4, 0.4), transform: 'none'}}>
        <Win width={1420} height={560} title="Home Assistant">
          <div style={{textAlign: 'center', paddingTop: 70}}>
            <div style={{fontFamily: FONT, fontSize: 84, fontWeight: 800}}>Bienvenido</div>
            <div style={{fontFamily: FONT, fontSize: 44, color: C.muted, margin: '16px 0 56px'}}>Vamos a crear tu casa</div>
            <Btn label="Crear mi hogar inteligente" pressed={ap(t, 2.2, 0.3) * (1 - ap(t, 2.6, 0.3))} />
          </div>
        </Win>
      </div>
      <div style={{position: 'absolute', left: 250, top: 200, opacity: f}}>
        <Win width={1420} height={560} title="Crear usuario">
          <div style={{display: 'flex', gap: 60}}>
            <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
              <Field width={660} label="Nombre de usuario" value={typed('ana', t, formAt + 1, 6)} active={t < formAt + 2.4} />
              <Field width={660} label="Contraseña" value={'•'.repeat(typed('xxxxxxxxxx', t, formAt + 2.6, 8).length)} active={t >= formAt + 2.4} />
              <Btn label="Crear cuenta" pressed={ap(t, formAt + 4.6, 0.3) * (1 - ap(t, formAt + 5.0, 0.3))} style={{alignSelf: 'flex-start'}} />
            </div>
            <Appear at={formAt + 5.4} dur={0.6} y={30} style={{marginTop: 20}}>
              <div style={{width: 330, height: 300, background: '#fff8d6', border: '3px solid #e2c24a', borderRadius: 8, transform: 'rotate(3deg)', boxShadow: '0 10px 24px rgba(0,0,0,.15)', padding: 26, fontFamily: FONT}}>
                <div style={{fontSize: 34, fontWeight: 700, color: '#6b5a14'}}>Usuario: ana</div>
                <div style={{fontSize: 34, fontWeight: 700, color: '#6b5a14', marginTop: 12}}>Contraseña: ••••••</div>
                <div style={{height: 4, background: '#e2c24a', margin: '26px 0 14px'}} /><div style={{height: 4, background: '#e2c24a', width: '70%'}} />
              </div>
            </Appear>
          </div>
        </Win>
      </div>
    </Zoom></AbsoluteFill>
  );
};

const Integrations: React.FC<{caps: {start: number}[]}> = ({caps}) => {
  const t = useT();
  const c1 = caps[1].start;
  const click1 = ap(t, c1 + 1.2, 0.3) * (1 - ap(t, c1 + 1.5, 0.3));
  const dlg = ap(t, c1 + 1.7, 0.5);
  const cx = 1300 - ap(t, c1 + 0.2, 1.0) * 690;
  const cy = 330 + ap(t, c1 + 0.2, 1.0) * 190;
  const click2Start = c1 + 4.0;
  const click2 = ap(t, click2Start, 0.3) * (1 - ap(t, click2Start + 0.3, 0.3));
  return (
    <AbsoluteFill><Zoom s={1.08}>
      <div style={{position: 'absolute', left: 160, top: 180}}>
        <Win width={1600} height={620} title="Ajustes" sidebar={<Sidebar items={['Resumen', 'Ajustes', 'Historial']} active="Ajustes" />}>
          <Appear at={0.3}><div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, marginBottom: 24}}>Dispositivos y servicios</div></Appear>
          <Appear at={caps[1].start - 0.6}>
            <Card style={{width: 760, display: 'flex', flexDirection: 'column', gap: 18}}>
              <div style={{fontSize: 36, fontWeight: 700}}><span style={{color: C.accent}}>Descubierto:</span> SMLIGHT SLZB</div>
              <Btn label="Añadir" pressed={click1} style={{alignSelf: 'flex-start'}} />
            </Card>
          </Appear>
        </Win>
      </div>
      {t < c1 + 1.8 ? <Cursor x={cx} y={cy} click={click1 > 0 ? ap(t, c1 + 1.2, 0.5) : 0} /> : null}
      {dlg > 0 ? (
        <AbsoluteFill style={{background: `rgba(31,48,56,${0.45 * dlg})`}}>
          <div style={{position: 'absolute', left: 460, top: 220, width: 1000, opacity: dlg, transform: `translateY(${(1 - dlg) * 30}px)`}}>
            <Card style={{padding: 40, boxShadow: '0 30px 80px rgba(0,0,0,.35)'}}>
              <div style={{fontFamily: FONT, fontSize: 54, fontWeight: 800, marginBottom: 28}}>Zigbee Home Automation</div>
              {['Crear una red nueva'].map((o, i) => (
                <div key={o} style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 44, fontWeight: 600, padding: '20px 22px', borderRadius: 14, background: i === 0 ? '#d9eef0' : 'transparent', marginBottom: 8, fontFamily: FONT}}>
                  <div style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${C.accent}`, background: i === 0 && t > c1 + 2.8 ? C.accent : '#fff', boxShadow: i === 0 && t > c1 + 2.8 ? 'inset 0 0 0 6px #fff' : 'none'}} />{o}
                </div>
              ))}
              <div style={{textAlign: 'right', marginTop: 20}}><Btn label="Enviar" pressed={click2} size={40} /></div>
            </Card>
          </div>
        </AbsoluteFill>
      ) : null}
    </Zoom></AbsoluteFill>
  );
};

const Done: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill><Zoom s={1.2} oy={430}>
      <At x={960} y={430} scale={0.6 + 0.4 * ap(t, 0.2, 0.7)} opacity={ap(t, 0.2)}><Check size={340} progress={ap(t, 0.3, 0.9)} /></At>
      <At x={540} y={430} opacity={ap(t, 1.2)}><Brain size={230} /></At>
      <At x={1380} y={430} opacity={ap(t, 1.5)}><Antenna size={230} /></At>
    </Zoom></AbsoluteFill>
  );
};

export const instalacion: VideoSpec = {
  id: 'instalacion',
  endLabel: 'Paso 4: Sensores',
  scenes: [
    {caps: ['Unos 30 minutos.'], min: 6, render: () => <><BigTitle title="Paso 3 · Instalación" sub="Conectar el cerebro" subAt={1.2} /></>},
    {title: 'Conexiones', caps: ['Conecta el cerebro al router con el cable de red.', 'Enchúfalo. Se enciende solo. Espera unos 5 minutos.', 'Conecta la antena al router con otro cable de red.', 'Dale corriente a la antena desde un USB del cerebro.'], render: ({caps}) => <Wiring caps={caps} />},
    {title: 'Navegador', caps: ['En el ordenador o el móvil, abre el navegador y escribe esta dirección.', 'Si no carga, usa la dirección IP que aparece en tu router.'], render: ({caps}) => <Browser caps={caps} />},
    {title: 'Tu cuenta', caps: ['Crea tu usuario y contraseña. Apúntalos en papel.'], min: 11, capAt: 3.4, render: () => <Account />},
    {title: 'Ajustes', caps: ['Ve a Ajustes → Dispositivos y servicios.', 'Añade la antena y crea una red Zigbee nueva.'], capAt: 0.4, render: ({caps}) => <Integrations caps={caps} />},
    {caps: ['Listo: tu casa ya tiene cerebro y antena.'], render: () => <Done />},
  ],
};
