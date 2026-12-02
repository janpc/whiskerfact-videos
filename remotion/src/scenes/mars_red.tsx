import React from 'react';
import meta from '../../public/meta.json';
import {FPS, W, H, TEXT, ACC, INK, CREAM, RED, clamp, eo, eio, rng, Svg, Grad, Stars, Card, Dunes, Ground, Stand, Title, Label, Item, Big, Cross, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
const MW = 'mars_w49', MI = 'moon_items', WO = 'wifi_objects', SCI = 'scientist';
// cortes en límites de frase (tiempos de voz + 0,3 s de entrada)
export const SC: [string, number, number][] = [
  ['hook', 0, 5.95], ['options', 5.95, 11.75], ['clock', 11.75, 15.15], ['drill', 15.15, 21.65], ['coat', 21.65, 27.6],
  ['sky', 27.6, 31.3], ['storm', 31.3, 34.95], ['question', 34.95, 37.2], ['lab', 37.2, 44.35], ['water', 44.35, 48.35],
  ['wet', 48.35, 52.95], ['answer', 52.95, 60.4], ['loop', 60.4, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.6;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3], [6.2, 'pop', 0.3], [8.15, 'pop', 0.3], [9.6, 'pop', 0.3],
  [13.35, 'tap', 0.35], [13.85, 'tap', 0.35], [14.35, 'tap', 0.35], [14.85, 'click', 0.4],
  [18.35, 'tap', 0.4], [20.1, 'sparkle', 0.3], [23.35, 'tap', 0.3], [26.7, 'whoosh', 0.3], [33.9, 'sparkle', 0.3],
  [35.0, 'pop', 0.35], [41.4, 'tap', 0.35], [47.05, 'pop', 0.3], [50.45, 'sparkle', 0.3],
  [54.75, 'click', 0.35], [56.8, 'sparkle', 0.3], [58.6, 'tap', 0.35], [61.85, 'sparkle', 0.35]];

const MARS = ['rgb(176,84,52)', 'rgb(150,66,42)', 'rgb(118,50,36)'];

// ---------- fondos propios ----------
const MarsPlain: React.FC = () => (<>
  <Grad top="rgb(214,170,112)" bot="rgb(236,200,140)" />
  <Dunes y={1180} colors={MARS} />
  <Ground color="rgb(104,44,32)" />
</>);
const Strata: React.FC = () => (<>
  <Grad top="rgb(44,30,52)" bot="rgb(86,50,58)" />
  <Svg>{Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={1320 + i * 34} width={W} height={18} fill="rgba(0,0,0,0.12)" />)}</Svg>
</>);
const DustNight: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(40,24,70)" bot="rgb(110,52,60)" />
  <Stars T={T} seed={61} n={40} maxY={600} />
  <Dunes y={1420} colors={['rgb(70,34,40)']} />
</>);
const StormSky: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(120,60,36)" bot="rgb(200,120,60)" />
  <Svg>{Array.from({length: 14}).map((_, i) => { const r = rng(i + 90); const y = 250 + r() * 1300, x = ((r() * W + T * (300 + r() * 200)) % (W + 300)) - 150;
    return <line key={i} x1={x} y1={y} x2={x + 120 + r() * 120} y2={y} stroke="rgba(255,210,150,0.25)" strokeWidth={6} strokeLinecap="round" />; })}</Svg>
</>);
const Lab: React.FC = () => (<>
  <Grad top="rgb(190,184,220)" bot="rgb(150,140,190)" />
  <Svg>
    <rect x={0} y={1010} width={W} height={18} fill="rgba(255,255,255,0.35)" />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={70 + i * 250} y={480} width={200} height={150} rx={10} fill="rgba(255,255,255,0.18)" />)}
  </Svg>
  <Ground color="rgb(84,72,110)" />
</>);
const Deep: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(8,10,30)" bot="rgb(26,20,60)" />
  <Stars T={T} seed={73} n={90} maxY={1700} />
</>);
const Water: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(40,110,160)" bot="rgb(16,50,96)" />
  <Svg>{Array.from({length: 10}).map((_, i) => { const r = rng(i + 7); const x = r() * W, R = 6 + r() * 14, y = 1600 - ((T * (40 + r() * 40) + r() * 1400) % 1400);
    return <circle key={i} cx={x} cy={y} r={R} fill="none" stroke="rgba(200,235,255,0.25)" strokeWidth={4} />; })}</Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="space" angle={T * 0.1} />;
    case 'options': return <><Grad top="rgb(36,30,80)" bot="rgb(20,16,50)" /><Card y={300} h={1010} /></>;
    case 'clock': return <><Grad top="rgb(96,40,120)" bot="rgb(50,20,76)" /><Stars T={T} seed={12} n={30} maxY={900} /></>;
    case 'drill': return <MarsPlain />;
    case 'coat': return <Strata />;
    case 'sky': return <DustNight T={T} />;
    case 'storm': return <StormSky T={T} />;
    case 'question': return <><Grad top="rgb(60,24,90)" bot="rgb(24,12,46)" /><Stars T={T} seed={21} n={50} /></>;
    case 'lab': return <Lab />;
    case 'water': return <Water T={T} />;
    case 'wet': return <Deep T={T} />;
    default: return <><Grad top="rgb(120,40,40)" bot="rgb(60,20,36)" /><Card y={300} h={1010} /></>;
  }
};

// ---------- piezas dibujadas en código ----------
const Stamp: React.FC<{text: string; x: number; y: number; t: number; at: number; col?: string; size?: number}> = ({text, x, y, t, at, col = RED, size = 110}) => {
  const a = clamp((t - at) / 0.06); if (a <= 0.003) return null;
  const s = 1 + 0.6 * (1 - eo((t - at) / 0.22));
  return <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y, translate: '-50% 0', rotate: '-9deg', scale: `${s}`, opacity: a, fontFamily: 'InterBlack', fontSize: size, lineHeight: `${size * 1.15}px`,
    color: col, padding: '0 30px', border: `12px solid ${col}`, borderRadius: 24, background: 'rgba(255,250,240,0.92)', whiteSpace: 'nowrap'}}>{text}</div>;
};
// polvo rojo que orbita alrededor de Marte (se mueve desde el primer fotograma)
const DustRing: React.FC<{cx: number; cy: number; R: number; T: number; a?: number}> = ({cx, cy, R, T, a = 1}) => {
  const r = rng(5);
  return <Svg a={a}>{Array.from({length: 26}).map((_, i) => { const g = r() * Math.PI * 2 + T * (0.5 + r() * 0.4), rr = R * (0.95 + r() * 0.35);
    return <circle key={i} cx={cx + Math.cos(g) * rr} cy={cy + Math.sin(g) * rr * 0.42} r={5 + r() * 9} fill={i % 3 ? 'rgb(214,98,58)' : 'rgb(242,150,90)'} opacity={0.85} />; })}</Svg>;
};
const OptCard: React.FC<{x: number; y: number; letter: string; lib: string; name: string; label: string; a: number; dim?: number; s?: number; glow?: boolean}> = ({x, y, letter, lib, name, label, a, dim = 1, s = 1, glow = false}) => {
  if (a <= 0.003) return null;
  const w = 250 * s, h = 400 * s;
  return <div style={{position: 'absolute', inset: 0, opacity: a * dim}}>
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2 + (1 - eo(a)) * 40, width: w, height: h, boxSizing: 'border-box', borderRadius: 28 * s, background: '#fff', border: `${6 * s}px solid ${glow ? ACC : INK}`, boxShadow: glow ? `0 0 0 ${10 * s}px ${ACC}` : '6px 8px 0 rgba(0,0,0,0.25)'}} />
    <div data-box="text" data-name={letter} style={{position: 'absolute', left: x, top: y - h / 2 + 12 * s, translate: '-50% 0', fontFamily: 'InterBlack', fontSize: 70 * s, lineHeight: 1.1, color: INK}}>{letter}</div>
    <Item lib={lib} name={name} x={x} y={y + 10 * s} h={170 * s} />
    <div data-box="text" data-name={label} style={{position: 'absolute', left: x, top: y + h / 2 - 78 * s, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 46 * s, lineHeight: 1.1, color: INK, whiteSpace: 'nowrap'}}>{label}</div>
  </div>;
};
// el Sol del sprite es un disco liso: le ponemos rayos rojos en código para la opción C
const RedRays: React.FC<{x: number; y: number; R: number; a: number}> = ({x, y, R, a}) => (
  <Svg a={a}>{Array.from({length: 10}).map((_, i) => { const g = (i / 10) * Math.PI * 2; return <line key={i} x1={x + Math.cos(g) * R} y1={y + Math.sin(g) * R} x2={x + Math.cos(g) * (R + 30)} y2={y + Math.sin(g) * (R + 30)} stroke={RED} strokeWidth={9} strokeLinecap="round" />; })}</Svg>
);
const Needle: React.FC<{cx: number; cy: number; L: number; ang: number; a: number}> = ({cx, cy, L, ang, a}) => (
  <Svg a={a}><line x1={cx} y1={cy} x2={cx + L * Math.sin(ang)} y2={cy - L * Math.cos(ang)} stroke={RED} strokeWidth={12} strokeLinecap="round" /><circle cx={cx} cy={cy} r={14} fill={INK} /></Svg>
);
const Drop: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <Svg a={a}><path d={`M${x} ${y - 60 * s} C ${x + 40 * s} ${y - 10 * s}, ${x + 40 * s} ${y + 30 * s}, ${x} ${y + 30 * s} C ${x - 40 * s} ${y + 30 * s}, ${x - 40 * s} ${y - 10 * s}, ${x} ${y - 60 * s} Z`} fill="rgb(110,190,250)" stroke={INK} strokeWidth={6} /></Svg>
);

const OPTS: [string, string, string, string][] = [['A', MW, 'lava_volcano', 'LAVA'], ['B', MW, 'rusty_nail', 'RUST'], ['C', MI, 'sun', 'SUNLIGHT']];

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  const pop = (a: number) => clamp((t - a) / 0.15);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="space" line1="MARS IS" line2="NOT RED?" sub="So what painted it?" />
      <DustRing cx={650} cy={1070} R={250} T={T} />
      <Item lib={MW} name="mars_big" x={650} y={1070} h={400} rot={T * 2} />
    </>;
    case 'options': return <>
      <Big text="Pop quiz!" y={320} size={120} t={t} at={0.05} col={TEXT} />
      {OPTS.map(([L, lib, name, lab], i) => <OptCard key={L} x={220 + i * 265} y={810} letter={L} lib={lib} name={name} label={lab} s={1.04} a={k([0.25, 2.2, 3.65][i])} />)}
      <RedRays x={750} y={821} R={96} a={k(3.65)} />
    </>;
    case 'clock': {
      const step = Math.floor(clamp((t - 1.45) / 2.0) * 4) / 4;
      return <>
        <Big text="A, B or C?" y={300} size={120} t={t} at={0.1} col={ACC} />
        <Item lib={WO} name="clock" x={485} y={880} h={340} a={k(0.2)} />
        <Needle cx={485} cy={880} L={120} ang={step * Math.PI * 2} a={k(0.2)} />
        <Label text="comment below" y={1180} col={TEXT} a={k(0.4)} x={485} />
      </>;
    }
    case 'drill': {
      return <>
        <Big text="2013" y={260} size={170} t={t} at={0.15} col={TEXT} />
        <Stand lib={MW} name="mars_rover" x={290} h={380} a={k(0.4)} />
        <Item lib={MW} name="drill_hole" x={650} y={740} h={440} a={k(4.5)} />
        <Label text="grey inside" y={985} col={TEXT} a={k(4.8)} x={660} />
      </>;
    }
    case 'coat': {
      const layer = 26 * eio((t - 1.6) / 0.6);
      const blow = eio((t - 5.0) / 0.9);
      const r = rng(9);
      return <>
        <Svg>
          <rect data-box="mark" data-name="rock" x={110} y={900} width={760} height={240} rx={24} fill="rgb(120,118,124)" stroke={INK} strokeWidth={8} />
          {Array.from({length: 9}).map((_, i) => <circle key={i} cx={170 + r() * 640} cy={950 + r() * 150} r={10 + r() * 20} fill="rgba(60,60,70,0.35)" />)}
          {layer > 1 && <rect x={110} y={900 - layer} width={760} height={layer + 12} rx={10} fill="rgb(206,92,54)" stroke={INK} strokeWidth={6} />}
        </Svg>
        <Label text="grey rock" y={1175} col={TEXT} a={k(0.4)} x={490} />
        <Label text="thin red coat" y={700} col={TEXT} a={k(1.9)} x={360} />
        <Item lib={MW} name="red_dust_pile" x={690 + 260 * blow} y={810 - 60 * blow} h={150} a={k(3.2) * (1 - blow)} />
        <Svg a={k(5.0) * (1 - clamp((t - 5.6) / 0.4))}>{[0, 1, 2].map((i) => <line key={i} x1={520 + 60 * blow} y1={720 + i * 40} x2={760 + 120 * blow} y2={720 + i * 40} stroke="rgba(255,220,180,0.7)" strokeWidth={8} strokeLinecap="round" />)}</Svg>
      </>;
    }
    case 'sky': {
      const r = rng(31);
      return <>
        <Item lib={MW} name="butterscotch_sky" x={485} y={820} h={600} a={k(0.05)} />
        <Svg a={k(0.6)}>{Array.from({length: 18}).map((_, i) => { const x = 220 + r() * 530, y = 560 + r() * 300;
          return <circle key={i} cx={x + 18 * Math.sin(T * 0.8 + i)} cy={y + 10 * Math.cos(T * 0.6 + i)} r={4 + r() * 5} fill="rgba(240,150,90,0.8)" />; })}</Svg>
        <Big text="DAYTIME" y={290} size={130} t={t} at={1.2} col={ACC} />
      </>;
    }
    case 'storm': {
      const wx = 600 * (1 - eo(t / 0.35));
      const haze = eio((t - 1.7) / 1.2);
      return <>
        <Item lib={MW} name="dust_storm" x={485 + wx} y={700} h={560} />
        <Item lib={MW} name="mars_big" x={600} y={1170} h={230} a={k(1.5)} />
        <Svg a={k(1.5)}><circle cx={600} cy={1170} r={130} fill="rgba(240,150,80,0.55)" opacity={haze} /><circle cx={600} cy={1170} r={130} fill="none" stroke="rgb(250,190,110)" strokeWidth={14} strokeDasharray={`${817 * haze} 900`} /></Svg>
        <Label text="whole planet" y={1145} col={TEXT} a={k(1.9)} x={270} />
      </>;
    }
    case 'question': return <>
      <Item lib={MW} name="red_dust_pile" x={485} y={1000} h={300} a={k(0.05)} />
      <Big text="?" y={430} size={300} t={t} at={0.15} col={ACC} />
    </>;
    case 'lab': {
      const sw = Math.sin(T * 3) * 4 * k(4.1);
      return <>
        <Big text="2025" y={260} size={170} t={t} at={0.25} col={TEXT} />
        <Stand lib={SCI} name="think" x={230} h={400} a={k(0.5)} />
        <Label text="Brown" y={490} col={TEXT} a={k(1.6)} x={700} />
        <Label text="+ Bern" y={565} col={TEXT} a={k(3.7)} x={700} />
        <Svg><rect x={420} y={1100} width={440} height={30} rx={8} fill="rgb(120,96,80)" stroke={INK} strokeWidth={6} /><rect x={450} y={1130} width={24} height={210} fill="rgb(90,70,60)" /><rect x={806} y={1130} width={24} height={210} fill="rgb(90,70,60)" /></Svg>
        <Item lib={MW} name="lab_flask" x={640} y={1100 - 170} h={340} a={k(4.0)} rot={sw} />
        <Label text="fake Mars dust" y={670} col={TEXT} a={k(5.0)} x={640} />
      </>;
    }
    case 'water': {
      const fall = eio((t - 2.3) / 0.5);
      const splash = clamp((t - 2.8) / 0.5);
      return <>
        <Item lib={MW} name="lab_flask" x={485} y={930} h={480} a={k(0.05)} />
        <Big text="?" y={300} size={200} t={t} at={1.0} col={ACC} />
        <Drop x={485} y={300 + 420 * fall} s={1.2} a={k(2.3) * (1 - clamp((t - 2.85) / 0.1))} />
        <Svg a={splash * (1 - clamp((t - 3.3) / 0.4))}>{[0, 1].map((i) => <ellipse key={i} cx={485} cy={830} rx={60 + 120 * splash + i * 40} ry={18 + 30 * splash} fill="none" stroke="rgb(170,220,255)" strokeWidth={8} />)}</Svg>
      </>;
    }
    case 'wet': {
      const z = 0.9 * (1.15 / 0.9) ** eio(t / 4.4);
      return <>
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '485px 860px'}}><Item lib={MW} name="wet_mars" x={485} y={860} h={540} a={k(0.05)} /></div>
        <Label text="long ago" y={1210} col={TEXT} a={k(3.1)} x={485} />
      </>;
    }
    case 'answer': {
      const pick = k(1.1);
      return <>
        {OPTS.map(([L, lib, name, lab], i) => <OptCard key={L} x={250 + i * 235} y={500} letter={L} lib={lib} name={name} label={lab} a={1} s={0.62} dim={i === 1 ? 1 : 1 - 0.65 * pick} glow={i === 1 && t > 1.1} />)}
        <RedRays x={720} y={506} R={57} a={1 - 0.65 * pick} />
        <Stamp text="RUST!" x={485} y={665} t={t} at={1.8} size={90} />
        <Item lib={MW} name="rusty_nail" x={300} y={1010} h={290} a={k(2.0)} />
        <Label text="ferrihydrite" y={1185} col={TEXT} a={k(3.8)} x={300} />
        <Item lib={MW} name="hematite_rock" x={660} y={1040} h={180} a={k(5.2)} />
        <Cross x={830} y={930} a={pop(5.6)} r={50} />
        <Label text="dry hematite" y={1185} col={TEXT} a={k(5.3)} x={700} />
      </>;
    }
    default: {
      const s = 0.12 * (1 / 0.12) ** eio((t - 0.2) / 2.4);
      return <>
        <Big text="RED PLANET?" y={420} size={130} t={t} at={0.9} col={ACC} />
        <DustRing cx={650} cy={1070} R={250} T={T} a={k(2.2)} />
        <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '650px 1070px'}}><Item lib={MW} name="mars_big" x={650} y={1070} h={400} rot={T * 2} /></div>
      </>;
    }
  }
};
