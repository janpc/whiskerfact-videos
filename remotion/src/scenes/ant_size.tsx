import React from 'react';
import meta from '../../public/meta.json';
import {Img, staticFile} from 'remotion';
import {FPS, W, TEXT, ACC, INK, clamp, eo, eio, rng, Svg, Grad, Card, Landscape, Ground, Stand, Label, Item, Big, CoverBg, CoverTitle, FLOOR} from '../common';

export const DUR = meta.frames / FPS;
const AS = 'antsize_w49', YM = 'young_man', LI = 'lightning_items', BI = 'battery_items', TG = 'thanksgiving_items', BS = 'bone_steel_items';
// cortes en límites de frase (la voz entra a los 0,3 s del vídeo). Frase 5 partida en su coma («…incredibly fast, | so you'd have to eat…»).
// No desvelar antes de la frase 8 (palabra 133/165): nada de hormigas, gente diminuta ni objetos gigantes hasta 'reveal'.
export const SC: [string, number, number][] = [
  ['hook', 0, 4.1], ['change', 4.1, 6.85], ['strange', 6.85, 9.96], ['air', 9.96, 16.95], ['walk', 16.95, 20.95],
  ['starve', 20.95, 27.2], ['eat', 27.2, 32.2], ['snacks', 32.2, 34.9], ['lift', 34.9, 40.7], ['clouds', 40.7, 45.85],
  ['reveal', 45.85, 50.4], ['glue', 50.4, 53.35], ['drop', 53.35, 58.2], ['loop', 58.2, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.4;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.25, 'tap', 0.3], [4.55, 'pop', 0.35], [7.6, 'whoosh', 0.3], [12.4, 'sparkle', 0.3], [17.6, 'tap', 0.35], [19.2, 'pop', 0.3],
  [22.6, 'pop', 0.3], [27.75, 'pop', 0.3], [28.55, 'pop', 0.3], [29.35, 'pop', 0.3], [30.15, 'pop', 0.3], [32.8, 'pop', 0.3],
  [36.2, 'click', 0.4], [41.3, 'whoosh', 0.3], [49.0, 'whoosh', 0.45], [49.75, 'click', 0.45], [51.1, 'tap', 0.3], [54.6, 'pop', 0.35], [57.4, 'sparkle', 0.3],
  [59.6, 'tap', 0.3]];

// ---------- fondos propios ----------
const OpenSky: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(96,170,232)" bot="rgb(196,226,246)" />
  <Svg>{Array.from({length: 7}).map((_, i) => { const r = rng(i + 11); const y = ((r() * 1700 - T * (90 + r() * 60)) % 1700 + 1700) % 1700 + 120;
    return <ellipse key={i} cx={r() * W} cy={y} rx={90 + r() * 80} ry={30 + r() * 16} fill="rgba(255,255,255,0.55)" />; })}</Svg>
</>);
const Kitchen: React.FC = () => (<>
  <Grad top="rgb(250,214,160)" bot="rgb(226,160,110)" />
  <Svg>{Array.from({length: 10}).map((_, i) => <line key={i} x1={0} y1={330 + i * 90} x2={W} y2={330 + i * 90} stroke="rgba(150,80,40,0.10)" strokeWidth={4} />)}
    <rect x={720} y={360} width={240} height={280} rx={14} fill="rgb(200,236,250)" stroke="rgb(120,70,40)" strokeWidth={10} />
    <line x1={840} y1={360} x2={840} y2={640} stroke="rgb(120,70,40)" strokeWidth={8} /></Svg>
  <Ground color="rgb(150,92,60)" />
</>);
const Frost: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(30,70,120)" bot="rgb(80,150,190)" />
  <Svg>{Array.from({length: 40}).map((_, i) => { const r = rng(i + 70); return <circle key={i} cx={(r() * W + 20 * Math.sin(T + i)) % W} cy={(r() * 1300 + T * 50 * (0.5 + r())) % 1300 + 250} r={3 + r() * 4} fill="rgba(255,255,255,0.7)" />; })}</Svg>
  <Ground color="rgb(214,232,244)" />
</>);
const Gym: React.FC = () => (<>
  <Grad top="rgb(120,40,60)" bot="rgb(70,20,40)" />
  <Svg>{Array.from({length: 8}).map((_, i) => <rect key={i} x={i * 140 - 40} y={0} width={60} height={1300} fill="rgba(255,255,255,0.05)" transform="skewX(-12)" />)}</Svg>
  <Ground color="rgb(60,40,40)" />
</>);
const Macro: React.FC = () => (<>
  <Grad top="rgb(40,110,70)" bot="rgb(16,60,40)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 520px 460px at 485px 900px, rgba(200,255,200,0.25), transparent)'}} />
</>);
const RainClose: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(54,62,84)" bot="rgb(28,34,52)" />
  <Svg>{Array.from({length: 30}).map((_, i) => { const r = rng(i + 90); const x = r() * W, y = ((r() * 1900 + T * 900) % 1900);
    return <line key={i} x1={x} y1={y} x2={x - 8} y2={y + 46} stroke="rgba(170,200,255,0.35)" strokeWidth={4} strokeLinecap="round" />; })}</Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="science" angle={T * 0.1} />;
    case 'change': return <Landscape sky="dawn" terrain="hills" T={T} seed={61} />;
    case 'strange': return <Landscape sky="day" terrain="city" T={T} seed={62} />;
    case 'air': return <OpenSky T={T} />;
    case 'walk': return <Landscape sky="sunset" terrain="hills" T={T} seed={63} />;
    case 'starve': return <Frost T={T} />;
    case 'eat': return <Kitchen />;
    case 'snacks': return <><Grad top="rgb(250,190,80)" bot="rgb(230,130,60)" /><Card y={300} h={1010} /></>;
    case 'lift': return <Gym />;
    case 'clouds': {
      const dark = eio((T - 40.9) / 2.5);
      return <><Landscape sky="day" terrain="city" T={T} seed={64} /><div style={{position: 'absolute', inset: 0, background: 'rgb(30,34,50)', opacity: 0.55 * dark}} /></>;
    }
    case 'reveal': return <Landscape sky="storm" terrain="hills" T={T} seed={65} />;
    case 'glue': return <Macro />;
    case 'drop': return <RainClose T={T} />;
    default: return <CoverBg cat="science" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
const AirArrows: React.FC<{cx: number; y: number; T: number; a: number}> = ({cx, y, T, a}) => (
  <Svg a={a}>{[-1, 0, 1].map((i) => { const yy = y + 60 - ((T * 120 + i * 40) % 120);
    return <g key={i}><line x1={cx + i * 110} y1={yy + 160} x2={cx + i * 110} y2={yy} stroke="rgb(255,255,255)" strokeWidth={16} strokeLinecap="round" />
      <polyline points={`${cx + i * 110 - 34},${yy + 36} ${cx + i * 110},${yy} ${cx + i * 110 + 34},${yy + 36}`} fill="none" stroke="rgb(255,255,255)" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>; })}</Svg>
);
const SpeedLines: React.FC<{x: number; y: number; a: number}> = ({x, y, a}) => (
  <Svg a={a}>{[-60, 0, 60].map((d) => <line key={d} x1={x + d} y1={y - 260} x2={x + d} y2={y - 90} stroke="rgba(255,255,255,0.8)" strokeWidth={10} strokeLinecap="round" />)}</Svg>
);
// personaje en el aire (cayendo o dentro de la gota): marcado data-air para el comprobador
const Fly: React.FC<{name: string; x: number; y: number; h: number; rot?: number; a?: number}> = ({name, x, y, h, rot = 0, a = 1}) =>
  a <= 0.003 ? null : <Img data-box="item" data-air="1" data-name={`${YM}/${name}`} src={staticFile(`spr/${YM}__${name}.png`)} style={{position: 'absolute', left: x, top: y, height: h, translate: '-50% -50%', rotate: `${-rot}deg`, opacity: a}} />;
const Q: React.FC<{x: number; y: number; t: number; at: number; size?: number}> = ({x, y, t, at, size = 220}) => <Big text="?" x={x} y={y} size={size} t={t} at={at} col={ACC} />;

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t, T}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': {
      const fall = t < 0.2 ? 0 : ((t - 0.2) * 0.9) % 1;
      return <>
        <CoverTitle cat="science" line1="FALL vs" line2="RAIN?" sub="Rain could hurt you" />
        <Item lib={AS} name="skyscraper" x={600} y={1095} h={450} />
        <Item lib={LI} name="raindrop" x={820} y={930 + 250 * fall} h={170} a={1 - clamp((fall - 0.85) / 0.15)} />
      </>;
    }
    case 'change': return <>
      <Stand lib={YM} name="think" x={420} h={440} a={k(0.05)} />
      <Q x={700} y={560} t={t} at={0.45} size={300} />
      <Label text="one change" y={330} col={TEXT} a={k(1.0)} x={485} />
    </>;
    case 'strange': {
      const d = eio(t / 3.0);
      return <>
        <Item lib={AS} name="skyscraper" x={260} y={820} h={900} />
        <Fly name="jump" x={620} y={420 + 520 * d} h={300} rot={6 * Math.sin(t * 3)} />
        <SpeedLines x={620} y={420 + 520 * d} a={k(0.2)} />
      </>;
    }
    case 'air': {
      const y = 560 + 360 * eio(t / 7.0);
      return <>
        <Fly name="jump" x={485} y={y} h={340} rot={4 * Math.sin(t * 1.2)} />
        <AirArrows cx={485} y={y + 230} T={t} a={k(0.4)} />
        <Big text="AIR PUSHES" y={260} size={120} t={t} at={0.6} col={TEXT} />
        <Label text="slow and soft" y={1210} col={TEXT} a={k(4.6)} x={485} />
      </>;
    }
    case 'walk': return <>
      {t < 1.9 ? <Stand lib={YM} name="surprised" x={420} h={430} lift={Math.max(0, 120 * (1 - eo((t - 0.0) / 0.6)))} />
        : <Stand lib={YM} name="walk1" x={460 + (t < 3.0 ? 0 : 60)} h={430} />}
      <Svg a={k(0.6) * (1 - clamp((t - 1.6) / 0.4))}>{[0, 1, 2, 3].map((i) => { const r = rng(i + 3); return <circle key={i} cx={330 + i * 60} cy={FLOOR - 20 - 50 * eo((t - 0.6) / 0.8) * r()} r={18 + 10 * r()} fill="rgba(230,210,180,0.75)" />; })}</Svg>
      <Big text="NOT A SCRATCH" y={300} size={110} t={t} at={1.9} col={ACC} />
    </>;
    case 'starve': return <>
      <Stand lib={YM} name="cold" x={380} h={460} a={k(0.05)} />
      <Item lib={BI} name="thermometer" x={720} y={900} h={420} a={k(1.6)} />
      <Svg a={k(1.9)}><rect x={705} y={700 + 260 * eio((t - 2.2) / 2.5)} width={30} height={10} fill="rgba(0,0,0,0)" /></Svg>
      {[0, 1, 2].map((i) => { const p = ((t * 0.7 + i / 3) % 1); return <Svg key={i} a={k(2.6) * (1 - p)}><path d={`M${300 + i * 80} ${1000 - 260 * p} q 20 -30 0 -60 q -20 -30 0 -60`} fill="none" stroke="rgb(240,110,50)" strokeWidth={10} strokeLinecap="round" /></Svg>; })}
      <Big text="STARVING" y={280} size={130} t={t} at={1.55} col={TEXT} />
      <Label text="heat escapes" y={530} col={TEXT} a={k(3.3)} x={485} />
    </>;
    case 'eat': {
      const n = Math.min(4, Math.floor(clamp((t - 0.55) / 3.2) * 4) + (t > 0.55 ? 1 : 0));
      return <>
        <Stand lib={YM} name="happy" x={250} h={430} />
        {Array.from({length: n}).map((_, i) => <Item key={i} lib={TG} name="pumpkin_pie" x={610 + (i % 2) * 190} y={1200 - Math.floor(i / 2) * 170} h={115} />)}
        <Big text={`MEAL ${Math.max(1, n)}`} y={300} size={130} t={t} at={0.55} col={ACC} />
        <Label text="nonstop" y={520} col={TEXT} a={k(0.9)} x={485} />
      </>;
    }
    case 'snacks': return <>
      <Item lib={TG} name="pumpkin_pie" x={485} y={820} h={300} a={k(0.05)} rot={Math.sin(t * 2) * 3} />
      <Big text="NO PROBLEM" y={380} size={120} t={t} at={0.6} col={ACC} />
      <Label text="snack haul" y={1100} col={TEXT} a={k(1.2)} x={485} />
    </>;
    case 'lift': {
      const up = eio((t - 0.9) / 0.9);
      return <>
        <Stand lib={YM} name="surprised" x={430} h={430} />
        <Item lib={BS} name="weight_block" x={430} y={790 - 60 * up} h={260} a={k(0.3)} />
        <Big text="SUPER STRONG" y={280} size={115} t={t} at={1.4} col={ACC} />
        <Label text="for his weight" y={470} col={TEXT} a={k(2.4)} x={485} />
      </>;
    }
    case 'clouds': {
      const c = eio((t - 0.4) / 2.2);
      return <>
        <Stand lib={YM} name="surprised" x={485} h={430} a={k(0.05)} />
        <Item lib={LI} name="storm_cloud" x={170 + 130 * c} y={600} h={240} a={c} />
        <Item lib={LI} name="storm_cloud" x={840 - 140 * c} y={470} h={200} a={c} />
        <Item lib={LI} name="raindrop" x={720} y={640 + 300 * clamp((t - 3.4) / 0.9)} h={110} a={k(3.4) * (1 - clamp((t - 4.4) / 0.3))} />
        <Label text="uh-oh" y={250} col={TEXT} a={k(2.8)} x={485} />
      </>;
    }
    case 'reveal': {
      // 'size' a los 3,27 s locales y 'ant' a los 3,86 s: el joven encoge en espacio logarítmico y entra la hormiga
      const p = eio((t - 3.15) / 0.75);
      const h = 430 * (70 / 430) ** p;
      return <>
        <Stand lib={YM} name="scared" x={300} h={h} />
        <Stand lib={AS} name="ant" x={640} h={250} a={clamp((t - 3.5) / 0.25)} />
        <Big text="ANT-SIZED" y={300} size={140} t={t} at={3.6} col={ACC} />
      </>;
    }
    case 'glue': return <>
      <Item lib={AS} name="water_drop" x={485} y={900} h={600} a={k(0.05)} rot={Math.sin(t * 2.4) * 2} />
      <Big text="LIKE GLUE" y={280} size={130} t={t} at={1.1} col={ACC} />
    </>;
    case 'drop': {
      const s = 1 + 0.06 * Math.sin(t * 3.2) * eo((t - 1.0) / 0.5);
      const wrap = eio((t - 0.8) / 1.0);
      return <>
        <Fly name="scared" x={485} y={990} h={210} />
        <div style={{position: 'absolute', inset: 0, scale: `${1 / s} ${s}`, transformOrigin: '485px 1150px', opacity: 0.4 + 0.2 * wrap}}>
          <Img src={staticFile(`spr/${LI}__raindrop.png`)} style={{position: 'absolute', left: 485, top: 880 + 120 * (1 - wrap), height: 640, translate: '-50% -50%'}} />
        </div>
        <Label text="stuck!" y={330} col={TEXT} a={k(2.4)} x={485} />
      </>;
    }
    default: {
      const z = 1.6 * (1 / 1.6) ** eio((t - 0.2) / 2.2);
      return <>
        <div style={{position: 'absolute', inset: 0, scale: `${z}`, transformOrigin: '600px 1095px'}}><Item lib={AS} name="skyscraper" x={600} y={1095} h={450} /></div>
        <Item lib={LI} name="raindrop" x={820} y={930} h={170} a={clamp((t - 1.4) / 0.4)} />
      </>;
    }
  }
};
