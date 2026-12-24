import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, EpDeming, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, PhotoNum, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, FN, Fn, FnLabel, FNS, GOLD, GR, HAVE, Head, INK, Insigne, lerp, MUTE, Node, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, Slide, sp, Tile, Title, useS, WideCard,
} from './kit';

/**
 * « Assistant, animateur, chargé, responsable QHSE : quelles différences ? » (9 min 07) — capsule montée sur la voix
 * fournie, dans le modèle UNIVERSNORMES épuré : fond blanc, police Cambria / Caladea, bordure barrière, logo + panneau PDCA,
 * roues de Deming dans les coins, iris de Deming à chaque partie. Une couleur et un insigne par fonction
 * (assistant bleu ciel, animateur vert, chargé orange, responsable bleu marine et or), personnages détourés,
 * objets réels et photos ; les images manquantes sont remplacées par des images déjà en stock (voir `kit.tsx`).
 */
const I1 = 52.6, I2 = 133.5, I3 = 214.2, I4 = 306.8, I5 = 398.3, I6 = 442.9, I7 = 492.6, END = 540.6;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 540.9, X1 = 547.4, X2 = 554.4, X3 = 563.1;
const OUTRO_AT = o(X3);
export const FONCTIONS_QHSE_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const IRIS: [number, string, string, string, number][] = [
  [o(I1), '01', "L'assistant QHSE", '', 0], [o(I2), '02', "L'animateur QHSE", '', 1], [o(I3), '03', 'Le chargé QHSE', '', 2],
  [o(I4), '04', 'Le responsable QHSE', '', 3], [o(I5), '05', 'La différence fondamentale', '', 0], [o(I6), '06', 'Une précision importante', '', 1],
  [o(I7), '07', 'Conclusion', '', 2],
];
const CHAP: [number, string, string][] = [[0, '', '4 FONCTIONS QHSE'], [o(I1), '01', 'ASSISTANT QHSE'], [o(I2), '02', 'ANIMATEUR QHSE'], [o(I3), '03', 'CHARGÉ QHSE'],
  [o(I4), '04', 'RESPONSABLE QHSE'], [o(I5), '05', 'LA DIFFÉRENCE FONDAMENTALE'], [o(I6), '06', 'UNE PRÉCISION IMPORTANTE'], [o(I7), '07', 'CONCLUSION'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
/** couleur de la partie en cours (halo de fond) */
const PART_C: [number, string][] = [[0, GR], [I1, FN.as.c], [I2, FN.an.c], [I3, FN.ch.c], [I4, GOLD], [I5, GR], [I6, FN.ch.c], [I7, GR], [X0, NV]];
const ROW_X = [180, 420, 660, 900];
const dk = (f: Fn) => (f === 're' ? NV : FN[f].d);

/* ═════════════ petites briques propres à la capsule ═════════════ */
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
/** étiquette de nom sous un personnage */
const NameTag: React.FC<{f: Fn; w?: number}> = ({f, w = 220}) => <div style={{width: w, display: 'flex', justifyContent: 'center'}}>
  <div style={{background: FN[f].c, color: '#fff', borderRadius: 18, padding: '8px 18px', textAlign: 'center', boxShadow: `0 10px 22px ${FN[f].c}55`, border: f === 're' ? `3px solid ${GOLD}` : undefined}}>
    <div style={{fontWeight: 700, fontSize: 30, lineHeight: 1}}>{FN[f].t}</div>
    <div style={{fontWeight: 700, fontSize: 18, letterSpacing: 4, opacity: 0.85, marginTop: 3}}>QHSE</div>
  </div>
</div>;
/** flèche qui se trace */
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; bend?: number; w?: number; dash?: boolean}> = ({at, x1, y1, x2, y2, c = NV, bend = 0, w = 8, dash}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeInOut);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const L = Math.hypot(x2 - x1, y2 - y1) * (1 + Math.abs(bend));
  const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? `${w * 1.6} ${w * 1.6}` : `${L * k} 9999`} opacity={dash ? k : 1} />
    {k > 0.9 && <polygon points="0,-14 26,0 0,14" fill={c} transform={`translate(${x2} ${y2}) rotate(${ang}) translate(-18 0)`} opacity={(k - 0.9) * 10} />}
  </svg>;
};
/** ligne qui se trace (organigrammes, rayons) */
const Line: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dash?: boolean}> = ({at, x1, y1, x2, y2, c = '#C9D3E2', w = 5, dash}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.45);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 12' : undefined} />
  </svg>;
};
/** liste d'étapes numérotées, coche à la fin de chaque étape */
const Steps: React.FC<{items: [string, number, string?][]; y: number; h?: number; gap?: number; c: string; fs?: number; x?: number; w?: number}> = ({items, y, h = 130, gap = 18, c, fs = 38, x = 70, w = 940}) => <>
  {items.map(([l, at, n], i) => <Slide key={i} at={at} x={x} y={y + i * (h + gap)} dx={140}><WideCard n={n} l={l} c={c} w={w} h={h} fs={fs} num={`${i + 1}`} ok={at + 0.55} /></Slide>)}
</>;
/** carte « clé » à droite d'un personnage */
const KeyCard: React.FC<{l: string; n?: string; c: string; w?: number}> = ({l, n, c, w = 530}) => <div style={{width: w, minHeight: 116, background: '#fff', borderRadius: 24, boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '12px 22px', boxSizing: 'border-box'}}>
  {n && <Obj n={n} size={86} />}
  <div style={{fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.12}}>{l}</div>
</div>;
/** tuile ISO */
const IsoTile: React.FC<{num: string; l: string; c: string; w?: number; h?: number}> = ({num, l, c, w = 290, h = 230}) => <div style={{width: w, height: h, borderRadius: 26, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <div style={{width: '100%', background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 6, textAlign: 'center', padding: '8px 0'}}>ISO</div>
  <div style={{fontWeight: 700, fontSize: 72, color: c, lineHeight: 1.2, marginTop: 6}}>{num}</div>
  <div style={{fontStyle: 'italic', fontSize: 24, color: MUTE, textAlign: 'center', padding: '0 12px', lineHeight: 1.1}}>{l}</div>
</div>;
/** Personnage + insigne + titre + cartes clés : ouverture de chaque fonction */
const Hero: React.FC<{f: Fn; a: number; b: number; insAt: number; num: string; photo: string; keys: [string, number, string?, number?][]; children?: React.ReactNode}> = ({f, a, b, insAt, num, photo, keys, children}) => {
  const ts = useS();
  const c = FN[f];
  return <Sc a={a} b={b}>
    <Persona n={c.per} at={a + 0.1} x={265} y={1430} h={960} c={c.c} glow={0.7} />
    <Slide at={a + 0.2} x={500} y={285} dx={-120}><PhotoNum ch={num} photo={photo} size={220} c={dk(f)} seed={+num} /></Slide>
    <Pop at={insAt} x={800} y={318}><Insigne f={f} d={170} shine={prog(ts, insAt + 0.4, insAt + 1.4)} /></Pop>
    <Slide at={insAt} x={505} y={528} dx={80}><div style={{display: 'inline-block', background: c.c, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 4, padding: '5px 14px', borderRadius: 8}}>FONCTION {+num}</div></Slide>
    <Title at={insAt + 0.15} x={500} w={550} y={580} text={`${c.t} QHSE`} fs={62} c={dk(f)} align="left" />
    {keys.map(([l, at, n, y], i) => <Slide key={i} at={at} x={500} y={y ?? 780 + i * 150} dx={120}><KeyCard l={l} n={n} c={c.c} /></Slide>)}
    {children}
  </Sc>;
};

/* ═════════════ ouverture ═════════════ */
const SHook: React.FC = () => {
  const ts = useS();
  const at = [0.21, 2.53, 4.72, 6.59];
  const dim = prog(ts, 9.04, 9.5) * 0.25;
  return <Sc a={0} b={11.1}>
    <Title at={0.3} y={290} kicker="MANAGEMENT QHSE" text="Quatre fonctions" fs={66} />
    {FNS.map((f, i) => <Persona key={f} n={FN[f].per} at={at[i]} x={ROW_X[i]} y={1170} h={600} c={FN[f].c} dim={dim} />)}
    {FNS.map((f, i) => <Pop key={f} at={at[i] + 0.2} x={ROW_X[i] - 110} y={1190}><NameTag f={f} /></Pop>)}
    {ROW_X.map((x, i) => <QMark key={i} at={9.64 + i * 0.1} x={x - 20} y={500} ph={i} />)}
    <Title at={9.04} y={1340} text="Quelles sont les différences ?" hl={{différences: GR}} fs={64} />
  </Sc>;
};
/* badge à cordon qui tombe et se balance */
const Lanyard: React.FC<{f: Fn; at: number; x: number}> = ({f, at, x}) => {
  const ts = useS();
  if (ts < at) return null;
  const drop = prog(ts, at, at + 0.45, easeOut);
  const t2 = ts - at - 0.3;
  const rot = t2 > 0 ? 9 * Math.exp(-2.4 * t2) * Math.sin(7.5 * t2) : 0;
  const c = FN[f];
  return <div style={{position: 'absolute', left: x, top: 300, width: 0, height: 0, transform: `translateY(${(1 - drop) * -650}px) rotate(${rot}deg)`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: -14, top: 0, width: 10, height: 250, background: c.c, borderRadius: 4}} />
    <div style={{position: 'absolute', left: 4, top: 0, width: 10, height: 250, background: c.d, borderRadius: 4}} />
    <div style={{position: 'absolute', left: -22, top: 236, width: 44, height: 40, borderRadius: 8, background: '#B9C2CF', border: '3px solid #8C96A6'}} />
    <div style={{position: 'absolute', left: -118, top: 262, width: 236, height: 420, borderRadius: 26, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: '100%', height: 78, background: c.c, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 60, height: 12, borderRadius: 6, background: '#fff', opacity: 0.85}} /></div>
      <div style={{marginTop: 22}}><Head n={c.per} d={144} ring={c.c} /></div>
      <div style={{marginTop: 18, fontWeight: 700, fontSize: 34, color: dk(f)}}>{c.t}</div>
      <div style={{fontWeight: 700, fontSize: 22, letterSpacing: 6, color: MUTE}}>QHSE</div>
      <div style={{position: 'absolute', bottom: 16}}><Insigne f={f} d={58} /></div>
    </div>
  </div>;
};
const SBadges: React.FC = () => <Sc a={11.1} b={24.6}>
  <Lanyard f="as" at={17.42} x={160} /><Lanyard f="an" at={19.22} x={413} /><Lanyard f="ch" at={21.05} x={667} /><Lanyard f="re" at={22.64} x={920} />
  <div style={{position: 'absolute', left: 40, top: 292, width: 1000, height: 14, borderRadius: 7, background: '#D6DDE8'}} />
  <Title at={12.18} y={1070} kicker="MANAGEMENT QHSE" text="Plusieurs intitulés de fonctions" hl={{intitulés: GR}} fs={62} />
  <PillAt at={15.52} y={1330} bg="#fff" fg={NV} line={NV} fs={34}>régulièrement utilisés</PillAt>
</Sc>;
const SCriteria: React.FC = () => {
  const ts = useS();
  const col = prog(ts, 33.45, 33.9);
  return <Sc a={24.6} b={36.3}>
    {FNS.map((f, i) => <Pop key={f} at={25.17 + i * 0.1} x={i % 2 ? 560 : 80} y={i < 2 ? 290 : 385}><div style={{filter: `grayscale(${1 - col})`, opacity: 0.6 + 0.4 * col}}><FnLabel f={f} fs={32} d={54} /></div></Pop>)}
    <PillAt at={26.27} y={490} bg="#EEF1F6" fg={MUTE} fs={34} out={27.6}>similaires ?</PillAt>
    <Slide at={29.22} x={90} y={600}><WideCard n="clipboard" l="Des missions" c={FN.as.c} /></Slide>
    <Slide at={29.92} x={90} y={790}><WideCard n="cle" l="Des niveaux d'autonomie" c={FN.an.c} /></Slide>
    <Slide at={31.19} x={90} y={980}><WideCard n="compas" l="Des périmètres de responsabilité" c={FN.ch.c} /></Slide>
    <PillAt at={33.45} y={1200} fs={36}>différents selon l'organisation de l'entreprise</PillAt>
  </Sc>;
};
const SImportant: React.FC = () => {
  const QHSE: [string, string, string, string, number][] = [['Q', 'Qualité', 'medaille', '#1F5BD8', 44.58], ['H', 'Hygiène', 'hygiene', RED, 45.29], ['S', 'Sécurité', 'casque', '#F28C28', 46.29], ['E', 'Environnement', 'feuille', '#14A35A', 47.0]];
  return <Sc a={36.3} b={48.1}>
    <Title at={36.68} y={280} kicker="POURQUOI C'EST IMPORTANT" text="Comprendre ces distinctions" hl={{distinctions: GR}} fs={58} />
    <Pop at={39.61} x={60} y={500} from={0.6}><div style={{position: 'relative', width: 470, height: 540, borderRadius: 30, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', borderBottom: `9px solid ${NV}`}}>
      <Persona n="trio" at={39.7} x={235} y={440} h={380} c={NV} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>Professionnels<br />déjà en activité</div>
    </div></Pop>
    <Pop at={41.94} x={550} y={500} from={0.6}><div style={{position: 'relative', width: 470, height: 540, borderRadius: 30, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', borderBottom: `9px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{marginTop: 40}}><Obj n="carrefour" size={300} float={3} /></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontWeight: 700, fontSize: 32, color: INK, lineHeight: 1.1}}>Futurs<br />professionnels</div>
    </div></Pop>
    <Pop at={43.39} x={600} y={460}><Pill bg={GR} fs={28}>construire une carrière</Pill></Pop>
    {QHSE.map(([l, w, n, c, at], i) => <Pop key={l} at={at} x={60 + i * 245} y={1110}><div style={{position: 'relative', width: 225, height: 250, borderRadius: 26, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: `8px solid ${c}`}}>
      <div style={{position: 'absolute', left: -10, top: -14, width: 56, height: 56, borderRadius: 28, background: c, color: '#fff', fontWeight: 700, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l}</div>
      <div style={{marginTop: 26}}><Obj n={n} size={130} /></div>
      <div style={{fontWeight: 700, fontSize: w.length > 10 ? 25 : 30, color: INK, marginTop: 8}}>{w}</div>
    </div></Pop>)}
  </Sc>;
};
const SRoadmap: React.FC = () => {
  const ts = useS();
  const at = [49.0, 49.66, 50.2, 50.71];
  const k = prog(ts, 48.42, 50.9, easeInOut);
  return <Sc a={48.1} b={I1 - 0.75}>
    <div style={{position: 'absolute', left: 324, top: 420, width: 12, height: 870 * k, borderRadius: 6, background: '#D6DDE8'}} />
    {FNS.map((f, i) => <React.Fragment key={f}>
      <Pop at={at[i]} x={330 - 80} y={420 + i * 290 - 80}><Insigne f={f} d={160} /></Pop>
      <Slide at={at[i] + 0.1} x={450} y={420 + i * 290 - 56}><div><div style={{fontWeight: 700, fontSize: 28, letterSpacing: 5, color: GR}}>0{i + 1}</div><div style={{fontWeight: 700, fontSize: 52, color: dk(f), lineHeight: 1.05}}>{FN[f].t} <span style={{color: MUTE, fontSize: 40}}>QHSE</span></div></div></Slide>
    </React.Fragment>)}
  </Sc>;
};

/* ═════════════ 01 — l'assistant QHSE ═════════════ */
const SAsHero: React.FC = () => <Hero f="as" a={I1 + 1.15} b={61.55} insAt={55.46} num="01" photo="scene-audit" keys={[['En appui', 58.47, 'pouce'], ['au fonctionnement du système de management QHSE', 59.02, 'engrenage']]} />;
const SAsMissions: React.FC = () => <Sc a={61.55} b={69.75}>
  <Title at={62.35} y={280} kicker="ASSISTANT QHSE" kc={FN.as.c} text="Ses missions" fs={70} />
  <Slide at={63.88} x={90} y={520}><WideCard n="dossier" l="Le suivi administratif" c={FN.as.c} h={170} /></Slide>
  <Slide at={65.41} x={90} y={720}><WideCard n="classeurs" l="La gestion documentaire" c={FN.as.c} h={170} /></Slide>
  <Slide at={66.83} x={90} y={920}><WideCard n="casque" l="L'assistance aux activités opérationnelles du service" c={FN.as.c} h={170} fs={38} /></Slide>
  <Persona n="assistant" at={62.6} x={880} y={1520} h={400} c={FN.as.c} />
</Sc>;
const AS_TASKS: [string, string, number][] = [['Mise à jour des documents QHSE', 'procedures', 71.3], ['Supports de sensibilisation', 'affiche-securite', 74.29], ['Tableaux de bord', 'tableau-bord', 76.52],
  ["Rapports d'inspection", 'rapports', 78.11], ['Non-conformités', 'tampon-nc', 79.84], ['Préparation des audits', 'clipboard', 81.62]];
const SAsTasks: React.FC = () => <Sc a={69.75} b={84.1}>
  <Title at={70.12} y={280} text="Concrètement" hl={{Concrètement: FN.as.d}} fs={66} />
  {AS_TASKS.map(([l, n, at], i) => <Pop key={i} at={at} x={i % 2 ? 560 : 70} y={400 + Math.floor(i / 2) * 315}><Tile n={n} l={l} w={450} h={290} c={FN.as.c} ok={at + 0.6} /></Pop>)}
</Sc>;
const SAsAudit: React.FC = () => <Sc a={84.1} b={97.8}>
  <Ribbon at={84.42}>EXEMPLE</Ribbon>
  <PhotoCard n="scene-audit" at={85.6} x={70} y={390} w={940} h={430} c={FN.as.c}>
    <Pop at={86.16} x={30} y={340} origin="0% 50%"><Pill bg={FN.as.c} fs={34}>Audit interne programmé</Pill></Pop>
  </PhotoCard>
  <Steps c={FN.as.c} y={860} h={125} gap={15} fs={36} items={[['Préparer les documents nécessaires', 89.27, 'classeurs'], ['Vérifier leur disponibilité', 91.23, 'loupe'], ['Organiser les enregistrements', 93.08, 'archives'], ['Mettre à disposition les preuves documentaires', 94.65, 'rapports']]} />
</Sc>;
const SAsTrace: React.FC = () => {
  const ts = useS();
  return <Sc a={97.8} b={104.7}>
    <Pop at={98.33} x={540 - 200} y={330}><Obj n="archives" size={400} float={3} /></Pop>
    <Title at={99.8} y={780} text="Traçabilité" fs={104} c={FN.as.d} />
    {[0, 1, 2, 3, 4].map((i) => ts > 100.1 + i * 0.2 && <div key={i} style={{position: 'absolute', left: 130 + i * 170, top: 975 + (i % 2) * 34, opacity: prog(ts, 100.1 + i * 0.2, 100.3 + i * 0.2), transform: 'rotate(90deg)'}}><Obj n="pas" size={120} /></div>)}
    <PillAt at={101.56} y={1170} bg={FN.as.c} fs={38}>Bon fonctionnement administratif</PillAt>
    <Check at={102.9} x={540} y={1330} r={46} c={FN.as.c} />
  </Sc>;
};
const SAsTerrain: React.FC = () => <Sc a={104.7} b={118.3}>
  <Title at={105.26} y={280} text="Pas seulement au bureau" hl={{bureau: FN.as.d}} fs={62} />
  <Pop at={106.99} x={70} y={460}><div style={{width: 400, height: 400, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderBottom: `9px solid ${MUTE}`}}><Obj n="ordinateur" size={220} /><div style={{fontWeight: 700, fontSize: 40, color: INK, marginTop: 10}}>Bureau</div></div></Pop>
  <Arrow at={109.97} x1={480} y1={660} x2={540} y2={660} c={FN.as.c} />
  <PhotoCard n="scene-assistant-terrain" at={110.32} x={560} y={460} w={450} h={400} c={FN.as.c}>
    <Pop at={110.9} x={20} y={316} origin="0% 50%"><Pill bg={FN.as.c} fs={32}>Terrain</Pill></Pop>
  </PhotoCard>
  <Slide at={113.06} x={90} y={930}><WideCard n="clipboard" l="Les inspections" c={FN.as.c} h={130} /></Slide>
  <Slide at={114.2} x={90} y={1080}><WideCard n="affiche-securite" l="Les actions de sensibilisation" c={FN.as.c} h={130} /></Slide>
  <Slide at={115.98} x={90} y={1230}><WideCard n="casque" l="La prévention sur le terrain" c={FN.as.c} h={130} /></Slide>
</Sc>;
const SAsToAn: React.FC = () => {
  const ts = useS();
  const up = prog(ts, 128.85, 129.4);
  return <Sc a={118.3} b={I2 - 0.75}>
    <Persona n="assistant" at={118.5} x={250} y={1330} h={700} c={FN.as.c} dim={up * 0.35} />
    <Pop at={121.6} x={60} y={1350}><Pill bg={FN.as.c} fs={28}>fonctionnement du service</Pill></Pop>
    <Pop at={123.2} x={70} y={290} from={0.7}><div style={{width: 940, borderRadius: 30, background: '#fff', boxShadow: SHADOW, padding: '28px 34px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 26, borderLeft: `10px solid ${GR}`}}>
      <div style={{width: 92, height: 92, borderRadius: 46, background: GR, color: '#fff', fontWeight: 700, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>?</div>
      <div style={{fontWeight: 700, fontSize: 42, color: INK, lineHeight: 1.15}}>Qui anime la prévention <span style={{color: GR}}>au quotidien</span>, auprès des travailleurs ?</div>
    </div></Pop>
    <Arrow at={129.3} x1={420} y1={900} x2={650} y2={900} c={GR} bend={-0.25} />
    <Persona n="animateur" at={129.6} x={830} y={1330} h={730} c={FN.an.c} glow={0.8} />
    <Pop at={129.98} x={600} y={1350}><FnLabel f="an" fs={32} /></Pop>
  </Sc>;
};

/* ═════════════ 02 — l'animateur QHSE ═════════════ */
const SAnHero: React.FC = () => <Hero f="an" a={I2 + 1.15} b={145.55} insAt={136.23} num="02" photo="scene-causerie" keys={[['Animation de la prévention', 139.31, 'megaphone'], ['Sensibilisation du personnel', 140.85, 'equipe'], ['Suivi des pratiques sur le terrain', 142.85, 'clipboard']]} />;
const SAnBridge: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 149.95, 150.55, easeInOut);
  return <Sc a={145.55} b={151.1}>
    <Title at={146.82} y={280} text="Rapprocher" fs={92} c={FN.an.d} />
    <Pop at={146.9} x={540 - 65} y={420}><Insigne f="an" d={130} /></Pop>
    <Pop at={147.46} x={lerp(40, 120, m)} y={600}><div style={{width: 400, height: 470, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, borderBottom: `9px solid ${NV}`}}><Obj n="code-travail" size={230} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1}}>Exigences du système<br />de management</div></div></Pop>
    <Pop at={149.4} x={lerp(640, 560, m)} y={600}><div style={{width: 400, height: 470, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, borderBottom: `9px solid ${FN.an.c}`}}><Obj n="usine" size={230} /><div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1}}>Réalités<br />opérationnelles</div></div></Pop>
    {m > 0.95 && <Pop at={150.5} x={540 - 55} y={780}><div style={{width: 110, height: 110, borderRadius: 55, background: FN.an.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 10px ${FN.an.c}33`}}><Obj n="aimant" size={80} /></div></Pop>}
  </Sc>;
};
const AN_TASKS: [string, string, number][] = [['Sensibiliser les travailleurs', 'megaphone', 155.21], ['Participer aux inspections', 'clipboard', 156.92], ['Observer les comportements à risque', 'jumelles', 158.55], ['Signaler les situations dangereuses', 'cone', 160.28]];
const SAnTasks: React.FC = () => <Sc a={151.1} b={162.25}>
  <PhotoCard n="scene-causerie" at={152.4} x={70} y={290} w={940} h={470} c={FN.an.c}>
    <Pop at={153.89} x={30} y={380} origin="0% 50%"><Pill bg={FN.an.c} fs={36}>Causeries sécurité</Pill></Pop>
  </PhotoCard>
  {AN_TASKS.map(([l, n, at], i) => <Pop key={i} at={at} x={i % 2 ? 560 : 70} y={800 + Math.floor(i / 2) * 315}><Tile n={n} l={l} w={450} h={290} c={FN.an.c} ok={at + 0.6} /></Pop>)}
</Sc>;
const SAnNoGlasses: React.FC = () => {
  const ts = useS();
  const have = HAVE.has('scene-sans-lunettes');
  const pulse = 1 + 0.05 * Math.sin(ts * 7);
  return <Sc a={162.25} b={169.35}>
    <Ribbon at={162.48}>EXEMPLE</Ribbon>
    {have ? <PhotoCard n="scene-sans-lunettes" at={164.35} x={70} y={390} w={940} h={560} c={RED} /> : <Pop at={164.35} x={70} y={390} from={0.8}><div style={{position: 'relative', width: 940, height: 560, borderRadius: 30, background: 'linear-gradient(180deg, #F4F6FA, #E6EBF2)', boxShadow: SHADOW, overflow: 'hidden', borderBottom: `9px solid ${RED}`}}>
      <div style={{position: 'absolute', left: 470, top: 90}}><Obj n="tour" size={400} /></div>
      <Persona n="operateur" at={164.5} x={300} y={540} h={470} c={NV} />
    </div></Pop>}
    <Pop at={164.71} x={100} y={420} origin="0% 50%"><Pill bg={NV} fs={32}>Unité de production</Pill></Pop>
    <Pop at={168.05} x={540 - 140} y={1010}><div style={{transform: `scale(${pulse})`}}><Obj n="lunettes" size={280} /></div></Pop>
    <Cross at={168.38} x={700} y={1060} r={44} />
    <PillAt at={168.38} y={1320} bg={RED} fs={38}>Sans lunettes de protection</PillAt>
    <Pop at={167.5} x={830} y={1000}><Obj n="danger" size={150} float={4} /></Pop>
  </Sc>;
};
const SAnRemind: React.FC = () => <Sc a={169.35} b={179.35}>
  <PhotoCard n="scene-rappel-lunettes" at={169.6} x={70} y={290} w={940} h={470} c={FN.an.c}>
    <Pop at={170.34} x={30} y={370} origin="0% 50%"><FnLabel f="an" fs={30} d={50} /></Pop>
  </PhotoCard>
  <Steps c={FN.an.c} y={820} h={150} gap={22} fs={40} items={[['Rappeler les risques', 171.87, 'danger'], ['Expliquer les mesures de prévention', 174.24, 'megaphone'], ['Améliorer les pratiques de travail', 176.59, 'graphique']]} />
</Sc>;
const SAnQuarter: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 180.95, 181.9, easeInOut);
  const a1 = -90 + 90 * k;
  const R = 225, cx = 540, cy = 500;
  const p = (a: number) => `${cx + R * Math.cos(a * Math.PI / 180)} ${cy + R * Math.sin(a * Math.PI / 180)}`;
  return <Sc a={179.35} b={186.6}>
    <Pop at={180.0} x={cx - 190} y={cy - 190}><Obj n="chrono" size={380} /></Pop>
    {ts > 180.95 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#E3E9F2" strokeWidth={18} />
      {k > 0.01 && <path d={`M ${p(-90)} A ${R} ${R} 0 0 1 ${p(a1)}`} fill="none" stroke={GR} strokeWidth={18} strokeLinecap="round" />}
    </svg>}
    <Title at={180.95} y={770} text="Quart d'heure sécurité" hl={{sécurité: GR}} fs={66} />
    {([['Machines', 'tour', 183.49], ['Manutention', 'diable', 184.35], ['Circulation des engins', 'chariot', 185.24]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={i} at={at} x={60 + i * 330} y={970}><Tile n={n} l={l} w={300} h={320} fs={32} c={FN.an.c} /></Pop>)}
  </Sc>;
};
const SAnLive: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 187.6, 188.9, easeInOut);
  const pts = '40,0 300,0 340,-60 380,90 420,-150 470,120 510,-30 540,0 1000,0';
  return <Sc a={186.6} b={194.9}>
    <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: 300, overflow: 'visible'}}>
      <polyline points={pts} transform="translate(20 150)" fill="none" stroke={GR} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={`${1500 * k} 9999`} />
    </svg>
    <Title at={187.8} y={560} text="Faire vivre les exigences QHSE" hl={{vivre: GR}} fs={64} />
    <PillAt at={190.05} y={790} bg={GR} fs={40}>au quotidien</PillAt>
    <Persona n="equipe4" at={190.86} x={540} y={1395} h={500} c={FN.an.c} />
    <PillAt at={191.11} y={1410} bg="#fff" fg={FN.an.d} line={FN.an.c} fs={34}>au plus près des travailleurs</PillAt>
  </Sc>;
};
const DONUT: [string, string, number][] = [['Animation de la prévention', 'megaphone', 196.53], ['Analyser les risques', 'danger', 201.44], ['Suivre les indicateurs', 'tableau-bord', 202.69], ['Traiter les non-conformités', 'tampon-nc', 204.19], ["Coordonner les actions d'amélioration", 'engrenage', 205.69]];
const SAnPart: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 860, R = 250, W = 80;
  const seg = (a0: number, a1: number) => { const p = (r: number, a: number) => `${cx + r * Math.cos(a * Math.PI / 180)} ${cy + r * Math.sin(a * Math.PI / 180)}`; return `M ${p(R + W / 2, a0)} A ${R + W / 2} ${R + W / 2} 0 0 1 ${p(R + W / 2, a1)} L ${p(R - W / 2, a1)} A ${R - W / 2} ${R - W / 2} 0 0 0 ${p(R - W / 2, a0)} Z`; };
  const chg = prog(ts, 209.76, 210.2);
  return <Sc a={194.9} b={I3 - 0.75}>
    <Title at={195.16} y={270} kicker="CEPENDANT" text="Une partie seulement" hl={{partie: GR}} fs={58} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', filter: 'drop-shadow(0 14px 22px rgba(14,42,92,0.16))'}}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="#EEF2F7" strokeWidth={W} />
      {DONUT.map(([, , at], i) => { const k = prog(ts, at, at + 0.5, easeOut); if (k <= 0) return null; const a0 = -90 + i * 72 + 1.5; return <path key={i} d={seg(a0, a0 + (69 * k))} fill={i === 0 ? FN.an.c : FN.ch.c} opacity={i === 0 ? 1 : 0.92} />; })}
    </svg>
    <div style={{position: 'absolute', left: cx - 200, top: cy - 70, width: 400, textAlign: 'center', fontWeight: 700, fontSize: 40, color: NV, lineHeight: 1.1, opacity: prog(ts, 198.55, 199.0) * (1 - chg)}}>Système de<br />management</div>
    {chg > 0 && <div style={{position: 'absolute', left: cx - 95, top: cy - 95, transform: `scale(${Math.min(1.05, sp(ts, 209.76))})`}}><Insigne f="ch" d={190} /></div>}
    {DONUT.map(([l, n, at], i) => { const a = (-54 + i * 72) * Math.PI / 180; const x = Math.max(150, Math.min(900, cx + 450 * Math.cos(a))); const y = cy + 445 * Math.sin(a) - 52; return <Pop key={i} at={at + 0.2} x={x - 120} y={y}><Node n={n} r={52} c={i === 0 ? FN.an.c : FN.ch.c} l={l} fs={24} w={240} /></Pop>; })}
  </Sc>;
};

/* ═════════════ 03 — le chargé QHSE ═════════════ */
const SChHero: React.FC = () => <Hero f="ch" a={I3 + 1.15} b={224.2} insAt={216.55} num="03" photo="scene-analyse" keys={[["Niveau d'autonomie plus important", 219.37, 'cle'], ['Gestion et suivi des activités confiées', 221.23, 'clipboard']]} />;
const RADAR: [string, string, number][] = [['Risques professionnels', 'danger', 227.02], ['Suivi réglementaire', 'balance', 228.93], ['Impacts environnementaux', 'feuille', 230.5], ['Non-conformités', 'tampon-nc', 232.46], ['Amélioration du système', 'graphique', 233.95]];
const SChScope: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 880, R = 330;
  const k = prog(ts, 224.63, 225.6, easeInOut);
  return <Sc a={224.2} b={236.2}>
    <Title at={224.42} y={270} kicker="SON PÉRIMÈTRE" kc={FN.ch.c} text="Plusieurs domaines" hl={{domaines: FN.ch.d}} fs={60} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={R} fill={`${FN.ch.c}10`} stroke={FN.ch.c} strokeWidth={5} strokeDasharray="16 14" strokeDashoffset={-ts * 30} opacity={k} transform={`rotate(-90 ${cx} ${cy})`} />
    </svg>
    {RADAR.map(([, , at], i) => { const a = (-90 + i * 72) * Math.PI / 180; return <Line key={i} at={at - 0.15} x1={cx} y1={cy} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} c={`${FN.ch.c}88`} />; })}
    <Pop at={224.5} x={cx - 100} y={cy - 100}><Insigne f="ch" d={200} shine={prog(ts, 225, 226)} /></Pop>
    {RADAR.map(([l, n, at], i) => { const a = (-90 + i * 72) * Math.PI / 180; return <Pop key={i} at={at} x={cx + R * Math.cos(a) - 120} y={cy + R * Math.sin(a) - 66}><Node n={n} r={66} c={FN.ch.c} l={l} fs={27} w={240} /></Pop>; })}
  </Sc>;
};
const SChTasks: React.FC = () => <Sc a={236.2} b={246.6}>
  <Title at={236.38} y={270} kicker="CHARGÉ QHSE" kc={FN.ch.c} text="Il peut notamment…" fs={60} />
  <Steps c={FN.ch.c} y={470} h={140} gap={22} fs={38} items={[['Mettre en œuvre des procédures', 237.74, 'procedures'], ["Suivre les plans d'action", 239.68, 'clipboard'], ['Analyser les incidents', 241.14, 'loupe'], ['Proposer des mesures correctives', 242.56, 'outils'], ['Suivre les indicateurs de performance', 244.37, 'jauge']]} />
</Sc>;
const SChRise: React.FC = () => {
  const ts = useS();
  const H = [0.28, 0.4, 0.55, 0.72, 0.95];
  return <Sc a={246.6} b={252.6}>
    <Ribbon at={246.83} w={680}>EXEMPLE CONCRET</Ribbon>
    <Pop at={248.37} x={140} y={410} from={0.8}><div style={{position: 'relative', width: 800, height: 560, borderRadius: 30, background: '#fff', boxShadow: SHADOW}}>
      <div style={{position: 'absolute', left: 70, top: 470, width: 660, height: 4, background: '#C9D3E2'}} />
      {H.map((h, i) => { const k = prog(ts, 249.6 + i * 0.18, 250.1 + i * 0.18, easeOut); return <div key={i} style={{position: 'absolute', left: 100 + i * 125, top: 470 - 400 * h * k, width: 84, height: 400 * h * k, borderRadius: '12px 12px 0 0', background: `linear-gradient(180deg, #F0566A, ${RED})`}} />; })}
    </div></Pop>
    <Arrow at={250.5} x1={230} y1={820} x2={830} y2={470} c={RED} w={10} />
    <PillAt at={250.24} y={1010} bg={RED} fs={40}>Hausse des accidents du travail</PillAt>
    <Pop at={251.25} x={540 - 140} y={1130}><Obj n="usine" size={280} /></Pop>
    <Pop at={251.36} x={700} y={1260}><Pill bg={NV} fs={28}>site de production</Pill></Pop>
  </Sc>;
};
const SChAnalyse: React.FC = () => <Sc a={252.6} b={262.4}>
  <PhotoCard n="scene-analyse" at={252.8} x={70} y={280} w={940} h={420} c={FN.ch.c}>
    <Pop at={253.38} x={30} y={330} origin="0% 50%"><FnLabel f="ch" fs={30} d={50} /></Pop>
  </PhotoCard>
  <Steps c={FN.ch.c} y={745} h={120} gap={16} fs={36} items={[['Analyser les données disponibles', 254.22, 'tableau-bord'], ['Examiner les circonstances', 255.94, 'rapports'], ['Rechercher les causes', 258.04, 'loupe'], ['Proposer des mesures correctives', 259.28, 'outils'], ['Suivre leur mise en œuvre', 260.84, 'clipboard']]} />
</Sc>;
const ISO3: [string, string, string, number][] = [['9001', 'Qualité', '#1F5BD8', 266.54], ['14001', 'Environnement', '#14A35A', 267.79], ['45001', 'Santé et sécurité au travail', '#F28C28', 269.25]];
const SChCertif: React.FC = () => <Sc a={262.4} b={273.4}>
  <Pop at={263.27} x={540 - 210} y={290}><Obj n="certificat" size={420} float={3} /></Pop>
  <Title at={264.09} y={760} text="Projet de certification" hl={{certification: FN.ch.d}} fs={62} />
  {ISO3.map(([n, l, c, at], i) => <Pop key={n} at={at} x={60 + i * 335} y={910}><IsoTile num={n} l={l} c={c} w={290} h={240} /></Pop>)}
  <PillAt at={270.55} y={1220} bg="#fff" fg={FN.ch.d} line={FN.ch.c} fs={34}>selon les responsabilités attribuées</PillAt>
</Sc>;
const SChCompare: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 900;
  const ki = Math.min(1.04, sp(ts, 274.44, 6, 10)), ko = Math.min(1.03, sp(ts, 277.11, 5, 8));
  const lab = (t: string, at: number, x: number, y: number, c: string, w = 210) => ts > at && <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, textAlign: 'center', fontWeight: 700, fontSize: 28, color: c, lineHeight: 1.1, opacity: prog(ts, at, at + 0.3), transform: `translateY(${(1 - prog(ts, at, at + 0.3)) * 14}px)`}}>{t}</div>;
  return <Sc a={273.4} b={293.3}>
    <Title at={273.54} y={270} kicker="ANIMATEUR · CHARGÉ" text="L'étendue du périmètre" hl={{"L'étendue": FN.ch.d}} fs={58} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {ts > 277.11 && <circle cx={cx} cy={cy} r={430 * ko} fill={`${FN.ch.c}14`} stroke={FN.ch.c} strokeWidth={5} strokeDasharray="16 14" />}
      {ts > 274.44 && <circle cx={cx} cy={cy} r={215 * ki} fill={`${FN.an.c}22`} stroke={FN.an.c} strokeWidth={5} />}
    </svg>
    <Pop at={279.41} x={cx - 60} y={cy - 150}><Insigne f="an" d={120} /></Pop>
    {lab('Sensibilisation', 281.9, cx, cy - 10, FN.an.d, 300)}
    {lab('Prévention opérationnelle', 283.18, cx, cy + 40, FN.an.d, 300)}
    <Pop at={285.33} x={cx - 60} y={cy - 430 - 60}><Insigne f="ch" d={120} /></Pop>
    {lab('Gestion', 288.94, 215, cy - 20, FN.ch.d, 190)}
    {lab('Coordination', 289.77, cx, cy + 320, FN.ch.d, 260)}
    {lab('Amélioration du système', 290.74, 865, cy - 40, FN.ch.d, 190)}
    <Pop at={279.41} x={70} y={1380}><FnLabel f="an" fs={30} d={50} /></Pop>
    <Pop at={285.53} x={590} y={1380}><FnLabel f="ch" fs={30} d={50} /></Pop>
  </Sc>;
};
const SChToRe: React.FC = () => <Sc a={293.3} b={I4 - 0.75}>
  {([['Qui assure la cohérence de la démarche ?', 294.13], ['Qui définit les priorités ?', 297.54], ['Qui rend compte à la direction ?', 299.06]] as [string, number][]).map(([l, at], i) => <Slide key={i} at={at} x={70} y={290 + i * 128}><div style={{width: 940, height: 108, borderRadius: 26, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box', borderLeft: `9px solid ${GOLD}`}}>
    <div style={{width: 64, height: 64, borderRadius: 32, background: NV, color: '#fff', fontWeight: 700, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>?</div>
    <div style={{fontWeight: 700, fontSize: 38, color: INK}}>{l}</div>
  </div></Slide>)}
  <Persona n="responsable" at={302.46} x={540} y={1400} h={700} c={GOLD} glow={0.9} />
  <Pop at={303.47} x={540 - 200} y={1420}><FnLabel f="re" fs={34} /></Pop>
</Sc>;

/* ═════════════ 04 — le responsable QHSE ═════════════ */
const QHSE_L: [string, string, string, number][] = [['Q', 'Qualité', '#1F5BD8', 313.55], ['H', 'Hygiène', RED, 314.29], ['S', 'Sécurité', '#F28C28', 314.92], ['E', 'Environnement', '#14A35A', 315.75]];
const SReHero: React.FC = () => <Hero f="re" a={I4 + 1.15} b={319.4} insAt={309.51} num="04" photo="scene-direction" keys={[['Pilotage global de la démarche', 311.74, 'gouvernail', 780], ['dans le périmètre de responsabilité confié', 316.57, undefined, 1150]]}>
  {QHSE_L.map(([l, w, c, at], i) => <Pop key={l} at={at} x={500 + i * 135} y={935}><div style={{width: 122, height: 180, borderRadius: 22, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderBottom: `7px solid ${c}`}}>
    <div style={{width: 70, height: 70, borderRadius: 35, background: c, color: '#fff', fontWeight: 700, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{l}</div>
    <div style={{fontWeight: 700, fontSize: w.length > 10 ? 15 : 19, color: INK, marginTop: 10}}>{w}</div>
  </div></Pop>)}
</Hero>;
const RE_TILES: [string, string, number][] = [['Définir la politique QHSE', 'parchemin', 320.42], ['Déterminer les objectifs', 'cible', 323.31], ["Coordonner les programmes d'amélioration", 'graphique', 325.27], ['Veiller à la cohérence du système', 'puzzle', 328.06]];
const SReRoles: React.FC = () => <Sc a={319.4} b={330.8}>
  <Title at={319.64} y={270} kicker="RESPONSABLE QHSE" kc={GOLD} text="Il participe et coordonne" fs={58} />
  {RE_TILES.map(([l, n, at], i) => <Pop key={i} at={at} x={i % 2 ? 560 : 70} y={460 + Math.floor(i / 2) * 370}><Tile n={n} l={l} w={450} h={340} c={GOLD} ok={at + 0.6} /></Pop>)}
</Sc>;
const PDCA_CH: [string, number, number, number, string][] = [['Maîtrise des risques', 333.38, 290, 450, NV], ['Conformité réglementaire', 334.77, 790, 450, NV], ['Coordination des audits', 336.39, 250, 1150, NV], ['Suivi des performances', 338.04, 830, 1150, NV], ['Amélioration continue', 339.28, 540, 1290, GR]];
const SRePdca: React.FC = () => {
  const ts = useS();
  const k = Math.min(1.04, sp(ts, 331.0, 6, 10));
  const boost = prog(ts, 339.28, 339.8) * (1 - prog(ts, 340.8, 341.4));
  return <Sc a={330.8} b={342.0}>
    {ts > 331 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${(0.4 + 0.6 * k) * (1 + 0.06 * boost)})`, transformOrigin: '540px 820px', opacity: cl(k * 2)}}><EpDeming id="rePd" cx={540} cy={820} r={240} rot={ts * (22 + 60 * boost)} /></div>}
    {PDCA_CH.map(([l, at, x, y, c]) => <Pop key={l} at={at} x={x} y={y}><div style={{transform: 'translateX(-50%)'}}><Pill bg={c === GR ? GR : '#fff'} fg={c === GR ? '#fff' : NV} line={c === GR ? undefined : GOLD} fs={c === GR ? 40 : 32} max={420}>{l}</Pill></div></Pop>)}
  </Sc>;
};
const SReSmi: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 353.6, 354.25, easeInOut);
  const C: [string, string, number, number][] = [['9001', '#1F5BD8', 350.42, -150], ['14001', '#14A35A', 351.83, -30], ['45001', '#F28C28', 353.17, 90]];
  return <Sc a={342.0} b={355.2}>
    <Ribbon at={342.19} w={720}>SITUATION CONCRÈTE</Ribbon>
    <Title at={346.62} y={410} text="Système de management intégré" hl={{intégré: GOLD}} fs={58} />
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {C.map(([n, c, at, a], i) => { if (ts < at) return null; const k = Math.min(1.05, sp(ts, at, 6, 10)); const x0 = 230 + i * 310, y0 = 880; const x1 = 540 + 118 * Math.cos(a * Math.PI / 180), y1 = 900 + 118 * Math.sin(a * Math.PI / 180); const x = lerp(x0, x1, m), y = lerp(y0, y1, m);
        return <g key={n}><circle cx={x} cy={y} r={165 * k} fill={`${c}26`} stroke={c} strokeWidth={6} /><text x={x + (x1 - 540) * 0.55 * m} y={y + 12 + (y1 - 900) * 0.6 * m} textAnchor="middle" fontWeight={700} fontSize={40} fill={c}>ISO {n}</text></g>; })}
    </svg>
    {m > 0.98 && <Pop at={354.25} x={540 - 85} y={880}><Pill bg={NV} fs={30}>Intégré</Pill></Pop>}
  </Sc>;
};
const SReOrg: React.FC = () => {
  const ts = useS();
  const SV = ['usine', 'outils', 'camion', 'ordinateur'];
  const bar = prog(ts, 365.8, 367.8, easeInOut);
  return <Sc a={355.2} b={368.4}>
    <PhotoCard n="scene-direction" at={358.21} x={350} y={280} w={380} h={230} c={GOLD}>
      <Pop at={358.81} x={110} y={170}><Pill bg={NV} fs={26}>Direction</Pill></Pop>
    </PhotoCard>
    <Pop at={359.57} x={760} y={350}><Pill bg="#fff" fg={NV} line={GOLD} fs={26} max={260}>orientations prioritaires</Pill></Pop>
    <Line at={358.6} x1={540} y1={515} x2={540} y2={585} c={GOLD} w={6} />
    <Pop at={355.31} x={540 - 100} y={590}><Head n="responsable" d={200} ring={GOLD} /></Pop>
    <Pop at={356.86} x={70} y={650}><Pill bg={NV} fs={28} max={300}>coordonne le projet</Pill></Pop>
    <Pop at={361.42} x={760} y={630}><Pill bg="#fff" fg={NV} line={GOLD} fs={26} max={270}>répartition des responsabilités</Pill></Pop>
    {SV.map((n, i) => <React.Fragment key={n}>
      <Line at={364.03 + i * 0.1} x1={540} y1={795} x2={165 + i * 250} y2={995} c={`${GOLD}AA`} w={5} />
      <Pop at={364.2 + i * 0.12} x={165 + i * 250 - 70} y={990}><Node n={n} r={66} c={GOLD} w={140} /></Pop>
    </React.Fragment>)}
    <PillAt at={364.62} y={1150} bg={NV} fs={30}>mobiliser les différents services</PillAt>
    {ts > 365.66 && <div style={{position: 'absolute', left: 140, top: 1270, width: 800, opacity: prog(ts, 365.66, 366.0)}}>
      <div style={{fontWeight: 700, fontSize: 28, color: INK, marginBottom: 10}}>Avancement du programme</div>
      <div style={{height: 26, borderRadius: 13, background: '#E3E9F2', overflow: 'hidden'}}><div style={{width: `${86 * bar}%`, height: '100%', borderRadius: 13, background: `linear-gradient(90deg, ${GOLD}, #F2C94C)`}} /></div>
    </div>}
  </Sc>;
};
const SReAlign: React.FC = () => {
  const ts = useS();
  const m1 = prog(ts, 370.2, 370.9, easeOut), m2 = prog(ts, 372.2, 372.9, easeOut);
  return <Sc a={368.4} b={376.0}>
    <Title at={371.36} y={270} text="Cohérents" hl={{Cohérents: GOLD}} fs={72} />
    <Pop at={369.0} x={540 - 150} y={430}><Obj n="cible" size={300} /></Pop>
    {ts > 369.98 && <div style={{position: 'absolute', left: lerp(-200, 60, m1), top: 830, opacity: m1}}><Pill bg={NV} fs={32}>Objectifs définis</Pill></div>}
    {ts > 372.17 && <div style={{position: 'absolute', left: lerp(1100, 580, m2), top: 830, opacity: m2}}><Pill bg="#fff" fg={NV} line={GOLD} fs={32}>Enjeux de l'entreprise</Pill></div>}
    <Check at={372.67} x={540} y={980} r={44} />
    <PillAt at={373.59} y={1100} bg={GR} fs={34}>résultats régulièrement évalués</PillAt>
    <Pop at={374.2} x={540 - 80} y={1220}><Obj n="repeter" size={160} /></Pop>
  </Sc>;
};
const SReDelegate: React.FC = () => {
  const ts = useS();
  const tgt: [Fn, number][] = [['as', 200], ['an', 540], ['ch', 880]];
  return <Sc a={376.0} b={379.7}>
    <Title at={376.25} y={270} text="Pas toutes les activités lui-même" hl={{'lui-même': GOLD}} fs={56} />
    <Pop at={376.3} x={540 - 120} y={480}><Head n="responsable" d={240} ring={GOLD} /></Pop>
    {tgt.map(([f, x], i) => <React.Fragment key={f}>
      <Pop at={377.0 + i * 0.12} x={x - 85} y={1060}><Head n={FN[f].per} d={170} ring={FN[f].c} /></Pop>
      <Line at={377.2 + i * 0.12} x1={540} y1={720} x2={x} y2={1060} c="#C9D3E2" w={4} dash />
      {ts > 377.5 + i * 0.2 && (() => { const k = prog(ts, 377.5 + i * 0.2, 378.3 + i * 0.2, easeInOut); return <div style={{position: 'absolute', left: lerp(540, x, k) - 45, top: lerp(700, 980, k) - 32, width: 90, height: 64, borderRadius: 12, background: '#fff', boxShadow: SHADOW, border: `3px solid ${FN[f].c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - 0.6 * prog(ts, 378.3 + i * 0.2, 378.6 + i * 0.2)}}><Obj n="clipboard" size={52} /></div>; })()}
    </React.Fragment>)}
  </Sc>;
};
const VERBS: [string, string, number][] = [['Orienter', 'boussole', 381.56], ['Organiser', 'organigramme', 382.69], ['Coordonner', 'puzzle', 383.67], ['Superviser', 'jumelles', 384.51], ['Piloter', 'gouvernail', 385.49]];
const SReVerbs: React.FC = () => {
  const ts = useS();
  const cur = VERBS.reduce((a, v, i) => (ts >= v[2] ? i : a), -1);
  return <Sc a={379.7} b={390.6}>
    <Persona n="responsable" at={380.0} x={880} y={1080} h={560} c={GOLD} />
    {VERBS.map(([v, n, at], i) => { if (ts < at) return null; const k = Math.min(1.05, sp(ts, at, 7, 12)); const on = i === cur; return <div key={v} style={{position: 'absolute', left: 90, top: 300 + i * 150, display: 'flex', alignItems: 'center', gap: 26, opacity: cl(prog(ts, at, at + 0.2)) * (on ? 1 : 0.55), transform: `translateX(${(1 - Math.min(1, k)) * -80}px) scale(${on ? 1.06 : 1})`, transformOrigin: '0 50%'}}>
      <Obj n={n} size={116} />
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 70, color: on ? NV : MUTE}}>{v}</div>
      {on && <div style={{width: 60, height: 8, borderRadius: 4, background: GOLD}} />}
    </div>; })}
    <Slide at={387.1} x={70} y={1110}><WideCard n="signature" l="Les éléments nécessaires à la prise de décision" sub="apportés à la direction" c={GOLD} h={170} fs={36} /></Slide>
  </Sc>;
};
const SReInterloc: React.FC = () => <Sc a={390.6} b={I5 - 0.75}>
  <Title at={391.94} y={270} text="Interlocuteur de la direction" hl={{direction: GOLD}} fs={58} />
  <Persona n="poignee" at={390.8} x={540} y={1360} h={760} c={GOLD} />
  <Pop at={392.3} x={90} y={520}><Obj n="bulle-commentaire" size={200} float={5} /></Pop>
  <Pop at={393.0} x={790} y={470}><div style={{transform: 'scaleX(-1)'}}><Obj n="bulle-commentaire" size={200} float={5} /></div></Pop>
  <PillAt at={394.88} y={1390} bg={NV} fs={34}>management QHSE</PillAt>
</Sc>;

/* ═════════════ 05 — la différence fondamentale ═════════════ */
const SSumIntro: React.FC = () => {
  const ts = useS();
  return <Sc a={I5 + 1.1} b={406.9}>
    {FNS.map((f, i) => <Persona key={f} n={FN[f].per} at={399.5 + i * 0.2} x={ROW_X[i]} y={1100} h={580} c={FN[f].c} glow={prog(ts, 400.97, 401.4) * 0.6} />)}
    {FNS.map((f, i) => <Pop key={f} at={399.7 + i * 0.2} x={ROW_X[i] - 110} y={1120}><NameTag f={f} /></Pop>)}
    <Title at={402.43} y={1300} kicker="POUR BIEN RETENIR" text="Résumons les rôles" hl={{rôles: GR}} fs={66} />
  </Sc>;
};
const SUM: [Fn, number, [string, number][]][] = [
  ['as', 407.26, [['Soutien administratif', 409.57], ['documentaire', 410.79], ['opérationnel', 411.79]]],
  ['an', 414.53, [['Sensibilisation', 417.31], ['Animation de la prévention', 418.51], ['Suivi des pratiques sur le terrain', 420.14]]],
  ['ch', 422.09, [['Activités', 425.13], ['Projets', 426.16], ['Dossiers du management QHSE', 426.78]]],
  ['re', 430.03, [['Pilotage global', 432.1], ['Coordination', 434.19], ['Suivi de la performance', 436.0]]],
];
const SSummary: React.FC = () => {
  const ts = useS();
  const cur = SUM.reduce((a, r, i) => (ts >= r[1] ? i : a), 0);
  return <Sc a={406.9} b={I6 - 0.75}>
    {SUM.map(([f, at, chips], i) => { if (ts < at) return null; const k = prog(ts, at, at + 0.45, easeOut); const on = i === cur; const c = FN[f]; return <div key={f} style={{position: 'absolute', left: 50, top: 300 + i * 272, width: 980, height: 250, borderRadius: 30, background: on ? '#fff' : '#FBFCFE', boxShadow: on ? `0 22px 50px ${c.c}33, 0 3px 10px rgba(14,42,92,0.06)` : SHADOW, border: `4px solid ${on ? c.c : 'transparent'}`, boxSizing: 'border-box', opacity: k * (on ? 1 : 0.82), transform: `translateX(${(1 - k) * 160}px)`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 26px'}}>
      <Head n={c.per} d={180} ring={c.c} bw={7} />
      <div style={{flex: 1}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}><Insigne f={f} d={50} /><div style={{fontWeight: 700, fontSize: 42, color: dk(f)}}>{c.t} <span style={{color: MUTE, fontSize: 32}}>QHSE</span></div></div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14}}>
          {chips.map(([l, t]) => ts > t && <div key={l} style={{background: c.l, color: dk(f), border: `2px solid ${c.c}66`, fontWeight: 700, fontSize: 27, padding: '7px 16px', borderRadius: 22, opacity: prog(ts, t, t + 0.25), transform: `scale(${Math.min(1.04, 0.6 + 0.4 * sp(ts, t))})`}}>{l}</div>)}
        </div>
      </div>
    </div>; })}
    <PillAt at={438.25} y={1395} bg={NV} fs={32}>dans les limites de son mandat</PillAt>
  </Sc>;
};

/* ═════════════ 06 — une précision importante ═════════════ */
const SNotHier: React.FC = () => {
  const ts = useS();
  const fl = prog(ts, 447.76, 448.5, easeInOut);
  return <Sc a={I6 + 1.1} b={450.4}>
    <Title at={446.39} y={270} text="Pas une hiérarchie universelle" hl={{universelle: RED}} fs={58} />
    {FNS.map((f, i) => { const at = 445.13 + i * 0.15; if (ts < at) return null; const k = prog(ts, at, at + 0.4, easeOut); const h = lerp(130 * (i + 1), 260, fl) * k; const x = 110 + i * 220; return <React.Fragment key={f}>
      <div style={{position: 'absolute', left: x, top: 1300 - h, width: 200, height: h, borderRadius: '16px 16px 0 0', background: `linear-gradient(180deg, ${FN[f].c}, ${FN[f].d})`, boxShadow: SHADOW}} />
      <div style={{position: 'absolute', left: x + 25, top: 1300 - h - 160, opacity: k}}><Head n={FN[f].per} d={150} ring={FN[f].c} /></div>
    </React.Fragment>; })}
    <div style={{position: 'absolute', left: 90, top: 1300, width: 900, height: 8, borderRadius: 4, background: '#C9D3E2'}} />
    <PillAt at={448.83} y={1360} bg="#fff" fg={RED} line={RED} fs={34}>pas applicable à toutes les entreprises</PillAt>
  </Sc>;
};
const FACT: [string, string, number][] = [["Taille de l'entreprise", 'grande-entreprise', 453.63], ["Secteur d'activité", 'usine', 455.18], ['Risques', 'danger', 456.73], ['Structure organisationnelle', 'organigramme', 457.67], ['Besoins', 'cible', 459.28]];
const SFactors: React.FC = () => {
  const cx = 540, cy = 860, R = 380;
  return <Sc a={450.4} b={460.4}>
    <Title at={450.52} y={260} kicker="L'ORGANISATION DES FONCTIONS QHSE" text="dépend notamment…" fs={52} />
    {FACT.map(([, , at], i) => { const a = (-90 + i * 72) * Math.PI / 180; return <Line key={i} at={at - 0.1} x1={cx} y1={cy} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} c="#C9D3E2" />; })}
    {FNS.map((f, i) => <Pop key={f} at={450.7 + i * 0.1} x={cx - 118 + (i % 2) * 126} y={cy - 118 + Math.floor(i / 2) * 126}><Insigne f={f} d={110} /></Pop>)}
    {FACT.map(([l, n, at], i) => { const a = (-90 + i * 72) * Math.PI / 180; return <Pop key={i} at={at} x={cx + R * Math.cos(a) - 120} y={cy + R * Math.sin(a) - 62}><Node n={n} r={62} c={NV} l={l} fs={26} w={240} /></Pop>; })}
  </Sc>;
};
const SWide: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 463.4, 466.1, easeInOut);
  const r = lerp(250, 1100, k);
  return <Sc a={460.4} b={466.9}>
    {ts > 462.0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}><circle cx={540} cy={1000} r={r * Math.min(1, sp(ts, 462.0, 6, 10))} fill={`${FN.ch.c}18`} stroke={FN.ch.c} strokeWidth={6} strokeDasharray="18 14" /></svg>}
    <Title at={460.57} y={270} kicker="DANS CERTAINES ORGANISATIONS" kc={FN.ch.c} text="un chargé QHSE" fs={60} c={FN.ch.d} />
    <Persona n="charge" at={462.13} x={540} y={1380} h={760} c={FN.ch.c} glow={0.6} />
    <PillAt at={464.21} y={1410} bg={FN.ch.c} fs={36}>périmètre de responsabilité très étendu</PillAt>
  </Sc>;
};
const SSmall: React.FC = () => {
  const ts = useS();
  const spot = prog(ts, 471.39, 471.9);
  return <Sc a={466.9} b={475.0}>
    <Title at={467.07} y={270} text="Dans une petite entreprise" hl={{petite: FN.re.c}} fs={58} />
    {spot > 0 && <div style={{position: 'absolute', left: 300 - 300, top: 420, width: 600, height: 1000, background: `radial-gradient(ellipse at 50% 60%, ${GOLD}2E, ${GOLD}00 65%)`, opacity: spot}} />}
    <Pop at={467.5} x={70} y={410}><Obj n="petite-entreprise" size={200} float={3} /></Pop>
    <Persona n="responsable" at={468.8} x={290} y={1400} h={800} c={GOLD} />
    <Pop at={471.39} x={400} y={640}><Pill bg={NV} fs={30}>seul</Pill></Pop>
    {([['Administratives', 'classeurs', 'as', 472.11], ['Opérationnelles', 'casque', 'an', 473.23], ['Stratégiques', 'boussole', 're', 473.85]] as [string, string, Fn, number][]).map(([l, n, f, at], i) => <Slide key={l} at={at} x={560} y={560 + i * 230}><WideCard n={n} l={l} sub="missions" c={FN[f].c} w={470} h={170} fs={33} /></Slide>)}
  </Sc>;
};
const STitleOnly: React.FC = () => {
  const ts = useS();
  const lx = lerp(260, 640, prog(ts, 476.0, 477.6, easeInOut));
  return <Sc a={475.0} b={479.7}>
    <Pop at={475.25} x={540 - 210} y={330} from={0.7}><div style={{position: 'relative', width: 420, height: 520, borderRadius: 30, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{width: '100%', height: 90, background: NV, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{width: 70, height: 14, borderRadius: 7, background: '#fff', opacity: 0.8}} /></div>
      <div style={{marginTop: 40, width: 170, height: 170, borderRadius: 85, background: '#EEF1F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 110, color: MUTE}}>?</div>
      <div style={{marginTop: 30, fontWeight: 700, fontSize: 40, color: INK, textAlign: 'center', lineHeight: 1.1}}>Intitulé<br />de fonction</div>
    </div></Pop>
    {ts > 476.0 && <div style={{position: 'absolute', left: lx, top: 560, opacity: prog(ts, 476.0, 476.3)}}><Obj n="loupe" size={230} /></div>}
    <Cross at={477.59} x={760} y={380} r={52} />
    <PillAt at={477.59} y={940} bg={RED} fs={38}>pas uniquement à partir de l'intitulé</PillAt>
  </Sc>;
};
const CRIT: [string, string, number][] = [['Les missions confiées', 'clipboard', 482.02], ["Le niveau d'autonomie", 'cle', 483.28], ['Les responsabilités exercées', 'mallette', 484.56], ["Le périmètre d'intervention", 'compas', 486.43], ['Le pouvoir de décision effectivement accordé', 'signature', 487.99]];
const SCriteres: React.FC = () => <Sc a={479.7} b={I7 - 0.75}>
  <Title at={479.88} y={260} kicker="D'APPRÉCIATION" text="Les véritables critères" hl={{véritables: GR}} fs={62} />
  {CRIT.map(([l, n, at], i) => <Slide key={i} at={at} x={70} y={450 + i * 172}><WideCard n={n} l={l} c={[FN.as.c, FN.an.c, FN.ch.c, GOLD, NV][i]} w={940} h={150} fs={38} ok={at + 0.6} /></Slide>)}
</Sc>;

/* ═════════════ 07 — conclusion ═════════════ */
const SBenefits: React.FC = () => <Sc a={I7 + 1.1} b={505.0}>
  <Title at={494.0} y={270} kicker="EN CONCLUSION" text="Comprendre ces quatre fonctions permet de…" hl={{quatre: GR}} fs={52} />
  <Slide at={496.58} x={90} y={520}><WideCard n="punaise" l="Mieux se positionner dans une organisation" c={FN.as.c} h={170} fs={38} ok={497.4} /></Slide>
  <Slide at={499.23} x={90} y={720}><WideCard n="loupe" l="Clarifier les responsabilités" c={FN.an.c} h={170} fs={38} ok={500.0} /></Slide>
  <Slide at={501.09} x={90} y={920}><WideCard n="parcours" l="Construire un parcours professionnel cohérent" c={FN.ch.c} h={170} fs={38} ok={502.4} /></Slide>
  {FNS.map((f, i) => <Pop key={f} at={503.3 + i * 0.12} x={175 + i * 200} y={1170}><Head n={FN[f].per} d={140} ring={FN[f].c} /></Pop>)}
</Sc>;
const SContribute: React.FC = () => {
  const at = [506.11, 506.92, 507.82, 508.56];
  return <Sc a={505.0} b={517.6}>
    <Pop at={510.29} x={540 - 120} y={270}><Obj n="puzzle" size={240} float={4} /></Pop>
    {FNS.map((f, i) => <Persona key={f} n={FN[f].per} at={at[i]} x={ROW_X[i]} y={1050} h={520} c={FN[f].c} />)}
    {FNS.map((f, i) => <Pop key={f} at={at[i] + 0.15} x={ROW_X[i] - 110} y={1065}><NameTag f={f} /></Pop>)}
    <PillAt at={510.66} y={1190} bg={NV} fs={34}>chaque fonction contribue, à son niveau</PillAt>
    <PillAt at={512.78} y={1290} bg={GR} fs={32}>à la maîtrise des risques</PillAt>
    <PillAt at={513.82} y={1380} bg="#fff" fg={NV} line={NV} fs={32}>à l'amélioration des performances</PillAt>
  </Sc>;
};
const SPoll: React.FC = () => {
  const ts = useS();
  const sel = ts > 519.8 && ts < 521.9 ? Math.floor((ts - 519.8) / 0.5) % 4 : -1;
  return <Sc a={517.6} b={526.9}>
    <Pop at={518.1} x={90} y={290} from={0.8}><div style={{width: 900, borderRadius: 34, background: '#fff', boxShadow: SHADOW, padding: '34px 40px', boxSizing: 'border-box', borderTop: `10px solid ${GR}`}}>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 60, color: GR}}>Et vous ?</div>
      <div style={{fontWeight: 700, fontSize: 40, color: INK, marginTop: 6}}>Quelle est votre fonction actuelle ?</div>
      {FNS.map((f, i) => { const k = prog(ts, 518.9 + i * 0.2, 519.2 + i * 0.2); const on = sel === i; return <div key={f} style={{marginTop: i ? 16 : 30, height: 98, borderRadius: 24, border: `3px solid ${on ? FN[f].c : '#E3E9F2'}`, background: on ? FN[f].l : '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
        <div style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${FN[f].c}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <div style={{width: 16, height: 16, borderRadius: 8, background: FN[f].c}} />}</div>
        <Insigne f={f} d={66} />
        <div style={{fontWeight: 700, fontSize: 38, color: dk(f)}}>{FN[f].t} <span style={{color: MUTE, fontSize: 30}}>QHSE</span></div>
      </div>; })}
    </div></Pop>
    <PillAt at={521.8} y={1110} bg={GR} fs={36}>partagez votre expérience en commentaire</PillAt>
    <Pop at={523.2} x={760} y={1190}><Obj n="bulle-commentaire" size={220} float={5} /></Pop>
    <Pop at={524.3} x={120} y={1240}><Pill bg="#fff" fg={NV} line={NV} fs={32} max={560}>vos principales missions au quotidien</Pill></Pop>
  </Sc>;
};
const SShare: React.FC = () => {
  const ts = useS();
  const k = prog(ts, 528.2, 529.8, easeInOut);
  const px = lerp(80, 900, k), py = 900 - Math.sin(k * Math.PI * 0.9) * 360 - 120 * k;
  return <Sc a={526.9} b={END - 0.05}>
    <Title at={527.76} y={280} text="Partagez cette capsule" hl={{Partagez: GR}} fs={66} />
    {ts > 528.2 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={Array.from({length: 40}).map((_, i) => { const kk = (i / 39) * k; return `${i ? 'L' : 'M'} ${lerp(80, 900, kk) + 60} ${900 - Math.sin(kk * Math.PI * 0.9) * 360 - 120 * kk + 60}`; }).join(' ')} fill="none" stroke={`${GR}88`} strokeWidth={5} strokeDasharray="12 14" opacity={1 - prog(ts, 530.2, 530.8)} />
    </svg>}
    {ts > 528.2 && <div style={{position: 'absolute', left: px, top: py, transform: `rotate(${-20 + 10 * Math.sin(k * 6)}deg)`, opacity: 1 - prog(ts, 529.6, 530.0)}}><Obj n="avion-papier" size={140} /></div>}
    <PillAt at={530.29} y={920} bg={GR} fs={34}>pour intégrer le secteur QHSE</PillAt>
    <PillAt at={532.31} y={1030} bg="#fff" fg={NV} line={NV} fs={34}>pour mieux comprendre ses métiers</PillAt>
    <Pop at={536.13} x={540 - 160} y={1110}><Img src={staticFile(LOGO)} style={{width: 320}} /></Pop>
    <Title at={536.32} y={1350} text="À très bientôt !" hl={{bientôt: GR}} fs={60} />
    {FNS.map((f, i) => <Pop key={f} at={537.2 + i * 0.12} x={330 + i * 110} y={1450}><Insigne f={f} d={84} /></Pop>)}
  </Sc>;
};

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz (éléments des anciennes capsules) ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="RÔLES ET RESPONSABILITÉS NON DÉFINIS" clause="ISO 9001:2015 · § 5.3" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi les fiches de fonction et les responsabilités QHSE de chacun." clause="ISO 45001:2018 · § 5.3" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Qui fait vivre les exigences QHSE au quotidien, au plus près des travailleurs ?" opts={[['A', "L'assistant QHSE", 'as'], ['B', "L'animateur QHSE", 'an'], ['C', 'Le responsable QHSE', 're']]} ok="B" refl="l'animateur rapproche les exigences des réalités du terrain" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Intro', at: 2.8}, {n: '1', s: 'Assistant', at: o(I1)}, {n: '2', s: 'Animateur', at: o(I2)}, {n: '3', s: 'Chargé', at: o(I3)},
  {n: '4', s: 'Responsable', at: o(I4)}, {n: '5', s: 'Différence', at: o(I5)}, {n: '6', s: 'Précision', at: o(I6)}, {n: '7', s: 'Conclusion', at: o(I7)},
];
const R53: Ref = ['ISO 45001', 'ISO 45001:2018, § 5.3', "Rôles, responsabilités et autorités au sein de l'organisme"];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [R53, ['ISO 9001', 'ISO 9001:2015, § 5.3', "Rôles, responsabilités et autorités au sein de l'organisme"]], 'Organigramme et fiches de fonction'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 7.5', 'Informations documentées'], ['ISO 45001', 'ISO 45001:2018, § 9.2', 'Audit interne']], 'Documents à jour et registres'],
  [o(I2) + 1.2, o(I3) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 7.3', 'Sensibilisation'], ['ISO 45001', 'ISO 45001:2018, § 7.4', 'Communication']], 'Fiches de causerie et émargements'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 10.2', 'Incident, non-conformité et action corrective'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], "Dossiers d'analyse et plans d'actions"],
  [o(I4) + 1.2, o(I5) - 0.8, [R53, ['ISO 45001', 'ISO 45001:2018, § 6.2', 'Objectifs de SST et planification des actions']], 'Politique, objectifs et comptes rendus'],
  [o(I5) + 1.2, o(I6) - 0.8, [R53, ['ISO 9001', 'ISO 9001:2015, § 7.2', 'Compétences']], 'Délégations et fiches de poste'],
  [o(I6) + 1.2, o(I7) - 0.8, [['ISO 45001', 'ISO 45001:2018, § 4.1', "Compréhension de l'organisme et de son contexte"], R53], "Analyse du contexte de l'organisme"],
  [o(I7) + 1.2, OUTRO_AT - 0.2, [R53, ['ISO 9001', 'ISO 9001:2015, § 7.2', 'Compétences']], 'Fiches de poste et plans de compétences'],
];
/* débuts de scène (temps de la voix) : travelling de caméra et bascule */
const SCENE_A = [0, 11.1, 24.6, 36.3, 48.1, 53.75, 61.55, 69.75, 84.1, 97.8, 104.7, 118.3, 134.65, 145.55, 151.1, 162.25, 169.35, 179.35, 186.6, 194.9, 215.35, 224.2, 236.2, 246.6, 252.6, 262.4, 273.4, 293.3, 307.95, 319.4, 330.8, 342.0, 355.2, 368.4, 376.0, 379.7, 390.6, 399.4, 406.9, 444.0, 450.4, 460.4, 466.9, 475.0, 479.7, 493.7, 505.0, 517.6, 526.9, X0, X1, X2];
const IMPACT = [168.05, 250.24, 446.87, X0 + 0.4];
const LEAK = [53.75, 84.42, 134.65, 162.48, 215.35, 246.83, 307.95, 342.19, 399.4, 444.0, 493.7, X0, X1, X2];
const NEON: [number, string][] = [[53.75, FN.as.c], [134.65, FN.an.c], [215.35, FN.ch.c], [307.95, GOLD], [399.4, GR], [444.0, FN.ch.c], [493.7, GR]];
const SLAM: [number, string, string][] = [[58.47, 'EN APPUI', FN.as.c], [144.73, 'SUR LE TERRAIN', FN.an.c], [219.59, 'AUTONOMIE', FN.ch.c], [311.74, 'PILOTAGE', GOLD]];
/* bruitages des éléments repris (temps vidéo) */
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  {at: o(X0 + 0.4), s: 'tampon', v: 0.45}, {at: o(X0 + 2.3), s: 'notification', v: 0.3}, {at: o(X1 + 0.3), s: 'page', v: 0.4},
  {at: o(X2 + 0.2), s: 'notification', v: 0.3}, ...[0, 1, 2].map((k) => ({at: o(X2 + 2.2 + k), s: 'tick', v: 0.35})), {at: o(X2 + 5.2), s: 'validation', v: 0.45},
  {at: OUTRO_AT - 0.62, s: 'sfx/thud', v: 0.3},
];

/* ═════════════ halo de fond : couleur de la partie ═════════════ */
const PartGlow: React.FC = () => {
  const ts = useS();
  const t = useT();
  if (t > OUTRO_AT) return null;
  const i = PART_C.reduce((a, [at], k) => (ts >= at ? k : a), 0);
  const prev = PART_C[Math.max(0, i - 1)][1], cur = PART_C[i][1];
  const k = prog(ts, PART_C[i][0], PART_C[i][0] + 1.2);
  const blob = (c: string, op: number, x: number, y: number, r: number) => <div style={{position: 'absolute', left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: r, background: `radial-gradient(closest-side, ${c}, ${c}00)`, opacity: op}} />;
  return <AbsoluteFill style={{opacity: prog(t, 1.2, 2.2)}}>
    {blob(prev, 0.09 * (1 - k), 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}{blob(cur, 0.09 * k, 980 + 40 * Math.sin(ts * 0.3), 1500, 620)}
    {blob(prev, 0.06 * (1 - k), 120, 560 + 40 * Math.cos(ts * 0.25), 520)}{blob(cur, 0.06 * k, 120, 560 + 40 * Math.cos(ts * 0.25), 520)}
  </AbsoluteFill>;
};

/* ═════════════ couverture ═════════════ */
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MANAGEMENT QHSE</div>
  <div style={{position: 'absolute', left: 40, right: 40, top: 430, textAlign: 'center', fontWeight: 700, fontSize: 62, lineHeight: 1.12, color: NV}}>Assistant · Animateur<br />Chargé · Responsable</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 575, textAlign: 'center', fontWeight: 700, fontSize: 150, lineHeight: 1, letterSpacing: 6}}>
    {([['Q', '#1F5BD8'], ['H', RED], ['S', '#F28C28'], ['E', '#14A35A']] as [string, string][]).map(([l, c]) => <span key={l} style={{color: c}}>{l}</span>)}
  </div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 740, textAlign: 'center', fontWeight: 700, fontStyle: 'italic', fontSize: 72, color: GR}}>Quelles différences ?</div>
  <div style={{position: 'absolute', left: 540 - 65, top: 836, width: 130, height: 9, borderRadius: 5, background: GR}} />
  {FNS.map((f, i) => <React.Fragment key={f}>
    <div style={{position: 'absolute', left: ROW_X[i] - 105, top: 1430, width: 210, height: 40, borderRadius: '50%', background: `radial-gradient(closest-side, ${FN[f].c}66, ${FN[f].c}00)`}} />
    <Img src={staticFile(`${FBP[f]}`)} style={{position: 'absolute', left: ROW_X[i], top: 1450 - 560, height: 560, transform: 'translateX(-50%)', filter: 'drop-shadow(0 14px 18px rgba(20,25,40,0.2))', ...(f === 'as' || f === 're' ? {WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)'} : {})}} />
    <div style={{position: 'absolute', left: ROW_X[i] - 110, top: 1460}}><NameTag f={f} /></div>
  </React.Fragment>)}
  <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontWeight: 700, fontSize: 38, color: '#7E8796'}}>missions · <span style={{color: GR}}>autonomie</span> · périmètre</div>
</CoverWipe>;
/* chemins des personnages pour la couverture (mêmes règles que `src`) */
const FBP: Record<Fn, string> = {
  as: HAVE.has('assistant') ? 'fonctions-qhse-epure/personnages/assistant.png' : 'piliers-acteurs/a01.png',
  an: HAVE.has('animateur') ? 'fonctions-qhse-epure/personnages/animateur.png' : 'piliers-acteurs/a07.png',
  ch: HAVE.has('charge') ? 'fonctions-qhse-epure/personnages/charge.png' : 'edifice-acteurs/b01.png',
  re: HAVE.has('responsable') ? 'fonctions-qhse-epure/personnages/responsable.png' : 'piliers-acteurs/a15.png',
};

/* ═════════════ fin : « Formez vos équipes avec UNIVERSNORMES » ═════════════ */
const EndCard: React.FC = () => {
  const t = useT();
  const a = OUTRO_AT;
  if (t < a) return null;
  const k = Math.min(1.04, sp(t, a + 0.45, 6, 10));
  const sv = ['Formations', 'Audits', 'Accompagnement', 'Conseil'];
  return <AbsoluteFill style={{background: '#fff', zIndex: 80}}>
    <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 330, top: 760, width: 660, opacity: cl(prog(t, a + 0.45, a + 0.7)), transform: `scale(${0.6 + 0.4 * k})`}} />
    <div style={{position: 'absolute', left: 40, right: 40, top: 1150, textAlign: 'center', fontWeight: 700, fontSize: 50, color: NV, opacity: prog(t, a + 1.0, a + 1.4), transform: `translateY(${(1 - prog(t, a + 1.0, a + 1.4)) * 20}px)`}}>Formez vos équipes avec UNIVERSNORMES</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1236, display: 'flex', justifyContent: 'center', gap: 34}}>
      {sv.map((l, i) => <div key={l} style={{fontWeight: 700, fontSize: 32, color: '#4A5568', opacity: prog(t, a + 1.4 + i * 0.15, a + 1.7 + i * 0.15)}}>{l}</div>)}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1320, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 38, padding: '16px 40px', borderRadius: 40, boxShadow: '0 12px 30px rgba(46,158,70,0.35)', transform: `scale(${Math.min(1.05, sp(t, a + 2.1))})`, opacity: cl(prog(t, a + 2.1, a + 2.3))}}>WhatsApp · UNIVERSNORMES</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1445, textAlign: 'center', fontStyle: 'italic', fontSize: 36, color: '#8A93A3', opacity: prog(t, a + 2.6, a + 3.0)}}>Des normes aujourd'hui, un avenir durable demain</div>
  </AbsoluteFill>;
};

/* ═════════════ en-tête : logo, chapitre, PDCA ═════════════ */
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 1], [o(I2), 2], [o(I3), 3], [o(I4), 0], [o(I5), 1], [o(I6), 2], [o(I7), 3]];
const NBK = '#111';
const Header: React.FC = () => {
  const t = useT();
  if (t > OUTRO_AT - 0.45) return null;
  const lo = prog(t, 1.2, 1.4);
  const po = prog(t, 1.4, 1.9);
  let cur = 0, since = 0;
  AT_PDCA.forEach(([at, q]) => { if (t >= at) { cur = q; since = at; } });
  const pulse = 1 + 0.12 * Math.max(0, 1 - (t - since) / 0.6);
  const [, lab, col] = AT_PDCA_L[cur];
  const ch = CHAP.reduce((a, c) => (t >= c[0] ? c : a), CHAP[0]);
  const to = prog(t, 1.9, 2.3);
  return <AbsoluteFill style={{zIndex: 90, pointerEvents: 'none'}}>
    <div style={{position: 'absolute', left: '50%', top: 56, transform: 'translateX(-50%)', background: '#fff', borderRadius: 26, padding: '10px 28px', boxShadow: '0 8px 24px rgba(20,33,61,0.12)', opacity: lo}}><Img src={staticFile(LOGO)} style={{height: 76, display: 'block'}} /></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 182, display: 'flex', justifyContent: 'center', opacity: to}}>
      <div style={{fontWeight: 700, fontSize: 24, letterSpacing: 5, color: NV, background: '#fff', borderRadius: 14, padding: '6px 16px', boxShadow: '0 4px 14px rgba(20,33,61,0.08)'}}>{ch[1] && <span style={{color: GR, marginRight: 12}}>{ch[1]}</span>}{ch[2]}</div>
    </div>
    {po > 0 && <div style={{position: 'absolute', left: 54, top: 56, opacity: po, display: 'flex', alignItems: 'center', gap: 10, transform: 'scale(1.263)', transformOrigin: '0 0', background: '#fff', borderRadius: 20, padding: '7px 16px 7px 8px', boxShadow: '0 6px 19px rgba(20,33,61,0.12)'}}>
      <svg width={62} height={62} viewBox="-42 -42 84 84" style={{transform: `scale(${pulse})`, filter: 'drop-shadow(2px 3px 0 rgba(0,0,0,0.3))'}}>
        {AT_PDCA_L.map(([l, , c], i) => { const a0 = -90 + i * 90, a1 = a0 + 90, r = 38; const p = (a: number) => [Math.cos(a * Math.PI / 180) * r, Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0), [x1, y1] = p(a1); const m = p(a0 + 45); return <g key={l}><path d={`M 0 0 L ${x0} ${y0} A ${r} ${r} 0 0 1 ${x1} ${y1} Z`} fill={i === cur ? c : '#E7E3D6'} stroke={NBK} strokeWidth={2.5} /><text x={m[0] * 0.58} y={m[1] * 0.58 + 6} textAnchor="middle" fontWeight={900} fontSize={17} fill={i === cur ? '#fff' : '#8C8676'}>{l}</text></g>; })}
        <circle r={9} fill="#fff" stroke={NBK} strokeWidth={2.5} />
      </svg>
      <div>
        <div style={{fontWeight: 800, fontSize: 13, letterSpacing: 2, color: '#5d6675'}}>PDCA · ÉTAPE</div>
        <div style={{fontWeight: 900, fontSize: 22, color: col, lineHeight: 1}}>{lab}</div>
        <div style={{marginTop: 5, display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 12, color: INK}}>
          <span style={{display: 'inline-flex', width: 24, height: 15, border: `1.5px solid ${NBK}`}}><span style={{flex: 1, background: '#0055A4'}} /><span style={{flex: 1, background: '#fff'}} /><span style={{flex: 1, background: '#EF4135'}} /></span>DROIT FRANÇAIS
        </div>
      </div>
    </div>}
  </AbsoluteFill>;
};

/* ═════════════ son : voix d'origine (sans musique), bruitages discrets ═════════════ */
const SFX_GAIN = 0.25;

export const FonctionsQhseEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <SHook /><SBadges /><SCriteria /><SImportant /><SRoadmap />
    <SAsHero /><SAsMissions /><SAsTasks /><SAsAudit /><SAsTrace /><SAsTerrain /><SAsToAn />
    <SAnHero /><SAnBridge /><SAnTasks /><SAnNoGlasses /><SAnRemind /><SAnQuarter /><SAnLive /><SAnPart />
    <SChHero /><SChScope /><SChTasks /><SChRise /><SChAnalyse /><SChCertif /><SChCompare /><SChToRe />
    <SReHero /><SReRoles /><SRePdca /><SReSmi /><SReOrg /><SReAlign /><SReDelegate /><SReVerbs /><SReInterloc />
    <SSumIntro /><SSummary />
    <SNotHier /><SFactors /><SWide /><SSmall /><STitleOnly /><SCriteres />
    <SBenefits /><SContribute /><SPoll /><SShare />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(168.0), o(169.3)], [o(250.2), o(252.4)]]} /><Glitch at={[o(168.05), o(250.24)]} />
    <Speed w={[[o(168.0), o(168.7), 540, 1080]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
    <Metro st={STATIONS} from={2.8} to={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 99}}><Bands bands={BANDS} /></AbsoluteFill>
    <CrtOff at={OUTRO_AT - 0.62} />
    <EndCard />
    <AbsoluteFill style={{zIndex: 35}}><EpCorners outroAt={OUTRO_AT} /></AbsoluteFill>
    <Header />
    <AbsoluteFill style={{zIndex: 100}}><KeyCaptions caps={captions} from={1.15} to={OUTRO_AT} /></AbsoluteFill>
    <Progress end={OUTRO_AT} />
    <AbsoluteFill style={{zIndex: 106}}><DemingTransition items={IRIS} /></AbsoluteFill>
    <Cover />
    <HazardFrame />
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-fonctions-qhse-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
