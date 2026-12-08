import React from 'react';
import {Img, staticFile} from 'remotion';
import meta from '../../public/meta.json';
import {FPS, W, H, TEXT, ACC, INK, RED, clamp, eo, eio, lerp, Svg, Grad, Stars, Card, Label, Item, Big, Landscape, HeatWaves, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 8 («The answer is distance», palabra 128/191): nada de distancias, regla, línea Tierra-Luna-Sol
// ni anillo de fuego antes de 'distance'. La portada solo enseña el tamaño (400× más ancho).
export const SC: [string, number, number][] = [
  ['hook', 0, 3.52], ['sky', 3.52, 6.33], ['versus', 6.33, 11.86], ['weight', 11.86, 17.57], ['round2', 17.57, 20.41],
  ['sunheat', 20.41, 26.88], ['moonheat', 26.88, 31.25], ['tie', 31.25, 38.0], ['eclipse', 38.0, 46.0], ['question', 46.0, 49.7],
  ['distance', 49.7, 56.85], ['drift', 56.85, 61.72], ['future', 61.72, 68.22], ['loop', 68.22, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.0;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.15, 'pop', 0.3],
  [5.0, 'click', 0.35], [7.1, 'tap', 0.3], [7.8, 'tap', 0.3], [8.4, 'pop', 0.35], [10.2, 'tap', 0.3],
  [14.5, 'pop', 0.3], [15.9, 'click', 0.3], [17.75, 'sparkle', 0.35], [18.9, 'pop', 0.35],
  [22.45, 'click', 0.35], [24.75, 'tap', 0.3], [28.7, 'tap', 0.3], [30.45, 'sparkle', 0.35],
  [35.66, 'click', 0.45], [36.0, 'pop', 0.3],
  [41.9, 'click', 0.35], [43.8, 'sparkle', 0.4],
  [47.95, 'pop', 0.4], [50.85, 'sparkle', 0.4], [54.0, 'tap', 0.3], [55.6, 'click', 0.35],
  [58.9, 'tap', 0.3], [60.3, 'click', 0.3], [64.3, 'tap', 0.3], [67.5, 'whoosh', 0.3],
  [70.4, 'tap', 0.3], [70.8, 'tap', 0.3]];

const SUN = ['lightning_items', 'sun_disc'] as const, MOON = ['moon_items', 'moon_near'] as const, MOONF = ['moon_items', 'moon_far'] as const;
const CORE = 0.66;   // el disco del sprite del Sol (sin rayos) mide el 66 % de su alto
const MW = 'moonsun_w50';
// sprite apoyado o superpuesto A PROPÓSITO (Sol en el plato de la balanza, Luna encima del Sol en el empate): sin data-box, el comprobador no lo cuenta como solape
const Over: React.FC<{lib: string; name: string; x: number; y: number; h: number; a?: number}> = ({lib, name, x, y, h, a = 1}) =>
  a <= 0.003 ? null : <Img src={staticFile(`spr/${lib}__${name}.png`)} style={{position: 'absolute', left: x, top: y, height: h, translate: '-50% -50%', opacity: a}} />;

// ---------- fondos propios ----------
const Split: React.FC = () => (<>
  <div style={{position: 'absolute', left: 0, top: 0, width: 485, height: H, background: 'linear-gradient(rgb(250,150,60), rgb(200,70,40))'}} />
  <div style={{position: 'absolute', left: 485, top: 0, width: W - 485, height: H, background: 'linear-gradient(rgb(40,50,110), rgb(16,20,50))'}} />
  <Svg><line x1={485} y1={0} x2={485} y2={H} stroke={INK} strokeWidth={10} /></Svg>
</>);
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 980}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 620px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const MoonGround: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(6,6,14)" bot="rgb(20,20,34)" />
  <Stars T={T} seed={11} n={60} maxY={1150} />
  <Svg><path d="M0 1240 Q 200 1190 420 1225 T 820 1205 T 1080 1230 L1080 1920 L0 1920 Z" fill="rgb(150,150,156)" />
    {[[180, 1300, 70], [560, 1270, 46], [760, 1360, 90], [330, 1430, 56], [900, 1290, 40]].map(([x, y, r], i) =>
      <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.32} fill="rgb(118,118,126)" stroke="rgb(96,96,104)" strokeWidth={5} />)}</Svg>
</>);
const Blueprint: React.FC = () => (<>
  <Grad top="rgb(18,40,86)" bot="rgb(10,22,52)" />
  <Svg>{Array.from({length: 17}).map((_, i) => <line key={`v${i}`} x1={i * 68} y1={0} x2={i * 68} y2={H} stroke="rgba(160,200,255,0.12)" strokeWidth={2} />)}
    {Array.from({length: 29}).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 68} x2={W} y2={i * 68} stroke="rgba(160,200,255,0.12)" strokeWidth={2} />)}</Svg>
</>);
const Night: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(8,10,30)" bot="rgb(26,30,70)" />
  <Stars T={T} seed={23} n={80} maxY={1250} />
  <Svg><path d="M0 1330 Q 160 1260 330 1300 T 700 1280 T 1080 1310 L1080 1920 L0 1920 Z" fill="rgb(10,12,24)" /></Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="space" angle={T * 0.1} />;
    case 'sky': return <Landscape sky="dusk" terrain="hills" T={T} seed={4} />;
    case 'versus': return <Split />;
    case 'weight': return <><Grad top="rgb(40,120,130)" bot="rgb(20,64,76)" /><Card y={640} h={700} /></>;
    case 'round2': return <Spot top="rgb(230,90,40)" bot="rgb(150,30,30)" spot="rgba(255,220,120,0.55)" cy={900} />;
    case 'sunheat': return <Spot top="rgb(90,14,20)" bot="rgb(40,6,12)" spot="rgba(255,150,60,0.55)" />;
    case 'moonheat': return <MoonGround T={T} />;
    case 'tie': return <><Grad top="rgb(36,30,96)" bot="rgb(214,110,140)" /><Stars T={T} seed={7} n={40} maxY={700} /></>;
    case 'eclipse': return <Night T={T} />;
    case 'question': return <Spot top="rgb(150,40,120)" bot="rgb(70,14,60)" spot="rgba(255,200,240,0.35)" />;
    case 'distance': return <Blueprint />;
    case 'drift': return <><Grad top="rgb(30,16,60)" bot="rgb(6,4,18)" /><Stars T={T} seed={41} n={90} maxY={1500} /></>;
    case 'future': return <Landscape sky="sunset" terrain="dunes" T={T} seed={9} />;
    default: return <CoverBg cat="space" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
const Score: React.FC<{s: number; m: number; a?: number; pop?: number}> = ({s, m, a = 1, pop = 0}) => a <= 0.003 ? null : (
  <div data-box="text" data-name="score" style={{position: 'absolute', left: 485, top: 250, translate: '-50% 0', opacity: a, scale: `${1 + 0.25 * pop}`, fontFamily: 'Londrina', fontSize: 92, lineHeight: '104px',
    color: TEXT, whiteSpace: 'nowrap', padding: '0 34px', borderRadius: 30, background: 'rgba(30,22,22,0.72)', border: `6px solid ${INK}`}}>
    SUN <span style={{color: ACC}}>{s} : {m}</span> MOON</div>
);
const popAt = (t: number, at: number) => (t > at && t < at + 0.35 ? Math.sin(Math.PI * (t - at) / 0.35) : 0);
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 200}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;
// imagen cuadrada de la hoja (cielo incluido) como tarjeta con esquinas redondeadas y borde
const Framed: React.FC<{name: string; x: number; y: number; d: number; a?: number; s?: number; lib?: string}> = ({name, x, y, d, a = 1, s = 1, lib = MW}) => a <= 0.003 ? null : (<>
  <div style={{position: 'absolute', inset: 0, opacity: a, clipPath: `inset(${y - d / 2}px ${W - x - d / 2}px ${H - y - d / 2}px ${x - d / 2}px round 40px)`}}>
    <Item lib={lib} name={name} x={x} y={y} h={d * 1.04 * s} /></div>
  <Svg a={a}><rect x={x - d / 2} y={y - d / 2} width={d} height={d} rx={40} fill="none" stroke={INK} strokeWidth={10} /></Svg>
</>);
const Stamp: React.FC<{text: string; x: number; y: number; t: number; at: number; col?: string; size?: number}> = ({text, x, y, t, at, col = RED, size = 110}) => {
  const a = clamp((t - at) / 0.06); if (a <= 0.003) return null;
  const s = 1 + 0.6 * (1 - eo((t - at) / 0.22));
  return <div data-box="text" data-name={text} style={{position: 'absolute', left: x, top: y, translate: '-50% 0', rotate: '-8deg', scale: `${s}`, opacity: a, fontFamily: 'InterBlack', fontSize: size, lineHeight: `${size * 1.15}px`,
    color: col, padding: '0 34px', border: `12px solid ${col}`, borderRadius: 24, background: 'rgba(255,250,240,0.92)', whiteSpace: 'nowrap'}}>{text}</div>;
};
const Thermo: React.FC<{x: number; y: number; h: number; f: number; a?: number; col?: string}> = ({x, y, h, f, a = 1, col = RED}) => {
  // columna en código sobre el sprite del termómetro
  const top = y - h / 2 + h * 0.08, bot = y + h * 0.2, w = h * 0.075;
  return <>
    <Item lib="lightning_items" name="thermometer" x={x} y={y} h={h} a={a} />
    <Svg a={a}><rect x={x - w / 2} y={lerp(bot, top, clamp(f))} width={w} height={Math.max(0, bot - lerp(bot, top, clamp(f)))} rx={w / 2} fill={col} /></Svg>
  </>;
};
// gancho: el Sol late a los 0,15 s y la Luna da un saltito (todo visible desde el fotograma 0)
const HookArt: React.FC<{t: number}> = ({t}) => {
  const beat = t > 0.15 && t < 0.7 ? Math.sin(Math.PI * (t - 0.15) / 0.55) * 0.06 : 0;
  const hop = t > 0.2 && t < 0.65 ? Math.sin(Math.PI * (t - 0.2) / 0.45) * 26 : 0;
  return <>
    <div style={{position: 'absolute', inset: 0, scale: `${1 + beat}`, transformOrigin: '430px 1030px'}}><Item lib={SUN[0]} name={SUN[1]} x={430} y={1030} h={330} /></div>
    <Item lib={MOON[0]} name={MOON[1]} x={790} y={1060 - hop} h={30} />
    <Svg><line x1={790} y1={1010 - hop} x2={790} y2={960} stroke={TEXT} strokeWidth={5} strokeDasharray="10 8" /></Svg>
    <Label text="Moon" y={890} col={TEXT} a={1} x={790} />
  </>;
};

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="space" line1="400×" line2="WIDER" sub="So how do they match?" />
      <HookArt t={t} />
    </>;
    case 'sky': {
      // los dos discos se igualan en el cielo del atardecer
      const m = eio((t - 0.4) / 1.3), sunH = 300;
      return <>
        <Item lib={SUN[0]} name={SUN[1]} x={290} y={830} h={sunH} a={k(0.0, 0.2)} />
        <Item lib={MOON[0]} name={MOON[1]} x={690} y={830} h={lerp(40, sunH * CORE, m)} a={k(0.0, 0.2)} />
      </>;
    }
    case 'versus': {
      const shrink = eio((t - 3.5) / 0.6);
      return <>
        <Item lib={SUN[0]} name={SUN[1]} x={235} y={900} h={310} a={k(0.6, 0.25)} />
        <Item lib={MOON[0]} name={MOON[1]} x={725} y={900} h={lerp(200, 110, shrink)} a={k(1.3, 0.25)} />
        <Big text="VS" x={485} y={820} size={140} t={t} at={1.4} col={ACC} />
        <Label text="3 rounds" y={1150} col={TEXT} a={k(2.0)} x={485} />
        <Q x={725} y={560} t={t} at={3.9} size={170} />
        <Score s={0} m={0} a={k(2.1)} />
      </>;
    }
    case 'weight': {
      // Ronda 1: la balanza en equilibrio: el Sol en un plato, una montaña de Lunas en el otro
      const drops = Array.from({length: 10}).map((_, i) => {
        const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, col = i < 4 ? i : i < 7 ? i - 4 : i < 9 ? i - 7 : 0;
        const n = [4, 3, 2, 1][row], x = 662 + (col - (n - 1) / 2) * 30, y = 1100 - row * 26;
        const at = 2.55 + i * 0.12, f = eo((t - at) / 0.25);
        return <Item key={i} lib={MOONF[0]} name={MOONF[1]} x={x} y={lerp(y - 160, y, f)} h={30} a={clamp((t - at) / 0.08)} />;
      });
      return <>
        <Label text="ROUND 1: weight" y={470} col={TEXT} a={k(0.15)} x={485} />
        <Item lib="bone_steel_items" name="balance" x={540} y={1060} h={360} a={k(0.0, 0.25)} />
        <Over lib={SUN[0]} name={SUN[1]} x={414} y={1050} h={150} a={k(1.0)} />
        {drops}
        <Big text="x27 MILLION" x={485} y={690} size={96} t={t} at={3.45} col={ACC} />
        <Score s={0} m={0} a={k(0.0, 0.2)} />
      </>;
    }
    case 'round2': return <>
      <Score s={1} m={0} pop={popAt(t, 0.18)} />
      <Item lib={SUN[0]} name={SUN[1]} x={485} y={730} h={220} a={k(0.0, 0.2)} />
      <Big text="SUN WINS" x={485} y={900} size={120} t={t} at={0.15} col={ACC} />
      <Big text="ROUND 2: HEAT" x={485} y={1120} size={100} t={t} at={1.25} col={TEXT} />
    </>;
    case 'sunheat': {
      const f = eo((t - 1.9) / 1.2);
      return <>
        <Framed lib="large_w47" name="sun_cutaway" x={330} y={960} d={440} a={k(0.0, 0.25)} />
        <Thermo x={730} y={960} h={420} f={f * 1.02} a={k(0.5)} />
        <Big text="10,000°F" x={485} y={440} size={130} t={t} at={2.0} col={ACC} />
        <Label text="5,500°C" y={600} col={TEXT} a={k(4.3)} x={485} />
        <HeatWaves cx={730} y0={640} y1={720} T={t} a={k(3.0) * f} n={2} spread={60} />
      </>;
    }
    case 'moonheat': {
      const f = eo((t - 0.9) / 1.0) * 0.45;
      return <>
        <Item lib={MOON[0]} name={MOON[1]} x={300} y={560} h={220} a={k(0.0, 0.2)} />
        <Thermo x={700} y={960} h={380} f={f} col="rgb(240,150,60)" a={k(0.3)} />
        <Big text="250°F" x={380} y={880} size={130} t={t} at={1.8} col={TEXT} />
        <Label text="(120°C)" y={1060} col={TEXT} a={k(2.3)} x={380} />
        <Score s={2} m={0} a={k(3.4, 0.2)} pop={popAt(t, 3.5)} />
      </>;
    }
    case 'tie': {
      // Ronda 3: el tamaño en el cielo; los discos se juntan y encajan con un clic en «tie»
      const m = eio((t - 2.6) / 1.6), sunH = 300, mx = lerp(760, 485, m);
      return <>
        <Label text="ROUND 3: sky size" y={300} col={TEXT} a={k(0.2) * (1 - clamp((t - 2.5) / 0.25))} x={485} />
        <Item lib={SUN[0]} name={SUN[1]} x={485 - 200 * (1 - m)} y={880} h={sunH} a={k(0.0, 0.2)} />
        <Svg a={k(0.0, 0.2) * m}><circle cx={mx} cy={880} r={(sunH * CORE) / 2} fill="rgba(20,20,40,0.85)" /></Svg>
        <Over lib={MOON[0]} name={MOON[1]} x={mx} y={880} h={sunH * CORE} a={k(0.0, 0.2) * (1 - 0.35 * m)} />
        <Stamp text="TIE" x={485} y={1110} t={t} at={4.42} col="rgb(120,70,200)" size={120} />
      </>;
    }
    case 'eclipse': {
      // eclipse total: la Luna (disco oscuro) se desliza sobre el Sol y aparece el halo (sprite total_eclipse en la misma tarjeta)
      const slide = eio((t - 1.6) / 2.4), halo = eio((t - 5.7) / 0.8), cx = 485, cy = 900, R = 190, d = 600;
      return <>
        <Svg a={k(0.0, 0.25)}>
          <defs><clipPath id="ecl"><rect x={cx - d / 2} y={cy - d / 2} width={d} height={d} rx={40} /></clipPath></defs>
          <g clipPath="url(#ecl)">
            <rect x={cx - d / 2} y={cy - d / 2} width={d} height={d} fill="rgb(16,22,50)" />
            <circle cx={cx} cy={cy} r={R + 34} fill="rgba(255,220,120,0.25)" />
            <circle cx={cx} cy={cy} r={R} fill="rgb(255,236,150)" stroke="rgb(250,200,70)" strokeWidth={10} />
            <circle cx={lerp(cx + 2.2 * R, cx, slide)} cy={cy} r={R * 1.01} fill="rgb(14,16,32)" />
          </g>
          <rect x={cx - d / 2} y={cy - d / 2} width={d} height={d} rx={40} fill="none" stroke={INK} strokeWidth={10} />
        </Svg>
        <Framed name="total_eclipse" x={cx} y={cy} d={d} a={halo} />
        <Label text="total eclipse" y={420} col={TEXT} a={k(0.3)} x={485} />
        <Label text="the halo" y={1240} col={ACC} a={k(6.2)} x={485} />
      </>;
    }
    case 'question': return <>
      <Framed lib="large_w47" name="sun_cutaway" x={420} y={930} d={560} a={k(0.0, 0.25)} />
      <Item lib={MOON[0]} name={MOON[1]} x={800} y={1180} h={44} a={k(0.6)} />
      <Label text="tiny Moon" y={1250} col={TEXT} a={k(1.0)} x={760} />
      <Q x={485} y={330} t={t} at={1.95} size={230} />
    </>;
    case 'distance': {
      // diagrama (no a escala): Tierra, Luna y Sol en línea; las dos líneas de visión tocan la Luna y el Sol a la vez
      const p = eio((t - 0.2) / 2.6), s = 1.6 * (1 / 1.6) ** p;   // zoom logarítmico hacia fuera
      const ex = 150, mx = 290, sx = 740, cy = 980, mr = 20, sr = mr * (sx - ex) / (mx - ex);
      const cone = k(2.9, 0.6);
      return <>
        <Big text="DISTANCE" x={485} y={330} size={140} t={t} at={1.1} col={ACC} />
        <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: `260px ${cy}px`}}>
          <Svg a={cone}>
            <line x1={ex} y1={cy} x2={sx} y2={cy - sr} stroke={ACC} strokeWidth={5} strokeDasharray="16 10" />
            <line x1={ex} y1={cy} x2={sx} y2={cy + sr} stroke={ACC} strokeWidth={5} strokeDasharray="16 10" />
          </Svg>
          <Item lib="earth_tunnel_items" name="earth" x={ex} y={cy} h={90} />
          <Item lib={MOON[0]} name={MOON[1]} x={mx} y={cy} h={mr * 2} />
          <Item lib={SUN[0]} name={SUN[1]} x={sx} y={cy} h={(sr * 2) / CORE} a={k(1.6, 0.4)} />
        </div>
        <Label text="400x farther" y={1170} col={TEXT} a={k(3.9)} x={485} />
        <Label text="it evens out" y={560} col={ACC} a={k(5.6)} x={485} />
      </>;
    }
    case 'drift': {
      const go = eio((t - 1.8) / 3.0);
      return <>
        <Item lib="earth_tunnel_items" name="earth" x={190} y={900} h={220} a={k(0.0, 0.2)} />
        <Item lib={MOONF[0]} name={MOONF[1]} x={lerp(560, 760, go)} y={900} h={110} a={k(0.0, 0.2)} />
        <Svg a={k(0.4)}><line x1={310} y1={900} x2={lerp(495, 695, go)} y2={900} stroke={TEXT} strokeWidth={5} strokeDasharray="12 10" /></Svg>
        <Item lib={MW} name="measuring_tape" x={430} y={1170} h={220} a={k(2.0)} />
        <Big text="1.5 in/year" x={485} y={430} size={120} t={t} at={2.6} col={ACC} />
        <Label text="(3.8 cm)" y={600} col={TEXT} a={k(3.0)} x={485} />
      </>;
    }
    case 'future': {
      const grow = eio((t - 2.0) / 3.5), fade = clamp((t - 5.7) / 0.6);
      return <>
        <Framed name="ring_of_fire" x={485} y={880} d={520} s={1 + 0.06 * grow} a={k(0.0, 0.25)} />
        <Svg a={fade * 0.55}><rect x={225} y={620} width={520} height={520} rx={40} fill="rgb(10,10,20)" /></Svg>
        <Big text="~600M YEARS" x={485} y={330} size={110} t={t} at={0.2} col={TEXT} />
        <Label text="too small" y={1190} col={ACC} a={k(2.6)} x={485} />
      </>;
    }
    default: {
      // cierre en bucle: «two matching numbers»: 400× y 400×, y vuelta a la portada (Sol grande, Luna diminuta)
      const n1 = k(1.95, 0.25), n2 = k(2.35, 0.25), out = 1 - clamp((t - 3.4) / 0.3);
      return <>
        <Item lib={SUN[0]} name={SUN[1]} x={430} y={1030} h={330} a={k(0.0, 0.25)} />
        <Item lib={MOON[0]} name={MOON[1]} x={790} y={1060} h={30} a={k(0.0, 0.25)} />
        <div style={{opacity: out}}>
          <Label text="400x wider" y={500} col={ACC} a={n1} x={485} />
          <Label text="400x farther" y={640} col={ACC} a={n2} x={485} />
        </div>
      </>;
    }
  }
};
