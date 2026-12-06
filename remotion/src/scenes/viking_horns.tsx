import React from 'react';
import meta from '../../public/meta.json';
import {FPS, W, H, TEXT, ACC, INK, RED, CREAM, clamp, eo, eio, rng, Svg, Grad, Stars, Card, Landscape, Ground, Stand, Label, Item, Big, Cross, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
const VK = 'viking_w49', AY = 'ancient_youth';
// Cortes en límites de frase (tiempos de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 8 («About 900 BC», palabra 132/184): ni bronce, ni edad, ni «los vikingos no llevaban cuernos».
// Hasta 'answer' el casco sale como silueta oscura (o gris en el primer plano), portada incluida.
export const SC: [string, number, number][] = [
  ['hook', 0, 4.45], ['dig', 4.45, 9.45], ['pieces', 9.45, 14.15], ['mythfact', 14.15, 20.45], ['closeup', 20.45, 28.0],
  ['whose', 28.0, 32.25], ['compare', 32.25, 37.7], ['tar', 37.7, 42.7], ['clock', 42.7, 47.65], ['answer', 47.65, 55.6],
  ['whyq', 55.6, 59.3], ['stage', 59.3, 66.55], ['loop', 66.55, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.4;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3], [4.6, 'pop', 0.3], [8.1, 'click', 0.45], [9.65, 'tap', 0.3], [11.25, 'pop', 0.35], [12.8, 'sparkle', 0.3],
  [14.3, 'tap', 0.3], [17.25, 'pop', 0.3], [17.8, 'pop', 0.3], [19.65, 'pop', 0.35], [23.9, 'tap', 0.35], [24.45, 'tap', 0.35],
  [26.0, 'click', 0.35], [30.9, 'pop', 0.35], [33.3, 'tap', 0.3], [34.3, 'tap', 0.3], [35.3, 'tap', 0.3],
  [40.25, 'sparkle', 0.35], [44.35, 'tap', 0.3], [46.4, 'click', 0.3], [47.72, 'sparkle', 0.5], [50.2, 'tap', 0.3],
  [52.6, 'pop', 0.3], [54.9, 'click', 0.5], [57.4, 'pop', 0.3], [59.45, 'pop', 0.35], [61.0, 'tap', 0.3],
  [63.55, 'pop', 0.35], [64.25, 'pop', 0.35], [66.75, 'tap', 0.3]];

// ---------- fondos propios ----------
const Bog: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(120,128,140)" bot="rgb(176,178,170)" />
  <Svg>{[0, 1, 2].map((i) => <ellipse key={i} cx={((180 + i * 380 + T * 10) % (W + 300)) - 150} cy={380 + i * 110} rx={170} ry={38} fill="rgba(240,240,236,0.45)" />)}
    <path d="M0 1200 Q 300 1150 600 1190 T 1080 1170 L1080 1300 L0 1300 Z" fill="rgb(92,100,70)" /></Svg>
  <Ground color="rgb(74,52,36)" />
</>);
const Strata: React.FC = () => (<>
  <Grad top="rgb(70,48,34)" bot="rgb(36,24,18)" />
  <Svg>{Array.from({length: 9}).map((_, i) => { const r = rng(i + 40);
    return <path key={i} d={`M0 ${300 + i * 150} Q 270 ${280 + i * 150 + r() * 40} 540 ${300 + i * 150} T 1080 ${300 + i * 150 + r() * 30}`} fill="none" stroke="rgba(0,0,0,0.22)" strokeWidth={22} />; })}
    {Array.from({length: 14}).map((_, i) => { const r = rng(i + 90); return <ellipse key={`s${i}`} cx={r() * W} cy={250 + r() * 1300} rx={10 + r() * 16} ry={7 + r() * 9} fill="rgba(150,120,90,0.35)" />; })}</Svg>
</>);
const Sea: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(96,150,196)" bot="rgb(190,214,226)" />
  <Svg><rect x={0} y={1160} width={W} height={H} fill="rgb(40,90,130)" />
    {Array.from({length: 8}).map((_, i) => { const y = 1185 + i * 45, d = 26 * Math.sin(T * 1.1 + i);
      return <path key={i} d={`M${420 + d + (i % 3) * 110} ${y} q 70 -18 140 0 M${640 + d - (i % 2) * 80} ${y + 18} q 70 -18 140 0`} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth={6} strokeLinecap="round" />; })}
    <path d="M0 1250 Q 200 1235 330 1290 Q 380 1330 420 1400 L420 1920 L0 1920 Z" fill="rgb(214,190,140)" /><path d="M0 1250 Q 200 1235 330 1290" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth={8} /></Svg>
</>);
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 900}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 600px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const RockWall: React.FC = () => (<>
  <Grad top="rgb(150,146,140)" bot="rgb(112,106,100)" />
  <Svg>{Array.from({length: 10}).map((_, i) => { const r = rng(i + 7); const x = r() * W, y = 280 + r() * 1200;
    return <path key={i} d={`M${x} ${y} l ${40 + r() * 60} ${20 + r() * 30} l ${30 + r() * 40} ${-10 - r() * 30}`} fill="none" stroke="rgba(60,56,52,0.35)" strokeWidth={5} strokeLinecap="round" />; })}</Svg>
</>);
const Theatre: React.FC = () => (<>
  <Grad top="rgb(70,14,24)" bot="rgb(30,8,14)" />
  <Svg>{Array.from({length: 7}).map((_, i) => <rect key={i} x={i * 160 - 20} y={240} width={70} height={1300} fill="rgba(0,0,0,0.16)" />)}</Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="history" angle={T * 0.1} />;
    case 'dig': return <Bog T={T} />;
    case 'pieces': return <Strata />;
    case 'mythfact': return <Sea T={T} />;
    case 'closeup': return <Spot top="rgb(26,28,40)" bot="rgb(12,12,20)" spot="rgba(220,226,255,0.22)" />;
    case 'whose': return <Landscape sky="dusk" terrain="pines" T={T} seed={91} />;
    case 'compare': return <RockWall />;
    case 'tar': return <><Grad top="rgb(60,120,110)" bot="rgb(30,70,66)" /><Card y={560} h={760} /></>;
    case 'clock': return <><Grad top="rgb(20,30,70)" bot="rgb(10,14,36)" /><Stars T={T} seed={44} n={50} maxY={1500} /></>;
    case 'answer': return <Spot top="rgb(150,90,30)" bot="rgb(80,44,14)" spot="rgba(255,220,140,0.45)" cy={760} />;
    case 'whyq': return <><Grad top="rgb(46,30,90)" bot="rgb(20,14,50)" /><Stars T={T} seed={52} n={60} maxY={1500} /></>;
    case 'stage': return <Theatre />;
    default: return <CoverBg cat="history" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
// el casco de Veksø: silueta negra (mode 'sil'), gris oscuro sin color pero con detalles ('grey') o a color ('color')
const HW = 872 / 676;
const Helmet: React.FC<{x: number; y: number; h: number; mode: 'sil' | 'grey' | 'color'; a?: number; rot?: number; glow?: number}> = ({x, y, h, mode, a = 1, rot = 0, glow = 0.8}) => {
  if (a <= 0.003) return null;
  const f = mode === 'sil' ? `brightness(0) drop-shadow(0 0 10px rgba(255,214,150,${glow}))` : mode === 'grey' ? 'grayscale(1) brightness(0.62) contrast(1.35)' : 'none';
  return <div style={{position: 'absolute', inset: 0, filter: f}}><Item lib={VK} name="bronze_horned_helmet" x={x} y={y} h={h} a={a} rot={rot} /></div>;
};
const hp = (x: number, y: number, h: number, nx: number, ny: number): [number, number] => [x + (nx - 0.5) * h * HW, y + (ny - 0.5) * h];
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 200}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;
const Stamp: React.FC<{text: string; x: number; y: number; t: number; at: number; col?: string; size?: number}> = ({text, x, y, t, at, col = RED, size = 110}) => {
  const a = clamp((t - at) / 0.06); if (a <= 0.003) return null;
  const s = 1 + 0.6 * (1 - eo((t - at) / 0.22));
  return <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y, translate: '-50% 0', rotate: '-9deg', scale: `${s}`, opacity: a, fontFamily: 'InterBlack', fontSize: size, lineHeight: `${size * 1.15}px`,
    color: col, padding: '0 30px', border: `12px solid ${col}`, borderRadius: 24, background: 'rgba(255,250,240,0.92)', whiteSpace: 'nowrap'}}>{text}</div>;
};
const TagCard: React.FC<{x: number; y: number; text: string; a: number}> = ({x, y, text, a}) => a <= 0.003 ? null : (
  <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y + (1 - eo(a)) * 40, translate: '-50% 0', opacity: a, width: 290, textAlign: 'center', fontFamily: 'InterBlack', fontSize: 72, lineHeight: '120px',
    color: INK, background: CREAM, border: `8px solid ${INK}`, borderRadius: 26, boxShadow: '8px 10px 0 rgba(0,0,0,0.3)'}}>{text}</div>
);
const Spade: React.FC<{x: number; y: number; a: number; dip: number}> = ({x, y, a, dip}) => (
  <Svg a={a}><g transform={`translate(${x} ${y + dip}) rotate(-14)`}>
    <rect x={-9} y={-330} width={18} height={250} rx={8} fill="rgb(150,104,60)" stroke={INK} strokeWidth={6} />
    <rect x={-44} y={-350} width={88} height={22} rx={10} fill="rgb(150,104,60)" stroke={INK} strokeWidth={6} />
    <path d="M-48 -90 L48 -90 L40 20 Q 0 46 -40 20 Z" fill="rgb(160,166,172)" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g></Svg>
);
const Crack: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 1}) => (
  <Svg a={a}>{Array.from({length: 6}).map((_, i) => { const g = (i / 6) * Math.PI * 2 + 0.3;
    return <line key={i} x1={x + Math.cos(g) * 30 * s} y1={y + Math.sin(g) * 30 * s} x2={x + Math.cos(g) * 75 * s} y2={y + Math.sin(g) * 75 * s} stroke={ACC} strokeWidth={10} strokeLinecap="round" />; })}</Svg>
);
const Shards: React.FC<{cx: number; cy: number; a: number; gather: number}> = ({cx, cy, a, gather}) => {
  const r = rng(13);
  return <Svg a={a}>{Array.from({length: 9}).map((_, i) => { const dx = (r() - 0.5) * 560, dy = (r() - 0.5) * 300, s = 30 + r() * 34, rot = r() * 360;
    const x = cx + dx * (1 - gather), y = cy + dy * (1 - gather);
    return <polygon key={i} points={`${-s},${-s * 0.4} ${s * 0.6},${-s * 0.8} ${s},${s * 0.3} ${-s * 0.3},${s * 0.7}`} transform={`translate(${x} ${y}) rotate(${rot})`} fill="rgb(24,20,18)" stroke="rgba(255,214,150,0.6)" strokeWidth={4} />; })}</Svg>;
};
const Lens: React.FC<{x: number; y: number; R: number; a: number}> = ({x, y, R, a}) => (
  <Svg a={a}><line x1={x + R * 0.7} y1={y + R * 0.7} x2={x + R * 1.6} y2={y + R * 1.6} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <circle cx={x} cy={y} r={R} fill="rgba(220,240,255,0.22)" stroke={INK} strokeWidth={14} /></Svg>
);
const BirchTree: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <Svg a={a}>
    <ellipse cx={x} cy={y - 330} rx={150} ry={130} fill="rgb(120,176,80)" stroke={INK} strokeWidth={7} />
    <rect data-box="mark" data-name="birch" x={x - 26} y={y - 230} width={52} height={230} fill="rgb(246,244,236)" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={x - 26 + (i % 2) * 20} y={y - 200 + i * 52} width={22} height={9} fill={INK} />)}
  </Svg>
);
const TarDrop: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <Svg a={a}><path d={`M${x} ${y - 60 * s} C ${x + 44 * s} ${y - 8 * s}, ${x + 42 * s} ${y + 40 * s}, ${x} ${y + 42 * s} C ${x - 42 * s} ${y + 40 * s}, ${x - 44 * s} ${y - 8 * s}, ${x} ${y - 60 * s} Z`}
    fill="rgb(70,40,20)" stroke={INK} strokeWidth={6} /><ellipse cx={x - 14 * s} cy={y + 4 * s} rx={8 * s} ry={13 * s} fill="rgba(255,200,140,0.5)" /></Svg>
);
// pinturas rupestres (arte antiguo con el que se comparaban los cascos): barco y figuras grabadas en la roca
const Carving: React.FC<{kind: number; x: number; y: number; a: number}> = ({kind, x, y, a}) => (
  <Svg a={a}><g data-box="mark" data-name={`carving${kind}`} transform={`translate(${x} ${y})`} fill="none" stroke="rgb(236,226,200)" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
    {kind === 0 && <><path d="M-120 0 Q 0 50 120 0" /><path d="M-120 0 L-150 -50 M120 0 L150 -50" />{[-80, -40, 0, 40, 80].map((d) => <path key={d} d={`M${d} 12 L${d} -30`} />)}</>}
    {kind === 1 && <><circle cx={0} cy={-70} r={18} /><path d="M0 -52 L0 30 M0 30 L-30 80 M0 30 L30 80 M-45 -20 L45 -20" /><path d="M-14 -86 Q -40 -120 -20 -140 M14 -86 Q 40 -120 20 -140" /></>}
    {kind === 2 && <><circle cx={0} cy={0} r={50} /><circle cx={0} cy={0} r={22} />{Array.from({length: 8}).map((_, i) => { const g = (i / 8) * Math.PI * 2; return <path key={i} d={`M${Math.cos(g) * 62} ${Math.sin(g) * 62} L${Math.cos(g) * 86} ${Math.sin(g) * 86}`} />; })}</>}
  </g></Svg>
);
const Notes: React.FC<{t: number; a: number}> = ({t, a}) => (
  <Svg a={a}>{[0, 1, 2].map((i) => { const x = 230 + i * 260, y = 1200 - 24 * Math.sin(t * 2 + i * 1.3);
    return <g key={i} data-box="mark" data-name={`note${i}`}><ellipse cx={x} cy={y + 60} rx={30} ry={22} fill={ACC} stroke={INK} strokeWidth={5} transform={`rotate(-20 ${x} ${y + 60})`} />
      <line x1={x + 26} y1={y + 52} x2={x + 26} y2={y - 50} stroke={INK} strokeWidth={8} /><path d={`M${x + 26} ${y - 50} q 40 10 36 50`} fill="none" stroke={INK} strokeWidth={8} /></g>; })}</Svg>
);
const Curtains: React.FC<{open: number; x: number; y: number; w: number; h: number}> = ({open, x, y, w, h}) => (
  <Svg a={1 - clamp((open - 0.97) / 0.03)}>
    <rect x={x - w / 2} y={y - h / 2} width={(w / 2) * (1 - open)} height={h} fill="rgb(176,30,40)" stroke={INK} strokeWidth={6} />
    <rect x={x + (w / 2) * open} y={y - h / 2} width={(w / 2) * (1 - open)} height={h} fill="rgb(176,30,40)" stroke={INK} strokeWidth={6} />
  </Svg>
);
// gancho: la silueta asoma de la turbera con un saltito a los 0,2 s (algo se mueve ya en el primer segundo)
const HookArt: React.FC<{t: number}> = ({t}) => {
  const hop = t > 0.2 && t < 0.7 ? Math.sin(Math.PI * (t - 0.2) / 0.5) * 30 : 0;
  return <>
    <Item lib={VK} name="peat_bog" x={660} y={1165} h={250} />
    <Helmet x={640} y={945 - hop} h={170} mode="sil" />
    <Q x={862} y={880} t={t + 1} at={0} size={140} />
  </>;
};

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="history" line1="VIKING" line2="HORNS?" sub="Found in a Danish bog" />
      <HookArt t={t} />
    </>;
    case 'dig': {
      const dip = 60 * eio((t - 3.2) / 0.4);
      return <>
        <Item lib={VK} name="peat_bog" x={485} y={880} h={600} a={k(0.0, 0.2)} />
        <Big text="1942" y={290} size={170} t={t} at={0.15} col={TEXT} />
        <Spade x={690} y={1000} a={k(1.2)} dip={dip} />
        <Crack x={640} y={1080} a={clamp((t - 3.62) / 0.08) * (1 - clamp((t - 4.4) / 0.4))} s={1.1} />
      </>;
    }
    case 'pieces': {
      const gather = eio((t - 1.5) / 0.7);
      return <>
        <Shards cx={485} cy={950} a={k(0.0, 0.2) * (1 - clamp((t - 2.0) / 0.25))} gather={gather} />
        <Helmet x={300} y={950} h={250} mode="sil" a={k(1.9)} />
        <Helmet x={670} y={950} h={250} mode="sil" a={k(2.1)} />
        <Big text="2 HELMETS" y={330} size={140} t={t} at={1.85} col={ACC} />
        <Svg a={k(3.3) * (1 - clamp((t - 4.2) / 0.4))}>{[300, 670].map((cx) => [hp(cx, 950, 250, 0.05, 0.04), hp(cx, 950, 250, 0.95, 0.04)].map(([x, y], j) => <circle key={`${cx}-${j}`} cx={x} cy={y} r={20 + 8 * Math.sin(t * 8)} fill="none" stroke={ACC} strokeWidth={7} />))}</Svg>
        <Label text="long horns" y={620} col={TEXT} a={k(2.9)} x={485} />
      </>;
    }
    case 'mythfact': {
      const sail = 60 * (1 - eo(t / 0.9));
      return <>
        <Item lib={VK} name="longship" x={640} y={1080 + sail} h={330} a={k(0.0, 0.3)} />
        <Stand lib={AY} name="front" x={200} h={330} a={k(0.3)} />
        <TagCard x={330} y={380} text="MYTH" a={k(3.05)} />
        <TagCard x={660} y={380} text="FACT" a={k(3.6)} />
        <Q x={495} y={560} t={t} at={5.45} size={180} />
      </>;
    }
    case 'closeup': {
      const z = 1.0 * (1.15 / 1.0) ** eio((t - 0.2) / 6.5);
      const [ex1, ey1] = hp(485, 900, 440, 0.436, 0.6), [ex2, ey2] = hp(485, 900, 440, 0.694, 0.6), [bx, by] = hp(485, 900, 440, 0.596, 0.76);
      const zp = (x: number, y: number): [number, number] => [485 + (x - 485) * z, 820 + (y - 820) * z];
      const [e1x, e1y] = zp(ex1, ey1), [e2x, e2y] = zp(ex2, ey2), [bkx, bky] = zp(bx, by);
      return <>
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '485px 820px'}}><Helmet x={485} y={900} h={440} mode="grey" a={k(0.0, 0.25)} /></div>
        <Svg a={k(3.4, 0.2)}>{[[e1x, e1y], [e2x, e2y]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={70 * z} fill="none" stroke={ACC} strokeWidth={9} strokeDasharray="22 14" />)}</Svg>
        <Label text="eyes" y={360} col={TEXT} a={k(3.4)} x={485} />
        <Svg a={k(3.95, 0.2)}><path d={`M${bkx} ${1170} L${bkx} ${bky + 50}`} stroke={ACC} strokeWidth={12} strokeLinecap="round" /><circle cx={bkx} cy={bky + 50} r={14} fill={ACC} /></Svg>
        <Label text="beak" y={1180} col={TEXT} a={k(3.95)} x={bkx} />
        <Item lib={VK} name="round_shield" x={800} y={1240} h={150} a={k(5.4)} />
        <Svg a={k(6.3, 0.15)}><circle cx={800} cy={1240} r={88} fill="none" stroke={RED} strokeWidth={14} /><line x1={738} y1={1302} x2={862} y2={1178} stroke={RED} strokeWidth={14} strokeLinecap="round" /></Svg>
      </>;
    }
    case 'whose': {
      const rise = 40 * eio(t / 1.2);
      return <>
        <Svg><rect data-box="mark" data-name="altar" x={300} y={1120} width={370} height={180} rx={14} fill="rgb(120,112,104)" stroke={INK} strokeWidth={8} />
          <rect x={270} y={1090} width={430} height={40} rx={10} fill="rgb(150,142,132)" stroke={INK} strokeWidth={8} /></Svg>
        <Helmet x={485} y={960 - rise} h={280} mode="sil" glow={0.6 + 0.3 * Math.sin(t * 3)} />
        <Big text="WHOSE?" y={330} size={150} t={t} at={2.85} col={ACC} />
      </>;
    }
    case 'compare': return <>
      <Helmet x={280} y={760} h={230} mode="sil" a={k(0.0, 0.2)} />
      <Carving kind={0} x={690} y={720} a={k(0.9)} />
      <Carving kind={1} x={280} y={1170} a={k(1.9)} />
      <Carving kind={2} x={690} y={1110} a={k(2.9)} />
      <Big text="=" y={850} size={150} x={485} t={t} at={1.2} col={ACC} />
      <Label text="ancient art" y={420} col={TEXT} a={k(3.85)} x={485} />
    </>;
    case 'tar': {
      const [hx, hy] = hp(485, 960, 560, 0.105, 0.36);
      const slide = eio((t - 0.6) / 1.6);
      const lx = 760 + (hx - 760) * slide, ly = 1120 + (hy - 1120) * slide;
      return <>
        <Helmet x={485} y={960} h={560} mode="sil" glow={0.5} a={k(0.0, 0.2)} />
        <Lens x={lx} y={ly} R={78} a={k(0.4)} />
        <TarDrop x={hx} y={hy + 4} s={0.55} a={k(2.5)} />
        <Label text="birch tar" y={620} col={TEXT} a={k(3.05)} x={330} />
      </>;
    }
    case 'clock': {
      const r = rng(Math.floor(t * 12) + 3);
      const spin = t > 3.35;
      const yr = spin ? `${Math.floor(r() * 9)}${Math.floor(r() * 9)}${Math.floor(r() * 9)}${Math.floor(r() * 9)}` : '????';
      return <>
        <BirchTree x={260} y={1240} a={k(0.0, 0.2)} />
        <Svg a={k(0.8)}><path d="M420 1060 Q 520 1000 600 1060" fill="none" stroke={TEXT} strokeWidth={12} strokeLinecap="round" /><polyline points="565,1030 605,1064 560,1088" fill="none" stroke={TEXT} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></Svg>
        <TarDrop x={720} y={1090} s={1.3} a={k(0.9)} />
        <Label text="carbon dating" y={1200} col={TEXT} a={k(1.6)} x={700} />
        {t > 3.2 && <div data-box="text" data-name="year counter" style={{position: 'absolute', left: 485, top: 430, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 190, color: ACC, whiteSpace: 'nowrap', opacity: k(3.2, 0.15), WebkitTextStroke: '12px rgb(44,32,30)', paintOrder: 'stroke fill'}}>{yr}</div>}
        <Label text="how old?" y={680} col={TEXT} a={k(3.25)} x={485} />
      </>;
    }
    case 'answer': {
      const flash = clamp(1 - (t - 0.05) / 0.6) * (t >= 0.05 ? 1 : 0);
      const bar = eio((t - 2.0) / 1.6);
      return <>
        <Helmet x={485} y={800} h={320} mode={t < 0.05 ? 'sil' : 'color'} />
        <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle 330px at 485px 800px, rgba(255,246,210,0.95), transparent)', opacity: flash}} />
        <div style={{position: 'absolute', inset: 0, opacity: 1 - clamp((t - 6.95) / 0.25)}}><Big text="900 BC" y={300} size={150} t={t} at={0.33} col={ACC} /></div>
        <Label text="Bronze Age" y={980} col={TEXT} a={k(2.2)} x={485} />
        <Svg a={k(2.0)}><line x1={160} y1={1140} x2={160 + 650 * bar} y2={1140} stroke={TEXT} strokeWidth={14} strokeLinecap="round" />
          <circle cx={160} cy={1140} r={20} fill={ACC} stroke={INK} strokeWidth={6} />{bar > 0.98 && <circle cx={810} cy={1140} r={20} fill={ACC} stroke={INK} strokeWidth={6} />}</Svg>
        <Label text="~1,700 years" y={1170} col={TEXT} a={k(3.5)} x={485} />
        <Item lib={VK} name="longship" x={800} y={1040} h={150} a={k(5.7)} />
        <Stamp text="MYTH" x={485} y={478} t={t} at={7.25} size={90} />
      </>;
    }
    case 'whyq': return <>
      <Item lib={VK} name="horned_helmet" x={485} y={930} h={380} a={k(0.0, 0.2)} />
      <Stamp text="MYTH" x={485} y={478} t={t + 8} at={0} size={90} />
      <Q x={800} y={700} t={t} at={1.8} size={200} />
      <Notes t={t} a={k(2.35) * (1 - clamp((t - 3.4) / 0.3))} />
    </>;
    case 'stage': {
      const open = eio((t - 0.15) / 0.8);
      return <>
        <Item lib={VK} name="opera_stage" x={485} y={830} h={540} />
        <Curtains open={open} x={485} y={840} w={500} h={450} />
        <Big text="1876" y={250} size={150} t={t} at={0.17} col={TEXT} />
        <Label text="Wagner's Ring" y={440} col={TEXT} a={k(2.6)} x={485} />
        <Item lib={VK} name="costume_sketch" x={200} y={1225} h={220} a={k(1.65)} rot={4} />
        <Item lib={VK} name="horned_helmet" x={485} y={1225} h={150} a={k(4.2)} />
        <Item lib={VK} name="winged_helmet" x={740} y={1225} h={150} a={k(4.9)} />
      </>;
    }
    default: {
      // cierre en bucle: vuelve la turbera de la portada y la silueta se hunde hasta su sitio del fotograma 0
      const s = 0.5 * (1 / 0.5) ** eio(t / 1.6);
      return <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '650px 1060px'}}>
        <Item lib={VK} name="peat_bog" x={660} y={1165} h={250} />
        <Helmet x={640} y={945} h={170} mode="sil" a={k(0.6)} />
      </div>;
    }
  }
};
