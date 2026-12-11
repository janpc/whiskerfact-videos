import React from 'react';
import meta from '../../public/meta.json';
import {FPS, W, TEXT, ACC, INK, clamp, eo, eio, lerp, Svg, Grad, Label, Item, Stand, Big, Tick, Stars, Landscape, HeatWaves, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 10 «Sixty years at 30 beats a minute comes to nearly a billion beats» (palabra 139/190, 73 %):
// nada de billion, same, equal, budget, barely, close; ningún contador total ni dos barras de latidos totales antes de 'numbers_e'.
export const SC: [string, number, number][] = [
  ['hook', 0, 2.73], ['elephant', 2.73, 5.2], ['versus', 5.2, 10.3], ['round1', 10.3, 16.15], ['mouselife', 16.15, 20.4],
  ['sixty', 20.4, 24.36], ['round3', 24.36, 31.7], ['bymiles', 31.7, 34.9], ['why', 34.9, 38.05], ['heat', 38.05, 44.33],
  ['whale', 44.33, 51.74], ['numbers_e', 51.74, 57.14], ['numbers_m', 57.14, 61.28], ['barely', 61.28, 67.1], ['loop', 67.1, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.0;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3],
  [4.5, 'pop', 0.4],
  [6.1, 'pop', 0.4], [8.9, 'tap', 0.3],
  [10.5, 'pop', 0.35], [12.0, 'tap', 0.3], [13.3, 'sparkle', 0.35], [15.2, 'click', 0.4],
  [16.35, 'pop', 0.35], [17.4, 'tap', 0.3], [19.5, 'sparkle', 0.35],
  [21.9, 'pop', 0.4], [22.7, 'click', 0.4], [23.0, 'pop', 0.3],
  [24.55, 'pop', 0.35], [25.5, 'tap', 0.3], [26.9, 'click', 0.35], [27.6, 'pop', 0.35], [29.5, 'whoosh', 0.3], [30.9, 'sparkle', 0.3],
  [32.0, 'pop', 0.4], [34.6, 'pop', 0.35],
  [35.2, 'tap', 0.3],
  [38.7, 'sparkle', 0.3], [40.9, 'pop', 0.3], [43.2, 'tap', 0.3],
  [45.9, 'tap', 0.3], [47.8, 'whoosh', 0.3], [50.5, 'pop', 0.35],
  [52.0, 'tap', 0.3], [53.7, 'click', 0.3], [56.4, 'sparkle', 0.4],
  [57.5, 'tap', 0.3], [60.2, 'sparkle', 0.35],
  [61.6, 'whoosh', 0.3], [63.9, 'pop', 0.4], [65.4, 'pop', 0.4],
  [67.4, 'tap', 0.3], [69.3, 'sparkle', 0.4]];

const HW = 'heart_w50', LV = 'liver_w49', M = 'mouse';
const popAt = (t: number, at: number, d = 0.35) => (t > at && t < at + d ? Math.sin(Math.PI * (t - at) / d) : 0);
// latido: 1 en t=0 y entre latidos; pico corto (sístole) a la frecuencia hz
const beat = (t: number, hz: number, amp = 0.08) => 1 + amp * Math.max(0, Math.sin(2 * Math.PI * hz * t)) ** 4;
const Heart: React.FC<{x: number; y: number; h: number; t: number; hz: number; a?: number; amp?: number}> = ({x, y, h, t, hz, a = 1, amp = 0.08}) => (
  a <= 0.003 ? null : <div style={{position: 'absolute', inset: 0, scale: `${beat(t, hz, amp)}`, transformOrigin: `${x}px ${y}px`}}><Item lib={LV} name="heart_organ" x={x} y={y} h={h} a={a} /></div>
);
const fmt = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const count = (t: number, at: number, d: number, target: number) => {
  const p = eio((t - at) / d);
  return p <= 0 ? 0 : p >= 1 ? target : 10 ** lerp(2, Math.log10(target), p);
};

// ---------- fondos propios ----------
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 960}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 640px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const SplitBg: React.FC = () => (<>
  <div style={{position: 'absolute', left: 0, top: 0, width: W / 2, height: 1920, background: 'linear-gradient(rgb(240,150,70), rgb(190,90,40))'}} />
  <div style={{position: 'absolute', left: W / 2, top: 0, width: W / 2, height: 1920, background: 'linear-gradient(rgb(90,140,200), rgb(40,70,130))'}} />
  <div style={{position: 'absolute', left: 0, top: 1300, width: W, height: 620, background: 'rgb(60,44,36)'}} />
</>);
const Party: React.FC = () => (<>
  <Grad top="rgb(250,190,210)" bot="rgb(200,110,150)" />
  <Svg>{Array.from({length: 9}).map((_, i) => <path key={i} d={`M ${i * 130 - 20} 230 q 65 70 130 0`} fill="none" stroke={['rgb(255,220,90)', 'rgb(120,200,255)', 'rgb(255,255,255)'][i % 3]} strokeWidth={10} />)}
    <rect x={0} y={1300} width={W} height={620} fill="rgb(150,80,110)" /></Svg>
</>);
const Lab: React.FC = () => (<>
  <Grad top="rgb(60,120,130)" bot="rgb(24,60,70)" />
  <Svg>{Array.from({length: 7}).map((_, i) => <rect key={i} x={0} y={260 + i * 150} width={W} height={3} fill="rgba(255,255,255,0.08)" />)}
    <rect x={0} y={1180} width={W} height={740} fill="rgb(30,44,50)" /></Svg>
</>);
const Chalk: React.FC = () => (<>
  <Grad top="rgb(34,70,52)" bot="rgb(20,44,32)" />
  <div style={{position: 'absolute', left: 40, top: 230, width: W - 80, height: 1080, border: '14px solid rgb(140,96,60)', borderRadius: 12, boxSizing: 'border-box'}} />
</>);
const Snow: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(30,40,90)" bot="rgb(90,120,180)" />
  <Svg>{Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 211) % W} cy={((i * 97 + T * 40 * (0.6 + (i % 3) * 0.2)) % 1300) + 220} r={4 + (i % 3) * 2} fill="rgba(255,255,255,0.7)" />)}
    <rect x={0} y={1300} width={W} height={620} fill="rgb(150,170,205)" /></Svg>
</>);
const Ocean: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(40,140,190)" bot="rgb(4,20,60)" />
  <Svg>{Array.from({length: 5}).map((_, i) => <polygon key={i} points={`${100 + i * 210 + 40 * Math.sin(T * 0.4 + i)},220 ${180 + i * 210 + 40 * Math.sin(T * 0.4 + i)},220 ${40 + i * 250},1400 ${-60 + i * 250},1400`} fill="rgba(255,255,255,0.06)" />)}</Svg>
</>);
const Night: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(14,16,40)" bot="rgb(44,30,80)" />
  <Stars T={T} seed={17} n={70} maxY={1300} />
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="nature" angle={T * 0.1} />;
    case 'elephant': return <Landscape sky="sunset" terrain="dunes" T={T} seed={6} />;
    case 'versus': return <SplitBg />;
    case 'round1': return <Spot top="rgb(120,24,40)" bot="rgb(50,10,20)" spot="rgba(255,160,160,0.25)" cy={800} />;
    case 'mouselife': return <Party />;
    case 'sixty': return <Landscape sky="dawn" terrain="forest" T={T} seed={9} />;
    case 'round3': return <Lab />;
    case 'bymiles': return <Chalk />;
    case 'why': return <Spot top="rgb(150,40,120)" bot="rgb(66,14,58)" spot="rgba(255,200,240,0.35)" cy={950} />;
    case 'heat': return <Snow T={T} />;
    case 'whale': return <Ocean T={T} />;
    case 'numbers_e': return <Night T={T} />;
    case 'numbers_m': return <Spot top="rgb(230,130,40)" bot="rgb(130,56,20)" spot="rgba(255,230,160,0.3)" cy={900} />;
    case 'barely': return <Spot top="rgb(70,60,140)" bot="rgb(26,20,64)" spot="rgba(200,190,255,0.25)" cy={900} />;
    default: return <CoverBg cat="nature" angle={T * 0.1} />;
  }
};

// gancho: elefante detrás, ratón delante y su corazón pequeño latiendo deprisa desde el fotograma 0
const HookArt: React.FC<{t: number}> = ({t}) => <>
  <Item lib={HW} name="elephant" x={330} y={1030} h={300} />
  <Stand lib={M} name="front" x={720} h={240} />
  <Svg><circle cx={720} cy={1000} r={62} fill="rgb(255,240,240)" stroke={INK} strokeWidth={7} /></Svg>
  <Heart x={720} y={1000} h={88} t={t} hz={4} amp={0.12} />
</>;

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="nature" line1="600" line2="BEATS" sub="per minute, in a mouse" />
      <HookArt t={t} />
    </>;
    case 'elephant': {
      const q = 1 - clamp((t - 1.6) / 0.15);
      return <>
        <Stand lib={HW} name="elephant" x={lerp(620, 485, eo(t / 0.6))} h={520} a={k(0, 0.2)} />
        <Heart x={485} y={560} h={200} t={t} hz={0.5} amp={0.1} a={k(0.4)} />
        {q > 0.003 && <Big text="?" x={760} y={330} size={200} t={t} at={0.3} col={ACC} />}
        <Big text="30" x={760} y={330} size={200} t={t} at={1.75} col={ACC} />
        <Label text="beats a minute" y={300} col={TEXT} a={k(1.9)} x={330} />
      </>;
    }
    case 'versus': {
      const e = eo(t / 0.5);
      return <>
        <Stand lib={M} name="front" x={lerp(210, 270, e)} h={330} a={k(0, 0.25)} />
        <Stand lib={HW} name="elephant" x={lerp(715, 690, e)} h={300} a={k(0, 0.25)} />
        <div style={{position: 'absolute', inset: 0, scale: `${1 + 0.2 * popAt(t, 0.9, 0.3)}`, transformOrigin: '540px 700px'}}><Big text="VS" x={540} y={600} size={210} t={t} at={0.9} col={ACC} /></div>
        <Label text="mouse" y={900} col={TEXT} a={k(0.6)} x={270} />
        <Label text="elephant" y={900} col={TEXT} a={k(0.6)} x={690} />
        <Big text="LIFETIME" x={540} y={290} size={120} t={t} at={2.6} col={TEXT} />
        <Label text="total heartbeats?" y={460} col={ACC} a={k(2.9)} x={540} />
      </>;
    }
    case 'round1': {
      // ronda 1: dos corazones; el del ratón late rápido, el del elefante despacio; cronómetro; gana el ratón
      return <>
        <Big text="ROUND 1" x={485} y={250} size={130} t={t} at={0.2} col={TEXT} />
        <Label text="speed" y={430} col={ACC} a={k(0.8)} x={485} />
        <Heart x={280} y={700} h={190} t={t} hz={4} amp={0.14} a={k(0.5)} />
        <Heart x={690} y={700} h={330} t={t} hz={0.5} amp={0.1} a={k(0.5)} />
        <Label text="600/min" y={850} col={TEXT} a={k(1.6)} x={280} />
        <Label text="30/min" y={900} col={TEXT} a={k(1.6)} x={690} />
        <Item lib="moon_items" name="stopwatch" x={780} y={1150} h={170} a={k(1.6)} rot={popAt(t, 1.7, 0.3) * 6} />
        <div style={{position: 'absolute', inset: 0, scale: `${1 + 0.15 * popAt(t, 3.0, 0.3)}`, transformOrigin: '400px 1080px'}}><Big text="x20" x={400} y={990} size={150} t={t} at={3.0} col={ACC} /></div>
        <Tick x={150} y={600} a={k(4.3, 0.15)} r={52} />
        <Label text="mouse 1 – 0" y={1270} col={ACC} a={k(4.3)} x={485} />
      </>;
    }
    case 'mouselife': return <>
      <Big text="ROUND 2" x={485} y={260} size={130} t={t} at={0.2} col={TEXT} />
      <Label text="lifespan" y={440} col={ACC} a={k(0.9)} x={485} />
      <Item lib="flame_w50" name="birthday_cake" x={420} y={950} h={360} a={k(1.6, 0.3)} />
      <Stand lib={M} name="happy" x={770} h={270} a={k(1.8, 0.3)} />
      <Big text="2 YEARS" x={485} y={570} size={130} t={t} at={2.6} col={ACC} />
    </>;
    case 'sixty': return <>
      <Stand lib={HW} name="elephant" x={600} h={470} a={k(0, 0.25)} />
      <Stand lib="flame_w50" name="birthday_cake" x={165} h={200} a={k(0.3)} />
      <Big text="60+ YEARS" x={485} y={300} size={140} t={t} at={1.5} col={ACC} />
      <Tick x={820} y={720} a={k(2.3, 0.15)} r={52} />
      <div style={{position: 'absolute', inset: 0, scale: `${1 + 0.15 * popAt(t, 2.6, 0.3)}`, transformOrigin: '485px 560px'}}><Big text="1 – 1" x={485} y={480} size={150} t={t} at={2.6} col={TEXT} /></div>
    </>;
    case 'round3': {
      // ronda 3: corazón grande en la báscula -> barrido -> clip junto al corazón diminuto
      const o1 = 1 - clamp((t - 4.85) / 0.25), o2 = clamp((t - 5.05) / 0.3);
      return <>
        {o1 > 0.003 && <div style={{position: 'absolute', inset: 0, translate: `${-(1 - o1) * 220}px 0`, opacity: o1}}>
          <Big text="ROUND 3" x={485} y={250} size={130} t={t} at={0.15} col={TEXT} />
          <Label text="the heart" y={430} col={ACC} a={k(0.85) * (1 - clamp((t - 2.3) / 0.2))} x={485} />
          <Item lib={HW} name="bathroom_scale" x={485} y={1050} h={300} a={k(2.2, 0.3)} />
          <Item lib={LV} name="heart_organ" x={485} y={lerp(600, 762, eo((t - 2.4) / 0.4))} h={260} a={k(2.4, 0.2)} />
          <Label text="40+ pounds" y={440} col={ACC} a={k(3.0)} x={485} />
        </div>}
        {o2 > 0.003 && <div style={{position: 'absolute', inset: 0, translate: `${(1 - o2) * 220}px 0`, opacity: o2}}>
          <Item lib={HW} name="paperclip" x={560} y={820} h={420} rot={-8} />
          <Svg a={k(5.2)}><circle cx={290} cy={980} r={70} fill="rgb(255,240,240)" stroke={INK} strokeWidth={7} /></Svg>
          <Heart x={290} y={980} h={70} t={t} hz={4} amp={0.12} a={k(5.2)} />
          <Label text="mouse heart" y={1110} col={TEXT} a={k(5.3)} x={290} />
          <Label text="lighter!" y={330} col={ACC} a={k(5.4)} x={485} />
        </div>}
      </>;
    }
    case 'bymiles': return <>
      <Stand lib={M} name="side" x={230} h={260} a={k(0.0, 0.2)} />
      <Stand lib={HW} name="elephant" x={700} h={320} a={k(0.0, 0.2)} />
      <div style={{position: 'absolute', inset: 0, scale: `${1 + 0.12 * popAt(t, 0.3, 0.3)}`, transformOrigin: '485px 560px'}}><Big text="1 – 2" x={485} y={420} size={240} t={t} at={0.3} col={TEXT} /></div>
      <Label text="by miles?" y={760} col={ACC} a={k(1.7)} x={485} />
    </>;
    case 'why': return <>
      <Stand lib={M} name="curious" x={485} h={360} a={k(0.0, 0.2)} />
      <Heart x={485} y={700} h={190} t={t} hz={4} amp={0.14} a={k(0.3)} />
      <Label text="why so fast?" y={330} col={ACC} a={k(0.6)} x={485} />
    </>;
    case 'heat': {
      const sw = clamp((t - 2.75) / 0.12);
      return <>
        {sw < 1 && <Stand lib={M} name="side" x={420} h={330} a={1 - sw} />}
        <HeatWaves cx={420} y0={700} y1={960} T={T} a={k(0.6) * (1 - sw)} n={3} spread={110} />
        <Label text="heat escapes" y={330} col={TEXT} a={k(0.6) * (1 - sw)} x={485} />
        {sw > 0 && <Stand lib={M} name="eat" x={420} h={270} a={sw} />}
        <Label text="burn faster" y={330} col={ACC} a={k(2.85) * sw} x={485} />
        <Heart x={720} y={760} h={210} t={t} hz={4} amp={0.14} a={k(5.0)} />
      </>;
    }
    case 'whale': {
      const wy = lerp(520, 880, eio((t - 3.0) / 4.0));
      return <>
        <Heart x={485} y={lerp(700, 470, eio((t - 2.9) / 0.5))} h={lerp(260, 170, eio((t - 2.9) / 0.5))} t={t} hz={0.5} amp={0.1} a={k(0.0, 0.25)} />
        <Label text="slow hearts" y={300} col={TEXT} a={k(1.6) * (1 - clamp((t - 2.9) / 0.2))} x={485} />
        <Item lib={HW} name="blue_whale" x={lerp(380, 470, eio((t - 3.0) / 4.0))} y={wy + 300} h={340} a={k(3.0, 0.4)} rot={-8} />
        <Big text="2 / min" x={760} y={300} size={120} t={t} at={6.15} col={ACC} />
      </>;
    }
    case 'numbers_e': {
      const v = count(t, 1.2, 2.8, 946728000);
      return <>
        <Item lib={HW} name="elephant" x={485} y={1060} h={320} a={k(0.0, 0.2)} />
        <Label text="60 years" y={300} col={TEXT} a={k(1.0)} x={300} />
        <Label text="30 a minute" y={300} col={TEXT} a={k(1.6)} x={680} />
        {t > 1.2 && <Big text={fmt(v)} x={485} y={500} size={120} t={t} at={1.2} col={ACC} />}
        <Label text="nearly a billion" y={720} col={ACC} a={k(4.0)} x={485} />
      </>;
    }
    case 'numbers_m': {
      const v = count(t, 0.6, 1.8, 631152000);
      return <>
        <Stand lib={M} name="side" x={485} h={330} a={k(0.0, 0.2)} />
        <Label text="2 years" y={300} col={TEXT} a={k(0.2)} x={300} />
        <Label text="600 a minute" y={300} col={TEXT} a={k(0.8)} x={680} />
        {t > 0.6 && <Big text={fmt(v)} x={485} y={500} size={120} t={t} at={0.6} col={ACC} />}
        <Label text="600+ million" y={720} col={ACC} a={k(2.4)} x={485} />
      </>;
    }
    case 'barely': {
      // dos barras casi iguales (947 M frente a 631 M) y las dos cuentas: 30× vida, 1,5× latidos
      const g = eo((t - 0.3) / 1.4), he = 520 * g, hm = 520 * (631.152 / 946.728) * g;
      return <>
        <Svg a={k(0.2, 0.2)}>
          <rect x={210} y={1230 - hm} width={190} height={hm} rx={14} fill="rgb(240,170,90)" stroke={INK} strokeWidth={8} />
          <rect x={580} y={1230 - he} width={190} height={he} rx={14} fill="rgb(150,190,240)" stroke={INK} strokeWidth={8} />
        </Svg>
        <Label text="mouse" y={1250} col={TEXT} a={k(0.4)} x={305} />
        <Label text="elephant" y={1250} col={TEXT} a={k(0.4)} x={675} />
        <Big text="30x THE LIFE" x={485} y={250} size={110} t={t} at={2.5} col={TEXT} />
        <Big text="1.5x THE BEATS" x={485} y={400} size={110} t={t} at={4.05} col={ACC} />
      </>;
    }
    default: {
      // cierre: el corazón diminuto late deprisa en grande y, con «live fastest», vuelve la portada
      const out = 1 - clamp((t - 1.9) / 0.3), back = k(2.0, 0.3);
      return <>
        <Svg a={k(0.0, 0.25) * out}><circle cx={600} cy={880} r={200} fill="rgb(255,240,240)" stroke={INK} strokeWidth={8} /></Svg>
        <Heart x={600} y={880} h={280} t={t} hz={4} amp={0.12} a={k(0.0, 0.25) * out} />
        <div style={{opacity: back}}><HookArt t={t} /></div>
      </>;
    }
  }
};
