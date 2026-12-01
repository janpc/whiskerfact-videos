import React from 'react';
import {Img, staticFile} from 'remotion';
import meta from '../../public/meta.json';
import {FPS, W, H, TEXT, ACC, INK, CREAM, RED, GREEN, clamp, eo, eio, rng, Svg, Grad, Stars, Card, Rays, Landscape, Ground, Stand, Title, Label, Item, Big, Tick, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
const KN = 'knuckles_w49', MQ = 'mammoth_quiz_items', MI = 'moon_items', CB = 'child_boy', SCI = 'scientist', YM = 'young_man', CG = 'child_girl';
// cortes en límites de frase (tiempos de voz + 0,3 s de entrada)
export const SC: [string, number, number][] = [
  ['hook', 0, 4.15], ['myth', 4.15, 9.7], ['unger', 9.7, 15.35], ['compare', 15.35, 21.6], ['honest', 21.6, 25.05], ['studies', 25.05, 31.95],
  ['swell', 31.95, 36.2], ['pop', 36.2, 42.25], ['bubble', 42.25, 47.75], ['mri', 47.75, 51.55], ['argue', 51.55, 57.25], ['refill', 57.25, 63.5],
  ['trophy', 63.5, 66.15], ['loop', 66.15, DUR],
];
export const CATS = new Set(['hook', 'trophy', 'loop']);
export const SWAP_AT = 2.6;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3], [4.3, 'click', 0.5], [12.75, 'pop', 0.3], [13.05, 'pop', 0.3], [17.75, 'sparkle', 0.35], [23.4, 'tap', 0.4],
  [29.6, 'tap', 0.35], [45.75, 'pop', 0.5], [48.1, 'tap', 0.4], [51.7, 'pop', 0.4], [62.5, 'click', 0.45], [63.75, 'sparkle', 0.4]];

// ---------- fondos propios ----------
const Clinic: React.FC<{wall: string; wall2: string; floor: string}> = ({wall, wall2, floor}) => (<>
  <Grad top={wall} bot={wall2} />
  <Svg>
    <rect x={0} y={1040} width={W} height={22} fill="rgba(255,255,255,0.35)" />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 190 + 20} y={1062} width={150} height={238} rx={6} fill="rgba(0,0,0,0.06)" />)}
  </Svg>
  <Ground color={floor} />
</>);
const Flesh: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(120,30,54)" bot="rgb(60,12,34)" />
  <Svg>{Array.from({length: 9}).map((_, i) => { const r = rng(i + 3); const x = r() * W, y = 300 + r() * 1200, R = 50 + r() * 90;
    return <circle key={i} cx={x + 20 * Math.sin(T * 0.5 + i)} cy={y} r={R} fill="rgba(255,150,170,0.08)" />; })}</Svg>
</>);
const Bubbles: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(14,70,110)" bot="rgb(8,30,64)" />
  <Svg>{Array.from({length: 16}).map((_, i) => { const r = rng(i + 41); const x = r() * W, sp = 30 + r() * 50, R = 8 + r() * 22;
    const y = 1700 - ((T * sp + r() * 1700) % 1600);
    return <circle key={i} cx={x + 10 * Math.sin(T + i)} cy={y} r={R} fill="none" stroke="rgba(190,230,255,0.25)" strokeWidth={5} />; })}</Svg>
</>);
const Stage: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(26,18,46)" bot="rgb(64,30,60)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 360px 700px at 600px 900px, rgba(255,230,150,0.32), transparent)'}} />
  <Stars T={T} seed={57} n={40} maxY={700} />
  <Ground color="rgb(90,40,50)" />
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="body" angle={T * 0.1} />;
    case 'myth': return <Clinic wall="rgb(150,206,200)" wall2="rgb(96,160,156)" floor="rgb(70,96,104)" />;
    case 'unger': return <Landscape sky="dusk" terrain="pines" T={T} seed={44} />;
    case 'compare': return <><Grad top="rgb(70,40,120)" bot="rgb(34,20,70)" /><Card y={300} h={1010} /></>;
    case 'honest': return <Landscape sky="sunset" terrain="city" T={T} seed={46} />;
    case 'studies': return <><Grad top="rgb(18,60,96)" bot="rgb(10,30,56)" /><Card y={300} h={1010} /></>;
    case 'swell': return <Landscape sky="day" terrain="hills" T={T} seed={48} />;
    case 'pop': return <Flesh T={T} />;
    case 'bubble': return <Bubbles T={T} />;
    case 'mri': return <Clinic wall="rgb(206,220,240)" wall2="rgb(150,170,206)" floor="rgb(84,96,130)" />;
    case 'argue': return <Landscape sky="night" terrain="city" T={T} seed={52} />;
    case 'refill': return <><Grad top="rgb(30,120,90)" bot="rgb(12,60,46)" /><Card y={300} h={1010} /></>;
    default: return <Stage T={T} />;
  }
};

// ---------- piezas dibujadas en código ----------
const Burst: React.FC<{x: number; y: number; t: number; at: number; text?: string; size?: number}> = ({x, y, t, at, text = 'POP!', size = 1}) => {
  const a = clamp((t - at) / 0.08), s = (0.6 + 0.4 * eo((t - at) / 0.25)) * size;
  if (a <= 0.003) return null;
  const pts = Array.from({length: 24}).map((_, i) => { const r = i % 2 ? 105 : 150; const g = (i / 24) * Math.PI * 2; return `${Math.cos(g) * r},${Math.sin(g) * r * 0.8}`; }).join(' ');
  return <>
    <Svg a={a}><g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`}><polygon points={pts} fill={ACC} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g></Svg>
    <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y - 52 * s, translate: '-50% 0', rotate: '-8deg', fontFamily: 'Londrina', fontSize: 92 * s, lineHeight: 1.1, color: INK, opacity: a, whiteSpace: 'nowrap'}}>{text}</div>
  </>;
};
const Stamp: React.FC<{text: string; x: number; y: number; t: number; at: number; col?: string}> = ({text, x, y, t, at, col = RED}) => {
  const a = clamp((t - at) / 0.06); if (a <= 0.003) return null;
  const s = 1 + 0.6 * (1 - eo((t - at) / 0.22));
  return <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y, translate: '-50% 0', rotate: '-9deg', scale: `${s}`, opacity: a, fontFamily: 'InterBlack', fontSize: 150, lineHeight: '170px',
    color: col, padding: '0 40px', border: `14px solid ${col}`, borderRadius: 28, background: 'rgba(255,250,240,0.92)', whiteSpace: 'nowrap'}}>{text}</div>;
};
const Bar: React.FC<{x: number; base: number; hMax: number; k: number; col: string}> = ({x, base, hMax, k, col}) => {
  const h = hMax * eio(k);
  return <Svg a={clamp(k * 6)}><rect data-box="mark" data-name={`bar${x}`} x={x - 70} y={base - h} width={140} height={Math.max(h, 2)} rx={12} fill={col} stroke={INK} strokeWidth={6} /></Svg>;
};
const Confetti: React.FC<{t: number; at: number; cx: number; cy: number}> = ({t, at, cx, cy}) => {
  const u = t - at; if (u < 0 || u > 1.4) return null;
  const r = rng(77); const cols = [ACC, RED, GREEN, 'rgb(90,140,240)', '#fff'];
  return <Svg a={1 - clamp((u - 0.9) / 0.5)}>{Array.from({length: 34}).map((_, i) => { const g = r() * Math.PI * 2, v = 260 + r() * 300;
    const x = cx + Math.cos(g) * v * u, y = cy + Math.sin(g) * v * u * 0.8 + 380 * u * u;
    return <rect key={i} x={x} y={y} width={16} height={26} rx={4} fill={cols[i % 5]} transform={`rotate(${(r() * 360 + u * 400) | 0} ${x + 8} ${y + 13})`} />; })}</Svg>;
};
const Speech: React.FC<{text: string; x: number; y: number; a: number}> = ({text, x, y, a}) => a <= 0.003 ? null : (<>
  <Svg a={a}><path d={`M${x - 330} ${y - 70} h660 a30 30 0 0 1 30 30 v120 a30 30 0 0 1 -30 30 h-420 l-70 70 l10 -70 h-180 a30 30 0 0 1 -30 -30 v-120 a30 30 0 0 1 30 -30 z`} fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></Svg>
  <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y - 42, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 72, lineHeight: 1.1, color: RED, opacity: a, whiteSpace: 'nowrap'}}>{text}</div>
</>);
const Arrow: React.FC<{x: number; y: number; dir: 1 | -1; a: number}> = ({x, y, dir, a}) => (
  <Svg a={a}><path d={`M${x} ${y} l0 ${dir * 110} m-48 ${-dir * 52} l48 ${dir * 52} l48 ${-dir * 52}`} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x} ${y} l0 ${dir * 110} m-48 ${-dir * 52} l48 ${dir * 52} l48 ${-dir * 52}`} fill="none" stroke={ACC} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></Svg>
);
// aguja del cronómetro (el sprite trae la aguja en las 12: se tapa con la nuestra, que avanza a saltos)
const Needle: React.FC<{cx: number; cy: number; L: number; ang: number; a: number}> = ({cx, cy, L, ang, a}) => (
  <Svg a={a}><line x1={cx} y1={cy} x2={cx + L * Math.sin(ang)} y2={cy - L * Math.cos(ang)} stroke={RED} strokeWidth={12} strokeLinecap="round" /><circle cx={cx} cy={cy} r={14} fill={INK} /></Svg>
);

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  const pop = (a: number) => clamp((t - a) / 0.15);
  const bob = Math.sin(T * 2.4) * 6;
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': {
      const pulse = 1 + 0.03 * Math.sin(T * 7);
      return <>
        <CoverTitle cat="body" line1="KNUCKLES" line2="ARTHRITIS?" sub="Myth or fact?" />
        <div style={{position: 'absolute', inset: 0, scale: `${pulse}`, transformOrigin: '640px 1075px'}}><Item lib={KN} name="joint_bubble" x={640} y={1075} h={460} /></div>
        <Burst x={330} y={985} t={T} at={0.2} size={0.85} />
      </>;
    }
    case 'myth': return <>
      <Stamp text="MYTH" x={485} y={300} t={t} at={0.15} />
      <Item lib={KN} name="doctor_coat" x={470} y={890} h={470} a={k(1.85)} rot={Math.sin(T * 1.3) * 1.5} />
      <Item lib={MQ} name="hourglass" x={790} y={720} h={230} a={k(2.6)} rot={180 * eio((t - 3.2) / 0.9)} />
      <Label text="50 years" y={850} col={TEXT} a={k(2.9)} x={790} />
      <Stand lib={SCI} name="think" x={180} h={330} a={k(2.2)} />
    </>;
    case 'unger': return <>
      <Title k={k(0.05)} text="Dr. Donald Unger" y={270} />
      <Item lib={KN} name="mittens_pair" x={485} y={790} h={360} a={k(0.3)} />
      <Label text="LEFT" y={480} col={TEXT} a={k(1.6)} x={360} />
      <Label text="RIGHT" y={480} col={TEXT} a={k(3.9)} x={615} />
      <Big text="2x a day" y={1000} size={100} t={t} at={2.9} col={ACC} x={330} />
      <Burst x={135} y={650} t={t} at={3.05} text="pop" size={0.45} />
      <Burst x={135} y={880} t={t} at={3.35} text="pop" size={0.45} />
      <Big text="rarely" y={1135} size={100} t={t} at={4.4} col={TEXT} x={600} />
      <Stand lib={SCI} name="point" x={830} h={260} a={k(0.6)} />
    </>;
    case 'compare': {
      const yrs = Math.round(50 * eio((t - 0.2) / 1.4));
      return <>
        <Big text={`${yrs} YEARS`} y={340} size={150} t={t} at={0.1} col={RED} />
        <Item lib={MQ} name="hourglass" x={180} y={720} h={260} a={k(0.1)} rot={t < 1.6 ? 180 * eio(t / 1.6) : 180} />
        <Item lib={KN} name="mittens_pair" x={560} y={850} h={400} a={k(0.4)} />
        <Tick x={445} y={1150} a={pop(2.4)} r={56} />
        <Tick x={680} y={1150} a={pop(2.4)} r={56} />
        <Label text="no arthritis" y={1210} col={INK} a={k(2.6)} x={330} />
        <Label text="no difference" y={570} col={INK} a={k(4.3)} x={540} />
      </>;
    }
    case 'honest': return <>
      <Big text="36,500+" y={300} size={190} t={t} at={1.7} col={ACC} />
      <Label text="cracking sessions" y={540} col={TEXT} a={k(1.75)} x={485} />
      <Stand lib={YM} name="surprised" x={300} h={420} a={k(0.1)} />
      <Stand lib={CG} name="happy" x={680} h={320} a={k(0.5)} />
    </>;
    case 'studies': return <>
      <Title k={k(0.05)} text={t < 1.4 ? '1 man ≠ proof' : 'Bigger studies'} color={INK} y={350} />
      <Item lib={KN} name="clipboard" x={260} y={830} h={460} a={k(0.2)} rot={-4} />
      <Big text="HUNDREDS" y={490} size={84} t={t} at={3.0} col={RED} x={650} />
      <Bar x={560} base={1150} hMax={300} k={(t - 4.4) / 0.9} col={RED} />
      <Bar x={760} base={1150} hMax={300} k={(t - 4.55) / 0.9} col="rgb(90,140,240)" />
      <Label text="crackers" y={1175} col={INK} a={k(4.4)} x={560} />
      <Label text="others" y={1175} col={INK} a={k(4.6)} x={760} />
      <Label text="no more arthritis" y={720} col={INK} a={k(5.5)} x={660} />
    </>;
    case 'swell': {
      const sw = 1 + 0.12 * eio((t - 1.8) / 0.8);
      return <>
        <Title k={k(0.05)} text="One study, though..." y={270} />
        <div style={{position: 'absolute', inset: 0, scale: `${sw}`, transformOrigin: '330px 820px', clipPath: 'inset(0 595px 0 0)'}}><Item lib={KN} name="mittens_pair" x={485} y={820} h={430} a={k(0.2)} /></div>
        <div style={{position: 'absolute', inset: 0, clipPath: 'inset(0 0 0 485px)', opacity: k(0.2)}}><Img src={staticFile(`spr/${KN}__mittens_pair.png`)} style={{position: 'absolute', left: 485, top: 820, height: 430, translate: '-50% -50%'}} /></div>
        <Big text="!" y={500} size={170} t={t} at={2.0} col={ACC} x={115} />
        <Label text="swelling" y={1080} col={TEXT} a={k(2.1)} x={300} />
        <Label text="weaker grip" y={1080} col={TEXT} a={k(2.6)} x={660} />
      </>;
    }
    case 'pop': {
      const z = 0.92 * (1.15 / 0.92) ** eio((t - 1.6) / 4);
      return <>
        <Big text="POP?" y={270} size={170} t={t} at={0.05} col={ACC} />
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '485px 900px'}}><Item lib={KN} name="finger_joint_cutaway" x={485} y={900} h={600} a={k(1.4)} /></div>
        <Label text="capsule" y={700} col={TEXT} a={k(3.9)} x={210} />
        <Label text="slippery fluid" y={1240} col={TEXT} a={k(4.6)} x={485} />
      </>;
    }
    case 'bubble': {
      const sep = 40 * eio((t - 0.3) / 0.9);
      const on = t >= 3.5;
      return <>
        <Title k={k(0.05)} text={t < 2.0 ? 'Pull apart' : 'Pressure drops'} y={270} />
        <Item lib={KN} name={on ? 'joint_bubble' : 'finger_joint_cutaway'} x={485} y={880} h={600 + sep} />
        <Arrow x={485} y={520 - sep} dir={-1} a={k(0.3) * (1 - k(3.4))} />
        <Arrow x={485} y={1240 + sep} dir={1} a={k(0.3) * (1 - k(3.4))} />
        <Burst x={790} y={880} t={t} at={3.5} text="bubble!" size={0.6} />
      </>;
    }
    case 'mri': return <>
      <Big text="2015" y={270} size={200} t={t} at={0.15} col={ACC} />
      <Item lib={KN} name="mri_scanner" x={500 - 120 * (1 - k(0.2, 0.7))} y={890} h={560} a={k(0.2)} />
      <Label text="MRI scan" y={1220} col={TEXT} a={k(1.0)} x={300} />
      <Stand lib={SCI} name="point" x={820} h={280} a={k(1.6)} />
    </>;
    case 'argue': return <>
      <Item lib={KN} name="joint_bubble" x={485} y={700} h={480} a={k(0.05)} />
      <Burst x={720} y={560} t={t} at={0.15} size={0.7} />
      <Label text="forming = pop?" y={1010} col={TEXT} a={k(0.8)} x={485} />
      <Stand lib={SCI} name="think" x={240} h={330} a={k(2.0)} />
      <Stand lib={SCI} name="shrug" x={730} h={330} a={k(2.4)} />
      <Big text="?" y={820} size={150} t={t} at={2.6} col={ACC} x={240} />
      <Big text="?" y={820} size={150} t={t} at={2.9} col={ACC} x={730} />
    </>;
    case 'refill': {
      const step = Math.floor(clamp((t - 1.6) / 3.6) * 8) / 8;
      return <>
        <Title k={k(0.05)} text="Wait for it..." color={INK} y={340} />
        <Item lib={KN} name="joint_bubble" x={240} y={800} h={380} a={k(0.1) * (1 - clamp((t - 0.6) / 2.4))} />
        <Item lib={KN} name="finger_joint_cutaway" x={240} y={800} h={380} a={k(0.1) * clamp((t - 0.6) / 2.4)} />
        <Item lib={MI} name="stopwatch" x={640} y={830} h={380} a={k(0.5)} />
        <Needle cx={640} cy={862} L={105} ang={step * Math.PI * 2 * 0.333} a={k(0.5)} />
        <Big text="≈20 MIN" y={1060} size={120} t={t} at={4.7} col={RED} x={520} />
        <Label text="gas dissolves" y={1030} col={INK} a={k(1.0) * (1 - k(4.8, 0.2))} x={240} />
      </>;
    }
    case 'trophy': return <>
      <Item lib={KN} name="golden_trophy" x={640} y={780} h={440} a={k(0.05)} />
      <Confetti t={t} at={0.25} cx={640} cy={660} />
      <Big text="IG NOBEL" y={300} size={150} t={t} at={0.4} col={ACC} />
      <Label text="2009" y={1040} col={TEXT} a={k(0.8)} x={640} />
    </>;
    default: return <>
      <Speech text="You'll get arthritis!" x={485} y={420} a={k(0.2)} />
      <Stand lib={CB} name="scared_close" x={620} h={560} a={k(0.05)} />
    </>;
  }
};
