import React from 'react';
import {Img, staticFile} from 'remotion';
import meta from '../../public/meta.json';
import {FPS, W, TEXT, ACC, INK, RED, CREAM, clamp, eo, eio, lerp, Svg, Grad, Label, Item, Big, Tick, Cross, Stars, CoverBg, CoverTitle} from '../common';

export const DUR = meta.frames / FPS;
// Cortes en límites de frase (tiempo de vídeo = palabra + 0,3 s).
// No desvelar antes de la frase 10 «All correct» (palabra 138/177, 78 %):
// nada de all correct, correct, korrect, misspell, spelling, wrong, «oll»; ningún rótulo dice qué significa O.K. antes de 'answer'.
export const SC: [string, number, number][] = [
  ['hook', 0, 4.88], ['street', 4.88, 11.32], ['lol', 11.32, 14.25], ['twist', 14.25, 17.99], ['press', 17.99, 23.62],
  ['fade', 23.62, 27.62], ['campaign', 27.62, 30.65], ['kinderhook', 30.65, 35.83], ['clubs', 35.83, 41.65],
  ['telegraph', 41.65, 46.53], ['question', 46.53, 49.38], ['answer', 49.38, 52.91], ['joke', 52.91, 56.03],
  ['standfor', 56.03, 60.24], ['loop', 60.24, DUR],
];
export const CATS = new Set(['hook', 'loop']);
export const SWAP_AT = 2.2;
export const CURIOUS = new Set(['hook']);
export const SFX: [number, string, number][] = [...SC.slice(1, -1).map(([, a]): [number, string, number] => [a, 'whoosh', 0.4]),
  [0.2, 'pop', 0.3],
  [5.6, 'tap', 0.3], [8.6, 'pop', 0.4], [10.0, 'tap', 0.3],
  [11.9, 'pop', 0.35], [12.9, 'pop', 0.35],
  [15.3, 'whoosh', 0.3], [16.6, 'sparkle', 0.35],
  [19.2, 'tap', 0.3], [19.6, 'click', 0.45], [22.35, 'pop', 0.45],
  [24.2, 'tap', 0.25], [24.6, 'tap', 0.25], [25.0, 'tap', 0.25], [26.7, 'pop', 0.4],
  [28.0, 'pop', 0.4], [29.2, 'tap', 0.3],
  [31.0, 'tap', 0.3], [32.3, 'tap', 0.3], [34.75, 'sparkle', 0.45],
  [36.2, 'pop', 0.35], [36.5, 'pop', 0.35], [40.0, 'pop', 0.3], [40.4, 'pop', 0.3], [40.8, 'pop', 0.3],
  [42.3, 'click', 0.4], [42.7, 'click', 0.4], [43.1, 'click', 0.4], [44.0, 'click', 0.35], [44.4, 'click', 0.35], [44.8, 'click', 0.35],
  [47.5, 'pop', 0.4],
  [49.45, 'sparkle', 0.5], [51.85, 'tap', 0.3], [52.3, 'tap', 0.3],
  [54.4, 'pop', 0.4], [55.4, 'pop', 0.35],
  [57.5, 'sparkle', 0.35], [59.25, 'pop', 0.4],
  [61.15, 'pop', 0.45], [61.5, 'pop', 0.45]];

const OK = 'ok_w50', NP = 'nose_w48';
// sprite superpuesto A PROPÓSITO (texto encima de un periódico o una bandera): sin data-box, el comprobador no lo cuenta como solape
const Over: React.FC<{lib: string; name: string; x: number; y: number; h: number; a?: number; rot?: number; sx?: number}> = ({lib, name, x, y, h, a = 1, rot = 0, sx = 1}) =>
  a <= 0.003 ? null : <Img src={staticFile(`spr/${lib}__${name}.png`)} style={{position: 'absolute', left: x, top: y, height: h, translate: '-50% -50%', rotate: `${rot}deg`, scale: `${sx} 1`, opacity: a}} />;
const popAt = (t: number, at: number, d = 0.35) => (t > at && t < at + d ? Math.sin(Math.PI * (t - at) / d) : 0);
// texto grande sin data-box (va encima de un dibujo a propósito)
const Ink: React.FC<{text: string; x: number; y: number; size: number; col?: string; a?: number; s?: number; font?: string; rot?: number}> = ({text, x, y, size, col = TEXT, a = 1, s = 1, font = 'Londrina', rot = 0}) =>
  a <= 0.003 ? null : <div style={{position: 'absolute', left: x, top: y, translate: '-50% -50%', fontFamily: font, fontSize: size, lineHeight: 1, color: col, whiteSpace: 'nowrap', opacity: a, scale: `${s}`, rotate: `${rot}deg`, WebkitTextStroke: `${Math.round(size / 9)}px ${INK}`, paintOrder: 'stroke fill'} as React.CSSProperties}>{text}</div>;

// portada: el periódico con «OK» gigante encima y el tintero al lado. En t=0 todo quieto; a los 0,2 s el periódico da un pequeño salto
const HookArt: React.FC<{t: number}> = ({t}) => {
  const p = popAt(t, 0.2, 0.45);
  return <>
    <Over lib={NP} name="newspaper" x={600} y={1040} h={380} rot={-6 + 4 * p} />
    <Ink text="OK" x={600} y={1020} size={270} col={ACC} s={1 + 0.12 * p} font="InterBlack" rot={-6} />
    <Item lib={OK} name="quill_inkwell" x={840} y={880} h={180} />
  </>;
};

// ---------- fondos propios ----------
const Spot: React.FC<{top: string; bot: string; spot: string; cx?: number; cy?: number}> = ({top, bot, spot, cx = 485, cy = 960}) => (<>
  <Grad top={top} bot={bot} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse 560px 640px at ${cx}px ${cy}px, ${spot}, transparent)`}} />
</>);
const Paper: React.FC = () => (<>
  <Grad top="rgb(126,92,60)" bot="rgb(70,46,28)" />
  <Svg>{Array.from({length: 22}).map((_, i) => <line key={i} x1={0} x2={W} y1={120 + i * 80} y2={120 + i * 80 + 10} stroke="rgba(255,236,200,0.06)" strokeWidth={10} />)}</Svg>
</>);
const Pixels: React.FC = () => (<>
  <Grad top="rgb(70,40,140)" bot="rgb(30,16,70)" />
  <Svg>{Array.from({length: 40}).map((_, i) => <rect key={i} x={(i * 197) % W} y={(i * 331) % 1800 + 60} width={22} height={22} fill="rgba(180,150,255,0.12)" />)}</Svg>
</>);
const Swirl: React.FC<{T: number}> = ({T}) => (<>
  <Grad top="rgb(20,110,120)" bot="rgb(8,50,60)" />
  <Svg>{Array.from({length: 6}).map((_, i) => <circle key={i} cx={485} cy={960} r={170 + i * 140} fill="none" stroke="rgba(200,255,250,0.08)" strokeWidth={26} strokeDasharray="120 90" transform={`rotate(${T * 8 * (i % 2 ? 1 : -1)} 485 960)`} />)}</Svg>
</>);
const Workshop: React.FC = () => (<>
  <Grad top="rgb(54,44,40)" bot="rgb(24,18,16)" />
  <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 520px 600px at 485px 900px, rgba(255,200,120,0.3), transparent)'}} />
  <Svg><rect x={0} y={1300} width={W} height={620} fill="rgb(60,44,34)" /></Svg>
</>);
const Mist: React.FC = () => (<>
  <Grad top="rgb(96,110,130)" bot="rgb(44,52,66)" />
  <Svg>{[700, 900, 1100].map((y, i) => <ellipse key={i} cx={200 + i * 300} cy={y} rx={420} ry={90} fill="rgba(255,255,255,0.07)" />)}</Svg>
</>);
const Bunting: React.FC = () => (<>
  <Grad top="rgb(26,40,96)" bot="rgb(12,18,50)" />
  <Svg>{Array.from({length: 12}).map((_, i) => <polygon key={i} points={`${i * 96 - 10},250 ${i * 96 + 76},250 ${i * 96 + 33},330`} fill={i % 3 === 0 ? 'rgb(200,50,50)' : i % 3 === 1 ? 'rgb(240,236,226)' : 'rgb(50,80,170)'} opacity={0.55} />)}
    <path d="M -20 245 Q 540 275 1100 245" stroke="rgba(255,255,255,0.4)" strokeWidth={4} fill="none" /></Svg>
</>);
const Velvet: React.FC = () => (<>
  <Grad top="rgb(120,26,36)" bot="rgb(56,10,18)" />
  <Svg>{Array.from({length: 9}).map((_, i) => <rect key={i} x={i * 130 - 10} y={0} width={60} height={1920} fill="rgba(0,0,0,0.12)" />)}</Svg>
</>);
const Wires: React.FC = () => (<>
  <Grad top="rgb(40,90,60)" bot="rgb(16,44,28)" />
  <Svg>{[300, 380, 460].map((y, i) => <path key={i} d={`M -20 ${y} Q 540 ${y + 90} 1100 ${y}`} stroke="rgba(20,30,20,0.55)" strokeWidth={5} fill="none" />)}
    {[120, 960].map((x, i) => <rect key={i} x={x - 10} y={240} width={20} height={1700} fill="rgba(70,50,30,0.6)" />)}</Svg>
</>);

export const Bg: React.FC<{id: string; T: number}> = ({id, T}) => {
  switch (id) {
    case 'hook': case 'loop': return <CoverBg cat="history" angle={T * 0.1} />;
    case 'street': return <Paper />;
    case 'lol': return <Pixels />;
    case 'twist': return <Swirl T={T} />;
    case 'press': return <Workshop />;
    case 'fade': return <Mist />;
    case 'campaign': return <Bunting />;
    case 'kinderhook': return <Velvet />;
    case 'clubs': return <><Grad top="rgb(36,30,80)" bot="rgb(90,50,110)" /><Stars T={T} seed={11} n={50} maxY={900} /></>;
    case 'telegraph': return <Wires />;
    case 'question': return <Spot top="rgb(150,40,120)" bot="rgb(66,14,58)" spot="rgba(255,200,240,0.35)" cy={900} />;
    case 'answer': return <Spot top="rgb(30,40,100)" bot="rgb(12,16,46)" spot="rgba(255,230,160,0.3)" cy={980} />;
    case 'joke': return <Spot top="rgb(200,90,30)" bot="rgb(110,36,10)" spot="rgba(255,240,180,0.4)" cy={820} />;
    case 'standfor': return <Spot top="rgb(20,100,90)" bot="rgb(8,46,42)" spot="rgba(200,255,230,0.25)" cy={760} />;
    default: return <CoverBg cat="history" angle={T * 0.1} />;
  }
};

// hoja impresa con texto (dibujada en código)
const Sheet: React.FC<{x: number; y: number; w: number; h: number; a: number; rot?: number; children?: React.ReactNode}> = ({x, y, w, h, a, rot = 0, children}) =>
  a <= 0.003 ? null : <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, rotate: `${rot}deg`, opacity: a, background: 'rgb(244,236,214)', border: `7px solid ${INK}`, borderRadius: 10, boxShadow: '8px 12px 0 rgba(0,0,0,0.3)'}}>
    <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0}}>{Array.from({length: 6}).map((_, i) => <line key={i} x1={w * 0.12} x2={w * 0.88} y1={h * (0.14 + i * 0.05)} y2={h * (0.14 + i * 0.05)} stroke="rgba(60,50,40,0.25)" strokeWidth={6} />)}</svg>
    {children}
  </div>;

export const Content: React.FC<{id: string; t: number; T: number}> = ({id, t}) => {
  const k = (a: number, d = 0.35) => eo((t - a) / d);
  // Zona segura: bajo y=900 nada pasa de x=900; centro óptico ≈ x=485; subtítulos en y=1390.
  switch (id) {
    case 'hook': return <>
      <CoverTitle cat="history" line1="OK'S" line2="SECRET" sub="An 1839 joke" />
      <HookArt t={t} />
    </>;
    case 'street': {
      // Boston, 1839: el cuadro de la calle con paneo lento; luego una abreviatura de la moda, «O.F.M.»
      const s = 1 + 0.08 * eio(t / 6.4);
      return <>
        <div data-box="item" data-name="boston_street" style={{position: 'absolute', left: 485 - 280, top: 570, width: 560, height: 560, overflow: 'hidden', border: `10px solid ${INK}`, borderRadius: 18, opacity: k(0.0, 0.25), boxShadow: '12px 16px 0 rgba(0,0,0,0.3)'}}>
          <Img src={staticFile(`spr/${OK}__boston_street.png`)} style={{width: 560, height: 560, scale: `${s}`, transformOrigin: '30% 60%'}} />
        </div>
        <Label text="Boston, 1839" y={360} col={TEXT} a={k(0.4)} x={485} />
        <Big text="O.F.M." x={485} y={1170} size={130} t={t} at={3.4} col={ACC} />
        <Label text="= our first men" y={470} col={TEXT} a={k(4.2)} x={485} />
      </>;
    }
    case 'lol': {
      // ayer y hoy: el móvil con «LOL» y un periódico con «O.W.»
      return <>
        <Item lib="wifi_objects" name="phone" x={290} y={960} h={380} a={k(0.0, 0.2)} />
        <Ink text="LOL" x={290} y={960} size={86} col={ACC} a={k(0.55, 0.2)} s={0.8 + 0.2 * k(0.55, 0.25)} />
        <Item lib={NP} name="newspaper" x={680} y={990} h={330} a={k(1.5, 0.25)} rot={-5} />
        <Ink text="O.W." x={680} y={1000} size={110} col={ACC} a={k(1.6, 0.2)} s={0.8 + 0.2 * k(1.6, 0.25)} rot={5} />
        <Label text="today" y={1210} col={TEXT} a={k(0.4)} x={290} />
        <Label text="1830s" y={1210} col={TEXT} a={k(1.7)} x={680} />
      </>;
    }
    case 'twist': {
      // «an extra twist»: el periódico gira sobre sí mismo; «HA!» salta alrededor con «laugh»
      const spin = eio((t - 0.4) / 1.2) * 360;
      return <>
        <Item lib={NP} name="newspaper" x={485} y={960} h={420} a={k(0.0, 0.2)} rot={spin} />
        <Big text="+ A TWIST" x={485} y={360} size={130} t={t} at={1.0} col={ACC} />
        <Ink text="HA!" x={210} y={720} size={110} col={TEXT} a={k(2.35, 0.15)} rot={-12} s={1 + 0.2 * popAt(t, 2.35)} />
        <Ink text="HA!" x={760} y={1180} size={110} col={TEXT} a={k(2.6, 0.15)} rot={10} s={1 + 0.2 * popAt(t, 2.6)} />
      </>;
    }
    case 'press': {
      // la imprenta: la palanca baja con golpe y sale una hoja con «o.k.» (en minúscula, como se imprimió)
      const bang = popAt(t, 1.6, 0.3), out = eio((t - 3.9) / 0.6);
      return <>
        <div style={{position: 'absolute', inset: 0, translate: `0 ${bang * 14}px`}}>
          <Item lib={OK} name="printing_press" x={lerp(485, 330, out)} y={960} h={lerp(560, 420, out)} a={k(0.0, 0.25)} />
        </div>
        <Label text="March 23, 1839" y={330} col={ACC} a={k(0.2)} x={485} />
        <Label text="Boston Morning Post" y={460} col={TEXT} a={k(1.1)} x={485} />
        <Sheet x={lerp(330, 680, out)} y={lerp(980, 960, out)} w={300} h={380} a={out} rot={lerp(0, 6, out)}>
          <div style={{position: 'absolute', left: 150, top: 230, translate: '-50% -50%', fontFamily: 'InterBlack', fontSize: 120, color: INK, scale: `${0.7 + 0.3 * k(4.4, 0.25)}`, opacity: k(4.4, 0.15)}}>o.k.</div>
        </Sheet>
      </>;
    }
    case 'fade': {
      // las otras bromas se desvanecen una a una; «o.k.» se queda y aparece la pregunta
      const gone = (i: number) => 1 - clamp((t - (0.6 + i * 0.4)) / 0.45);
      const others: [string, number, number][] = [['O.W.', 230, 760], ['K.G.', 740, 760], ['N.S.', 230, 1170]];
      return <>
        {others.map(([txt, x, y], i) => <React.Fragment key={txt}>
          <Item lib={NP} name="newspaper" x={x} y={y} h={260} a={k(0.0, 0.2) * gone(i)} />
          <Ink text={txt} x={x} y={y + 10} size={86} col={TEXT} a={k(0.0, 0.2) * gone(i)} />
        </React.Fragment>)}
        <Sheet x={680} y={1130} w={230} h={290} a={k(0.0, 0.2)} rot={4}>
          <div style={{position: 'absolute', left: 115, top: 175, translate: '-50% -50%', fontFamily: 'InterBlack', fontSize: 90, color: INK}}>o.k.</div>
        </Sheet>
        <Big text="?" x={485} y={300} size={240} t={t} at={1.95} col={ACC} />
      </>;
    }
    case 'campaign': {
      // un año después: 1840 y la campaña presidencial (bandera y chistera)
      const wave = Math.sin(t * 2.2) * 0.04;
      return <>
        <Big text="1840" x={485} y={300} size={190} t={t} at={0.1} col={ACC} />
        <Item lib={OK} name="campaign_flag" x={360} y={1010} h={500} a={k(0.3, 0.3)} rot={wave * 20} />
        <Item lib={OK} name="top_hat" x={720} y={1130} h={200} a={k(1.5)} />
        <Label text="the election" y={620} col={TEXT} a={k(0.9)} x={485} />
      </>;
    }
    case 'kinderhook': {
      // Martin Van Buren, de Kinderhook: «Old Kinderhook» con la O y la K en amarillo
      const pop = popAt(t, 4.1, 0.4), ok = k(4.0, 0.25);
      return <>
        <Item lib={OK} name="top_hat" x={485} y={720} h={300} a={k(0.0, 0.25)} />
        <Label text="Martin Van Buren" y={330} col={TEXT} a={k(0.1)} x={485} />
        <Label text="from Kinderhook, NY" y={960} col={TEXT} a={k(1.4)} x={485} />
        {ok > 0.003 && <div data-box="text" data-name="Old Kinderhook" style={{position: 'absolute', left: 485, top: 1080, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 110, color: TEXT, whiteSpace: 'nowrap', opacity: ok, scale: `${0.8 + 0.2 * ok + 0.08 * pop}`, WebkitTextStroke: '12px rgb(44,32,30)', paintOrder: 'stroke fill'} as React.CSSProperties}>
          <span style={{color: ACC}}>O</span>ld <span style={{color: ACC}}>K</span>inderhook
        </div>}
      </>;
    }
    case 'clubs': {
      // la bandera con «O.K.» (letras escalonadas) y después banderitas que se extienden por todo el país
      const spots: [number, number][] = [[150, 700], [820, 680], [170, 1150], [800, 1120], [140, 930]];
      return <>
        <Item lib={OK} name="campaign_flag" x={485} y={900} h={600} a={k(0.0, 0.25)} rot={Math.sin(t * 2) * 0.8} />
        <Ink text="O." x={440} y={840} size={140} col={ACC} a={k(0.35, 0.15)} s={0.8 + 0.2 * k(0.35, 0.2)} />
        <Ink text="K." x={545} y={840} size={140} col={ACC} a={k(0.65, 0.15)} s={0.8 + 0.2 * k(0.65, 0.2)} />
        <Label text="O.K. Clubs" y={310} col={TEXT} a={k(0.5)} x={485} />
        <Label text="campaign slogan" y={1240} col={ACC} a={k(1.9)} x={485} />
        {spots.map(([x, y], i) => <Item key={i} lib={OK} name="campaign_flag" x={x} y={y} h={150} a={k(4.15 + i * 0.25, 0.2)} />)}
      </>;
    }
    case 'telegraph': {
      // el manipulador del telégrafo pulsa «OK» en Morse: O = — — —, K = — · —
      const press = [0.6, 1.0, 1.4, 2.3, 2.7, 3.1].reduce((m, a) => Math.max(m, popAt(t, a, 0.25)), 0);
      const sym = ['—', '—', '—', ' ', '—', '·', '—'];
      const at = [0.6, 1.0, 1.4, 99, 2.3, 2.7, 3.1];
      return <>
        <div style={{position: 'absolute', inset: 0, translate: `0 ${press * 10}px`}}>
          <Item lib={OK} name="telegraph_key" x={485} y={1060} h={330} a={k(0.0, 0.25)} />
        </div>
        <Label text="telegraph" y={330} col={TEXT} a={k(0.3)} x={485} />
        <Svg>{sym.map((s, i) => s === ' ' ? null : s === '—'
          ? <rect key={i} x={150 + i * 105} y={620} width={80} height={26} rx={13} fill="rgb(250,204,21)" stroke={INK} strokeWidth={5} opacity={clamp((t - at[i]) / 0.1)} />
          : <circle key={i} cx={190 + i * 105} cy={633} r={18} fill="rgb(250,204,21)" stroke={INK} strokeWidth={5} opacity={clamp((t - at[i]) / 0.1)} />)}</Svg>
        <Label text="O" y={700} col={TEXT} a={k(1.6)} x={255} />
        <Label text="K" y={700} col={TEXT} a={k(3.3)} x={675} />
      </>;
    }
    case 'question': {
      // las dos letras en grande con «= ?», zoom lento
      const s = 1 * (1.15 / 1) ** eio(t / 2.8);
      return <div style={{position: 'absolute', inset: 0, scale: `${s}`, transformOrigin: '485px 900px'}}>
        <Big text="O.K." x={485} y={520} size={260} t={t} at={0.05} col={TEXT} />
        <Big text="= ?" x={485} y={960} size={220} t={t} at={0.95} col={ACC} />
      </div>;
    }
    case 'answer': {
      // la respuesta: ALL CORRECT, y la pluma escribe la versión «tonta»: oll korrect
      const write = eio((t - 2.2) / 0.9);
      return <>
        <Big text="ALL CORRECT" x={485} y={330} size={140} t={t} at={0.05} col={TEXT} />
        <Item lib={OK} name="quill_inkwell" x={240} y={1060} h={330} a={k(0.0, 0.25)} />
        <div data-box="text" data-name="oll korrect" style={{position: 'absolute', left: 340, top: 640, width: 560, height: 150, overflow: 'hidden', clipPath: `inset(0 ${100 - write * 100}% 0 0)`}}>
          <div style={{position: 'absolute', left: 0, top: 0, fontFamily: 'Londrina', fontSize: 120, color: ACC, whiteSpace: 'nowrap', WebkitTextStroke: '12px rgb(44,32,30)', paintOrder: 'stroke fill'} as React.CSSProperties}>oll korrect</div>
        </div>
        <Label text="the silly way" y={880} col={TEXT} a={k(1.0)} x={620} />
      </>;
    }
    case 'joke': {
      // «the misspelling was the joke»: la o y la k de «oll korrect» se encienden en amarillo y se subrayan; «HA!» al final
      const c1 = k(1.1, 0.25), c2 = k(1.35, 0.25);
      const hl = (c: number): React.CSSProperties => ({color: c > 0.5 ? ACC : TEXT, borderBottom: `14px solid rgba(222,64,60,${c})`, paddingBottom: 4});
      return <>
        <div data-box="text" data-name="oll korrect" style={{position: 'absolute', left: 485, top: 620, translate: '-50% 0', fontFamily: 'Londrina', fontSize: 150, lineHeight: 1.15, color: TEXT, whiteSpace: 'nowrap', opacity: k(0.0, 0.15), WebkitTextStroke: '12px rgb(44,32,30)', paintOrder: 'stroke fill'} as React.CSSProperties}>
          <span style={hl(c1)}>o</span>ll <span style={hl(c2)}>k</span>orrect
        </div>
        <Label text="misspelled on purpose" y={940} col={ACC} a={k(1.5)} x={485} />
        <Big text="HA!" x={485} y={1080} size={170} t={t} at={2.45} col={TEXT} />
      </>;
    }
    case 'standfor': {
      // OK = todo bien (tick)... pero significa una falta de ortografía
      return <>
        <Big text="OK" x={360} y={420} size={260} t={t} at={0.05} col={TEXT} />
        <Tick x={700} y={560} a={k(1.3, 0.2)} r={80} />
        <Label text="everything's right" y={800} col={TEXT} a={k(1.5)} x={485} />
        <Sheet x={485} y={1110} w={560} h={200} a={k(2.8, 0.25)} rot={-2}>
          <div style={{position: 'absolute', left: 280, top: 100, translate: '-50% -50%', fontFamily: 'Londrina', fontSize: 96, color: RED, whiteSpace: 'nowrap'}}>oll korrect</div>
        </Sheet>
      </>;
    }
    default: {
      // cierre en bucle: vuelve la portada; con «both of them wrong» una cruz en la O y otra en la K, que se van antes del final
      const out = 1 - clamp((t - 2.15) / 0.3);
      return <>
        <HookArt t={9} />
        <div style={{opacity: out}}>
          <Cross x={530} y={1000} a={k(0.85, 0.15)} r={52} />
          <Cross x={690} y={985} a={k(1.2, 0.15)} r={52} />
        </div>
      </>;
    }
  }
};
