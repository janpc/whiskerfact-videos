import React from 'react';
import {Img, staticFile} from 'remotion';
import meta from '../../public/meta.json';
import {FPS, W, H, TEXT, ACC, INK, RED, CREAM, clamp, eo, eio, lerp, Svg, Grad, Label, Item, Stand, Big, Cross, Tick, Ground, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase «Because engineers already called glitches bugs» (palabra 125/174, 72 %):
// nada de Edison, 1878, bombilla, carta antigua, «already», «older», «joke/wink» antes de la escena 'already'.
export const SC: [string, number, number][] = [
  ['hook', 0, 4.75], ['laptop', 4.75, 10.64], ['errors', 10.64, 14.2], ['relays', 14.2, 19.46], ['found', 19.46, 24.61],
  ['logbook', 24.61, 28.95], ['hopper', 28.95, 34.58], ['note', 34.58, 39.83], ['clue', 39.83, 45.37], ['already', 45.37, 48.42],
  ['edison', 48.42, 54.79], ['museum', 54.79, 61.05], ['loop', 61.05, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.2;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3],
  [5.1, 'pop', 0.35], [6.05, 'whoosh', 0.3],
  [12.55, 'pop', 0.4], [13.75, 'tap', 0.3],
  [15.0, 'tap', 0.25], [15.8, 'tap', 0.25], [17.95, 'click', 0.4], [18.75, 'click', 0.4],
  [20.3, 'pop', 0.35], [22.05, 'sparkle', 0.35],
  [25.0, 'tap', 0.3], [27.25, 'click', 0.45],
  [30.4, 'pop', 0.3], [33.1, 'pop', 0.3], [33.5, 'pop', 0.3],
  [36.75, 'tap', 0.3], [38.2, 'tap', 0.3],
  [41.15, 'sparkle', 0.4], [43.2, 'pop', 0.35],
  [46.35, 'click', 0.45], [47.7, 'tap', 0.3],
  [49.2, 'sparkle', 0.4], [50.2, 'tap', 0.3], [51.5, 'pop', 0.4], [53.2, 'tap', 0.3],
  [55.55, 'pop', 0.4], [57.2, 'whoosh', 0.3], [60.1, 'sparkle', 0.4]];

const B = 'bug_w50';
// sprite superpuesto A PROPÓSITO (polilla dentro del relé, lupa sobre los relés): sin data-box, el comprobador no lo cuenta como solape
const Over: React.FC<{lib: string; name: string; x: number; y: number; h: number; a?: number; sx?: number; rot?: number}> = ({lib, name, x, y, h, a = 1, sx = 1, rot = 0}) =>
  a <= 0.003 ? null : <Img src={staticFile(`spr/${lib}__${name}.png`)} style={{position: 'absolute', left: x, top: y, height: h, translate: '-50% -50%', scale: `${sx} 1`, rotate: `${rot}deg`, opacity: a}} />;
const popAt = (t: number, at: number, d = 0.35) => (t > at && t < at + d ? Math.sin(Math.PI * (t - at) / d) : 0);

// libro de registro: la página izquierda del sprite lleva garabatos que parecen letras inventadas -> se tapa con una página rayada en código
const LOG_AR = 458 / 328;
const LogBook: React.FC<{x: number; y: number; h: number; a?: number}> = ({x, y, h, a = 1}) => {
  if (a <= 0.003) return null;
  const w = h * LOG_AR, x0 = x - w / 2, y0 = y - h / 2;
  const px = x0 + w * 0.045, pw = w * 0.415, py = y0 + h * 0.07, ph = h * 0.83;
  return <>
    <Item lib={B} name="taped_logbook" x={x} y={y} h={h} a={a} />
    <Svg a={a}>
      <rect x={px} y={py} width={pw} height={ph} fill="rgb(250,243,222)" />
      {Array.from({length: 11}).map((_, i) => <line key={i} x1={px + 10} x2={px + pw - 6} y1={py + ph * (0.12 + i * 0.08)} y2={py + ph * (0.12 + i * 0.08)} stroke="rgba(120,150,190,0.55)" strokeWidth={3} />)}
      <line x1={px + pw * 0.14} x2={px + pw * 0.14} y1={py} y2={py + ph} stroke="rgba(220,110,110,0.55)" strokeWidth={3} />
    </Svg>
  </>;
};

// ---------- fondos propios ----------
const Spot: React.FC<{top: string; bot: string; spot: string; cy?: number}> = ({top, bot, spot, cy = 960}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 640px at 485px ${cy}px, ${spot}, transparent)`}} />
</>);
const Office: React.FC = () => (<>
  <Grad top="rgb(96,140,150)" bot="rgb(60,96,108)" />
  <Svg>{Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 130 - 20} y={0} width={64} height={1300} fill="rgba(255,255,255,0.05)" />)}</Svg>
  <Ground color="rgb(70,60,56)" />
</>);
const Stripes: React.FC = () => (<>
  <Grad top="rgb(120,24,30)" bot="rgb(60,10,16)" />
  <Svg>{Array.from({length: 16}).map((_, i) => <polygon key={i} points={`${i * 140 - 400},1700 ${i * 140 - 330},1700 ${i * 140 + 170},1560 ${i * 140 + 100},1560`} fill="rgba(250,204,21,0.22)" />)}</Svg>
</>);
const Desk: React.FC = () => (<>
  <Grad top="rgb(60,40,30)" bot="rgb(34,22,18)" />
  <Svg>{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} x2={W} y1={i * 170 + 40} y2={i * 170 + 70} stroke="rgba(255,220,170,0.07)" strokeWidth={14} />)}</Svg>
</>);
const Navy: React.FC = () => (<>
  <Grad top="rgb(22,40,92)" bot="rgb(10,18,48)" />
  <Svg>{Array.from({length: 7}).map((_, i) => <circle key={i} cx={485} cy={900} r={180 + i * 120} fill="none" stroke="rgba(160,190,255,0.08)" strokeWidth={22} />)}</Svg>
</>);
const Chalk: React.FC = () => (<>
  <Grad top="rgb(30,74,56)" bot="rgb(18,46,36)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 600px 500px at 485px 760px, rgba(255,255,255,0.08), transparent)'}} />
</>);
const Sepia: React.FC = () => (<>
  <Grad top="rgb(120,84,46)" bot="rgb(58,36,20)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 520px 560px at 330px 900px, rgba(255,210,120,0.35), transparent)'}} />
</>);
const Gallery: React.FC<{T: number}> = () => (<>
  <Grad top="rgb(28,28,36)" bot="rgb(12,12,18)" />
  <Svg><rect x={0} y={1300} width={W} height={H - 1300} fill="rgb(40,36,40)" /></Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="tech" angle={T * 0.1} />;
    case 'laptop': return <Office />;
    case 'errors': return <Stripes />;
    case 'relays': return <Spot top="rgb(30,96,110)" bot="rgb(12,44,56)" spot="rgba(160,240,255,0.25)" cy={1000} />;
    case 'found': return <Spot top="rgb(70,72,80)" bot="rgb(26,26,32)" spot="rgba(255,230,160,0.4)" cy={940} />;
    case 'logbook': return <Desk />;
    case 'hopper': return <Navy />;
    case 'note': return <Chalk />;
    case 'clue': return <Spot top="rgb(150,40,120)" bot="rgb(66,14,58)" spot="rgba(255,200,240,0.35)" cy={800} />;
    case 'already': return <Spot top="rgb(240,140,40)" bot="rgb(170,60,20)" spot="rgba(255,240,180,0.45)" cy={820} />;
    case 'edison': return <Sepia />;
    case 'museum': return <Gallery T={T} />;
    default: return <CoverBg cat="tech" angle={T * 0.1} />;
  }
};

// ---------- piezas dibujadas en código ----------
// gancho: armario de relés detrás y la polilla grande delante; la polilla bate las alas a los 0,2 s (todo visible desde el fotograma 0)
const HookArt: React.FC<{t: number}> = ({t}) => {
  const flap = t > 0.2 && t < 1.0 ? Math.abs(Math.sin(Math.PI * (t - 0.2) / 0.4)) * 0.28 : 0;
  return <>
    <Item lib={B} name="mark_ii_computer" x={690} y={1040} h={370} />
    <Over lib={B} name="moth" x={455} y={1050} h={225} sx={1 - flap} rot={-8} />
  </>;
};
const Bubble: React.FC<{x: number; y: number; r: number; a: number; s?: number}> = ({x, y, r, a, s = 1}) => a <= 0.003 ? null : (
  <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: a, scale: `${s}`, transformOrigin: `${x}px ${y + r}px`}}>
    <ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill="rgb(250,246,232)" stroke={INK} strokeWidth={8} />
    <polygon points={`${x - r * 0.35},${y + r * 0.8} ${x - r * 0.75},${y + r * 1.5} ${x + r * 0.1},${y + r * 0.9}`} fill="rgb(250,246,232)" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={x} cy={y} rx={r * 1.25 - 5} ry={r - 5} fill="rgb(250,246,232)" />
  </svg>
);
const Pedestal: React.FC<{a: number; light: number}> = ({a, light}) => (<>
  <Svg a={a * light}><polygon points="485,240 300,1240 670,1240" fill="rgba(255,240,190,0.16)" /></Svg>
  <Svg a={a}>
    <rect x={300} y={1100} width={370} height={190} fill="rgb(232,226,214)" stroke={INK} strokeWidth={8} />
    <rect x={280} y={1080} width={410} height={36} fill="rgb(244,240,230)" stroke={INK} strokeWidth={8} />
  </Svg>
</>);

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="tech" line1="A REAL" line2="BUG" sub="Inside a 1947 computer" />
      <HookArt t={t} />
    </>;
    case 'laptop': {
      // «Not a laptop»: portátil tachado; barrido lateral: el portátil sale y entra el Mark II enorme (las dos imágenes a la vez)
      const sw = eio((t - 1.2) / 0.55);
      return <>
        <Stand lib="wifi_objects" name="laptop" x={lerp(485, 250, sw)} h={260} a={k(0.0, 0.2) * (1 - sw)} />
        <Cross x={lerp(485, 250, sw)} y={980} a={k(0.3, 0.15) * (1 - sw)} r={70} />
        <Stand lib={B} name="mark_ii_computer" x={lerp(600, 420, sw)} h={560} a={sw} />
        <Stand lib="scientist" name="front" x={800} h={290} a={k(2.6)} />
        <Label text="Harvard Mark II" y={520} col={TEXT} a={k(1.6)} x={485} />
      </>;
    }
    case 'errors': {
      const shake = t > 1.9 && t < 2.4 ? Math.sin(t * 70) * 10 * (1 - (t - 1.9) / 0.5) : 0;
      return <>
        <Item lib={B} name="mark_ii_computer" x={485} y={720} h={420} a={k(0.0, 0.2)} />
        <Big text="2 + 2 =" x={400} y={1000} size={140} t={t} at={0.6} col={TEXT} />
        <div style={{position: 'absolute', inset: 0, translate: `${shake}px 0`}}><Big text="5" x={720} y={1000} size={160} t={t} at={1.92} col={ACC} /></div>
        <Cross x={810} y={1110} a={k(2.8, 0.15)} r={44} />
      </>;
    }
    case 'relays': {
      // la lupa recorre una fila de relés; luego un relé en grande que hace clic al abrir y cerrar
      const sweep = eio((t - 0.3) / 2.0), big = eio((t - 2.4) / 0.45);
      const clickS = 1 + 0.05 * (popAt(t, 3.75, 0.2) + popAt(t, 4.55, 0.2));
      return <>
        {[220, 485, 750].map((x, i) => <Item key={i} lib={B} name="relay_switch" x={x} y={1080} h={200} a={k(0.0, 0.2) * (1 - big)} />)}
        <Over lib="bone_steel_items" name="magnifier" x={lerp(200, 770, sweep)} y={850} h={230} a={k(0.2) * (1 - big)} />
        <div style={{position: 'absolute', inset: 0, scale: `${clickS}`, transformOrigin: '485px 950px'}}>
          <Item lib={B} name="relay_switch" x={485} y={950} h={lerp(200, 560, big)} a={big} />
        </div>
        <Label text="relays" y={300} col={TEXT} a={k(1.55)} x={485} />
        <Label text="click!" y={450} col={ACC} a={k(3.75, 0.2)} x={485} />
      </>;
    }
    case 'found': {
      // zoom logarítmico hasta la polilla atrapada en el relé 70
      const p = eio((t - 2.5) / 1.4), s = 1 * (1.7 / 1) ** p;
      return <>
        <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '470px 900px'}}>
          <Item lib={B} name="relay_switch" x={485} y={980} h={600} a={k(0.0, 0.2)} />
          <Over lib={B} name="moth" x={470} y={900} h={130} rot={14} a={k(2.5, 0.2)} />
        </div>
        <Big text="RELAY 70" x={485} y={330} size={130} t={t} at={0.8} col={ACC} />
      </>;
    }
    case 'logbook': {
      const tape = popAt(t, 2.65, 0.4);
      return <>
        <div style={{position: 'absolute', inset: 0, translate: `0 ${lerp(160, 0, k(0.0, 0.4))}px`}}>
          <LogBook x={485} y={930} h={500} a={k(0.0, 0.25)} />
        </div>
        <Svg a={tape}><rect x={560} y={760} width={300} height={90} rx={8} fill="rgba(255,255,255,0.55)" transform="rotate(-8 710 805)" /></Svg>
        <Label text="Sept 9, 1947" y={420} col={TEXT} a={k(0.5)} x={485} />
        <Label text="taped in!" y={1240} col={ACC} a={k(2.75, 0.2)} x={485} />
      </>;
    }
    case 'hopper': {
      // sin retrato (evita parecer Grace Hopper): el Mark II y bocadillos con la polilla = «la contaba en sus charlas»
      const b1 = k(4.1, 0.25), b2 = k(4.55, 0.25);
      return <>
        <Item lib={B} name="mark_ii_computer" x={420} y={1010} h={460} a={k(0.0, 0.2)} />
        <Big text="GRACE HOPPER" x={485} y={300} size={110} t={t} at={1.3} col={TEXT} />
        <Label text="worked on it" y={480} col={ACC} a={k(2.1)} x={485} />
        <Bubble x={730} y={690} r={95} a={b1} s={0.7 + 0.3 * b1} />
        <Over lib={B} name="moth" x={730} y={690} h={95} a={b1} />
        <Bubble x={280} y={640} r={70} a={b2} s={0.7 + 0.3 * b2} />
        <Over lib={B} name="moth" x={280} y={640} h={70} a={b2} rot={-12} />
      </>;
    }
    case 'note': {
      // la nota escrita a mano: aparece en dos líneas al ritmo de la voz
      return <>
        <LogBook x={485} y={780} h={460} a={k(0.0, 0.25)} />
        <Big text="first actual case" x={485} y={1060} size={88} t={t} at={2.13} col={TEXT} />
        <Big text="of bug being found" x={485} y={1180} size={88} t={t} at={3.57} col={TEXT} />
      </>;
    }
    case 'clue': {
      const ul = eio((t - 1.5) / 0.7);
      return <>
        <Big text="ACTUAL" x={485} y={620} size={190} t={t} at={1.3} col={ACC} />
        <Svg a={ul > 0 ? 1 : 0}><line x1={485 - 300 * ul} x2={485 + 300 * ul} y1={870} y2={870} stroke={ACC} strokeWidth={18} strokeLinecap="round" /></Svg>
        <Item lib={B} name="moth" x={430} y={1130} h={170} a={k(0.0, 0.25)} />
        <Big text="?" x={760} y={1000} size={220} t={t} at={3.35} col={TEXT} />
        <Label text="why say it?" y={340} col={TEXT} a={k(3.6)} x={485} />
      </>;
    }
    case 'already': {
      // la respuesta: «bug» ya era la palabra para cualquier fallo
      return <>
        <Big text="BUG" x={485} y={380} size={200} t={t} at={0.15} col={TEXT} />
        <Label text="= any glitch" y={680} col={ACC} a={k(1.0)} x={485} />
        <Item lib={B} name="relay_switch" x={360} y={1020} h={300} a={k(0.3)} />
        <Tick x={700} y={1000} a={k(0.97, 0.2)} r={70} />
        <Label text="old slang" y={1210} col={TEXT} a={k(1.4)} x={485} />
      </>;
    }
    case 'edison': {
      const glow = eo((t - 0.8) / 0.4);
      return <>
        <Svg a={glow * 0.8}><circle cx={300} cy={860} r={230} fill="rgba(255,220,120,0.45)" /></Svg>
        <Item lib={B} name="early_lightbulb" x={300} y={900} h={420} a={k(0.0, 0.25)} />
        <Item lib="thanksgiving_items" name="old_letter" x={700} y={1000} h={330} a={k(1.6)} rot={-6} />
        <Big text="1878" x={485} y={330} size={170} t={t} at={3.05} col={ACC} />
        <Label text="Thomas Edison" y={1240} col={TEXT} a={k(0.85)} x={485} />
        <Label text="69 years earlier" y={590} col={TEXT} a={k(4.7)} x={485} />
      </>;
    }
    case 'museum': {
      // 1) la polilla no inventó la palabra (tachada); 2) la página en un pedestal de museo, con foco
      const out = 1 - clamp((t - 2.0) / 0.25), inn = k(2.2, 0.3), light = k(5.3, 0.2);
      return <>
        <Item lib={B} name="moth" x={485} y={800} h={260} a={k(0.0, 0.2) * out} />
        <Cross x={800} y={620} a={k(0.75, 0.15) * out} r={60} />
        <Label text="not the origin" y={1120} col={TEXT} a={k(0.3) * out} x={485} />
        <Pedestal a={inn} light={light} />
        <div style={{position: 'absolute', inset: 0, translate: `0 ${lerp(-120, 0, inn)}px`}}><LogBook x={485} y={930} h={290} a={inn} /></div>
        <Label text="Smithsonian" y={430} col={ACC} a={k(4.5)} x={485} />
      </>;
    }
    default: {
      // cierre en bucle: vuelve la portada (armario de relés y la polilla en el mismo sitio)
      const n = k(0.4, 0.25), out = 1 - clamp((t - 2.0) / 0.3);
      return <>
        <Item lib={B} name="mark_ii_computer" x={690} y={1040} h={370} a={k(0.0, 0.25)} />
        <Over lib={B} name="moth" x={455} y={1050} h={225} rot={-8} a={k(0.0, 0.25)} />
        <div style={{opacity: out}}><Label text="the wink" y={560} col={ACC} a={n} x={485} /></div>
      </>;
    }
  }
};
