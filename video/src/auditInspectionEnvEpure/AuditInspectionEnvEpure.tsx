import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, PhotoNum, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, DmLabel, DOM, Dm, GOLD, GR, Head, INK, Insigne, isHalf, lerp, MUTE, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, SHORT, Slide, sp, src, Tile, Title, useS, WideCard,
} from './kit';

/**
 * « Audit environnemental et inspection environnementale : quelle différence ? » (voix de 6 min 23) — capsule montée dans le
 * modèle UNIVERSNORMES épuré avec les techniques de « méthodes risques épuré » : fond blanc, Cambria / Caladea, bordure barrière,
 * logo + panneau PDCA, roues de Deming, iris de Deming à chaque partie, ligne de métro, bandeaux ISO + preuve à garder,
 * sous-titres à mot-clé, caméra, fuites de lumière, néon, mots-chocs, sur le terrain, fiche réflexe, mini-quiz.
 * Une couleur et un insigne par démarche : inspection en vert (le terrain), audit en bleu (le système).
 * Les images réelles demandées (`livraisons/audit-inspection-env-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 31.6, I2 = 117.8, I3 = 224.4, I4 = 308.5, I5 = 348.9, END = 382.6;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 383.0, X1 = 389.5, X2 = 396.5, X3 = 405.2;
const OUTRO_AT = o(X3);
export const AUDIT_INSPECTION_ENV_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const IC = DOM.i.c, AC = DOM.a.c, VIO = '#7A3EB1';
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', "L'inspection environnementale", '', 0], [o(I2), '02', "L'audit environnemental", '', 1], [o(I3), '03', 'Les différences essentielles', '', 2],
  [o(I4), '04', 'Les deux dans une même entreprise ?', '', 3], [o(I5), '05', 'Conclusion', '', 0]];
const CHAP: [number, string, string][] = [[0, '', 'INSPECTION OU AUDIT ?'], [o(I1), '01', "L'INSPECTION ENVIRONNEMENTALE"], [o(54.2), '01', 'EXEMPLE · USINE AGROALIMENTAIRE'],
  [o(I2), '02', "L'AUDIT ENVIRONNEMENTAL"], [o(159.8), '02', 'EXEMPLE · USINE AGROALIMENTAIRE'], [o(I3), '03', 'LES 5 DIFFÉRENCES'], [o(231.7), '03', "1 · L'OBJECTIF"],
  [o(247.0), '03', '2 · LE PÉRIMÈTRE'], [o(263.5), '03', '3 · LA MÉTHODE'], [o(276.8), '03', '4 · LA FRÉQUENCE'], [o(291.1), '03', '5 · LE RÉSULTAT'],
  [o(I4), '04', 'LES DEUX ENSEMBLE'], [o(I5), '05', 'CONCLUSION'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, NV], [I1, IC], [I2, AC], [I3, GOLD], [I4, VIO], [I5, NV], [X0, NV]];

/* ═════════════ petites briques propres à la capsule ═════════════ */
const QMark: React.FC<{at: number; x: number; y: number; s?: number; ph?: number}> = ({at, x, y, s = 64, ph = 0}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.08, sp(ts, at, 8, 16));
  return <div style={{position: 'absolute', left: x, top: y, fontWeight: 700, fontStyle: 'italic', fontSize: s, color: '#F2B705', WebkitTextStroke: `3px ${NV}`, transform: `scale(${k}) rotate(${Math.sin(ts * 4 + ph) * 12}deg)`, opacity: cl(k)}}>?</div>;
};
/** élément qui « poppe » dans une rangée flex (la place est réservée avant son apparition) */
const PopI: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  if (ts < at) return <div style={{visibility: 'hidden'}}>{children}</div>;
  const k = Math.min(1.06, sp(ts, at));
  return <div style={{transform: `scale(${0.35 + 0.65 * k})`, opacity: cl(prog(ts, at, at + 0.2))}}>{children}</div>;
};
/** ligne de texte qui apparaît à son temps (dans un bloc) */
const RevealLine: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => {
  const ts = useS();
  const k = prog(ts, at, at + 0.45, easeOut);
  return <div style={{opacity: k, transform: `translateX(${(1 - k) * 50}px)`, filter: k < 1 ? `blur(${(1 - k) * 6}px)` : undefined}}>{children}</div>;
};
const Row: React.FC<{y: number; gap?: number; children: React.ReactNode}> = ({y, gap = 18, children}) => <div style={{position: 'absolute', left: 40, right: 40, top: y, display: 'flex', justifyContent: 'center', alignItems: 'center', gap, flexWrap: 'wrap'}}>{children}</div>;
/** flèche qui se trace */
const Arrow: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; bend?: number; w?: number}> = ({at, x1, y1, x2, y2, c = NV, bend = 0, w = 8}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeInOut);
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const L = Math.hypot(x2 - x1, y2 - y1) * (1 + Math.abs(bend));
  const ang = Math.atan2(y2 - my, x2 - mx) * 180 / Math.PI;
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={`${L * k} 9999`} />
    {k > 0.9 && <polygon points="0,-14 26,0 0,14" fill={c} transform={`translate(${x2} ${y2}) rotate(${ang}) translate(-18 0)`} opacity={(k - 0.9) * 10} />}
  </svg>;
};
/** ligne qui se trace */
const Line: React.FC<{at: number; x1: number; y1: number; x2: number; y2: number; c?: string; w?: number; dash?: boolean}> = ({at, x1, y1, x2, y2, c = '#C9D3E2', w = 5, dash}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.45);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none'}}>
    <line x1={x1} y1={y1} x2={lerp(x1, x2, k)} y2={lerp(y1, y2, k)} stroke={c} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash ? '10 12' : undefined} />
  </svg>;
};
/** liste d'étapes numérotées, coche à la fin de chaque étape */
const Steps: React.FC<{items: [string, number, string?][]; y: number; h?: number; gap?: number; c: string; fs?: number; x?: number; w?: number; first?: number}> = ({items, y, h = 150, gap = 22, c, fs = 38, x = 70, w = 940, first = 1}) => <>
  {items.map(([l, at, n], i) => <Slide key={i} at={at} x={x} y={y + i * (h + gap)} dx={140}><WideCard n={n} l={l} c={c} w={w} h={h} fs={fs} num={`${i + first}`} ok={at + 0.55} /></Slide>)}
</>;
/** carte « clé » */
const KeyCard: React.FC<{l: string; n?: string; c: string; w?: number; fs?: number; dim?: boolean}> = ({l, n, c, w = 530, fs = 34, dim}) => <div style={{width: w, minHeight: 116, background: '#fff', borderRadius: 24, boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '12px 22px', boxSizing: 'border-box', opacity: dim ? 0.75 : 1}}>
  {n && <Obj n={n} size={92} gray={dim ? 0.6 : 0} />}
  <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.12}}>{l}</div>
</div>;
/** pastille avec coche */
const CheckPill: React.FC<{l: string; c?: string; fs?: number}> = ({l, c = GR, fs = 32}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 10, background: '#fff', border: `3px solid ${c}`, borderRadius: 30, padding: '8px 20px 8px 10px', boxShadow: SHADOW}}>
  <div style={{width: 40, height: 40, borderRadius: 20, background: c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>✓</div>
  <div style={{fontWeight: 700, fontSize: fs, color: INK}}>{l}</div>
</div>;
/** étiquette posée sur une photo */
const Tag: React.FC<{at: number; c: string; children: React.ReactNode}> = ({at, c, children}) => <Pop at={at} x={24} y={24}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>{children}</div></Pop>;
/** ouverture de partie : grand numéro rempli de photo, pastille, titre, cartes clés */
const PartHero: React.FC<{num: string; a: number; b: number; title: string; hl: Record<string, string>; c: string; photo: string; keys: [string, number, string, boolean?][]; children?: React.ReactNode}> = ({num, a, b, title, hl, c, photo, keys, children}) => <Sc a={a} b={b}>
  <Slide at={a + 0.1} x={0} y={262} center dx={0} dy={-40}><PhotoNum ch={num} photo={photo} size={250} c={c} seed={+num} /></Slide>
  <Slide at={a + 0.3} x={0} y={530} center dx={0} dy={30}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 6, padding: '6px 18px', borderRadius: 10}}>PARTIE {num}</div></Slide>
  <Title at={a + 0.45} y={600} text={title} hl={hl} fs={64} c={NV} />
  {keys.map(([l, at, n, dim], i) => <Slide key={i} at={at} x={90} y={860 + i * 160} dx={120}><KeyCard l={l} n={n} c={c} w={900} dim={dim} /></Slide>)}
  {children}
</Sc>;
/** insigne + nom de la démarche, à poser dans une carte */
const DmHead: React.FC<{d: Dm; s?: number; fs?: number; l?: string}> = ({d, s = 64, fs = 36, l}) => <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
  <Insigne d={d} s={s} />
  <div style={{fontWeight: 700, fontSize: fs, color: DOM[d].d}}>{l ?? SHORT[d]}</div>
</div>;
/** élément de liste de contrôle : objet, libellé, coche */
const CheckRow: React.FC<{at: number; y: number; n: string; l: string; c: string; num?: string; sub?: string; h?: number; fs?: number}> = ({at, y, n, l, c, num, sub, h = 82, fs = 30}) => <Slide at={at} x={70} y={y} dx={120}>
  <div style={{position: 'relative', width: 940, height: h, borderRadius: 22, background: '#fff', boxShadow: SHADOW, borderLeft: `9px solid ${c}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', boxSizing: 'border-box'}}>
    {num && <div style={{width: h * 0.5, height: h * 0.5, borderRadius: h * 0.25, background: c, color: '#fff', fontWeight: 700, fontSize: h * 0.26, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
    <Obj n={n} size={h * 0.8} />
    <div style={{flex: 1}}>
      <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.1}}>{l}</div>
      {sub && <div style={{fontWeight: 700, fontSize: fs * 0.72, letterSpacing: 2, color: c, marginTop: 4}}>{sub}</div>}
    </div>
    <div style={{position: 'relative', width: 64, height: 64, flexShrink: 0}}><Check at={at + 0.6} x={32} y={32} r={30} c={c} /></div>
  </div>
</Slide>;

/* ═════════════ ouverture ═════════════ */
const STitle: React.FC = () => <Sc a={0} b={5.6}>
  <Title at={0.2} y={268} kicker="MANAGEMENT ENVIRONNEMENTAL" text="Audit environnemental et inspection environnementale" hl={{Audit: AC, inspection: IC}} fs={56} />
  <PillAt at={3.4} y={480} bg={GOLD} fs={44}>Quelle différence&nbsp;?</PillAt>
  <Pop at={0.6} x={260 - 75} y={590}><Insigne d="a" s={150} /></Pop>
  <Pop at={1.6} x={820 - 75} y={590}><Insigne d="i" s={150} /></Pop>
  <Persona n="auditrice" at={0.7} x={260} y={1350} h={600} c={AC} />
  <Persona n="inspecteur" at={1.7} x={820} y={1350} h={600} c={IC} />
  <Pop at={3.7} x={540 - 70} y={900}><div style={{width: 140, height: 140, borderRadius: 70, background: '#fff', border: `6px solid ${GOLD}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 90, color: GOLD, lineHeight: 1}}>≠</div></Pop>
</Sc>;
const ConfCard: React.FC<{d: Dm; l: string; sub: string}> = ({d, l, sub}) => <div style={{width: 430, height: 380, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${DOM[d].c}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
  <Insigne d={d} s={180} />
  <div style={{fontWeight: 700, fontSize: 42, color: DOM[d].d, lineHeight: 1}}>{l}</div>
  <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: MUTE}}>{sub}</div>
</div>;
const SConfuse: React.FC = () => {
  const ts = useS();
  const s = ts < 7.5 ? 0 : (1 - Math.cos(Math.PI * Math.min(ts - 7.5, 3.6) / 0.9)) / 2;
  const lift = Math.sin(Math.PI * s);
  const ka = prog(ts, 7.4, 7.8), kb = prog(ts, 8.7, 9.1);
  return <Sc a={5.6} b={14.0}>
    <Title at={5.8} y={268} kicker="BEAUCOUP DE PROFESSIONNELS" text="Deux démarches confondues" hl={{confondues: RED}} fs={58} />
    {ts >= 7.4 && <div style={{position: 'absolute', left: lerp(80, 570, s), top: 470 - 90 * lift, opacity: ka, transform: `scale(${0.7 + 0.3 * ka})`}}><ConfCard d="a" l="L'audit" sub="environnemental" /></div>}
    {ts >= 8.7 && <div style={{position: 'absolute', left: lerp(570, 80, s), top: 470 + 90 * lift, opacity: kb, transform: `scale(${0.7 + 0.3 * kb})`}}><ConfCard d="i" l="L'inspection" sub="environnementale" /></div>}
    <QMark at={7.0} x={500} y={400} s={90} /><QMark at={7.6} x={110} y={920} s={70} ph={2} /><QMark at={8.2} x={900} y={900} s={80} ph={4} />
    <Line at={11.4} x1={540} y1={440} x2={540} y2={880} c={GOLD} w={7} dash />
    <PillAt at={12.2} y={950} bg={NV} fs={38}>deux activités bien distinctes</PillAt>
  </Sc>;
};
const SCommon: React.FC = () => <Sc a={14.0} b={21.3}>
  <Title at={14.2} y={268} kicker="MÊME SI ELLES POURSUIVENT" text="Un objectif commun" hl={{commun: GR}} fs={62} />
  <Pop at={14.9} x={540 - 230} y={410} from={0.7}><Obj n="terre-mains" size={460} float={3} /></Pop>
  <Pop at={15.6} x={80} y={560}><Insigne d="a" s={120} /></Pop>
  <Pop at={15.6} x={880} y={560}><Insigne d="i" s={120} /></Pop>
  <Slide at={16.3} x={70} y={900}><WideCard n="feuille" l="Protéger l'environnement" c={GR} h={140} ok={16.9} /></Slide>
  <Slide at={17.9} x={70} y={1060}><WideCard n="usine" l="Maîtriser les impacts des activités" c={GR} h={140} ok={18.6} /></Slide>
</Sc>;
const SQuestions: React.FC = () => <Sc a={21.3} b={I1 - 0.75}>
  <Title at={21.5} y={268} kicker="AU PROGRAMME" text="Deux questions" hl={{questions: GR}} fs={64} />
  <Slide at={22.0} x={70} y={470}><WideCard n="balance" l="Quelle différence entre ces deux démarches ?" c={NV} h={170} num="1" fs={36} /></Slide>
  <Slide at={25.0} x={70} y={665}><WideCard n="cible" l="Quand réaliser un audit ou une inspection ?" c={NV} h={170} num="2" fs={36} /></Slide>
  <QMark at={26.9} x={880} y={880} s={100} /><QMark at={28.5} x={130} y={900} s={80} ph={3} />
  <PillAt at={29.6} y={1020} bg={GR} fs={38}>Examinons cela ensemble</PillAt>
</Sc>;

/* ═════════════ 01 — l'inspection environnementale ═════════════ */
const SP1Hero: React.FC = () => <PartHero num="01" a={I1 + 1.15} b={40.3} title="L'inspection environnementale" hl={{"L'inspection": IC}} c={IC} photo="photo-inspection-terrain" keys={[['Une vérification réalisée sur le terrain', 37.1, 'loupe']]}>
  <Pop at={35.5} x={540 - 90} y={1040}><Insigne d="i" s={180} /></Pop>
</PartHero>;
const SObserve: React.FC = () => <Sc a={40.3} b={45.7}>
  <Title at={40.4} y={268} text="Elle consiste à observer" hl={{observer: IC}} fs={58} />
  <PhotoCard n="photo-inspection-terrain" at={40.6} x={90} y={380} w={900} h={420} c={IC} />
  {([['Les pratiques', 'chaine-production', 41.5], ['Les installations', 'usine', 42.4], ['Les conditions environnementales', 'feuille', 43.5]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={850}><Tile n={n} l={l} w={300} h={320} fs={28} c={IC} /></Pop>)}
</Sc>;
const SDetect: React.FC = () => <Sc a={45.7} b={54.2}>
  <Title at={45.9} y={268} kicker="SON OBJECTIF" text="Détecter" hl={{Détecter: IC}} fs={66} />
  <Slide at={47.5} x={70} y={440}><WideCard n="loupe" l="Les anomalies" c={IC} h={130} /></Slide>
  <Slide at={48.5} x={70} y={585}><WideCard n="danger" l="Les situations à risque" c={IC} h={130} /></Slide>
  <Slide at={49.7} x={70} y={730}><WideCard n="canalisation-fuite" l="Les pratiques qui peuvent polluer" c={IC} h={130} /></Slide>
  <PhotoCard n="photo-pollution" at={51.5} x={90} y={890} w={900} h={400} c={RED}><Tag at={51.8} c={RED}>POLLUTION</Tag></PhotoCard>
</Sc>;
const SFactory: React.FC = () => <Sc a={54.2} b={61.6}>
  <Ribbon at={54.4} y={262}>EXEMPLE</Ribbon>
  <PhotoCard n="photo-usine-agro" at={55.6} x={90} y={370} w={900} h={470} c={IC}><Tag at={55.9} c={IC}>USINE AGROALIMENTAIRE</Tag></PhotoCard>
  <Persona n="inspecteur" at={59.3} x={260} y={1380} h={520} c={IC} glow={0.5} />
  <Slide at={57.6} x={500} y={930} dx={80}><Pill bg={IC} fs={32} max={510}>Lors d'une inspection…</Pill></Slide>
  <Slide at={60.4} x={500} y={1050} dx={80}><Pill bg="#fff" fg={NV} line={NV} fs={30} max={510}>le professionnel QHSE vérifie si…</Pill></Slide>
</Sc>;
const CK_I: [string, string, number][] = [['Déchets triés et stockés', 'bacs-tri', 61.7], ['Produits chimiques bien conservés', 'armoire-produits-chimiques', 64.8], ['Dispositifs de rétention', 'bac-retention', 68.2],
  ['Eaux usées collectées et gérées', 'caniveau-eaux-usees', 73.1], ["Fuites d'huile ou de produits chimiques", 'fuite-huile', 76.3], ['Zones de production et de stockage propres', 'balai-industriel', 79.3]];
const SChecklist: React.FC = () => {
  const ts = useS();
  return <Sc a={61.6} b={82.5}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', fontWeight: 700, fontSize: 28, letterSpacing: 5, color: IC, opacity: prog(ts, 61.8, 62.2)}}>CE QUE VÉRIFIE L'INSPECTION</div>
    {CK_I.map(([l, n, at], i) => <Pop key={l} at={at} x={540 - 190} y={320} out={i < CK_I.length - 1 ? CK_I[i + 1][2] - 0.05 : undefined} from={0.6}><Obj n={n} size={380} float={3} /></Pop>)}
    {CK_I.map(([l, n, at], i) => <CheckRow key={l} at={at} y={730 + i * 96} n={n} l={l} c={IC} fs={29} />)}
  </Sc>;
};
const SBidon: React.FC = () => <Sc a={82.5} b={97.5}>
  <Title at={82.8} y={268} kicker="IMAGINONS MAINTENANT" text="Un bidon abandonné" hl={{abandonné: RED}} fs={58} />
  <PhotoCard n="photo-bidon-abandonne" at={84.3} x={90} y={430} w={900} h={420} c={RED}><Tag at={87.5} c={RED}>SANS PROTECTION</Tag></PhotoCard>
  <Steps y={880} h={120} gap={14} c={IC} fs={32} items={[["Constater l'anomalie", 89.9, 'loupe'], ['Évaluer le risque de pollution', 91.4, 'danger'], ['Demander des mesures correctives', 93.0, 'kit-antipollution']]} />
  <Slide at={95.2} x={0} y={1284} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 28, color: MUTE}}>conformément aux procédures de l'entreprise</div></Slide>
</Sc>;
const SInspDef: React.FC = () => <Sc a={97.5} b={103.4}>
  <Title at={97.7} y={268} kicker="VOILÀ" text="Une inspection environnementale" hl={{inspection: IC}} fs={54} />
  <Persona n="inspecteur" at={97.9} x={300} y={1370} h={760} c={IC} glow={0.6} />
  <Pop at={98.2} x={680} y={480}><Insigne d="i" s={220} /></Pop>
  <Slide at={99.9} x={560} y={760} dx={100}><KeyCard l="Vérifier concrètement ce qui se passe sur le terrain" n="loupe" c={IC} w={460} fs={30} /></Slide>
</Sc>;
const SLimit: React.FC = () => <Sc a={103.4} b={113.7}>
  <Title at={103.6} y={268} kicker="MAIS ATTENTION" text="Observer ne suffit pas" hl={{suffit: RED}} fs={58} />
  <Pop at={104.7} x={80} y={420}><Tile n="loupe" l="Observer les installations" w={440} h={280} fs={32} c={IC} /></Pop>
  <Pop at={106.2} x={560} y={420}><Tile n="danger" l="Détecter des anomalies" w={440} h={280} fs={32} c={IC} /></Pop>
  <PillAt at={107.6} y={750} bg={RED} fs={34}>ne permet pas, à lui seul, de savoir…</PillAt>
  <Slide at={109.4} x={70} y={870}><WideCard n="organigramme" l="si toute l'organisation maîtrise ses obligations environnementales" c={AC} h={190} fs={34} /></Slide>
  <QMark at={110.5} x={900} y={1070} s={100} />
</Sc>;
const SIntervene: React.FC = () => <Sc a={113.7} b={I2 - 0.75}>
  <Title at={113.8} y={268} text="C'est là qu'intervient…" hl={{"qu'intervient": AC}} fs={58} />
  <Pop at={115.3} x={540 - 150} y={450}><Insigne d="a" s={300} shine={prog(useS(), 115.5, 116.5)} /></Pop>
  <Slide at={115.7} x={0} y={820} center dx={0} dy={30}><DmLabel d="a" fs={40} s={70} /></Slide>
</Sc>;

/* ═════════════ 02 — l'audit environnemental ═════════════ */
const SP2Hero: React.FC = () => <PartHero num="02" a={I2 + 1.15} b={127.0} title="L'audit environnemental" hl={{"L'audit": AC}} c={AC} photo="photo-entretien-audit" keys={[['Une démarche structurée et systématique', 122.2, 'classeurs'], ['Recueillir des preuves objectives', 125.3, 'loupe']]} />;
const SEvaluate: React.FC = () => <Sc a={127.0} b={134.4}>
  <Title at={127.2} y={268} text="Afin d'évaluer si…" hl={{"d'évaluer": AC}} fs={60} />
  {([['Les activités', 'usine', 128.5], ['Les pratiques', 'chaine-production', 129.5], ['Le système de management environnemental', 'insigne-environnement', 130.2]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={410}><Tile n={n} l={l} w={300} h={340} fs={i === 2 ? 25 : 30} c={AC} /></Pop>)}
  <Arrow at={132.0} x1={540} y1={780} x2={540} y2={880} c={AC} />
  <Slide at={132.3} x={70} y={900}><WideCard n="clipboard" l="répondent aux critères définis" c={AC} h={150} ok={133.3} /></Slide>
</Sc>;
const SCriteria: React.FC = () => <Sc a={134.4} b={144.7}>
  <Title at={134.6} y={268} kicker="CES CRITÈRES PEUVENT CONCERNER" text="Les critères d'audit" hl={{critères: AC}} fs={58} />
  <Slide at={136.7} x={70} y={440}><WideCard n="norme-iso14001" l={"Les exigences de la norme ISO\u00a014001"} c={AC} h={170} num="1" /></Slide>
  <Slide at={139.5} x={70} y={630}><WideCard n="livre-reglementation" l="Les exigences réglementaires applicables" c={AC} h={170} num="2" /></Slide>
  <Slide at={142.3} x={70} y={820}><WideCard n="procedures" l="Les procédures internes de l'entreprise" c={AC} h={170} num="3" /></Slide>
</Sc>;
const BEYOND: [string, string, number][] = [['Les documents', 'classeurs', 152.0], ['Les enregistrements', 'archives', 153.0], ['Les responsabilités', 'organigramme', 154.1], ['Les méthodes de travail', 'engrenage', 155.5], ['Les preuves de maîtrise des impacts', 'rapports', 156.7]];
const SBeyond: React.FC = () => {
  const ts = useS();
  return <Sc a={144.7} b={159.8}>
    <PillAt at={144.9} y={268} bg="#fff" fg={IC} line={IC} fs={32} out={150.0}>Contrairement à une simple inspection</PillAt>
    <Pop at={147.2} x={540 - 140} y={400} out={150.0}><Obj n="loupe" size={280} gray={0.3} /></Pop>
    {ts < 150.3 && <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(ts, 150.0, 150.3)}}><Cross at={148.1} x={720} y={430} r={50} /></div>}
    <Slide at={148.4} x={0} y={720} center dx={0} dy={20} out={150.0}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 36, color: RED}}>l'audit ne se limite pas à observer</div></Slide>
    <Title at={150.3} y={268} kicker="L'AUDITEUR" text="Examine également" hl={{Examine: AC}} fs={60} />
    {BEYOND.map(([l, n, at], i) => <Pop key={l} at={at} x={i < 3 ? 60 + i * 330 : 225 + (i - 3) * 330} y={i < 3 ? 430 : 750}><Tile n={n} l={l} w={300} h={290} fs={i === 4 ? 25 : 29} c={AC} ok={at + 0.5} /></Pop>)}
  </Sc>;
};
const SFactory2: React.FC = () => <Sc a={159.8} b={164.7}>
  <Ribbon at={160.0} y={262}>EXEMPLE</Ribbon>
  <PhotoCard n="photo-usine-agro" at={160.6} x={90} y={370} w={900} h={470} c={AC}><Tag at={161.1} c={AC}>LA MÊME USINE</Tag></PhotoCard>
  <Persona n="auditrice" at={163.0} x={820} y={1390} h={540} c={AC} glow={0.5} />
  <Slide at={163.0} x={70} y={960} dx={-80}><Pill bg={AC} fs={32} max={560}>Pendant un audit environnemental…</Pill></Slide>
</Sc>;
type AudItem = [string, string, number, string];
const AUD1: AudItem[] = [['Les aspects et impacts sont identifiés', 'feuille', 166.4, '§ 6.1.2'], ['Les aspects significatifs sont évalués', 'balance', 170.7, '§ 6.1.2'], ['Les exigences légales sont identifiées', 'livre-reglementation', 174.2, '§ 6.1.3'], ['La conformité est évaluée périodiquement', 'clipboard', 177.9, '§ 9.1.2']];
const AUD2: AudItem[] = [['Des objectifs et des programmes existent', 'cible', 181.2, '§ 6.2'], ['Les déchets sont suivis, en filières appropriées', 'camion-dechets', 184.8, '§ 8.1'], ["Les situations d'urgence sont anticipées", 'kit-antipollution', 188.6, '§ 8.2'], ['Les actions correctives sont suivies et évaluées', 'courbe-hausse', 192.2, '§ 10.2']];
const SAudList: React.FC<{a: number; b: number; items: AudItem[]; first: number}> = ({a, b, items, first}) => <Sc a={a} b={b}>
  <Title at={a + 0.2} y={268} kicker="PENDANT L'AUDIT" text="L'auditeur vérifie si…" hl={{vérifie: AC}} fs={56} />
  {items.map(([l, n, at, ref], i) => <CheckRow key={l} at={at} y={440 + i * 190} n={n} l={l} c={AC} num={`${i + first}`} sub={`ISO 14001 · ${ref}`} h={170} fs={33} />)}
</Sc>;
const SVisit: React.FC = () => <Sc a={196.2} b={202.7}>
  <PhotoCard n="photo-visite-audit" at={196.5} x={90} y={290} w={900} h={450} c={AC}><Tag at={197.2} c={AC}>VISITE DES INSTALLATIONS</Tag></PhotoCard>
  <Pop at={199.5} x={70} y={800}><Tile n="classeurs" l="Les documents" w={380} h={300} fs={32} c={AC} /></Pop>
  <Pop at={200.3} x={630} y={800}><Tile n="usine" l="Les pratiques réelles" w={380} h={300} fs={32} c={IC} /></Pop>
  <Arrow at={199.9} x1={465} y1={910} x2={620} y2={910} c={AC} w={7} />
  <Arrow at={200.5} x1={620} y1={1000} x2={465} y2={1000} c={IC} w={7} />
  <PillAt at={198.8} y={1140} bg={AC} fs={34}>confronter</PillAt>
</Sc>;
const SMix: React.FC = () => <Sc a={202.7} b={211.0}>
  <Title at={202.9} y={268} kicker="IMAGINONS" text="Une procédure existe…" hl={{procédure: AC}} fs={58} />
  <Slide at={204.7} x={70} y={410}><WideCard n="procedures" l="Procédure de gestion des déchets" c={AC} h={150} ok={205.4} /></Slide>
  <PhotoCard n="photo-melange-dechets" at={207.1} x={90} y={600} w={900} h={470} c={RED}><Tag at={207.4} c={RED}>DÉCHETS DANGEREUX MÉLANGÉS</Tag></PhotoCard>
  <Cross at={208.8} x={930} y={630} r={46} />
  <Slide at={209.3} x={0} y={1100} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: RED}}>aux déchets ordinaires, régulièrement</div></Slide>
</Sc>;
const SCauses: React.FC = () => <Sc a={211.0} b={219.6}>
  <PhotoCard n="photo-entretien-audit" at={211.2} x={90} y={290} w={900} h={430} c={AC}><Tag at={211.6} c={AC}>ENTRETIEN D'AUDIT</Tag></PhotoCard>
  <Steps y={760} h={130} gap={14} c={AC} fs={32} items={[["Rechercher les causes de l'écart", 212.1, 'loupe'], ['Examiner les preuves disponibles', 214.2, 'classeurs'], ['Évaluer si le dispositif fonctionne réellement', 216.0, 'engrenage']]} />
</Sc>;
const SAuditDef: React.FC = () => <Sc a={219.6} b={I3 - 0.75}>
  <Title at={219.8} y={268} kicker="VOILÀ" text="Un audit environnemental" hl={{audit: AC}} fs={54} />
  <Persona n="auditrice" at={220.0} x={780} y={1370} h={760} c={AC} glow={0.6} />
  <Pop at={220.3} x={150} y={480}><Insigne d="a" s={220} /></Pop>
  <Slide at={221.0} x={60} y={760} dx={-100}><KeyCard l="Des preuves objectives, des critères définis" n="clipboard" c={AC} w={470} fs={30} /></Slide>
</Sc>;

/* ═════════════ 03 — les cinq différences ═════════════ */
const SP3Hero: React.FC = () => <PartHero num="03" a={I3 + 1.15} b={231.7} title="Les différences essentielles" hl={{différences: GOLD}} c={GOLD} photo="photo-visite-audit" keys={[['Cinq différences importantes', 228.5, 'balance']]}>
  <Row y={1060} gap={40}>
    <PopI at={229.1}><DmHead d="i" s={110} fs={40} /></PopI>
    <PopI at={229.3}><div style={{fontWeight: 700, fontSize: 80, color: GOLD, lineHeight: 1}}>≠</div></PopI>
    <PopI at={229.5}><DmHead d="a" s={110} fs={40} /></PopI>
  </Row>
</PartHero>;
type ColSpec = {at: number; n?: string; ph?: string; l: string; chips?: [string, number][]};
const Col: React.FC<{d: Dm; s: ColSpec}> = ({d, s}) => {
  const c = DOM[d].c;
  return <Slide at={s.at} x={d === 'i' ? 50 : 560} y={410} dx={d === 'i' ? -120 : 120}>
    <div style={{width: 470, minHeight: 780, background: '#fff', borderRadius: 30, boxShadow: SHADOW, borderTop: `10px solid ${c}`, padding: '20px 22px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
      <DmHead d={d} s={62} fs={36} />
      {s.n && <Obj n={s.n} size={210} />}
      {s.ph && <div style={{width: 420, height: 230, borderRadius: 20, overflow: 'hidden', borderBottom: `5px solid ${c}`}}><Img src={staticFile(src(s.ph)[0])} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></div>}
      <div style={{fontWeight: 700, fontSize: 31, color: INK, textAlign: 'center', lineHeight: 1.15}}>{s.l}</div>
      {s.chips && <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>{s.chips.map(([l, at]) => <PopI key={l} at={at}><div style={{border: `3px solid ${c}`, background: DOM[d].l, borderRadius: 24, padding: '6px 18px', fontWeight: 700, fontSize: 26, color: DOM[d].d, textAlign: 'center'}}>{l}</div></PopI>)}</div>}
    </div>
  </Slide>;
};
const SDiff: React.FC<{a: number; b: number; num: number; title: string; i: ColSpec; au: ColSpec}> = ({a, b, num, title, i, au}) => <Sc a={a} b={b}>
  <Pop at={a + 0.15} x={60} y={262}><div style={{width: 116, height: 116, borderRadius: 58, background: `radial-gradient(circle at 35% 30%, #F7D774, ${GOLD})`, border: `5px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 66, color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.3)'}}>{num}</div></Pop>
  <Title at={a + 0.3} x={200} w={820} y={262} kicker={`DIFFÉRENCE ${num} SUR 5`} kc={GOLD} text={title} hl={{[title.split(' ').pop() as string]: GOLD}} fs={58} align="left" />
  <Col d="i" s={i} />
  <Col d="a" s={au} />
  <Pop at={au.at - 0.1} x={540 - 34} y={720} z={5}><div style={{width: 68, height: 68, borderRadius: 34, background: '#fff', border: `4px solid ${GOLD}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 44, color: GOLD, lineHeight: 1}}>≠</div></Pop>
</Sc>;
const SD1: React.FC = () => <SDiff a={231.7} b={247.0} num={1} title="L'objectif" i={{at: 234.2, n: 'loupe', l: "Détecter les anomalies et les situations à risque pour l'environnement"}} au={{at: 241.2, n: 'balance', l: "Évaluer la conformité et l'efficacité des dispositions mises en place"}} />;
const SD2: React.FC = () => <SDiff a={247.0} b={263.5} num={2} title="Le périmètre" i={{at: 249.7, n: 'cible', l: 'Un périmètre précis', chips: [['une zone', 251.7], ['une installation', 252.4], ['une activité', 253.6], ['un aspect environnemental', 254.4]]}} au={{at: 256.8, n: 'usine', l: 'Un périmètre plus large', chips: [['un processus', 257.9], ['un service', 259.0], ['un site', 259.8], ['tout le système de management', 260.7]]}} />;
const SD3: React.FC = () => <SDiff a={263.5} b={276.8} num={3} title="La méthode" i={{at: 265.8, ph: 'photo-inspection-terrain', l: "L'observation directe et les vérifications sur le terrain"}} au={{at: 270.7, ph: 'photo-entretien-audit', l: 'Plusieurs méthodes combinées', chips: [['des entretiens', 271.7], ["l'examen documentaire", 272.4], ["l'observation", 273.8], ['la collecte de preuves objectives', 274.8]]}} />;
const SD4: React.FC = () => <SDiff a={276.8} b={291.1} num={4} title="La fréquence" i={{at: 279.0, n: 'chrono', l: 'Des inspections fréquentes', chips: [['quotidiennes', 280.2], ['hebdomadaires', 281.0], ['mensuelles', 281.9], ['selon les risques', 283.1]]}} au={{at: 284.3, n: 'calendrier', l: "Planifiés dans un programme d'audit", chips: [['selon les enjeux', 287.8], ['les exigences', 288.6], ['les priorités', 289.3]]}} />;
const SD5: React.FC = () => <SDiff a={291.1} b={I4 - 0.75} num={5} title="Le résultat" i={{at: 293.4, n: 'fiche-inspection', l: "Un rapport ou une fiche d'inspection", chips: [['les anomalies constatées', 297.5], ['les actions à engager', 298.9]]}} au={{at: 300.2, n: 'rapport-audit', l: "Un rapport d'audit", chips: [['les constats', 302.2], ['les conformités', 303.1], ['les non-conformités éventuelles', 304.0], ["les conclusions", 305.5]]}} />;

/* ═════════════ 04 — les deux dans une même entreprise ═════════════ */
const SP4Hero: React.FC = () => <PartHero num="04" a={I4 + 1.15} b={318.4} title="Les deux dans une même entreprise ?" hl={{deux: VIO}} c={VIO} photo="photo-usine-agro" keys={[['Fortement recommandé', 314.1, 'pouce'], ['Pour un management environnemental efficace', 315.8, 'insigne-environnement']]} />;
const RoleCard: React.FC<{d: Dm; n: string; l: string}> = ({d, n, l}) => <div style={{width: 940, height: 400, background: '#fff', borderRadius: 32, boxShadow: SHADOW, borderLeft: `12px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxSizing: 'border-box'}}>
  <Obj n={n} size={250} />
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 16}}>
    <DmHead d={d} s={70} fs={40} l={d === 'i' ? "L'inspection" : "L'audit"} />
    <div style={{fontWeight: 700, fontSize: 36, color: INK, lineHeight: 1.15}}>{l}</div>
  </div>
</div>;
const STwoRoles: React.FC = () => <Sc a={318.4} b={331.2}>
  <Slide at={318.6} x={70} y={290} dx={-120}><RoleCard d="i" n="loupe" l="Surveiller régulièrement les conditions réelles sur le terrain" /></Slide>
  <Slide at={322.7} x={70} y={760} dx={120}><RoleCard d="a" n="jumelles" l="Prendre du recul : le système est-il structuré et efficace ?" /></Slide>
</Sc>;
const SComplement: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 332.4, 333.1, easeInOut);
  return <Sc a={331.2} b={334.3}>
    <Pop at={331.4} x={540 - 240} y={300} from={0.7}><Obj n="puzzle" size={480} float={3} /></Pop>
    {ts >= 331.8 && <div style={{position: 'absolute', left: lerp(110, 330, m), top: 850, transform: `scale(${Math.min(1.06, sp(ts, 331.8))})`}}><Insigne d="i" s={160} /></div>}
    {ts >= 332.0 && <div style={{position: 'absolute', left: lerp(810, 590, m), top: 850, transform: `scale(${Math.min(1.06, sp(ts, 332.0))})`}}><Insigne d="a" s={160} /></div>}
    <PillAt at={333.1} y={1080} bg={GR} fs={38}>deux démarches complémentaires</PillAt>
  </Sc>;
};
const OnlyCard: React.FC<{d: Dm; head: string; n: string; l1: [string, number]; l2: [string, number]}> = ({d, head, n, l1, l2}) => <div style={{position: 'relative', width: 940, height: 400, background: '#fff', borderRadius: 32, boxShadow: SHADOW, borderLeft: `12px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 30px', boxSizing: 'border-box'}}>
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14}}>
    <DmHead d={d} s={66} fs={36} l={head} />
    <RevealLine at={l1[1]}><div style={{fontWeight: 700, fontSize: 33, color: INK, lineHeight: 1.15}}>{l1[0]}</div></RevealLine>
    <RevealLine at={l2[1]}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 33, color: RED, lineHeight: 1.15}}>→ {l2[0]}</div></RevealLine>
  </div>
  <Obj n={n} size={220} gray={0.5} />
</div>;
const SOnlyOne: React.FC = () => <Sc a={334.3} b={I5 - 0.75}>
  <Title at={334.4} y={268} kicker="ATTENTION" text="Une seule démarche ne suffit pas" hl={{suffit: RED}} fs={52} />
  <Slide at={334.4} x={70} y={450}><OnlyCard d="a" head="Uniquement des audits" n="jumelles" l1={['sans surveillance régulière du terrain', 336.8]} l2={["risque de passer à côté d'anomalies", 338.6]} /></Slide>
  <Cross at={339.6} x={960} y={470} r={44} />
  <Slide at={341.0} x={70} y={890}><OnlyCard d="i" head="Uniquement des inspections" n="loupe" l1={['détecte des problèmes…', 343.5]} l2={['sans remettre en question le système', 344.7]} /></Slide>
  <Cross at={345.9} x={960} y={910} r={44} />
</Sc>;

/* ═════════════ conclusion ═════════════ */
const SumCard: React.FC<{d: Dm; who: string; head: string; l: string; fs?: number}> = ({d, who, head, l, fs = 34}) => <div style={{width: 940, height: 300, background: '#fff', borderRadius: 32, boxShadow: SHADOW, borderLeft: `12px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 28px', boxSizing: 'border-box'}}>
  <Head n={who} d={190} ring={DOM[d].c} bg={DOM[d].l} />
  <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>
    <DmHead d={d} s={58} fs={38} l={head} />
    <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.15}}>{l}</div>
  </div>
</div>;
const SRetenons: React.FC = () => <Sc a={I5 + 1.15} b={362.4}>
  <Ribbon at={349.8} y={262} c={NV}>L'ESSENTIEL</Ribbon>
  <Slide at={351.4} x={70} y={390}><SumCard d="i" who="inspecteur" head="L'inspection" l="vérifie principalement les réalités du terrain" /></Slide>
  <Slide at={355.4} x={70} y={730}><SumCard d="a" who="auditrice" head="L'audit" l="évalue la conformité et la maîtrise des activités et du système de management environnemental" fs={29} /></Slide>
</Sc>;
const SComplete: React.FC = () => <Sc a={362.4} b={368.6}>
  <Title at={362.6} y={268} text="Deux démarches complémentaires" hl={{complémentaires: GR}} fs={56} />
  <Pop at={363.3} x={540 - 200} y={440} from={0.7}><Obj n="puzzle" size={400} float={3} /></Pop>
  <Row y={870} gap={24}>
    <PopI at={362.8}><Insigne d="i" s={120} /></PopI>
    <PopI at={363.0}><div style={{fontWeight: 700, fontSize: 80, color: GR, lineHeight: 1}}>+</div></PopI>
    <PopI at={363.2}><Insigne d="a" s={120} /></PopI>
  </Row>
  <Slide at={365.0} x={70} y={1050}><WideCard n="courbe-hausse" l="Améliorer la performance environnementale" c={GR} h={150} ok={365.7} /></Slide>
</Sc>;
const SPoll: React.FC = () => {
  const ts = useS();
  const sel = ts > 371.5 && ts < 374.5 ? Math.floor((ts - 371.5) / 0.55) % 3 : -1;
  const OPT: [string, React.ReactNode][] = [['Des inspections environnementales', <Insigne key="i" d="i" s={66} />], ['Des audits environnementaux', <Insigne key="a" d="a" s={66} />], ['Les deux', <div key="b" style={{display: 'flex', gap: 4}}><Insigne d="i" s={46} /><Insigne d="a" s={46} /></div>]];
  return <Sc a={368.6} b={376.7}>
    <Pop at={368.8} x={90} y={290} from={0.8}><div style={{width: 900, borderRadius: 34, background: '#fff', boxShadow: SHADOW, padding: '30px 40px', boxSizing: 'border-box', borderTop: `10px solid ${GR}`}}>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 60, color: GR}}>Et vous ?</div>
      <div style={{fontWeight: 700, fontSize: 36, color: INK, marginTop: 6}}>Dans votre entreprise, réalisez-vous régulièrement…</div>
      {OPT.map(([l, ic], i) => { const k = prog(ts, 370.3 + i * 0.4, 370.6 + i * 0.4); const on = sel === i; return <div key={l} style={{marginTop: i ? 14 : 26, height: 100, borderRadius: 24, border: `3px solid ${on ? GR : '#E3E9F2'}`, background: on ? '#E8F5EB' : '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
        <div style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${GR}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <div style={{width: 16, height: 16, borderRadius: 8, background: GR}} />}</div>
        {ic}
        <div style={{fontWeight: 700, fontSize: 34, color: NV}}>{l}</div>
      </div>; })}
    </div></Pop>
    <PillAt at={374.6} y={1010} bg={GR} fs={36}>partagez votre expérience en commentaire</PillAt>
    <Pop at={375.0} x={760} y={1090}><Obj n="bulle-commentaire" size={210} float={5} /></Pop>
  </Sc>;
};
const SThanks: React.FC = () => <Sc a={376.7} b={END - 0.05}>
  <Pop at={376.9} x={540 - 180} y={300}><Img src={staticFile(LOGO)} style={{width: 360}} /></Pop>
  <Title at={377.2} y={640} text="Merci pour votre attention" hl={{Merci: GR}} fs={58} />
  <Title at={378.4} y={760} text="À très bientôt !" hl={{bientôt: GR}} fs={58} />
  <PillAt at={379.3} y={900} bg={NV} fs={32}>pour une nouvelle capsule de formation</PillAt>
  <Row y={1020} gap={20}>{(['i', 'a', 'e'] as Dm[]).map((d, i) => <PopI key={d} at={380.0 + i * 0.12}><Insigne d={d} s={100} /></PopI>)}</Row>
</Sc>;

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="DÉCHETS DANGEREUX NON SÉPARÉS" clause="ISO 14001:2015 · § 8.1" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Montrez-moi vos fiches d'inspection et le suivi des actions engagées." clause="ISO 14001:2015 · § 9.1.1 et § 10.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Quelle démarche examine aussi les documents et les enregistrements ?" opts={[['A', "L'inspection environnementale", IC], ['B', "L'audit environnemental", AC], ['C', 'Aucune des deux', RED]]} ok="B" refl="l'audit combine entretiens, documents et observation" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Intro', at: 2.8}, {n: '1', s: 'Inspection', at: o(I1)}, {n: '2', s: 'Audit', at: o(I2)}, {n: '3', s: 'Différences', at: o(I3)},
  {n: '4', s: 'Les deux', at: o(I4)}, {n: '★', s: 'Conclusion', at: o(I5)},
];
const R92: Ref = ['ISO 14001', 'ISO 14001:2015, § 9.2', 'Audit interne'];
const R911: Ref = ['ISO 14001', 'ISO 14001:2015, § 9.1.1', 'Surveillance, mesure, analyse et évaluation'];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [R911, R92], "Rapports d'inspection et d'audit"],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 14001', 'ISO 14001:2015, § 8.1', 'Planification et maîtrise opérationnelles'], ['ISO 14001', 'ISO 14001:2015, § 10.2', 'Non-conformité et action corrective']], "Fiches d'inspection et actions correctives"],
  [o(I2) + 1.2, o(196.2), [R92, ['ISO 14001', 'ISO 14001:2015, § 6.1.3', 'Obligations de conformité']], "Programme et rapports d'audit"],
  [o(196.2), o(I3) - 0.8, [['ISO 14001', 'ISO 14001:2015, § 9.1.2', 'Évaluation de la conformité'], ['ISO 14001', 'ISO 14001:2015, § 10.2', 'Non-conformité et action corrective']], 'Analyse des causes et suivi des actions'],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 19011', 'ISO 19011:2018', "Lignes directrices pour l'audit des systèmes de management"], ['ISO 14001', 'ISO 14001:2015, § 9.2.2', "Programme d'audit interne"]], "Programme d'audit et planning d'inspections"],
  [o(I4) + 1.2, o(I5) - 0.8, [R911, ['ISO 14001', 'ISO 14001:2015, § 9.3', 'Revue de direction']], 'Bilan des inspections et des audits en revue de direction'],
  [o(I5) + 1.2, OUTRO_AT - 0.2, [R92, ['ISO 14001', 'ISO 14001:2015, § 10.3', 'Amélioration continue']], 'Plan de surveillance environnementale'],
];
/* débuts de scène (temps de la voix) : travelling de caméra et bascule */
const SCENE_A = [0, 5.6, 14.0, 21.3, I1 + 1.15, 40.3, 45.7, 54.2, 61.6, 82.5, 97.5, 103.4, 113.7, I2 + 1.15, 127.0, 134.4, 144.7, 159.8, 164.7, 181.0, 196.2, 202.7, 211.0, 219.6,
  I3 + 1.15, 231.7, 247.0, 263.5, 276.8, 291.1, I4 + 1.15, 318.4, 331.2, 334.3, I5 + 1.15, 362.4, 368.6, 376.7, X0, X1, X2];
const IMPACT = [84.3, 207.1, X0 + 0.4];
const LEAK = [21.3, I1 + 1.15, 54.2, 82.5, 113.7, I2 + 1.15, 159.8, 196.2, 211.0, I3 + 1.15, 231.7, 247.0, 263.5, 276.8, 291.1, I4 + 1.15, 331.2, I5 + 1.15, 368.6, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, IC], [I2 + 1.15, AC], [I3 + 1.15, GOLD], [I4 + 1.15, VIO], [I5 + 1.15, NV]];
const SLAM: [number, string, string][] = [[90.5, 'ANOMALIE', RED], [125.9, 'PREUVES', AC], [213.3, 'ÉCART', RED], [312.3, 'ABSOLUMENT', GR], [333.3, 'COMPLÉMENTAIRES', GOLD]];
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
const CoverPerson: React.FC<{n: string; x: number}> = ({n, x}) => <Img src={staticFile(src(n)[0])} style={{position: 'absolute', left: x - 300, top: 760, width: 600, height: 640, objectFit: 'contain', objectPosition: '50% 100%', filter: 'drop-shadow(0 16px 22px rgba(20,25,40,0.22))', ...(isHalf(n) ? {WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)'} : {})}} />;
const Cover: React.FC = () => <CoverWipe>
  <Img src={staticFile(LOGO)} style={{position: 'absolute', left: 540 - 150, top: 110, width: 300}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MANAGEMENT ENVIRONNEMENTAL</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 72, lineHeight: 1.08, color: NV}}><span style={{color: AC}}>Audit</span> ou <span style={{color: IC}}>inspection</span> environnementale&nbsp;?</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, display: 'flex', justifyContent: 'center'}}><div style={{background: GOLD, color: '#fff', fontWeight: 700, fontSize: 46, padding: '12px 40px', borderRadius: 40, boxShadow: `0 12px 28px ${GOLD}55`}}>Quelle différence&nbsp;?</div></div>
  <CoverPerson n="auditrice" x={290} />
  <CoverPerson n="inspecteur" x={790} />
  <div style={{position: 'absolute', left: 540 - 70, top: 980, width: 140, height: 140, borderRadius: 70, background: '#fff', border: `6px solid ${GOLD}`, boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 90, color: GOLD, lineHeight: 1}}>≠</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', gap: 20}}><DmLabel d="a" fs={30} s={56} /><DmLabel d="i" fs={30} s={56} /></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1540, textAlign: 'center', fontWeight: 700, fontSize: 34, color: '#7E8796'}}>objectif · périmètre · <span style={{color: GR}}>méthode</span> · fréquence · résultat</div>
</CoverWipe>;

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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 2], [o(93.0), 3], [o(I2), 2], [o(192.2), 3], [o(I3), 2], [o(284.3), 0], [o(I4), 2], [o(365.0), 3]];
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

export const AuditInspectionEnvEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <STitle /><SConfuse /><SCommon /><SQuestions />
    <SP1Hero /><SObserve /><SDetect /><SFactory /><SChecklist /><SBidon /><SInspDef /><SLimit /><SIntervene />
    <SP2Hero /><SEvaluate /><SCriteria /><SBeyond /><SFactory2 /><SAudList a={164.7} b={181.0} items={AUD1} first={1} /><SAudList a={181.0} b={196.2} items={AUD2} first={5} /><SVisit /><SMix /><SCauses /><SAuditDef />
    <SP3Hero /><SD1 /><SD2 /><SD3 /><SD4 /><SD5 />
    <SP4Hero /><STwoRoles /><SComplement /><SOnlyOne />
    <SRetenons /><SComplete /><SPoll /><SThanks />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(84.2), o(89.6)], [o(207.0), o(210.9)]]} /><Glitch at={[o(207.1)]} />
    <Speed w={[[o(114.8), o(115.6), 540, 600]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-audit-inspection-env-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
