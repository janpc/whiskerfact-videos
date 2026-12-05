import React from 'react';
import meta from '../../public/meta.json';
import {Img, staticFile} from 'remotion';
import {FPS, W, TEXT, ACC, INK, clamp, eo, eio, rng, Svg, Grad, Card, Landscape, Ground, Stand, Label, Item, Big, Cross, CoverBg, CoverTitle, FLOOR} from '../common';

export const DUR = meta.frames / FPS;
const FL = 'flamingo_w49';
// Cortes en límites de frase (tiempos de vídeo = palabra + 0,3 s). Pausa de 1 s añadida antes de «The answer» (41,44).
// No desvelar antes de la frase 12 («The answer was on the menu», palabra 112/164): nada de comida, algas, gambas,
// zanahorias ni cuencos antes de 'menu' (portada incluida).
export const SC: [string, number, number][] = [
  ['hook', 0, 4.75], ['nest', 4.75, 9.65], ['where', 9.65, 11.75], ['lose', 11.75, 15.4], ['zoo', 15.4, 20.35],
  ['flocks', 20.35, 25.8], ['milk', 25.8, 31.2], ['parents', 31.2, 36.1], ['drain', 36.1, 41.35], ['menu', 41.35, 45.0],
  ['filter', 45.0, 49.85], ['carrots', 49.85, 52.5], ['sweep', 52.5, 57.15], ['loop', 57.15, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.4;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3], [5.77, 'pop', 0.35], [7.8, 'click', 0.35], [12.0, 'tap', 0.3], [13.0, 'tap', 0.3], [14.6, 'pop', 0.35],
  [15.9, 'tap', 0.3], [19.7, 'pop', 0.3], [20.6, 'tap', 0.3], [21.3, 'tap', 0.3], [26.0, 'whoosh', 0.3], [28.85, 'pop', 0.35],
  [35.35, 'pop', 0.35], [36.5, 'click', 0.3], [40.3, 'click', 0.4], [41.45, 'sparkle', 0.45], [43.75, 'pop', 0.35],
  [46.6, 'pop', 0.3], [47.3, 'pop', 0.3], [48.7, 'sparkle', 0.3], [51.2, 'pop', 0.3], [53.95, 'whoosh', 0.35], [57.35, 'tap', 0.3]];

// ---------- fondos propios ----------
const SaltFlat: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(250,206,196)" bot="rgb(246,232,220)" />
  <Svg>{[0, 1, 2].map((i) => <ellipse key={i} cx={(200 + i * 360 + T * 8) % (W + 300) - 150} cy={420 + i * 90} rx={150} ry={34} fill="rgba(255,255,255,0.6)" />)}
    <path d="M0 1180 Q 270 1120 540 1170 T 1080 1150 L1080 1300 L0 1300 Z" fill="rgb(236,170,170)" /></Svg>
  <Ground color="rgb(244,240,232)" />
</>);
const Zoo: React.FC = () => (<>
  <Grad top="rgb(150,200,150)" bot="rgb(90,150,100)" />
  <Svg>{Array.from({length: 13}).map((_, i) => <rect key={i} x={i * 88 - 10} y={760} width={16} height={560} rx={8} fill="rgb(70,80,90)" />)}
    <rect x={0} y={760} width={W} height={18} fill="rgb(70,80,90)" /><rect x={0} y={1040} width={W} height={14} fill="rgb(70,80,90)" /></Svg>
  <Ground color="rgb(150,120,90)" />
</>);
const Colony: React.FC = () => (<>
  <Grad top="rgb(244,170,110)" bot="rgb(200,120,80)" />
  <Svg>{Array.from({length: 6}).map((_, i) => { const r = rng(i + 30); const x = r() * W, w = 120 + r() * 80;
    return <path key={i} d={`M${x - w / 2} 1300 Q ${x} ${1180 - r() * 40} ${x + w / 2} 1300 Z`} fill="rgb(150,100,70)" />; })}</Svg>
  <Ground color="rgb(140,96,66)" />
</>);
const Lake: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(150,206,226)" bot="rgb(236,176,180)" />
  <Svg>{Array.from({length: 9}).map((_, i) => { const y = 1000 + i * 60, d = 30 * Math.sin(T * 1.2 + i);
    return <path key={i} d={`M${60 + d + (i % 3) * 120} ${y} q 60 -16 120 0`} fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={6} strokeLinecap="round" />; })}</Svg>
  <Ground color="rgb(226,150,156)" />
</>);
const Glow: React.FC<{top: string; bot: string; spot: string}> = ({top, bot, spot}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 520px 520px at 485px 950px, ${spot}, transparent)`}} />
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="nature" angle={T * 0.1} />;
    case 'nest': return <SaltFlat T={T} />;
    case 'where': return <Glow top="rgb(60,40,100)" bot="rgb(30,20,60)" spot="rgba(255,140,190,0.35)" />;
    case 'lose': return <Landscape sky="sunset" terrain="hills" T={T} seed={71} />;
    case 'zoo': return <Zoo />;
    case 'flocks': return <Landscape sky="day" terrain="dunes" T={T} seed={72} />;
    case 'milk': return <Colony />;
    case 'parents': return <Landscape sky="dawn" terrain="hills" T={T} seed={73} />;
    case 'drain': return <Glow top="rgb(40,44,70)" bot="rgb(20,22,40)" spot="rgba(200,210,255,0.18)" />;
    case 'menu': return <Lake T={T} />;
    case 'filter': return <><Grad top="rgb(40,150,140)" bot="rgb(20,90,90)" /><Card y={560} h={760} /></>;
    case 'carrots': return <Glow top="rgb(250,170,70)" bot="rgb(220,110,40)" spot="rgba(255,240,200,0.4)" />;
    case 'sweep': return <Glow top="rgb(30,110,120)" bot="rgb(14,60,70)" spot="rgba(255,170,200,0.3)" />;
    default: return <CoverBg cat="nature" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 220}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;
const Arrow: React.FC<{x0: number; x1: number; y: number; a: number}> = ({x0, x1, y, a}) => (
  <Svg a={a}><line x1={x0} y1={y} x2={x1 - 20} y2={y} stroke={TEXT} strokeWidth={16} strokeLinecap="round" />
    <polyline points={`${x1 - 50},${y - 34} ${x1},${y} ${x1 - 50},${y + 34}`} fill="none" stroke={TEXT} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
// barra vertical de color: f = cuánto rosa queda
const ColorBar: React.FC<{x: number; y0: number; h: number; f: number; a?: number}> = ({x, y0, h, f, a = 1}) => (
  <Svg a={a}><rect x={x - 60} y={y0} width={120} height={h} rx={26} fill="rgb(250,246,240)" stroke={INK} strokeWidth={8} />
    {f > 0.01 && <rect x={x - 48} y={y0 + 12 + (h - 24) * (1 - f)} width={96} height={(h - 24) * f} rx={18} fill="rgb(240,110,150)" />}</Svg>
);
const MilkDrop: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <Svg a={a}><path d={`M${x} ${y - 70 * s} C ${x + 50 * s} ${y - 10 * s}, ${x + 48 * s} ${y + 46 * s}, ${x} ${y + 48 * s} C ${x - 48 * s} ${y + 46 * s}, ${x - 50 * s} ${y - 10 * s}, ${x} ${y - 70 * s} Z`}
    fill="rgb(214,40,60)" stroke={INK} strokeWidth={7} /><ellipse cx={x - 16 * s} cy={y + 6 * s} rx={9 * s} ry={14 * s} fill="rgba(255,255,255,0.6)" /></Svg>
);
const Sparks: React.FC<{x: number; y: number; t: number; a: number}> = ({x, y, t, a}) => (
  <Svg a={a}>{Array.from({length: 6}).map((_, i) => { const g = (i / 6) * Math.PI * 2 + t, r = 150 + 14 * Math.sin(t * 4 + i);
    return <circle key={i} cx={x + Math.cos(g) * r} cy={y + Math.sin(g) * r * 0.8} r={12} fill="rgb(255,150,60)" stroke={INK} strokeWidth={4} />; })}</Svg>
);
// gancho: polluelo con saltito a los 0,2 s (algo se mueve ya en el primer segundo)
const HookArt: React.FC<{t: number}> = ({t}) => {
  const hop = t > 0.2 && t < 0.62 ? Math.sin(Math.PI * (t - 0.2) / 0.42) * 34 : 0;
  return <>
    <Item lib={FL} name="flamingo_chick" x={640} y={1065 - hop} h={400} />
    <Q x={855} y={850} t={t + 1} at={0} size={170} />
  </>;
};

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="nature" line1="NOT BORN" line2="PINK?" sub="Born with a secret" />
      <HookArt t={t} />
    </>;
    case 'nest': {
      const hatched = t >= 1.0;
      return <>
        {!hatched ? <Stand lib={FL} name="mud_nest_egg" x={485} h={360} a={k(0.0, 0.2)} />
          : <Stand lib={FL} name="flamingo_chick" x={430} h={520} lift={t < 1.35 ? 50 * Math.sin(Math.PI * (t - 1.0) / 0.35) : 0} />}
        {hatched && <Stand lib={FL} name="mud_nest_egg" x={760} h={150} />}
        <Big text="1 YEAR+" y={330} size={140} t={t} at={3.0} col={ACC} />
        <Label text="still grey" y={560} col={TEXT} a={k(3.1)} x={485} />
      </>;
    }
    case 'where': return <>
      <Item lib={FL} name="pink_feather" x={485} y={960} h={560} rot={8 * Math.sin(t * 1.6)} a={k(0.0, 0.2)} />
      <Big text="WHERE FROM?" y={330} size={130} t={t} at={0.35} col={ACC} />
    </>;
    case 'lose': {
      const pale = t >= 2.85;
      const hop = pale && t < 3.2 ? 40 * Math.sin(Math.PI * (t - 2.85) / 0.35) : 0;
      return <>
        <Stand lib={FL} name="flamingo_chick" x={230} h={300} a={k(0.05)} />
        <Arrow x0={330} x1={450} y={1180} a={k(0.3)} />
        <Stand lib={FL} name={pale ? 'flamingo_pale' : 'flamingo_adult'} x={640} h={640} a={k(0.3)} lift={hop} />
        <Cross x={485} y={560} a={k(1.2)} r={60} />
        <Label text="grown-up?" y={330} col={TEXT} a={k(0.2)} x={485} />
      </>;
    }
    case 'zoo': return <>
      <Stand lib={FL} name="flamingo_pale" x={420} h={700} a={k(0.05)} />
      <Big text="ZOO" y={300} size={150} t={t} at={0.45} col={TEXT} />
      <Q x={730} y={740} t={t} at={4.25} size={240} />
    </>;
    case 'flocks': return <>
      <Stand lib={FL} name="flamingo_adult" x={280} h={620} a={k(0.1)} />
      <Stand lib={FL} name="flamingo_pale" x={690} h={560} a={k(0.85)} />
      <Big text="WILD FLOCKS" y={300} size={120} t={t} at={0.3} col={TEXT} />
      <Label text="deep pink" y={600} col={ACC} a={k(2.75)} x={280} />
      <Label text="paler" y={640} col={TEXT} a={k(3.9)} x={690} />
    </>;
    case 'milk': {
      const z = 1 + 0.06 * eio((t - 0.4) / 4.5);
      const pulse = 1 + 0.06 * Math.sin(t * 5) * k(3.0);
      return <>
        <Big text="STRANGER" y={330} size={140} t={t} at={0.2} col={ACC} />
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '485px 1200px', opacity: k(0.25)}}>
          <Stand lib={FL} name="flamingo_adult" x={380} h={660} />
          <Stand lib={FL} name="flamingo_chick" x={720} h={300} />
        </div>
        <MilkDrop x={720} y={860} s={1.3 * pulse} a={k(3.0)} />
        <Label text="crop milk" y={600} col={TEXT} a={k(3.4)} x={720} />
      </>;
    }
    case 'parents': {
      const pale = t >= 4.15;
      const hop = pale && t < 4.5 ? 40 * Math.sin(Math.PI * (t - 4.15) / 0.35) : 0;
      return <>
        <Stand lib={FL} name={pale ? 'flamingo_pale' : 'flamingo_adult'} x={380} h={700} lift={hop} />
        <Stand lib={FL} name="flamingo_chick" x={760} h={320} a={k(0.6)} />
        <Big text="BUSY PARENTS" y={300} size={115} t={t} at={0.9} col={TEXT} />
      </>;
    }
    case 'drain': {
      const f = 1 - 0.85 * eio((t - 0.4) / 1.6);
      const shake = t > 4.1 && t < 4.5 ? 8 * Math.sin(t * 60) : 0;
      return <>
        <Stand lib={FL} name="flamingo_pale" x={330} h={680} a={k(0.0, 0.2)} />
        <div style={{position: 'absolute', inset: 0, translate: `${shake}px 0`}}>
          <ColorBar x={720} y0={700} h={560} f={f} />
          <Svg a={k(2.3)}><polyline points="690,660 720,610 750,660" fill="none" stroke={ACC} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></Svg>
          <Q x={720} y={330} t={t} at={4.1} size={260} />
        </div>
        <Label text="drains away" y={560} col={TEXT} a={k(1.0)} x={330} />
      </>;
    }
    case 'menu': {
      const feed = t >= 2.4;
      return <>
        <Big text="ON THE MENU" y={330} size={130} t={t} at={0.1} col={ACC} />
        {!feed ? <Item lib={FL} name="salt_lake" x={485} y={950} h={560} a={k(0.0, 0.2)} />
          : <Stand lib={FL} name="flamingo_feeding" x={485} h={600} />}
      </>;
    }
    case 'filter': return <>
      <Item lib={FL} name="flamingo_feeding" x={485} y={930} h={440} a={1 - clamp((t - 1.45) / 0.15)} />
      <Big text="FILTER FEEDER" y={340} size={115} t={t} at={0.05} col={TEXT} />
      <Item lib={FL} name="algae_drop" x={300} y={900} h={340} a={k(1.6)} rot={4 * Math.sin(t * 2)} />
      <Item lib={FL} name="brine_shrimp" x={690} y={930} h={240} a={k(2.3)} />
      <Sparks x={300} y={900} t={t} a={k(3.65)} />
      <Label text="algae" y={1120} col={TEXT} a={k(1.6)} x={300} />
      <Label text="brine shrimp" y={1120} col={TEXT} a={k(2.3)} x={690} />
    </>;
    case 'carrots': return <>
      <Item lib={FL} name="carrots" x={485} y={930} h={460} a={k(0.0, 0.2)} rot={3 * Math.sin(t * 2)} />
      <Big text="CAROTENOIDS" y={320} size={115} t={t} at={0.1} col={ACC} />
      <Label text="same pigment" y={560} col={TEXT} a={k(0.9)} x={485} />
    </>;
    case 'sweep': {
      const p = eio((t - 1.3) / 2.6);
      return <>
        <Stand lib={FL} name="flamingo_pale" x={485} h={760} />
        <div style={{position: 'absolute', inset: 0, clipPath: `inset(0 0 ${100 - 100 * p}% 0)`}}>
          <Img src={staticFile(`spr/${FL}__flamingo_adult.png`)} style={{position: 'absolute', left: 485, top: FLOOR, height: 760, translate: '-50% -100%'}} />
        </div>
        <Big text="PINK PIGMENT" y={300} size={120} t={t} at={1.4} col={ACC} />
      </>;
    }
    default: {
      // cierre en bucle: misma portada (rayos y polluelo); cae una pluma rosa
      const fall = clamp(t / 3.4);
      return <>
        <Item lib={FL} name="flamingo_chick" x={640} y={1065} h={400} a={k(0.0, 0.25)} />
        <Item lib={FL} name="pink_feather" x={760 - 60 * Math.sin(fall * 5)} y={480 + 270 * fall} h={170} rot={20 * Math.sin(fall * 6)} a={(1 - clamp((t - 3.4) / 0.4)) * k(0.2)} />
      </>;
    }
  }
};
