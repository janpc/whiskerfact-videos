import React from 'react';
import meta from '../../public/meta.json';
import {FPS, W, TEXT, ACC, INK, CREAM, clamp, eo, eio, lerp, Svg, Grad, Label, Item, Stand, Big, Cross, Stars, Landscape, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 9 «Because on Earth, gravity shapes the flame» (palabra 140/204, 69 %):
// nada de gravity, weightless, float, rises, heavy, lighter, buoyancy; ningún astronauta flotando ni flechas de aire subiendo antes de 'gravity'.
export const SC: [string, number, number][] = [
  ['hook', 0, 4.9], ['orbit', 4.9, 10.24], ['bubble', 10.24, 15.44], ['blue', 15.44, 19.06], ['soot', 19.06, 25.38],
  ['weak', 25.38, 31.81], ['drops', 31.81, 38.69], ['cold', 38.69, 45.25], ['why', 45.25, 48.23], ['gravity', 48.23, 50.92],
  ['convect', 50.92, 58.48], ['falling', 58.48, 64.78], ['loop', 64.78, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.2;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3],
  [7.0, 'pop', 0.35], [9.2, 'tap', 0.3],
  [12.1, 'sparkle', 0.4], [12.95, 'tap', 0.3],
  [16.95, 'sparkle', 0.35], [17.6, 'click', 0.35],
  [19.35, 'tap', 0.3], [22.3, 'pop', 0.3], [23.25, 'whoosh', 0.3], [24.0, 'sparkle', 0.3],
  [26.6, 'tap', 0.3], [28.0, 'pop', 0.3],
  [32.05, 'pop', 0.4], [33.3, 'tap', 0.3], [35.0, 'pop', 0.3], [37.6, 'sparkle', 0.35],
  [39.1, 'pop', 0.35], [40.8, 'sparkle', 0.3], [41.9, 'tap', 0.3], [42.3, 'tap', 0.3], [42.7, 'click', 0.4],
  [45.85, 'pop', 0.4],
  [49.2, 'click', 0.45],
  [51.3, 'tap', 0.3], [53.4, 'whoosh', 0.3], [54.4, 'whoosh', 0.3], [57.6, 'pop', 0.35],
  [60.8, 'sparkle', 0.35], [62.6, 'tap', 0.3],
  [65.2, 'pop', 0.35], [68.9, 'sparkle', 0.4]];

const F = 'flame_w50', CN = 'cat_eye_night_items';
const popAt = (t: number, at: number, d = 0.35) => (t > at && t < at + d ? Math.sin(Math.PI * (t - at) / d) : 0);
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], clamp(k)))).join(',')})`;
const YEL = [255, 206, 70], BLU = [96, 170, 255];

// llama en código: p=0 lágrima, p=1 bola
const flamePath = (cx: number, cy: number, r: number, p: number) => {
  const h = lerp(r * 1.7, 0, clamp(p));
  return `M ${cx} ${cy - r - h} C ${cx + r * 0.25} ${cy - r - h * 0.45}, ${cx + r} ${cy - r * 0.62}, ${cx + r} ${cy} A ${r} ${r} 0 0 1 ${cx - r} ${cy} C ${cx - r} ${cy - r * 0.62}, ${cx - r * 0.25} ${cy - r - h * 0.45}, ${cx} ${cy - r - h} Z`;
};
// vela dibujada en código (cuerpo crema, mecha) con su llama: forma p, radio r, color col, brillo glow
const CodeCandle: React.FC<{x: number; top: number; w: number; h: number; p: number; r: number; col: string; glow?: number; fa?: number; a?: number}> = ({x, top, w, h, p, r, col, glow = 1, fa = 1, a = 1}) => {
  if (a <= 0.003) return null;
  const cy = top - r * 0.75;
  return <svg width={W} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: a}}>
    <defs><radialGradient id={`g${x}${top}`}><stop offset="0%" stopColor={col} stopOpacity={0.55 * glow} /><stop offset="100%" stopColor={col} stopOpacity={0} /></radialGradient></defs>
    <circle cx={x} cy={cy} r={r * 2.6} fill={`url(#g${x}${top})`} opacity={fa} />
    <path d={`M ${x - w / 2} ${top} L ${x + w / 2} ${top} L ${x + w / 2} ${top + h} L ${x - w / 2} ${top + h} Z`} fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M ${x - w / 2 + 4} ${top + 4} q ${w * 0.18} ${w * 0.35} ${w * 0.3} 0`} fill="rgb(248,244,226)" />
    <g opacity={fa}>
      <path d={flamePath(x, cy, r, p)} fill={col} stroke={INK} strokeWidth={6} strokeLinejoin="round" opacity={0.35 + 0.65 * glow} />
      <path d={flamePath(x, cy + r * 0.12, r * 0.5, p)} fill="rgba(255,255,255,0.55)" opacity={glow} />
    </g>
    <line x1={x} y1={top} x2={x} y2={top - r * 0.5} stroke={INK} strokeWidth={7} strokeLinecap="round" />
  </svg>;
};
// flechas de aire en bucle (solo desde la escena 'gravity')
const Flow: React.FC<{x0: number; y0: number; x1: number; y1: number; col: string; t: number; a: number}> = ({x0, y0, x1, y1, col, t, a}) => {
  if (a <= 0.003) return null;
  const ph = (t * 0.8) % 1, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const hx = lerp(x0, x1, 0.25 + 0.75 * ph), hy = lerp(y0, y1, 0.25 + 0.75 * ph);
  const tx = hx - ux * L * 0.35, ty = hy - uy * L * 0.35;
  return <Svg a={a * (ph < 0.85 ? 1 : (1 - ph) / 0.15)}>
    <line x1={tx} y1={ty} x2={hx} y2={hy} stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <line x1={tx} y1={ty} x2={hx} y2={hy} stroke={col} strokeWidth={14} strokeLinecap="round" />
    <polygon points={`${hx + ux * 34},${hy + uy * 34} ${hx - uy * 28},${hy + ux * 28} ${hx + uy * 28},${hy - ux * 28}`} fill={col} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </Svg>;
};

// ---------- fondos propios ----------
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 960}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 640px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const Orbit: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(8,10,34)" bot="rgb(18,24,70)" />
  <Stars T={T} seed={11} n={80} maxY={1500} />
  <Svg><circle cx={540} cy={3050} r={1750} fill="rgb(40,110,190)" /><circle cx={540} cy={3050} r={1750} fill="none" stroke="rgba(150,210,255,0.6)" strokeWidth={26} />
    <ellipse cx={300} cy={1420} rx={260} ry={60} fill="rgba(80,160,90,0.7)" /><ellipse cx={860} cy={1500} rx={200} ry={50} fill="rgba(80,160,90,0.6)" /></Svg>
</>);
const Chamber: React.FC = () => (<>
  <Grad top="rgb(70,74,82)" bot="rgb(34,36,42)" />
  <Svg>{Array.from({length: 6}).map((_, i) => <circle key={i} cx={i < 3 ? 120 : 960} cy={420 + (i % 3) * 560} r={16} fill="rgba(255,255,255,0.18)" />)}</Svg>
</>);
const Split: React.FC = () => (<>
  <Grad top="rgb(236,140,60)" bot="rgb(150,60,30)" />
</>);
const Violet: React.FC = () => (<>
  <Grad top="rgb(46,22,70)" bot="rgb(16,8,30)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 420px 420px at 485px 900px, rgba(120,150,255,0.18), transparent)'}} />
</>);
const Kitchen: React.FC = () => (<>
  <Grad top="rgb(250,214,150)" bot="rgb(226,160,96)" />
  <Svg>{Array.from({length: 8}).map((_, i) => <rect key={i} x={i * 150 - 10} y={0} width={70} height={1300} fill="rgba(255,255,255,0.12)" />)}
    <rect x={0} y={1300} width={W} height={620} fill="rgb(120,70,44)" /><rect x={0} y={1300} width={W} height={22} fill="rgb(90,50,30)" /></Svg>
</>);
const DeepSpace: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(4,4,10)" bot="rgb(30,12,44)" />
  <Stars T={T} seed={29} n={110} maxY={1900} />
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="science" angle={T * 0.1} />;
    case 'orbit': return <Orbit T={T} />;
    case 'bubble': return <Chamber />;
    case 'blue': return <Spot top="rgb(20,90,110)" bot="rgb(8,40,56)" spot="rgba(140,230,255,0.3)" cy={980} />;
    case 'soot': return <Split />;
    case 'weak': return <Violet />;
    case 'drops': return <Spot top="rgb(10,12,20)" bot="rgb(0,0,6)" spot="rgba(90,140,255,0.22)" cy={1050} />;
    case 'cold': return <Spot top="rgb(30,74,56)" bot="rgb(14,40,30)" spot="rgba(255,255,255,0.1)" cy={800} />;
    case 'why': return <Spot top="rgb(150,40,120)" bot="rgb(66,14,58)" spot="rgba(255,200,240,0.35)" cy={950} />;
    case 'gravity': return <Landscape sky="day" terrain="hills" T={T} seed={4} />;
    case 'convect': return <Kitchen />;
    case 'falling': return <DeepSpace T={T} />;
    default: return <CoverBg cat="science" angle={T * 0.1} />;
  }
};

// gancho: la vela con bola azul grande en el centro y una vela normal pequeña al lado; la bola late a los 0,2 s
const HookArt: React.FC<{t: number}> = ({t}) => {
  const beat = 1 + 0.06 * popAt(t, 0.2, 0.5);
  return <>
    <Item lib={CN} name="candle" x={800} y={1125} h={210} />
    <Svg><circle cx={585} cy={945} r={110} fill="rgb(14,22,60)" stroke={INK} strokeWidth={8} /></Svg>
    <div style={{position: 'absolute', inset: 0, scale: `${beat}`, transformOrigin: '585px 960px'}}>
      <Item lib={F} name="space_candle" x={585} y={1050} h={370} />
    </div>
  </>;
};

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="science" line1="ROUND" line2="FIRE" sub="A candle in space" />
      <HookArt t={t} />
    </>;
    case 'orbit': {
      // la estación cruza despacio; con «Scientists» entra la caja sellada de ensayo
      const z = eio((t - 2.0) / 0.5);
      return <>
        <Item lib={F} name="space_station" x={lerp(330, 560, t / 5.3)} y={lerp(800, 470, z)} h={lerp(380, 230, z)} a={k(0.0, 0.25)} />
        <Item lib={F} name="combustion_chamber" x={485} y={1040} h={lerp(120, 420, z)} a={z} />
        <Label text="sealed box" y={1290} col={TEXT} a={k(3.9)} x={485} />
      </>;
    }
    case 'bubble': {
      // dentro de la caja: ventana redonda; la llama se hincha de 0,3 a 1 (bola amarilla, como en las pruebas del transbordador)
      const s = lerp(0.3, 1, eo((t - 1.6) / 1.0));
      return <>
        <Svg><circle cx={485} cy={900} r={400} fill="rgb(150,154,160)" stroke={INK} strokeWidth={10} /><circle cx={485} cy={900} r={330} fill="rgb(16,18,30)" stroke={INK} strokeWidth={10} />
          {Array.from({length: 10}).map((_, i) => <circle key={i} cx={485 + 365 * Math.cos(i * 0.628)} cy={900 + 365 * Math.sin(i * 0.628)} r={11} fill="rgb(90,94,100)" stroke={INK} strokeWidth={4} />)}</Svg>
        <CodeCandle x={485} top={980} w={120} h={210} p={1} r={110 * s} col={mix(YEL, YEL, 0)} glow={1} fa={k(0.3, 0.2)} />
        <Label text="round!" y={300} col={ACC} a={k(2.6)} x={485} />
      </>;
    }
    case 'blue': {
      // en el transbordador: la bola amarilla se vuelve azul en unos diez segundos (cronómetro)
      const b = eio((t - 1.3) / 0.7);
      return <>
        <CodeCandle x={420} top={1020} w={150} h={260} p={1} r={150} col={mix(YEL, BLU, b)} glow={1} />
        <Item lib="moon_items" name="stopwatch" x={780} y={620} h={220} a={k(1.9)} rot={popAt(t, 2.45, 0.3) * 6} />
        <Label text="Space Shuttle" y={300} col={TEXT} a={k(0.2)} x={485} />
        <Label text="~10 seconds" y={780} col={ACC} a={k(1.9)} x={720} />
      </>;
    }
    case 'soot': {
      // Tierra: vela normal con hollín (puntitos amarillos, quietos) -> barrido -> la bola azul limpia
      const o1 = 1 - clamp((t - 4.0) / 0.25), o2 = clamp((t - 4.25) / 0.3), r0 = [[-18, -60], [16, -82], [-6, -105], [22, -40], [-24, -30], [4, -125], [-14, -10], [12, -15]];
      const tw = (i: number) => 0.55 + 0.45 * Math.abs(Math.sin(t * 5 + i * 1.7));
      return <>
        {o1 > 0.003 && <div style={{position: 'absolute', inset: 0, translate: `${-(1 - o1) * 200}px 0`}}>
          <Item lib={CN} name="candle" x={485} y={930} h={560} a={k(0.0, 0.2) * o1} />
          <Svg a={k(2.4, 0.25) * o1}>{r0.map(([dx, dy], i) => <circle key={i} cx={485 + dx} cy={780 + dy} r={11} fill="rgb(255,226,80)" stroke={INK} strokeWidth={4} opacity={tw(i)} />)}</Svg>
          <Label text="Earth" y={300} col={TEXT} a={k(0.2) * o1} x={485} />
          <Label text="hot soot" y={1268} col={ACC} a={k(2.4) * o1} x={485} />
        </div>}
        {o2 > 0.003 && <div style={{position: 'absolute', inset: 0, translate: `${(1 - o2) * 200}px 0`}}>
          <Item lib={F} name="space_candle" x={485} y={940} h={600} a={o2} />
          <Label text="no soot" y={300} col={TEXT} a={k(4.6)} x={485} />
        </div>}
      </>;
    }
    case 'weak': {
      // la bola se apaga a la mitad; puntitos de oxígeno que llegan despacio desde fuera
      const dim = lerp(1, 0.5, eio((t - 0.9) / 1.6));
      const dots = Array.from({length: 10}).map((_, i) => {
        const ang = i * 0.628 + 0.3, ph = ((t - 2.2) * 0.09 + i * 0.1) % 1, R = lerp(470, 250, ph);
        return <g key={i} opacity={t > 2.2 ? Math.min(1, (1 - ph) * 4) : 0}><circle cx={485 + R * Math.cos(ang)} cy={880 + R * Math.sin(ang) * 0.9} r={22} fill="rgb(170,220,255)" stroke={INK} strokeWidth={5} /></g>;
      });
      return <>
        <div style={{position: 'absolute', inset: 0, filter: `brightness(${dim})`}}><Item lib={F} name="space_candle" x={485} y={960} h={600} a={k(0.0, 0.2)} /></div>
        <Svg>{dots}</Svg>
        <Label text="weak" y={300} col={TEXT} a={k(1.1)} x={485} />
        <Label text="oxygen: slow" y={1290} col={ACC} a={k(2.4)} x={485} />
      </>;
    }
    case 'drops': {
      // 2012, estación espacial: una gota de combustible con llama; la llama visible se apaga, pero la gota sigue brillando tenue
      const ring = k(3.2, 0.3) * (1 - clamp((t - 5.8) / 0.5)), faint = 0.5 + 0.25 * Math.sin(t * 3);
      return <>
        <Big text="2012" x={485} y={250} size={170} t={t} at={0.25} col={ACC} />
        <Item lib={F} name="space_station" x={485} y={620} h={200} a={k(1.0)} />
        <Svg a={ring}><circle cx={485} cy={1060} r={200} fill="rgba(255,170,60,0.35)" stroke="rgb(255,140,40)" strokeWidth={22} /></Svg>
        <Svg a={t > 5.8 ? clamp((t - 5.8) / 0.4) * faint : 0}><circle cx={485} cy={1060} r={185} fill="none" stroke="rgba(150,200,255,0.8)" strokeWidth={10} /></Svg>
        <Item lib={F} name="fuel_droplet" x={485} y={1060} h={300} a={k(3.1)} />
        <Label text="fuel drop" y={1290} col={TEXT} a={k(3.4)} x={485} />
      </>;
    }
    case 'cold': {
      // «cool flames»: casi invisibles (gota tenue) -> dos columnas de temperatura; golpe en la baja
      const out = 1 - clamp((t - 3.1) / 0.25), g1 = eo((t - 3.2) / 0.5), g2 = eo((t - 3.6) / 0.5);
      return <>
        <Big text="COOL FLAMES" x={485} y={260} size={120} t={t} at={0.45} col={ACC} />
        <Item lib={F} name="fuel_droplet" x={485} y={900} h={300} a={k(1.0) * 0.35 * out} />
        <Label text="almost invisible" y={1180} col={TEXT} a={k(1.5) * out} x={485} />
        <Svg a={g1}>
          <rect x={250} y={1250 - 560 * g1} width={170} height={560 * g1} rx={14} fill="rgb(240,96,50)" stroke={INK} strokeWidth={8} />
          <rect x={560} y={1250 - 190 * g2} width={170} height={190 * g2} rx={14} fill="rgb(140,200,255)" stroke={INK} strokeWidth={8} />
        </Svg>
        <Item lib="lightning_items" name="thermometer" x={810} y={820} h={260} a={g1} />
        <Label text="normal" y={1270} col={TEXT} a={g1} x={335} />
        <Label text="cool" y={1270} col={TEXT} a={g2} x={645} />
        <Big text="1,000°F+ colder" x={485} y={440} size={96} t={t} at={3.8} col={TEXT} />
      </>;
    }
    case 'why': return <>
      <Item lib={CN} name="candle" x={260} y={1000} h={420} a={k(0.0, 0.2)} />
      <Item lib={F} name="space_candle" x={710} y={980} h={460} a={k(0.0, 0.2)} />
      <div style={{position: 'absolute', inset: 0, scale: `${1 + 0.15 * popAt(t, 0.6, 0.3)}`, transformOrigin: '485px 700px'}}><Big text="?" x={485} y={420} size={260} t={t} at={0.6} col={ACC} /></div>
    </>;
    case 'gravity': return <>
      <Stand lib={CN} name="candle" x={485} h={480} a={k(0.0, 0.2)} />
      <Big text="GRAVITY" x={485} y={330} size={170} t={t} at={0.95} col={ACC} />
    </>;
    case 'convect': {
      // flotabilidad: gas caliente que sube, aire fresco que entra por la base de la llama -> lágrima
      const hot = k(2.4), cool = k(3.3);
      return <>
        <Item lib={CN} name="candle" x={485} y={985} h={540} a={k(0.0, 0.2)} />
        <Flow x0={485} y0={680} x1={485} y1={380} col="rgb(255,120,50)" t={t} a={hot} />
        <Flow x0={390} y0={660} x1={330} y1={420} col="rgb(255,120,50)" t={t + 0.4} a={hot} />
        <Flow x0={580} y0={660} x1={640} y1={420} col="rgb(255,120,50)" t={t + 0.7} a={hot} />
        <Flow x0={130} y0={900} x1={360} y1={860} col="rgb(120,190,255)" t={t} a={cool} />
        <Flow x0={840} y0={900} x1={610} y1={860} col="rgb(120,190,255)" t={t + 0.5} a={cool} />
        <Label text="hot gas" y={300} col="rgb(255,150,90)" a={k(0.3)} x={485} />
        <Label text="cool air" y={1010} col="rgb(160,215,255)" a={cool} x={200} />
        <Label text="teardrop" y={1280} col={ACC} a={k(5.4)} x={485} />
      </>;
    }
    case 'falling': {
      // en órbita: todo cae junto; las flechas se paran y la llama pasa de lágrima a bola
      const p = eio((t - 2.2) / 1.3);
      return <>
        <Item lib={F} name="space_station" x={485} y={430} h={200} a={k(0.0, 0.25)} />
        <CodeCandle x={485} top={1040} w={140} h={230} p={p} r={110} col={mix(YEL, BLU, p)} glow={1} />
        <Svg a={k(3.6) * 0.8}><line x1={485} y1={700} x2={485} y2={600} stroke="rgba(255,140,80,0.7)" strokeWidth={14} strokeLinecap="round" /><line x1={170} y1={880} x2={300} y2={880} stroke="rgba(140,200,255,0.7)" strokeWidth={14} strokeLinecap="round" /></Svg>
        <Cross x={640} y={620} a={k(3.8, 0.15)} r={46} />
        <Label text="weightless" y={1250} col={TEXT} a={k(2.3)} x={485} />
      </>;
    }
    default: {
      // cierre: la tarta con velas normales (la gravedad las moldea) y, con «Take it away», vuelve la portada
      const out = 1 - clamp((t - 3.9) / 0.3), back = k(4.0, 0.3);
      return <>
        <Item lib={F} name="birthday_cake" x={600} y={1010} h={360} a={k(0.0, 0.25) * out} />
        <Label text="gravity at work" y={560} col={ACC} a={k(0.5) * out} x={485} />
        <Svg a={back}><circle cx={585} cy={945} r={110} fill="rgb(14,22,60)" stroke={INK} strokeWidth={8} /></Svg>
        <Item lib={CN} name="candle" x={800} y={1125} h={210} a={back} />
        <Item lib={F} name="space_candle" x={585} y={1050} h={370} a={back} />
      </>;
    }
  }
};

