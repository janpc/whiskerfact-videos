import React from 'react';
import meta from '../../public/meta.json';
import {FPS, W, TEXT, ACC, INK, RED, GREEN, CREAM, clamp, eo, eio, Svg, Grad, Stars, Card, Label, Item, Stand, Big, Tick, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
const LV = 'liver_w49';
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 8 («It's B, your liver», palabra 119/168): ningún hígado fuera de la tarjeta B (las tres opciones iguales),
// ni hígado ni silueta en la portada; hasta 'reveal' el órgano es el bulto tapado (mystery_cloth).
export const SC: [string, number, number][] = [
  ['hook', 0, 6.05], ['options', 6.05, 13.28], ['rats', 13.28, 20.8], ['gap', 20.8, 26.74], ['behind', 26.74, 28.93],
  ['cells', 28.93, 34.67], ['shape', 34.67, 38.47], ['size', 38.47, 45.28], ['reveal', 45.28, 47.14], ['myth', 47.14, 53.48],
  ['donor', 53.48, 60.78], ['loop', 60.78, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.4;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3],
  [6.1, 'tap', 0.3], [7.76, 'tap', 0.3], [9.48, 'tap', 0.3], [11.2, 'click', 0.4],
  [15.55, 'pop', 0.35], [17.0, 'click', 0.35], [19.6, 'sparkle', 0.3],
  [22.5, 'pop', 0.35], [24.15, 'tap', 0.3],
  [27.5, 'click', 0.3],
  [32.05, 'pop', 0.3], [33.8, 'pop', 0.3], [34.0, 'pop', 0.3],
  [36.1, 'tap', 0.3], [37.05, 'click', 0.35],
  [39.75, 'pop', 0.3], [42.2, 'click', 0.4],
  [45.33, 'sparkle', 0.5], [45.5, 'pop', 0.4],
  [48.7, 'whoosh', 0.3], [51.8, 'sparkle', 0.3],
  [54.7, 'tap', 0.3], [56.4, 'tap', 0.3], [58.35, 'sparkle', 0.35],
  [60.9, 'tap', 0.3]];

// ---------- fondos propios ----------
const Lab: React.FC = () => (<>
  <Grad top="rgb(196,226,222)" bot="rgb(150,196,192)" />
  <Svg>{Array.from({length: 9}).map((_, i) => <line key={`v${i}`} x1={i * 135} y1={0} x2={i * 135} y2={1300} stroke="rgba(255,255,255,0.35)" strokeWidth={4} />)}
    {Array.from({length: 10}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 135} x2={W} y2={i * 135} stroke="rgba(255,255,255,0.35)" strokeWidth={4} />)}
    <rect x={0} y={1300} width={W} height={620} fill="rgb(232,236,240)" /><rect x={0} y={1290} width={W} height={22} fill="rgb(120,130,140)" /></Svg>
</>);
const Blueprint: React.FC = () => (<>
  <Grad top="rgb(24,52,104)" bot="rgb(14,30,66)" />
  <Svg>{Array.from({length: 17}).map((_, i) => <line key={`v${i}`} x1={i * 68} y1={0} x2={i * 68} y2={1920} stroke="rgba(160,200,255,0.12)" strokeWidth={2} />)}
    {Array.from({length: 29}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 68} x2={W} y2={i * 68} stroke="rgba(160,200,255,0.12)" strokeWidth={2} /> )}</Svg>
</>);
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 900}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 600px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const Scope: React.FC = () => (<>
  <Grad top="rgb(40,22,60)" bot="rgb(18,10,30)" />
  <Svg><circle cx={485} cy={930} r={380} fill="rgb(252,226,232)" stroke="rgb(20,12,24)" strokeWidth={40} />
    <circle cx={485} cy={930} r={380} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={8} /></Svg>
</>);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(',')})`;
const GreekSky: React.FC<{n: number}> = ({n}) => (<>
  <Grad top={mix([92, 160, 220], [18, 20, 60], n)} bot={mix([230, 210, 160], [56, 50, 110], n)} />
  <div style={{position: 'absolute', inset: 0, opacity: n}}><Stars T={0} seed={61} n={50} maxY={700} /></div>
  <Svg><path d="M0 1300 Q 260 1240 540 1280 T 1080 1250 L1080 1920 L0 1920 Z" fill={mix([150, 130, 100], [50, 44, 60], n)} /></Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="body" angle={T * 0.1} />;
    case 'options': return <><Grad top="rgb(40,110,120)" bot="rgb(20,60,70)" /><Card y={600} h={760} /></>;
    case 'rats': return <Lab />;
    case 'gap': return <Blueprint />;
    case 'behind': return <Spot top="rgb(240,170,120)" bot="rgb(200,110,80)" spot="rgba(255,240,200,0.5)" cy={980} />;
    case 'cells': return <Scope />;
    case 'shape': return <Spot top="rgb(250,210,90)" bot="rgb(220,150,40)" spot="rgba(255,250,220,0.45)" cy={950} />;
    case 'size': return <Grad top="rgb(60,140,90)" bot="rgb(26,80,50)" />;
    case 'reveal': return <Spot top="rgb(130,20,40)" bot="rgb(60,8,20)" spot="rgba(255,190,160,0.5)" cy={960} />;
    case 'myth': { const t = T - 47.14; return <GreekSky n={eio((t - 4.6) / 1.2)} />; }
    case 'donor': return <><Grad top="rgb(214,228,246)" bot="rgb(160,184,220)" /><Card y={620} h={720} /></>;
    default: return <CoverBg cat="body" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 200}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;
// el órgano tapado: bandeja con paño (sx/sy deforman el bulto)
const Cloth: React.FC<{x: number; y: number; h: number; a?: number; sx?: number; sy?: number}> = ({x, y, h, a = 1, sx = 1, sy = 1}) => (
  <div style={{position: 'absolute', inset: 0, scale: `${sx} ${sy}`, transformOrigin: `${x}px ${y + h / 2}px`}}><Item lib={LV} name="mystery_cloth" x={x} y={y} h={h} a={a} /></div>
);
const OptionTile: React.FC<{x: number; letter: string; name: string; a: number}> = ({x, letter, name, a}) => a <= 0.003 ? null : (
  <div style={{position: 'absolute', inset: 0, opacity: a, translate: `0 ${(1 - eo(a)) * 40}px`}}>
    <div style={{position: 'absolute', left: x - 125, top: 700, width: 250, height: 420, borderRadius: 30, background: 'rgb(255,252,240)', border: `7px solid ${INK}`, boxShadow: '8px 10px 0 rgba(0,0,0,0.25)'}} />
    <div data-box="text" data-name={letter} style={{position: 'absolute', left: x, top: 715, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 110, lineHeight: '120px', color: ACC, WebkitTextStroke: '10px rgb(44,32,30)', paintOrder: 'stroke fill'}}>{letter}</div>
    <Item lib={LV} name={name} x={x} y={990} h={name === 'liver_whole' ? 150 : 210} />
  </div>
);
const Cells: React.FC<{t: number}> = ({t}) => {
  const swell = 1 + 0.35 * eio((t - 3.1) / 0.8), split = eio((t - 4.85) / 0.6);
  const pts = [[370, 770], [600, 790], [360, 930], [610, 940], [380, 1090], [590, 1080]];
  return <Svg>{pts.map(([cx, cy], i) => {
    const R = 46 * swell * (1 - 0.25 * split), d = 44 * split, rest = t < 3.1 ? 3 * Math.sin(t * 1.5 + i) : 0;
    return <g key={i} data-box="mark" data-name={`cell${i}`}>{(split > 0.02 ? [-1, 1] : [0]).map((s) => <g key={s} transform={`translate(${cx + s * d} ${cy + rest})`}>
      <circle r={R} fill="rgb(236,150,170)" stroke="rgb(150,60,90)" strokeWidth={6} /><circle r={R * 0.34} fill="rgb(120,60,140)" /></g>)}</g>;
  })}</Svg>;
};
const Stamp: React.FC<{text: string; x: number; y: number; t: number; at: number; col?: string; size?: number}> = ({text, x, y, t, at, col = RED, size = 110}) => {
  const a = clamp((t - at) / 0.06); if (a <= 0.003) return null;
  const s = 1 + 0.6 * (1 - eo((t - at) / 0.22));
  return <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y, translate: '-50% 0', rotate: '-9deg', scale: `${s}`, opacity: a, fontFamily: 'InterBlack', fontSize: size, lineHeight: `${size * 1.15}px`,
    color: col, padding: '0 34px', border: `12px solid ${col}`, borderRadius: 24, background: 'rgba(255,250,240,0.92)', whiteSpace: 'nowrap'}}>{text}</div>;
};
// gancho: el bulto tapado se infla a los 0,2 s (algo se mueve ya en el primer segundo)
const HookArt: React.FC<{t: number}> = ({t}) => {
  const puff = t > 0.2 && t < 0.8 ? Math.sin(Math.PI * (t - 0.2) / 0.6) * 0.12 : 0;
  return <>
    <Cloth x={660} y={1080} h={250} sx={1 + puff * 0.5} sy={1 + puff} />
    <Q x={850} y={870} t={t + 1} at={0} size={140} />
  </>;
};

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="body" line1="IT GROWS" line2="BACK?" sub="Which organ? Pop quiz" />
      <HookArt t={t} />
    </>;
    case 'options': {
      const tick = t > 5.1 ? Math.sin(t * 6) * 8 : 0;
      return <>
        <OptionTile x={215} letter="A" name="heart_organ" a={k(0.05)} />
        <OptionTile x={485} letter="B" name="liver_whole" a={k(1.71)} />
        <OptionTile x={755} letter="C" name="kidney" a={k(3.43)} />
        <Item lib="wifi_objects" name="clock" x={485} y={1230} h={150} a={k(5.1)} rot={tick} />
        <Label text="A, B or C?" y={390} col={TEXT} a={k(5.2)} x={485} />
      </>;
    }
    case 'rats': {
      const cut = eio((t - 2.27) / 0.5), regrow = eio((t - 3.7) / 2.8);
      const s = 1 - 0.62 * cut + 0.6 * regrow;
      const day = t < 3.67 ? 0 : Math.min(7, Math.floor((t - 3.67) / 0.4));
      return <>
        <Stand lib={LV} name="lab_rat" x={270} h={190} a={k(0.0, 0.2)} />
        <Cloth x={680} y={1170} h={230} sx={s} sy={0.4 + 0.6 * s} a={k(0.3)} />
        <Big text="−2/3" x={680} y={820} size={130} t={t} at={2.3} col={ACC} />
        {t > 3.67 && <div data-box="text" data-name="day counter" style={{position: 'absolute', left: 485, top: 300, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 150, color: TEXT, whiteSpace: 'nowrap', opacity: k(3.67, 0.15), WebkitTextStroke: '12px rgb(44,32,30)', paintOrder: 'stroke fill'}}>{`DAY ${day}`}</div>}
        <Svg a={k(6.3, 0.2)}><circle cx={680} cy={1100} r={170} fill="none" stroke={GREEN} strokeWidth={10} strokeDasharray="20 14" /></Svg>
      </>;
    }
    case 'gap': return <>
      <Cloth x={330} y={1010} h={260} a={k(0.0, 0.2)} />
      <Svg a={k(0.6)}><rect data-box="mark" data-name="missing" x={590} y={880} width={270} height={250} rx={30} fill="rgba(160,200,255,0.08)" stroke="rgb(200,226,255)" strokeWidth={8} strokeDasharray="26 18" /></Svg>
      <Label text="missing piece" y={1160} col={TEXT} a={k(0.75)} x={725} />
      <Q x={725} y={640} t={t} at={1.7} size={190} />
      <Big text="NEW WEIGHT?" y={330} size={120} t={t} at={3.35} col={ACC} />
    </>;
    case 'behind': {
      const bob = 10 * Math.sin(t * 4);
      return <>
        <Cloth x={485} y={1030} h={330} a={k(0.0, 0.2)} />
        <Svg a={k(0.4)}><path d={`M485 ${640 + bob} L485 ${800 + bob}`} stroke={ACC} strokeWidth={22} strokeLinecap="round" />
          <polyline points={`430,${760 + bob} 485,${830 + bob} 540,${760 + bob}`} fill="none" stroke={ACC} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></Svg>
        <Label text="what stayed" y={520} col={TEXT} a={k(0.7)} x={485} />
      </>;
    }
    case 'cells': return <>
      <Cells t={t} />
      <Label text="resting cells" y={330} col={TEXT} a={k(0.5) * (1 - clamp((t - 2.9) / 0.2))} x={485} />
      <Label text="swell, then split" y={330} col={ACC} a={k(3.1)} x={485} />
    </>;
    case 'shape': {
      const m = eio((t - 0.9) / 1.2);
      return <>
        <Svg a={k(0.2)}><rect x={300} y={880} width={370} height={240} rx={40} fill="none" stroke="rgba(80,40,0,0.5)" strokeWidth={8} strokeDasharray="20 14" /></Svg>
        <Cloth x={485} y={1000} h={240} sx={1 + 0.32 * m} sy={1 - 0.18 * m} a={k(0.0, 0.2)} />
        <Label text="new shape" y={620} col={TEXT} a={k(1.39)} x={485} />
        <Tick x={485} y={460} a={k(2.33)} r={60} />
      </>;
    }
    case 'size': {
      const fill = eo((t - 2.3) / 1.45);
      const shake = t > 3.75 && t < 4.1 ? 6 * Math.sin((t - 3.75) * 60) : 0;
      return <>
        <Big text="SIZE" y={300} size={170} t={t} at={1.27} col={ACC} />
        <Svg a={k(2.0)}><rect data-box="mark" data-name="bar" x={160} y={700} width={650} height={90} rx={45} fill="rgba(0,0,0,0.3)" stroke={INK} strokeWidth={8} />
          <rect x={168} y={708} width={Math.max(0, 634 * 0.78 * fill)} height={74} rx={37} fill={ACC} />
          <line x1={168 + 634 * 0.78 + shake} y1={670} x2={168 + 634 * 0.78 + shake} y2={820} stroke={TEXT} strokeWidth={10} strokeLinecap="round" /></Svg>
        <Label text="enough" y={840} col={TEXT} a={k(4.4)} x={662} />
        <Item lib="bone_steel_items" name="balance" x={330} y={1130} h={240} a={k(0.0, 0.25)} />
        <Cloth x={650} y={1150} h={180} a={k(0.3)} />
      </>;
    }
    case 'reveal': {
      const lift = eio((t - 0.05) / 0.45);
      return <>
        <Item lib={LV} name="liver_whole" x={485} y={960} h={360} a={clamp((t - 0.08) / 0.1)} />
        <div style={{position: 'absolute', inset: 0, translate: `${180 * lift}px ${-700 * lift}px`, rotate: `${18 * lift}deg`, transformOrigin: '485px 960px', opacity: 1 - lift}}>
          <Item lib={LV} name="mystery_cloth" x={485} y={960} h={420} /></div>
        <Stamp text="B" x={485} y={330} t={t} at={0.22} size={150} />
      </>;
    }
    case 'myth': {
      const fly = eo((t - 1.4) / 1.1), night = eio((t - 4.6) / 1.2), grow = eio((t - 4.9) / 1.0);
      return <>
        <div style={{position: 'absolute', inset: 0, clipPath: 'inset(780px 500px 700px 140px round 44px)'}}><Item lib={LV} name="greek_rock_chains" x={360} y={1000} h={440} a={k(0.0, 0.25)} /></div>
        <Svg a={k(0.0, 0.25)}><rect x={140} y={780} width={440} height={440} rx={44} fill="none" stroke={INK} strokeWidth={10} /></Svg>
        <Item lib="moon_items" name="sun" x={190} y={430} h={150} a={k(0.3) * (1 - night)} />
        <Item lib="moon_items" name="moon_near" x={780} y={430} h={150} a={night} />
        <Item lib={LV} name="eagle" x={880 - 160 * fly} y={380 + 260 * fly} h={200} a={k(1.4) * (1 - clamp((t - 4.3) / 0.4))} />
        <Item lib={LV} name="liver_whole" x={740} y={1060} h={70 + 60 * grow} a={k(4.6)} />
        <Label text="Prometheus" y={1236} col={TEXT} a={k(2.46)} x={360} />
      </>;
    }
    case 'donor': {
      const grow = eio((t - 4.85) / 1.6);
      return <>
        <Item lib={LV} name="medical_cooler" x={485} y={1170} h={200} a={k(0.0, 0.25)} />
        <Item lib={LV} name="liver_cut" x={285} y={840} h={110 + 90 * grow} a={k(1.17)} />
        <Item lib={LV} name="liver_cut" x={690} y={840} h={110 + 90 * grow} a={k(2.87)} rot={0} />
        <Label text="donor" y={960} col={TEXT} a={k(1.17)} x={285} />
        <Label text="patient" y={960} col={TEXT} a={k(2.87)} x={690} />
        <Label text="weeks later" y={420} col={ACC} a={k(4.0)} x={485} />
        <Svg a={k(4.85) * (1 - clamp((t - 6.6) / 0.3))}>{[285, 690].map((x) => <circle key={x} cx={x} cy={840} r={130 + 10 * Math.sin(t * 6)} fill="none" stroke={GREEN} strokeWidth={8} strokeDasharray="18 12" />)}</Svg>
      </>;
    }
    default: {
      // cierre en bucle: bandeja de quirófano y vuelta a la portada; el bulto tapado se encoge hasta su sitio del fotograma 0
      const s = 1.8 * (1 / 1.8) ** eio((t - 0.6) / 1.2);
      return <>
        <Item lib={LV} name="surgical_tray" x={560} y={860} h={150} a={k(0.0, 0.2) * (1 - clamp((t - 0.9) / 0.3))} />
        <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '660px 1080px', opacity: k(0.6, 0.3)}}>
          <Cloth x={660} y={1080} h={250} />
        </div>
      </>;
    }
  }
};
