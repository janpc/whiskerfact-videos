import React from 'react';
import meta from '../../public/meta.json';
import {Img, staticFile} from 'remotion';
import {FPS, W, TEXT, ACC, INK, CREAM, RED, GREEN, clamp, eo, eio, rng, Svg, Grad, Stars, Card, Ground, Label, Item, Big, Cross, Tick, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
const AP = 'apollo_w49', MI = 'moon_items', WO = 'wifi_objects', WK = 'week_w48';
// cortes en límites de frase (la voz entra a los 0,3 s del vídeo); la frase 7 (8,6 s) se parte en su coma: «…working memory, | around two million…»
export const SC: [string, number, number][] = [
  ['hook', 0, 3.4], ['console', 3.4, 6.7], ['factory', 6.7, 13.57], ['thread', 13.57, 18.6], ['months', 18.6, 22.55],
  ['lock', 22.55, 30.12], ['hands', 30.12, 36.45], ['kb', 36.45, 42.1], ['phone', 42.1, 45.38], ['moon', 45.38, 53.32],
  ['secret', 53.32, 57.65], ['rings', 57.65, 61.26], ['loop', 61.26, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.4;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'sparkle', 0.3], [3.85, 'pop', 0.35], [6.97, 'tap', 0.3], [11.95, 'sparkle', 0.3],
  [15.1, 'tap', 0.3], [16.1, 'tap', 0.3], [17.1, 'tap', 0.3],
  [19.05, 'tap', 0.3], [19.45, 'tap', 0.3], [19.85, 'tap', 0.3], [20.8, 'pop', 0.3],
  [25.41, 'click', 0.45], [27.8, 'pop', 0.3], [28.82, 'pop', 0.3],
  [32.4, 'sparkle', 0.3], [34.4, 'click', 0.35], [38.29, 'pop', 0.35], [40.21, 'pop', 0.3],
  [42.4, 'whoosh', 0.35], [44.75, 'sparkle', 0.3],
  [48.4, 'tap', 0.35], [50.05, 'tap', 0.25], [50.35, 'tap', 0.25], [50.65, 'tap', 0.25], [50.95, 'tap', 0.25], [51.25, 'tap', 0.25], [51.55, 'tap', 0.25],
  [53.9, 'pop', 0.3], [57.85, 'click', 0.4], [59.7, 'click', 0.4], [63.0, 'sparkle', 0.3]];

// ---------- fondos propios ----------
const Mission: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(18,34,58)" bot="rgb(10,18,34)" />
  <Svg>{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={260 + i * 110} x2={W} y2={260 + i * 110} stroke="rgba(120,200,255,0.08)" strokeWidth={3} />)}
    {Array.from({length: 10}).map((_, i) => <line key={`v${i}`} x1={i * 120} y1={0} x2={i * 120} y2={1920} stroke="rgba(120,200,255,0.06)" strokeWidth={3} />)}
    <rect x={0} y={(T * 60) % 1920} width={W} height={6} fill="rgba(140,220,255,0.12)" /></Svg>
</>);
const Factory: React.FC = () => (<>
  <Grad top="rgb(196,150,104)" bot="rgb(160,112,76)" />
  <Svg>{[0, 1, 2].map((i) => <g key={i}><rect x={90 + i * 320} y={300} width={240} height={330} rx={8} fill="rgb(236,214,160)" stroke="rgb(110,74,50)" strokeWidth={10} />
    <line x1={210 + i * 320} y1={300} x2={210 + i * 320} y2={630} stroke="rgb(110,74,50)" strokeWidth={8} /><line x1={90 + i * 320} y1={465} x2={330 + i * 320} y2={465} stroke="rgb(110,74,50)" strokeWidth={8} /></g>)}
    <rect x={0} y={1180} width={W} height={34} fill="rgb(120,80,52)" /></Svg>
  <Ground color="rgb(96,62,42)" />
</>);
const Weave: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(18,84,92)" bot="rgb(10,46,56)" />
  <Svg>{Array.from({length: 9}).map((_, i) => { const y = 300 + i * 150; const pts = Array.from({length: 40}).map((__, k) => `${k * 28},${y + 16 * Math.sin(k * 0.6 + i + T * 0.6)}`).join(' ');
    return <polyline key={i} points={pts} fill="none" stroke="rgba(230,150,90,0.13)" strokeWidth={6} />; })}</Svg>
</>);
const Steel: React.FC = () => (<>
  <Grad top="rgb(70,86,110)" bot="rgb(40,50,70)" />
  <Svg>{Array.from({length: 6}).map((_, i) => <g key={i}><circle cx={80} cy={320 + i * 220} r={10} fill="rgba(255,255,255,0.15)" /><circle cx={1000} cy={320 + i * 220} r={10} fill="rgba(255,255,255,0.15)" /></g>)}</Svg>
</>);
const Peach: React.FC = () => (<>
  <Grad top="rgb(250,190,140)" bot="rgb(214,110,96)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 520px 460px at 485px 860px, rgba(255,240,210,0.55), transparent)'}} />
</>);
const Violet: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(64,36,110)" bot="rgb(30,16,60)" />
  <Svg>{Array.from({length: 16}).map((_, i) => { const r = rng(i + 40); return <rect key={i} x={r() * W} y={300 + ((r() * 1200 + T * 30 * (1 + r())) % 1200)} width={8} height={8} fill="rgba(200,170,255,0.25)" />; })}</Svg>
</>);
const Space: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(4,6,22)" bot="rgb(16,18,44)" />
  <Stars T={T} seed={33} n={100} maxY={1800} />
</>);
const Copper: React.FC = () => (<>
  <Grad top="rgb(90,44,28)" bot="rgb(40,20,16)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 420px 420px at 485px 860px, rgba(255,170,90,0.25), transparent)'}} />
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="tech" angle={T * 0.1} />;
    case 'console': return <Mission T={T} />;
    case 'factory': return <Factory />;
    case 'thread': return <Weave T={T} />;
    case 'months': return <><Grad top="rgb(170,60,64)" bot="rgb(110,30,44)" /><Card y={300} h={1010} /></>;
    case 'lock': return <Steel />;
    case 'hands': return <Peach />;
    case 'kb': return <><Grad top="rgb(24,90,60)" bot="rgb(12,50,34)" /><Card y={300} h={1010} /></>;
    case 'phone': return <Violet T={T} />;
    case 'moon': return <><Space T={T} />
      <div style={{position: 'absolute', left: 485 - 320, top: 580, width: 640, height: 640, borderRadius: 36, overflow: 'hidden', border: `8px solid ${INK}`, boxShadow: '10px 14px 0 rgba(0,0,0,0.35)'}}>
        <Img src={staticFile(`spr/${MI}__moon_surface.png`)} style={{width: '100%', height: '100%'}} /></div></>;
    case 'secret': return <Copper />;
    default: return <><Grad top="rgb(40,90,170)" bot="rgb(20,46,100)" /><Card y={300} h={1010} /></>;
  }
};

// ---------- piezas dibujadas en código ----------
// destello que recorre el hilo (se mueve desde el primer fotograma)
const Glint: React.FC<{cx: number; cy: number; s: number; T: number; a?: number}> = ({cx, cy, s, T, a = 1}) => {
  const p = (T * 0.55) % 1.4 - 0.2;
  return <Svg a={a}><defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stopColor="rgba(255,240,200,0)" /><stop offset="0.5" stopColor="rgba(255,240,200,0.75)" /><stop offset="1" stopColor="rgba(255,240,200,0)" /></linearGradient></defs>
    <rect x={cx - s / 2 + p * s - 50} y={cy - s / 2 + 10} width={100} height={s - 20} fill="url(#gl)" transform={`rotate(18 ${cx} ${cy})`} style={{mixBlendMode: 'screen'}} /></Svg>;
};
const Lock: React.FC<{x: number; y: number; s: number; shut: number; a: number}> = ({x, y, s, shut, a}) => (
  <Svg a={a}>
    <path data-box="mark" data-name="lock" d={`M${x - 42 * s} ${y - 20 * s - (1 - shut) * 40 * s} V${y - 60 * s - (1 - shut) * 40 * s} A${42 * s} ${42 * s} 0 0 1 ${x + 42 * s} ${y - 60 * s - (1 - shut) * 40 * s} V${y - 20 * s}`} fill="none" stroke={INK} strokeWidth={18 * s} strokeLinecap="round" />
    <rect x={x - 70 * s} y={y - 20 * s} width={140 * s} height={110 * s} rx={18 * s} fill="rgb(250,204,21)" stroke={INK} strokeWidth={8 * s} />
    <circle cx={x} cy={y + 25 * s} r={13 * s} fill={INK} /><rect x={x - 5 * s} y={y + 25 * s} width={10 * s} height={34 * s} fill={INK} />
  </Svg>
);
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 220}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  const pop = (a: number) => clamp((t - a) / 0.15);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="tech" line1="WOVEN" line2="CODE" sub="It reached the Moon" />
      <Item lib={AP} name="rope_memory" x={660} y={1070} h={400} rot={Math.sin(T * 1.4) * 2} />
      <Glint cx={660} cy={1070} s={380} T={T + 0.5} />
    </>;
    case 'console': return <>
      <Item lib={AP} name="agc_console" x={485} y={930} h={520} a={k(0.05)} />
      <Q x={820} y={300} t={t} at={0.45} size={240} />
      <Label text="a program?" y={1210} col={TEXT} a={k(1.2)} x={485} />
    </>;
    case 'factory': {
      const unroll = eio((t - 4.0) / 1.6);
      const r = rng(4);
      return <>
        <Big text="MASSACHUSETTS" y={250} size={110} t={t} at={0.25} col={TEXT} />
        <Item lib={AP} name="copper_spool" x={330} y={960} h={440} a={k(0.05)} />
        <Svg a={k(3.9)}><path d={`M430 1060 Q ${520 + 200 * unroll} ${1120 - 80 * unroll}, ${470 + 380 * unroll} ${900 - 40 * unroll}`} fill="none" stroke="rgb(214,124,64)" strokeWidth={9} strokeLinecap="round" /></Svg>
        <Svg>{Array.from({length: 5}).map((_, i) => { const a = pop(5.2 + i * 0.12); const x = 620 + i * 52 + r() * 6, y = 560 + (i % 2) * 40;
          return a > 0 ? <ellipse key={i} cx={x} cy={y} rx={24 * a} ry={18 * a} fill="none" stroke="rgb(60,60,70)" strokeWidth={12} /> : null; })}</Svg>
        <Label text="mostly women" y={460} col={ACC} a={k(2.8)} x={700} />
        <Label text="tiny rings" y={660} col={TEXT} a={k(5.25)} x={720} />
      </>;
    }
    case 'thread': {
      const z = 0.85 * (1.2 / 0.85) ** eio(t / 5.0);
      const step = Math.floor(clamp((t - 1.5) / 3.0) * 3);
      return <>
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '485px 860px'}}><Item lib={AP} name="rope_memory" x={485} y={860} h={520} a={k(0.05)} /></div>
        <Svg a={k(0.3)}><rect x={225 + step * 140} y={600} width={120} height={520} rx={20} fill="rgba(250,204,21,0.18)" stroke={ACC} strokeWidth={8} /></Svg>
        <Big text="RING BY RING" y={250} size={120} t={t} at={0.3} col={ACC} />
      </>;
    }
    case 'months': {
      const flips = Math.floor(clamp((t - 0.4) / 1.3) * 3);
      return <>
        <Item lib={WK} name="wall_calendar" x={485} y={760} h={430} a={k(0.05)} rot={flips % 2 ? -3 : 3} />
        <Big text="MONTHS" y={330} size={140} t={t} at={1.1} col={TEXT} />
        <Item lib={AP} name="rope_memory" x={720} y={1150} h={200} a={k(2.0)} />
        <Q x={300} y={1010} t={t} at={2.15} size={200} />
      </>;
    }
    case 'lock': {
      const shut = eio((t - 2.75) / 0.25);
      return <>
        <Item lib={AP} name="rope_memory" x={390} y={800} h={480} a={k(0.05)} />
        <Lock x={790} y={700} s={1.1} shut={shut} a={k(1.6)} />
        <Big text="LOCKED IN" y={250} size={120} t={t} at={2.9} col={ACC} />
        <Label text="crash" y={1130} col={TEXT} a={k(4.2)} x={300} />
        <Cross x={300} y={1260} a={pop(5.2)} r={46} />
        <Label text="update" y={1130} col={TEXT} a={k(5.6)} x={680} />
        <Cross x={680} y={1260} a={pop(6.25)} r={46} />
      </>;
    }
    case 'hands': {
      const lift = eio((t - 0.2) / 1.2);
      const into = eio((t - 3.3) / 0.8);
      return <>
        <Item lib={AP} name="agc_console" x={485} y={1000} h={420} a={k(4.2)} />
        <div style={{position: 'absolute', inset: 0, translate: `0 ${-80 * lift + 260 * into}px`, scale: `${1 - 0.55 * into}`, transformOrigin: '485px 760px'}}>
          <Item lib={AP} name="rope_memory" x={485} y={760} h={420} a={1 - into} />
        </div>
        <Label text="hold it" y={330} col={TEXT} a={k(1.9) * (1 - into)} x={485} />
        <Big text="TINY" y={300} size={150} t={t} at={4.6} col={ACC} />
      </>;
    }
    case 'kb': return <>
      <Item lib={AP} name="agc_console" x={290} y={820} h={340} a={k(0.05)} />
      <Big text="72 KB" x={690} y={430} size={130} t={t} at={1.8} col={ACC} />
      <Label text="program" y={620} col={TEXT} a={k(2.0)} x={690} />
      <Big text="4 KB" x={690} y={760} size={130} t={t} at={3.7} col={TEXT} />
      <Label text="working memory" y={1170} col={TEXT} a={k(3.8)} x={485} />
    </>;
    case 'phone': {
      const grow = eio((t - 0.6) / 1.4);
      return <>
        <Item lib={AP} name="agc_console" x={260} y={1060} h={240} a={k(0.05)} />
        <Item lib={WO} name="phone" x={700} y={1060} h={300} a={k(0.05)} />
        <Svg>
          <rect data-box="mark" data-name="bar4kb" x={230} y={900} width={60} height={4} fill={GREEN} stroke={INK} strokeWidth={4} />
          <rect data-box="mark" data-name="bar8gb" x={670} y={880 - 520 * grow} width={60} height={520 * grow + 4} fill={RED} stroke={INK} strokeWidth={4} />
        </Svg>
        <Label text="4 KB" y={790} col={TEXT} a={k(0.3)} x={260} />
        <Label text="8 GB" y={290} col={TEXT} a={k(1.6)} x={560} />
        <Big text="2 MILLION" y={430} size={110} t={t} at={1.2} col={ACC} x={370} />
        <Label text="times more" y={580} col={TEXT} a={k(1.4)} x={370} />
      </>;
    }
    case 'moon': {
      const land = eio((t - 0.4) / 2.6);
      return <>
        <Item lib={MI} name="lander" x={485} y={360 + 590 * land} h={260} a={k(0.2)} />
        <Svg a={k(0.4) * (1 - clamp((t - 2.9) / 0.3))}>{[0, 1, 2].map((i) => <line key={i} x1={455 + i * 30} y1={500 + 590 * land} x2={445 + i * 40} y2={550 + 590 * land} stroke="rgba(255,190,90,0.8)" strokeWidth={8} strokeLinecap="round" />)}</Svg>
        {Array.from({length: 6}).map((_, i) => <Tick key={i} x={215 + i * 108} y={330} a={pop(4.65 + i * 0.3)} r={40} />)}
        <Big text="JULY 1969" y={440} size={100} t={t} at={6.3} col={TEXT} />
      </>;
    }
    case 'secret': {
      const d = eio((t - 0.6) / 2.6);
      return <>
        <Svg><path data-box="mark" data-name="wire" d="M150 1120 C 300 760, 420 1120, 500 860 S 640 700, 700 660" fill="none" stroke="rgb(222,130,66)" strokeWidth={22} strokeLinecap="round" strokeDasharray={`${1000 * d} 1100`} /></Svg>
        <Big text="THE PATH" y={250} size={130} t={t} at={0.5} col={ACC} />
        <Q x={840} y={430} t={t} at={2.6} size={200} />
      </>;
    }
    case 'rings': return <>
      <Item lib={AP} name="core_ring_through" x={290} y={790} h={300} a={k(0.05)} />
      <Big text="1" x={290} y={360} size={180} t={t} at={0.15} col={ACC} />
      <Label text="through" y={1050} col={TEXT} a={k(0.3)} x={290} />
      <Item lib={AP} name="core_ring_around" x={700} y={790} h={320} a={k(1.95)} />
      <Big text="0" x={700} y={360} size={180} t={t} at={2.0} col={TEXT} />
      <Label text="around" y={1050} col={TEXT} a={k(2.1)} x={700} />
    </>;
    default: {
      const out = eio((t - 1.4) / 0.6);
      const s = 0.12 * (1 / 0.12) ** eio((t - 1.6) / 1.6);
      return <>
        <Item lib={AP} name="copper_spool" x={660} y={1000} h={420 * (1 - 0.6 * out)} a={k(0.05) * (1 - out)} />
        <Big text="NO SLIPS" y={450} size={140} t={t} at={0.6} col={ACC} />
        <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '660px 1070px', opacity: clamp((t - 1.6) / 0.2)}}><Item lib={AP} name="rope_memory" x={660} y={1070} h={400} /></div>
      </>;
    }
  }
};
