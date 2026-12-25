import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, staticFile} from 'remotion';
import {easeInOut, easeOut, prog, useT} from '../anim';
import {SoundDesign} from '../prevention2/Cine';
import {AT_PDCA_L, CAMBRIA_CSS, CoverWipe, DemingTransition, EpCorners, HazardFrame, LOGO, SERIF} from '../epModel/EpModel';
import {captions} from './captions';
import {CUES} from './cues';
import {AuditorAsk, AuditStamp, Bands, Cam, CrtOff, Fiche, Glitch, KeyCaptions, Leak, Metro, Neon, PhotoNum, Progress, Quiz, Ref, Shock, Slam, Speed, Station, Vignette} from './old';
import {
  Check, cl, Cross, DmLabel, DMS, DOM, Dm, GOLD, GR, INK, Insigne, lerp, MUTE, Node, NV, o, Obj, Persona, PhotoCard, Pill, PillAt, Pop,
  RED, Ribbon, Sc, SHADOW, Slide, sp, src, Tile, Title, useS, WideCard,
} from './kit';

/**
 * « Le système de management intégré (SMI) » (voix de 10 min 13) — capsule montée dans le modèle UNIVERSNORMES épuré
 * avec les techniques de « méthodes risques épuré » : fond blanc, Cambria / Caladea, bordure barrière, logo + panneau PDCA,
 * roues de Deming, iris de Deming à chaque partie, ligne de métro, bandeaux ISO + preuve à garder, sous-titres à mot-clé,
 * caméra, fuites de lumière, néon, mots-chocs, sur le terrain, fiche réflexe, mini-quiz.
 * Une couleur et un insigne par domaine : qualité bleu, santé-sécurité orange, environnement vert, SMI bleu marine et or.
 * Les images réelles demandées (`livraisons/smi-complet-epure-prompts.md`) remplacent les images provisoires dès leur arrivée (`HAVE`, `kit.tsx`).
 */
const I1 = 104.3, I2 = 228.3, I3 = 395.6, I4 = 506.5, I5 = 550.4, END = 613.1;
/* après la voix : sur le terrain, fiche réflexe, mini-quiz */
const X0 = 613.4, X1 = 619.9, X2 = 626.9, X3 = 635.6;
const OUTRO_AT = o(X3);
export const SMI_COMPLET_EPURE_FRAMES = Math.round((OUTRO_AT + 5.0) * 30);
const QC = DOM.q.c, SC = DOM.s.c, EC = DOM.e.c;
const IRIS: [number, string, string, string, number][] = [[o(I1), '01', 'Pourquoi intégrer ?', '', 0], [o(I2), '02', 'Comment le mettre en place ?', '', 1], [o(I3), '03', 'Comment fonctionne un SMI ?', '', 2],
  [o(I4), '04', 'La véritable valeur ajoutée', '', 3], [o(I5), '05', 'Conclusion', '', 0]];
const CHAP: [number, string, string][] = [[0, '', 'LE SMI'], [o(I1), '01', 'POURQUOI INTÉGRER ?'], [o(I2), '02', 'METTRE EN PLACE UN SMI'], [o(251.2), '02', 'ÉTAPE 1 · LA DIRECTION'],
  [o(275.5), '02', 'ÉTAPE 2 · LE CONTEXTE'], [o(299.8), '02', 'ÉTAPE 3 · LA PLANIFICATION'], [o(320.1), '02', 'ÉTAPE 4 · LES PROCESSUS'], [o(359.8), '02', "ÉTAPE 5 · L'ÉVALUATION"],
  [o(I3), '03', 'COMMENT FONCTIONNE UN SMI'], [o(I4), '04', 'LA VALEUR AJOUTÉE'], [o(I5), '05', 'CONCLUSION'], [o(X0), '', 'SUR LE TERRAIN'], [o(X1), '', 'FICHE RÉFLEXE'], [o(X2), '', 'MINI-QUIZ']];
const PART_C: [number, string][] = [[0, NV], [I1, QC], [I2, SC], [I3, EC], [I4, GOLD], [I5, NV], [X0, NV]];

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
const Steps: React.FC<{items: [string, number, string?][]; y: number; h?: number; gap?: number; c: string; fs?: number; x?: number; w?: number}> = ({items, y, h = 150, gap = 22, c, fs = 38, x = 70, w = 940}) => <>
  {items.map(([l, at, n], i) => <Slide key={i} at={at} x={x} y={y + i * (h + gap)} dx={140}><WideCard n={n} l={l} c={c} w={w} h={h} fs={fs} num={`${i + 1}`} ok={at + 0.55} /></Slide>)}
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
/** ouverture de partie : grand numéro rempli de photo, pastille, titre, cartes clés */
const PartHero: React.FC<{num: string; a: number; b: number; title: string; hl: Record<string, string>; c: string; photo: string; keys: [string, number, string, boolean?][]; children?: React.ReactNode}> = ({num, a, b, title, hl, c, photo, keys, children}) => <Sc a={a} b={b}>
  <Slide at={a + 0.1} x={0} y={262} center dx={0} dy={-40}><PhotoNum ch={num} photo={photo} size={250} c={c} seed={+num} /></Slide>
  <Slide at={a + 0.3} x={0} y={530} center dx={0} dy={30}><div style={{background: c, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 6, padding: '6px 18px', borderRadius: 10}}>PARTIE {num}</div></Slide>
  <Title at={a + 0.45} y={600} text={title} hl={hl} fs={64} c={NV} />
  {keys.map(([l, at, n, dim], i) => <Slide key={i} at={at} x={90} y={860 + i * 160} dx={120}><KeyCard l={l} n={n} c={c} w={900} dim={dim} /></Slide>)}
  {children}
</Sc>;
/** en-tête d'étape : numéro rempli de photo, « ÉTAPE n / 5 », titre */
const StepHead: React.FC<{n: number; at: number; title: string; hl: Record<string, string>; c: string; photo: string; fs?: number}> = ({n, at, title, hl, c, photo, fs = 54}) => <>
  <Pop at={at} x={60} y={262}><div style={{width: 190, height: 190, borderRadius: 30, background: '#fff', boxShadow: SHADOW, border: `6px solid ${c}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><PhotoNum ch={`${n}`} photo={photo} size={170} c={c} seed={n} /></div></Pop>
  <Slide at={at + 0.15} x={280} y={268} dx={80}><div style={{display: 'inline-block', background: c, color: '#fff', fontWeight: 700, fontSize: 24, letterSpacing: 5, padding: '5px 14px', borderRadius: 8}}>ÉTAPE {n} / 5</div></Slide>
  <Title at={at + 0.3} x={280} w={740} y={318} text={title} hl={hl} fs={fs} align="left" c={NV} />
</>;
/** tuile « norme ISO » */
const IsoCard: React.FC<{d: Dm; l: string}> = ({d, l}) => <div style={{width: 300, height: 440, borderRadius: 28, background: '#fff', boxShadow: SHADOW, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: `9px solid ${DOM[d].c}`}}>
  <div style={{width: '100%', background: DOM[d].c, color: '#fff', fontWeight: 700, fontSize: 28, letterSpacing: 8, textAlign: 'center', padding: '8px 0'}}>ISO</div>
  <div style={{fontWeight: 700, fontSize: 82, color: DOM[d].d, lineHeight: 1.15, marginTop: 6}}>{DOM[d].iso}</div>
  <Insigne d={d} s={120} />
  <div style={{fontWeight: 700, fontSize: 26, color: INK, textAlign: 'center', padding: '10px 16px 0', lineHeight: 1.1}}>{l}</div>
</div>;

/* ═════════════ ouverture ═════════════ */
const STitle: React.FC = () => <Sc a={0} b={9.2}>
  <Title at={0.3} y={268} kicker="MANAGEMENT QHSE" text="Le système de management intégré" hl={{intégré: GR}} fs={60} />
  <Pop at={2.3} x={250} y={500}><div style={{display: 'flex', alignItems: 'center', gap: 26}}><Insigne d="smi" s={170} /><div style={{fontWeight: 700, fontSize: 170, lineHeight: 1, color: NV, letterSpacing: 6}}>SMI</div></div></Pop>
  <Pop at={3.0} x={540 - 270} y={690} from={0.7}><Obj n="maison-integree" size={540} float={3} /></Pop>
  <Row y={1250} gap={16}>
    <PopI at={5.4}><Pill bg={QC} fs={32}>fonctionnement</Pill></PopI>
    <PopI at={6.7}><Pill bg={SC} fs={32}>avantages</Pill></PopI>
    <PopI at={8.0}><Pill bg={EC} fs={32}>mise en place</Pill></PopI>
  </Row>
</Sc>;
const SHello: React.FC = () => <Sc a={9.2} b={21.0}>
  <Persona n="responsable" at={9.4} x={290} y={1340} h={860} c={NV} glow={0.6} />
  <Pop at={9.4} x={500} y={300}><Pill bg={GR} fs={33} max={530}>Bonjour à toutes et à tous&nbsp;!</Pill></Pop>
  <Slide at={13.0} x={530} y={500} dx={100}><KeyCard l="Un concept important du management des organisations" n="organigramme" c={NV} w={480} fs={30} /></Slide>
  <Slide at={16.7} x={530} y={720} dx={100}><div style={{width: 480, background: '#fff', borderRadius: 26, boxShadow: SHADOW, borderTop: `9px solid ${GOLD}`, padding: '20px 24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
    <div style={{fontWeight: 700, fontSize: 32, color: INK, textAlign: 'center', lineHeight: 1.1}}>Le système de management intégré</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 14}}><Insigne d="smi" s={90} /><div style={{fontWeight: 700, fontSize: 80, color: NV}}>SMI</div></div>
  </div></Slide>
</Sc>;
const SSimple: React.FC = () => {
  const ts = useS();
  const m = prog(ts, 30.2, 30.9, easeInOut);
  return <Sc a={21.0} b={33.9}>
    <Pop at={21.1} x={540 - 190} y={330} out={24.2}><Obj n="labyrinthe" size={380} /></Pop>
    <QMark at={22.1} x={250} y={360} s={90} /><QMark at={22.3} x={780} y={420} s={70} ph={2} />
    <Title at={24.6} y={268} kicker="POURTANT" text="Un principe simple" hl={{simple: GR}} fs={64} />
    {DMS.map((d, i) => { const at = 28.3 + i * 0.2; if (ts < at || ts > 31.0) return null; const x0 = 180 + i * 270, x = lerp(x0, 440, m), y = lerp(520, 760, m); return <div key={d} style={{position: 'absolute', left: x, top: y, opacity: 1 - m, transform: `scale(${Math.min(1.06, sp(ts, at)) * (1 - 0.5 * m)})`}}><Insigne d={d} s={200} /></div>; })}
    <Pop at={30.9} x={540 - 120} y={700}><Insigne d="smi" s={240} shine={prog(ts, 31.0, 32.0)} /></Pop>
    <Slide at={30.9} x={0} y={980} center dx={0} dy={30}><div style={{fontWeight: 700, fontSize: 40, color: INK}}>un dispositif</div></Slide>
    <Row y={1060} gap={16}>
      <PopI at={30.9}><Pill bg={NV} fs={34}>unique</Pill></PopI>
      <PopI at={31.8}><Pill bg={GR} fs={34}>cohérent</Pill></PopI>
      <PopI at={32.4}><Pill bg="#fff" fg={NV} line={NV} fs={34}>structuré</Pill></PopI>
    </Row>
  </Sc>;
};
const SHouse: React.FC = () => <Sc a={33.9} b={51.6}>
  <Title at={34.2} y={268} kicker="POUR MIEUX COMPRENDRE" text="Une maison, plusieurs pièces" hl={{pièces: GR}} fs={60} />
  <Pop at={35.9} x={540 - 320} y={420} from={0.7}><Obj n="maison-integree" size={640} float={2} /></Pop>
  <Row y={1080} gap={14}>
    <PopI at={40.1}><DmLabel d="q" short fs={28} s={50} /></PopI>
    <PopI at={41.7}><DmLabel d="s" short fs={28} s={50} /></PopI>
    <PopI at={44.4}><DmLabel d="e" short fs={28} s={50} /></PopI>
  </Row>
  <Row y={1200} gap={14}>
    <PopI at={48.8}><Pill bg="#fff" fg={NV} line={NV} fs={30}>ses exigences</Pill></PopI>
    <PopI at={49.8}><Pill bg="#fff" fg={NV} line={NV} fs={30}>ses objectifs</Pill></PopI>
    <PopI at={50.6}><Pill bg="#fff" fg={NV} line={NV} fs={30}>ses activités</Pill></PopI>
  </Row>
</Sc>;
const SSilos: React.FC = () => <Sc a={51.6} b={59.6}>
  <Title at={53.4} y={268} text="Des pièces indépendantes" hl={{indépendantes: RED}} fs={60} />
  <Pop at={52.0} x={540 - 360} y={300} from={0.7}><Obj n="pieces-separees" size={720} /></Pop>
  {([['Ses propres méthodes', 'procedures', 56.1], ['Ses propres documents', 'classeurs', 57.0], ['Ses propres responsables', 'equipe3', 58.1]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={60 + i * 330} y={980}><Tile n={n} l={l} w={300} h={300} fs={28} c={[QC, SC, EC][i]} /></Pop>)}
</Sc>;
const SCloison: React.FC = () => <Sc a={59.6} b={66.7}>
  <Title at={59.8} y={268} text="Une organisation cloisonnée" hl={{cloisonnée: RED}} fs={60} />
  {([['Des doublons', 'documents-doublons', 62.6], ['Des incohérences', 'panneaux-contradictoires', 63.5], ['Des difficultés de coordination', 'engrenages-bloques', 64.5]] as [string, string, number][]).map(([l, n, at], i) => <React.Fragment key={l}>
    <Pop at={at} x={60 + i * 330} y={470}><Tile n={n} l={l} w={300} h={400} fs={30} c={RED} /></Pop>
    <Cross at={at + 0.4} x={60 + i * 330 + 270} y={500} r={36} />
  </React.Fragment>)}
  <Pop at={61.4} x={540 - 150} y={960}><Obj n="pieces-separees" size={300} gray={0.3} /></Pop>
</Sc>;
const SCommon: React.FC = () => <Sc a={66.7} b={79.9}>
  <PillAt at={67.0} y={268} bg={GR} fs={36}>En revanche…</PillAt>
  <Pop at={69.1} x={540 - 240} y={360} from={0.7}><Obj n="engrenages-imbriques" size={480} float={3} /></Pop>
  <Slide at={70.3} x={70} y={870}><WideCard n="engrenage" l="Des processus communs" c={GR} h={130} /></Slide>
  <Slide at={71.4} x={70} y={1020}><WideCard n="cible" l="Des objectifs cohérents" c={GR} h={130} /></Slide>
  <PillAt at={74.0} y={1175} bg={NV} fs={34}>une gestion beaucoup plus structurée</PillAt>
  <Pop at={77.6} x={540 - 230} y={1265}><div style={{display: 'flex', alignItems: 'center', gap: 14, background: '#fff', borderRadius: 40, padding: '6px 24px 6px 8px', boxShadow: SHADOW, border: `3px solid ${GOLD}`}}><Insigne d="smi" s={70} /><span style={{fontWeight: 700, fontSize: 34, color: NV}}>le principe du SMI</span></div></Pop>
</Sc>;
const SDef: React.FC = () => <Sc a={79.9} b={92.8}>
  <Title at={80.3} y={268} kicker="LE PRINCIPE" text="Regrouper plusieurs systèmes" hl={{Regrouper: GR}} fs={60} />
  <Row y={440} gap={12}>
    <PopI at={84.0}><DmLabel d="q" short fs={28} s={50} /></PopI>
    <PopI at={84.8}><DmLabel d="e" short fs={28} s={50} /></PopI>
    <PopI at={85.9}><DmLabel d="s" short fs={28} s={50} /></PopI>
  </Row>
  <Pop at={88.0} x={540 - 250} y={540} from={0.6}><Obj n="temple-trois-piliers" size={500} float={2} /></Pop>
  <PillAt at={88.0} y={1070} bg={NV} fs={36}>une architecture commune</PillAt>
  <PillAt at={89.6} y={1165} bg="#fff" fg={NV} line={NV} fs={32}>pour coordonner exigences et activités</PillAt>
</Sc>;
const SQuestions: React.FC = () => <Sc a={92.8} b={I1 - 0.75}>
  <Title at={93.1} y={268} kicker="AU PROGRAMME" text="Trois questions" hl={{questions: GR}} fs={64} />
  {([['Pourquoi mettre en place un SMI ?', 'loupe', 93.2, QC], ['Quels sont ses avantages ?', 'trophee', 97.0, SC], ['Comment procéder à son intégration ?', 'parcours', 98.5, EC]] as [string, string, number, string][]).map(([l, n, at, c], i) => <Slide key={l} at={at} x={70} y={470 + i * 190}><WideCard n={n} l={l} c={c} h={160} num={`${i + 1}`} /></Slide>)}
  <QMark at={99.0} x={880} y={1080} s={100} /><QMark at={101.8} x={140} y={1100} s={80} ph={3} />
</Sc>;

/* ═════════════ 01 — pourquoi intégrer ? ═════════════ */
const SP1Hero: React.FC = () => <PartHero num="01" a={I1 + 1.15} b={113.9} title="Pourquoi intégrer les systèmes ?" hl={{Pourquoi: QC}} c={QC} photo="photo-panne-production" keys={[["Comprendre l'intérêt d'un SMI", 108.6, 'loupe'], ['La réalité du fonctionnement des entreprises', 111.1, 'usine']]} />;
const SLinked: React.FC = () => <Sc a={113.9} b={125.4}>
  {([['La qualité des produits et services', 'medaille', 114.4, 'q'], ['La sécurité des travailleurs', 'casque', 116.4, 's'], ['La maîtrise des impacts environnementaux', 'feuille', 117.8, 'e']] as [string, string, number, Dm][]).map(([l, n, at, d], i) => <Pop key={l} at={at} x={60 + i * 330} y={290}><Tile n={n} l={l} w={300} h={340} fs={27} c={DOM[d].c} /></Pop>)}
  <PillAt at={120.2} y={680} bg="#fff" fg={NV} line={NV} fs={32}>pas totalement indépendantes</PillAt>
  {[210, 540, 870].map((x, i) => <Line key={x} at={124.3 + i * 0.1} x1={x} y1={640} x2={540} y2={930} c={[QC, SC, EC][i]} w={8} />)}
  <Pop at={124.8} x={540 - 90} y={850}><div style={{width: 180, height: 180, borderRadius: 90, background: '#fff', boxShadow: SHADOW, border: `6px solid ${GOLD}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Insigne d="smi" s={130} /></div></Pop>
  <PillAt at={124.8} y={1080} bg={GR} fs={38}>étroitement liées</PillAt>
</Sc>;
const SFailure: React.FC = () => <Sc a={125.4} b={137.0}>
  <Ribbon at={125.7} y={262}>EXEMPLE</Ribbon>
  <PhotoCard n="photo-panne-production" at={126.7} x={140} y={370} w={800} h={430} c={RED}>
    <Pop at={126.9} x={24} y={24}><div style={{background: RED, color: '#fff', fontWeight: 700, fontSize: 28, letterSpacing: 3, padding: '6px 16px', borderRadius: 10}}>DÉFAILLANCE</div></Pop>
  </PhotoCard>
  {([['Des défauts de qualité', 'pieces-defectueuses', 130.6, 'q'], ['Une exposition aux risques professionnels', 'photo-travailleur-expose', 132.1, 's'], ['Plus de déchets industriels', 'dechets-industriels', 134.8, 'e']] as [string, string, number, Dm][]).map(([l, n, at, d], i) => <React.Fragment key={l}>
    <Arrow at={at - 0.2} x1={540} y1={810} x2={210 + i * 330} y2={890} c={DOM[d].c} w={7} />
    <Pop at={at} x={60 + i * 330} y={900}><Tile n={n} l={l} w={300} h={330} fs={26} c={DOM[d].c} /></Pop>
  </React.Fragment>)}
</Sc>;
const SDomino: React.FC = () => <Sc a={137.0} b={149.4}>
  <Pop at={137.4} x={540 - 310} y={190} from={0.7}><Obj n="dominos" size={620} /></Pop>
  <PillAt at={137.7} y={760} bg={RED} fs={36}>un seul dysfonctionnement</PillAt>
  {DMS.map((d, i) => <Arrow key={d} at={140.0 + i * 0.1} x1={540} y1={840} x2={200 + i * 340} y2={930} c={DOM[d].c} w={6} />)}
  <Row y={940} gap={12}>{DMS.map((d, i) => <PopI key={d} at={140.3 + i * 0.25}><DmLabel d={d} short fs={26} s={46} /></PopI>)}</Row>
  <Pop at={143.2} x={90} y={1110}><Obj n="pieces-separees" size={220} gray={0.4} /></Pop>
  <Slide at={145.4} x={340} y={1170} dx={80}><Pill bg="#fff" fg={RED} line={RED} fs={32} max={620}>traiter ses enjeux en les isolant</Pill></Slide>
  <Cross at={147.5} x={960} y={1170} r={40} />
</Sc>;
const SGlobal: React.FC = () => {
  const ts = useS();
  const j = prog(ts, 157.0, 157.8, easeInOut);
  return <Sc a={149.4} b={162.3}>
    <Title at={149.6} y={268} text="Une approche globale" hl={{globale: GR}} fs={64} />
    <Pop at={151.4} x={540 - 100} y={390}><div style={{position: 'relative', width: 200, height: 200}}>
      {[0, 1, 2].map((i) => { const q = ((ts - 151.4) / 1.2 + i / 3) % 1; return <div key={i} style={{position: 'absolute', left: 100 - 100 * (0.8 + q), top: 100 - 100 * (0.8 + q), width: 200 * (0.8 + q), height: 200 * (0.8 + q), borderRadius: '50%', border: `4px solid ${GR}`, opacity: 0.6 * (1 - q)}} />; })}
      <Obj n="globe" size={200} float={3} />
    </div></Pop>
    {ts >= 154.4 && DMS.map((d, i) => { const x = lerp(170 + i * 290, 300 + i * 160, j); return <div key={d} style={{position: 'absolute', left: x, top: 650, opacity: prog(ts, 154.4 + i * 0.1, 154.7 + i * 0.1), transform: `scale(${Math.min(1.06, sp(ts, 154.4 + i * 0.1))})`}}><Insigne d={d} s={160} /></div>; })}
    <Slide at={155.0} x={0} y={830} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 32, color: ts < 157.0 ? RED : GR}}>{ts < 157.0 ? 'trois systèmes complètement séparés' : 'des systèmes qui travaillent ensemble'}</div></Slide>
    <Slide at={157.2} x={70} y={900}><WideCard n="puzzle" l="Harmoniser certaines activités" c={GR} h={125} ok={157.9} /></Slide>
    <Slide at={159.2} x={70} y={1040}><WideCard n="argent" l="Mutualiser les ressources" c={GR} h={125} ok={159.9} /></Slide>
    <Slide at={160.6} x={70} y={1180}><WideCard n="cible" l="Coordonner ses objectifs" c={GR} h={125} ok={161.3} /></Slide>
  </Sc>;
};
const SBenefits1: React.FC = () => <Sc a={162.3} b={170.9}>
  <Title at={162.5} y={268} text="Cela permet notamment de…" hl={{notamment: GR}} fs={56} />
  <Steps y={420} h={160} w={720} c={QC} fs={34} items={[['Réduire les répétitions documentaires', 163.6, 'documents-doublons'], ['Éviter les contradictions entre procédures', 165.7, 'procedures'], ['Faciliter le suivi des performances', 168.5, 'tableau-bord']]} />
  <Persona n="charge" at={163.0} x={890} y={1430} h={640} c={SC} />
</Sc>;
const SSkills: React.FC = () => {
  const ts = useS();
  return <Sc a={170.9} b={187.4}>
    <Ribbon at={171.1} y={262}>EXEMPLE</Ribbon>
    {([['Compétences qualité', 177.0, 'q'], ['Compétences sécurité', 177.9, 's'], ['Compétences environnement', 178.6, 'e']] as [string, number, Dm][]).map(([l, at, d], i) => <React.Fragment key={l}>
      <Pop at={Math.min(at, 174.5 + i * 0.25)} x={60 + i * 330} y={400} out={180.2}><Tile n="diplome" l={l} w={300} h={300} fs={27} c={DOM[d].c} /></Pop>
    </React.Fragment>)}
    {ts < 180.3 && <Slide at={173.7} x={0} y={730} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 34, color: RED}}>trois dispositifs séparés…</div></Slide>}
    <PhotoCard n="photo-formation" at={180.8} x={90} y={380} w={900} h={520} c={GR} />
    <PillAt at={181.8} y={940} bg={GR} fs={36}>une approche commune des compétences</PillAt>
    <Row y={1050} gap={30}>{DMS.map((d, i) => <PopI key={d} at={184.5 + i * 0.15}><Insigne d={d} s={110} /></PopI>)}</Row>
    <PillAt at={185.1} y={1190} bg="#fff" fg={NV} line={NV} fs={32}>les exigences spécifiques de chaque domaine</PillAt>
  </Sc>;
};
const SStake: React.FC = () => <Sc a={187.4} b={200.4}>
  <Title at={188.1} y={268} kicker="UN AUTRE AVANTAGE" text="Les parties intéressées" hl={{intéressées: GR}} fs={60} />
  <Pop at={191.5} x={80} y={440}><Obj n="population" size={250} /></Pop>
  <Slide at={189.8} x={360} y={470} dx={80}><Pill bg={NV} fs={32} max={620}>leurs obligations et leurs attentes</Pill></Slide>
  <Pop at={199.0} x={820} y={560}><Obj n="courbe-hausse" size={170} /></Pop>
  <Slide at={199.0} x={360} y={580} dx={60}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: MUTE}}>de plus en plus nombreuses</div></Slide>
  {([['Réglementaires', 'code-travail', 195.2], ['Normatives', 'certificat', 196.3], ['Contractuelles', 'signature', 197.3], ['Sociétales', 'globe', 198.2]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={80 + (i % 2) * 480} y={740 + Math.floor(i / 2) * 300}><Tile n={n} l={l} w={440} h={270} fs={34} c={[NV, QC, GOLD, EC][i]} /></Pop>)}
</Sc>;
const SCondition: React.FC = () => <Sc a={200.4} b={210.1}>
  <Title at={200.6} y={268} text="Le SMI facilite leur prise en compte" hl={{facilite: GR}} fs={54} />
  <Pop at={200.8} x={540 - 110} y={440}><Insigne d="smi" s={220} /></Pop>
  <PillAt at={203.0} y={690} bg={NV} fs={34}>dans une démarche cohérente</PillAt>
  <PillAt at={204.6} y={800} bg={GOLD} fs={34}>à condition que…</PillAt>
  <Slide at={207.8} x={690} y={900} dx={40}><div style={{width: 150, textAlign: 'center', fontWeight: 700, fontSize: 22, color: GR}}>identifiées</div></Slide>
  <Slide at={208.6} x={840} y={900} dx={40}><div style={{width: 150, textAlign: 'center', fontWeight: 700, fontSize: 22, color: GR}}>maîtrisées</div></Slide>
  {DMS.map((d, i) => <React.Fragment key={d}>
    <Slide at={205.9 + i * 0.2} x={90} y={950 + i * 130} dx={100}><DmLabel d={d} short fs={30} s={60} /></Slide>
    <Check at={207.8 + i * 0.1} x={765} y={990 + i * 130} r={34} />
    <Check at={208.6 + i * 0.1} x={915} y={990 + i * 130} r={34} />
  </React.Fragment>)}
</Sc>;
const SNotBinder: React.FC = () => { const ts = useS(); return <Sc a={210.1} b={I2 - 0.75}>
  <Title at={210.4} y={268} kicker="EN DÉFINITIVE" text="Pas un simple classeur" hl={{classeur: RED}} fs={60} />
  <Pop at={214.6} x={540 - 200} y={430} out={217.6}><Obj n="classeur-fourre-tout" size={400} /></Pop>
  {ts < 217.8 && <div style={{position: 'absolute', inset: 0, opacity: 1 - prog(ts, 217.5, 217.8)}}><Cross at={216.4} x={760} y={480} r={60} /></div>}
  {([['Les processus', 'engrenage', 220.2], ['Les responsabilités', 'organigramme', 221.4], ['Les objectifs', 'cible', 222.8], ['Le pilotage', 'gouvernail', 224.2]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={80 + (i % 2) * 480} y={430 + Math.floor(i / 2) * 300}><Tile n={n} l={l} w={440} h={270} fs={34} c={GR} /></Pop>)}
  <PillAt at={224.9} y={1050} bg={GR} fs={36}>qui fonctionnent de manière coordonnée</PillAt>
</Sc>; };

/* ═════════════ 02 — comment mettre en place un SMI ? ═════════════ */
const SP2Hero: React.FC = () => <PartHero num="02" a={I2 + 1.15} b={237.9} title="Comment mettre en place un SMI ?" hl={{Comment: SC}} c={SC} photo="scene-services" keys={[['Pas de manière identique dans toutes les entreprises', 234.7, 'compas']]}>
  <Pop at={236.4} x={200} y={1060}><Obj n="petite-entreprise" size={240} /></Pop>
  <Pop at={236.6} x={640} y={1030}><Obj n="grande-entreprise" size={280} /></Pop>
</PartHero>;
const SDepends: React.FC = () => {
  const ts = useS();
  return <Sc a={237.9} b={250.9}>
    <Title at={238.2} y={268} text="Elle dépend de…" hl={{dépend: SC}} fs={62} />
    {([['La taille', 'grande-entreprise', 239.2], ['Les activités', 'usine', 240.9], ['Les risques', 'danger', 242.1], ['Les enjeux stratégiques', 'boussole', 243.1], ['Les référentiels', 'normes-iso', 244.3]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={i < 3 ? 60 + i * 330 : 225 + (i - 3) * 330} y={i < 3 ? 390 : 680}><Tile n={n} l={l} w={300} h={260} fs={28} c={SC} /></Pop>)}
    {[0, 1, 2, 3, 4].map((i) => { const at = 247.6 + i * 0.45; const k = Math.min(1.08, sp(ts, at)); return ts < at ? null : <React.Fragment key={i}>
      {i > 0 && <div style={{position: 'absolute', left: 140 + (i - 1) * 200 + 60, top: 1056, width: 80 * prog(ts, at - 0.2, at), height: 8, borderRadius: 4, background: '#D6DDE8'}} />}
      <div style={{position: 'absolute', left: 140 + i * 200 - 60, top: 1000, width: 120, height: 120, borderRadius: 60, background: `radial-gradient(circle at 35% 30%, #fff, ${[NV, QC, GOLD, SC, RED][i]})`, border: `5px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 56, color: '#fff', transform: `scale(${k})`, textShadow: '0 2px 4px rgba(0,0,0,0.3)'}}>{i + 1}</div>
    </React.Fragment>; })}
    <PillAt at={248.1} y={1170} bg={NV} fs={34}>plusieurs étapes essentielles</PillAt>
  </Sc>;
};
const SE1: React.FC = () => <Sc a={250.9} b={264.9}>
  <StepHead n={1} at={251.2} title="L'engagement de la direction" hl={{direction: NV}} c={NV} photo="scene-direction" />
  <Persona n="directeur" at={251.4} x={250} y={1420} h={860} c={NV} glow={0.5} />
  <Slide at={254.9} x={480} y={540} dx={100}><KeyCard l="Définir les orientations stratégiques" n="boussole" c={NV} w={540} fs={30} /></Slide>
  <Slide at={257.3} x={480} y={690} dx={100}><KeyCard l="Préciser les résultats attendus" n="cible" c={NV} w={540} fs={30} /></Slide>
  <Slide at={259.3} x={480} y={840} dx={100}><KeyCard l="Mettre à disposition les ressources" n="mallette" c={NV} w={540} fs={30} /></Slide>
  {([['Humaines', 'equipe', 261.1], ['Matérielles', 'caisse-outils', 261.6], ['Financières', 'argent', 262.5], ['Organisationnelles', 'organigramme', 263.3]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={480 + (i % 2) * 280} y={1000 + Math.floor(i / 2) * 210}><Tile n={n} l={l} w={260} h={195} fs={24} c={GOLD} /></Pop>)}
</Sc>;
const SE1b: React.FC = () => <Sc a={264.9} b={275.2}>
  <PhotoCard n="scene-direction" at={265.3} x={90} y={290} w={900} h={460} c={NV} />
  <PhotoCard n="scene-services" at={269.3} x={90} y={790} w={900} h={380} c={GR} />
  <PillAt at={269.7} y={1200} bg={GR} fs={34}>l'ensemble de l'organisation</PillAt>
  <PillAt at={271.4} y={1290} bg="#fff" fg={RED} line={RED} fs={32}>pas uniquement le service QHSE</PillAt>
</Sc>;
const SE2: React.FC = () => <Sc a={275.2} b={286.7}>
  <StepHead n={2} at={275.5} title="L'analyse du contexte" hl={{contexte: QC}} c={QC} photo="photo-analyse-contexte" />
  <PhotoCard n="photo-analyse-contexte" at={276.6} x={90} y={510} w={900} h={430} c={QC} />
  <Row y={990} gap={22}>
    <PopI at={281.1}><KeyCard l="Enjeux internes" n="usine" c={QC} w={430} fs={32} /></PopI>
    <PopI at={281.8}><KeyCard l="Enjeux externes" n="globe" c={QC} w={430} fs={32} /></PopI>
  </Row>
  <PillAt at={283.7} y={1170} bg={NV} fs={32}>qui influencent l'atteinte des objectifs</PillAt>
</Sc>;
const SE2b: React.FC = () => <Sc a={286.7} b={299.6}>
  <Steps y={290} h={150} c={QC} fs={34} items={[['Identifier les parties intéressées pertinentes', 288.4, 'population'], ['Comprendre leurs besoins et attentes', 290.3, 'bulle-commentaire'], ['Déterminer les exigences applicables', 292.8, 'code-travail']]} />
  <Pop at={295.1} x={150} y={850}><Obj n="cible" size={240} float={3} /></Pop>
  <Slide at={296.1} x={430} y={920} dx={80}><Pill bg={QC} fs={36} max={560}>les priorités du SMI</Pill></Slide>
</Sc>;
const SE3: React.FC = () => <Sc a={299.6} b={310.6}>
  <StepHead n={3} at={299.8} title="La planification" hl={{planification: GOLD}} c={GOLD} photo="photo-planification" />
  <Pop at={304.0} x={70} y={510}><Obj n="balance-risques-opportunites" size={360} /></Pop>
  <Slide at={304.1} x={470} y={560} dx={80}><Pill bg={RED} fs={36}>les risques</Pill></Slide>
  <Slide at={304.7} x={470} y={660} dx={80}><Pill bg={GR} fs={36}>les opportunités</Pill></Slide>
  <Slide at={307.0} x={70} y={920}><WideCard n="cible" l="Déterminer ses objectifs" c={GOLD} h={140} ok={307.6} /></Slide>
  <Slide at={308.5} x={70} y={1080}><WideCard n="clipboard" l="Élaborer des plans d'action adaptés" c={GOLD} h={140} ok={309.2} /></Slide>
</Sc>;
const SE3b: React.FC = () => <Sc a={310.6} b={319.9}>
  <Title at={310.8} y={268} text="Chaque action associée à…" hl={{action: GOLD}} fs={56} />
  {([[230, 480, 312.3], [850, 480, 314.7], [230, 1110, 316.4], [850, 1110, 317.2]] as [number, number, number][]).map(([x, y, at], i) => <Line key={i} at={at - 0.2} x1={540} y1={820} x2={x} y2={y + 90} c={GOLD} w={6} dash />)}
  <Pop at={311.1} x={540 - 170} y={760}><div style={{width: 340, height: 120, borderRadius: 30, background: NV, color: '#fff', fontWeight: 700, fontSize: 48, letterSpacing: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 14px 30px ${NV}55`}}>ACTION</div></Pop>
  {([['Des responsabilités', 'organigramme', 230, 480, 312.3], ['Des ressources', 'argent', 850, 480, 314.7], ['Des délais', 'calendrier', 230, 1110, 316.4], ['Des indicateurs', 'jauge', 850, 1110, 317.2]] as [string, string, number, number, number][]).map(([l, n, x, y, at]) => <Pop key={l} at={at} x={x - 130} y={y - 100}><Node n={n} r={100} c={GOLD} l={l} fs={30} /></Pop>)}
</Sc>;
const SE4: React.FC = () => <Sc a={319.9} b={334.5}>
  <StepHead n={4} at={320.1} title="L'intégration des processus" hl={{processus: SC}} c={SC} photo="photo-formation" />
  <Slide at={323.4} x={280} y={470} dx={60}><Pill bg="#fff" fg={NV} line={NV} fs={30}>et la mise en œuvre opérationnelle</Pill></Slide>
  <Pop at={322.5} x={540 - 230} y={570} from={0.7}><Obj n="engrenages-imbriques" size={460} float={3} /></Pop>
  <PillAt at={328.9} y={1070} bg={GR} fs={34}>identifier les processus à harmoniser</PillAt>
  <PillAt at={331.2} y={1160} bg={NV} fs={34}>des méthodes de travail communes</PillAt>
  <PillAt at={332.9} y={1250} bg="#fff" fg={NV} line={NV} fs={30}>lorsque c'est pertinent</PillAt>
</Sc>;
const SE4b: React.FC = () => {
  const ts = useS();
  const L: [string, string, number][] = [['Gestion documentaire', 'classeurs', 335.7], ['Compétences', 'diplome', 337.1], ['Communication', 'megaphone', 338.1], ['Audits internes', 'clipboard', 339.2], ['Non-conformités', 'tampon-nc', 340.5], ['Actions correctives', 'cle', 342.3], ['Revues de direction', 'photo-revue-direction', 343.4]];
  return <Sc a={334.5} b={344.6}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 268, textAlign: 'center', fontWeight: 700, fontSize: 28, letterSpacing: 5, color: SC, opacity: prog(ts, 334.7, 335.1)}}>CE QUI PEUT ÊTRE HARMONISÉ</div>
    {L.map(([l, n, at], i) => <Pop key={l} at={at} x={i < 6 ? 60 + (i % 3) * 330 : 390} y={330 + Math.floor(i / 3) * 290}><Tile n={n} l={l} w={300} h={270} fs={27} c={SC} ok={at + 0.5} /></Pop>)}
  </Sc>;
};
const SE4c: React.FC = () => <Sc a={344.6} b={359.6}>
  <Title at={344.8} y={268} text="Des exigences spécifiques" hl={{spécifiques: SC}} fs={60} />
  {DMS.map((d, i) => <React.Fragment key={d}>
    <Slide at={[346.5, 347.2, 348.3][i]} x={90} y={420 + i * 110} dx={100}><DmLabel d={d} fs={30} s={56} /></Slide>
    <Check at={351.6 + i * 0.12} x={950} y={460 + i * 110} r={34} />
  </React.Fragment>)}
  <PhotoCard n="scene-causerie" at={353.7} x={90} y={780} w={900} h={420} c={GR}>
    <Pop at={354.1} x={24} y={24}><div style={{background: GR, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>FORMER ET SENSIBILISER</div></Pop>
  </PhotoCard>
  <PillAt at={356.2} y={1240} bg={NV} fs={32}>chaque travailleur comprend son rôle</PillAt>
</Sc>;
const SE5: React.FC = () => <Sc a={359.6} b={377.1}>
  <StepHead n={5} at={359.8} title="L'évaluation et l'amélioration continue" hl={{amélioration: RED}} c={RED} photo="photo-revue-direction" fs={48} />
  <PillAt at={365.8} y={500} bg={RED} fs={32}>un système régulièrement évalué</PillAt>
  <Steps y={610} h={140} gap={16} c={RED} fs={33} items={[['Suivre les indicateurs de performance', 368.9, 'tableau-bord'], ['Réaliser des audits internes', 371.0, 'clipboard'], ['Analyser les non-conformités', 372.8, 'tampon-nc'], ["Vérifier l'efficacité des actions correctives", 374.6, 'cle']]} />
</Sc>;
const SE5b: React.FC = () => <Sc a={377.1} b={386.2}>
  <PhotoCard n="photo-revue-direction" at={377.4} x={90} y={290} w={900} h={460} c={NV}>
    <Pop at={377.6} x={24} y={24}><div style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>REVUE DE DIRECTION</div></Pop>
  </PhotoCard>
  <Row y={800} gap={14}>
    <PopI at={379.8}><CheckPill l="pertinence" /></PopI>
    <PopI at={380.6}><CheckPill l="adéquation" /></PopI>
    <PopI at={381.5}><CheckPill l="efficacité" /></PopI>
  </Row>
  <Slide at={383.6} x={70} y={930}><WideCard n="gouvernail" l="Prendre les décisions pour l'améliorer" c={NV} h={150} /></Slide>
</Sc>;
const PDCA_W: [string, string, number][] = [['Planifier', '#1F5BD8', 390.9], ['Déployer', '#14A35A', 391.7], ['Vérifier', '#F28C28', 392.6], ['Agir', '#D7263D', 393.6]];
const SPdca: React.FC = () => {
  const ts = useS();
  const cx = 540, cy = 820, R = 330;
  const rot = (ts - 386.2) * 12;
  return <Sc a={386.2} b={I3 - 0.75}>
    <Title at={386.4} y={268} kicker="LE MOTEUR" text="Le cycle PDCA" hl={{PDCA: GR}} fs={64} />
    {ts > 388.0 && <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={cx} cy={cy} r={R + 34} fill="none" stroke="#D6DDE8" strokeWidth={6} strokeDasharray="18 16" transform={`rotate(${rot} ${cx} ${cy})`} opacity={prog(ts, 388.0, 388.5)} />
      {PDCA_W.map(([l, c, at], i) => { const a0 = -90 + i * 90, a1 = a0 + 90; const p = (a: number, r: number) => [cx + Math.cos(a * Math.PI / 180) * r, cy + Math.sin(a * Math.PI / 180) * r]; const [x0, y0] = p(a0, R), [x1, y1] = p(a1, R); const on = prog(ts, at, at + 0.3); const k = Math.min(1, sp(ts, 388.1 + i * 0.12)); const [mx, my] = p(a0 + 45, R * 0.58);
        return <g key={l} opacity={k}>
          <path d={`M ${cx} ${cy} L ${x0} ${y0} A ${R} ${R} 0 0 1 ${x1} ${y1} Z`} fill={on > 0 ? c : '#ECEFF4'} stroke="#fff" strokeWidth={10} opacity={on > 0 ? 0.4 + 0.6 * on : 1} />
          <text x={mx} y={my - 10} textAnchor="middle" fontSize={62} fontWeight={700} fill={on > 0 ? '#fff' : '#9AA3B2'}>{'PDCA'[i]}</text>
          <text x={mx} y={my + 40} textAnchor="middle" fontSize={34} fontWeight={700} fill={on > 0 ? '#fff' : '#9AA3B2'}>{l}</text>
        </g>; })}
      <circle cx={cx} cy={cy} r={92} fill="#fff" stroke={GOLD} strokeWidth={8} />
    </svg>}
    {ts > 388.4 && <div style={{position: 'absolute', left: cx - 60, top: cy - 60}}><Insigne d="smi" s={120} /></div>}
  </Sc>;
};

/* ═════════════ 03 — comment fonctionne concrètement un SMI ? ═════════════ */
const SP3Hero: React.FC = () => <PartHero num="03" a={I3 + 1.15} b={406.0} title="Comment fonctionne concrètement un SMI ?" hl={{concrètement: EC}} c={EC} photo="photo-tableau-bord-voiture" keys={[['Des référentiels internationaux', 402.9, 'globe']]} />;
const SIso: React.FC = () => <Sc a={406.0} b={424.3}>
  <Title at={406.2} y={268} kicker="LES PLUS CONNUS" text="Trois normes ISO" hl={{ISO: NV}} fs={62} />
  <Pop at={406.9} x={540 - 140} y={400}><Obj n="normes-iso" size={280} float={2} /></Pop>
  {([['q', 'Management de la qualité', 408.7], ['e', 'Management environnemental', 413.0], ['s', 'Santé et sécurité au travail', 417.9]] as [Dm, string, number][]).map(([d, l, at], i) => <Pop key={d} at={at} x={60 + i * 330} y={720}><IsoCard d={d} l={l} /></Pop>)}
</Sc>;
const SIsoDef: React.FC = () => <Sc a={424.3} b={434.8}>
  <Pop at={424.9} x={540 - 230} y={280}><div style={{fontWeight: 700, fontSize: 170, color: NV, letterSpacing: 10, lineHeight: 1}}>ISO ?</div></Pop>
  <Slide at={427.2} x={90} y={520} dx={120}><div style={{width: 900, background: '#fff', borderRadius: 30, boxShadow: SHADOW, borderLeft: `10px solid ${NV}`, padding: '22px 26px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 22}}>
    <Obj n="globe" size={150} />
    <div style={{fontWeight: 700, fontSize: 44, color: INK, lineHeight: 1.1}}>L'Organisation internationale de normalisation</div>
  </div></Slide>
  <PillAt at={431.4} y={790} bg={GOLD} fs={36}>indépendante</PillAt>
  <Slide at={432.3} x={90} y={900} dx={100}><WideCard n="normes-iso" l="Elle élabore et publie des normes internationales" c={NV} h={160} /></Slide>
</Sc>;
const SIsoUse: React.FC = () => <Sc a={434.8} b={443.6}>
  <Title at={435.0} y={268} text="Ces normes proposent" hl={{proposent: GR}} fs={60} />
  <Row y={430} gap={22}>
    <PopI at={436.1}><KeyCard l="Des exigences" n="clipboard" c={NV} w={430} /></PopI>
    <PopI at={436.9}><KeyCard l="Des lignes directrices" n="parcours" c={NV} w={430} /></PopI>
  </Row>
  <Slide at={439.4} x={70} y={640}><WideCard n="organigramme" l="Structurer leurs pratiques" c={GR} h={150} ok={440.0} /></Slide>
  <Slide at={440.6} x={70} y={810}><WideCard n="courbe-hausse" l="Améliorer leurs performances" c={GR} h={150} ok={441.3} /></Slide>
</Sc>;
const HLS: [string, string][] = [['4', "Contexte de l'organisme"], ['5', 'Leadership'], ['6', 'Planification'], ['7', 'Support'], ['8', 'Réalisation des activités opérationnelles'], ['9', 'Évaluation des performances'], ['10', 'Amélioration']];
const SHls: React.FC = () => {
  const ts = useS();
  const COL = [['q', 615], ['e', 755], ['s', 895]] as [Dm, number][];
  return <Sc a={443.6} b={450.9}>
    <Title at={443.8} y={268} text="Des structures communes" hl={{communes: GR}} fs={60} />
    {COL.map(([d, x], i) => <Pop key={d} at={444.7 + i * 0.15} x={x - 62} y={420}><div style={{width: 124, background: DOM[d].c, color: '#fff', borderRadius: 14, textAlign: 'center', padding: '6px 0', fontWeight: 700, lineHeight: 1}}><div style={{fontSize: 18, letterSpacing: 3}}>ISO</div><div style={{fontSize: 30}}>{DOM[d].iso}</div></div></Pop>)}
    {HLS.map(([n, l], r) => { const at = 446.6 + r * 0.18; const k = prog(ts, at, at + 0.3, easeOut); const hi = (r === 1 || r === 3 || r === 5) ? prog(ts, 448.3 + (r - 1) * 0.25, 448.6 + (r - 1) * 0.25) : 0; const y = 520 + r * 112;
      return <div key={n} style={{position: 'absolute', left: 60, top: y, width: 960, height: 96, opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: hi > 0 ? `rgba(212,160,23,${0.18 * hi})` : '#fff', boxShadow: SHADOW, border: `3px solid ${hi > 0 ? GOLD : '#E3E8F0'}`}} />
        <div style={{position: 'absolute', left: 16, top: 18, width: 60, height: 60, borderRadius: 30, background: NV, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
        <div style={{position: 'absolute', left: 92, top: 0, width: 400, height: 96, display: 'flex', alignItems: 'center', fontWeight: 700, fontSize: l.length > 30 ? 23 : 28, color: INK, lineHeight: 1.05}}>{l}</div>
        {COL.map(([d, x]) => <div key={d} style={{position: 'absolute', left: x - 60 - 26, top: 26, width: 44, height: 44, borderRadius: 22, background: DOM[d].c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 26}}>✓</div>)}
      </div>; })}
    <Slide at={448.1} x={0} y={1310} center dx={0} dy={20}><div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 30, color: '#8A6508'}}>des exigences qui peuvent être intégrées</div></Slide>
  </Sc>;
};
const SExamples: React.FC = () => <Sc a={450.9} b={465.7}>
  <Title at={451.1} y={268} kicker="PAR EXEMPLE" text="Ce qui peut être commun" hl={{commun: GR}} fs={60} />
  {([['Une politique de management intégrée', 'signature', 453.3], ['Un processus commun de gestion documentaire', 'classeurs', 455.3], ["Un programme coordonné d'audits internes", 'calendrier', 457.6], ['Une revue de direction intégrée', 'photo-revue-direction', 459.9]] as [string, string, number][]).map(([l, n, at], i) => <Slide key={l} at={at} x={70} y={430 + i * 175}><WideCard n={n} l={l} c={NV} h={155} fs={34} ok={at + 0.6} /></Slide>)}
  <Row y={1150} gap={16}>
    <PopI at={462.1}><DmLabel d="q" short fs={26} s={46} /></PopI>
    <PopI at={462.8}><DmLabel d="e" short fs={26} s={46} /></PopI>
    <PopI at={463.7}><DmLabel d="s" short fs={26} s={46} /></PopI>
  </Row>
</Sc>;
const SPEC: [Dm, string, string, number][] = [['q', 'Satisfaction du client', '§ 9.1.2', 470.8], ['e', 'Aspects environnementaux', '§ 6.1.2', 471.1], ['s', 'Consultation et participation des travailleurs', '§ 5.4', 471.7]];
const SSpecific: React.FC = () => <Sc a={465.7} b={475.3}>
  <Title at={466.4} y={268} text="Pas identiques pour autant" hl={{identiques: RED}} fs={60} />
  {SPEC.map(([d, l, ref, at], i) => <Slide key={d} at={at} x={90} y={420 + i * 190} dx={120}><div style={{width: 900, height: 165, background: '#fff', borderRadius: 28, boxShadow: SHADOW, borderLeft: `10px solid ${DOM[d].c}`, display: 'flex', alignItems: 'center', gap: 20, padding: '0 26px', boxSizing: 'border-box'}}>
    <Insigne d={d} s={110} />
    <div><div style={{fontWeight: 700, fontSize: 24, letterSpacing: 3, color: DOM[d].d}}>ISO {DOM[d].iso} · {ref}</div><div style={{fontWeight: 700, fontSize: 34, color: INK, lineHeight: 1.1}}>{l}</div></div>
  </div></Slide>)}
  <Pop at={473.0} x={150} y={1000}><Insigne d="smi" s={140} /></Pop>
  <Slide at={473.4} x={320} y={1040} dx={80}><Pill bg={NV} fs={32} max={640}>pris en compte dans le système intégré</Pill></Slide>
</Sc>;
const SCar: React.FC = () => <Sc a={475.3} b={491.9}>
  <Ribbon at={475.7} y={262}>EXEMPLE</Ribbon>
  <PhotoCard n="photo-tableau-bord-voiture" at={477.6} x={90} y={370} w={900} h={430} c={NV}>
    <Pop at={478.3} x={24} y={24}><div style={{background: NV, color: '#fff', fontWeight: 700, fontSize: 26, letterSpacing: 2, padding: '6px 14px', borderRadius: 10}}>TABLEAU DE BORD</div></Pop>
  </PhotoCard>
  {([['Le moteur', 'moteur', 482.1], ['Le freinage', 'frein-disque', 483.4], ["L'énergie", 'batterie-voiture', 484.5], ['La sécurité', 'ceinture-securite', 485.5]] as [string, string, number][]).map(([l, n, at], i) => <Pop key={l} at={at} x={55 + i * 245} y={850}><Tile n={n} l={l} w={230} h={250} fs={26} c={[QC, RED, GR, SC][i]} /></Pop>)}
  <PillAt at={488.1} y={1140} bg="#fff" fg={NV} line={NV} fs={32}>des rôles différents</PillAt>
  <PillAt at={489.4} y={1230} bg={GR} fs={34}>un même fonctionnement global</PillAt>
</Sc>;
const SDriver: React.FC = () => <Sc a={491.9} b={I4 - 0.75}>
  <PhotoCard n="photo-conducteur" at={492.3} x={90} y={290} w={900} h={420} c={NV} out={496.2} />
  <PillAt at={493.3} y={740} bg={NV} fs={34} out={496.2}>une vision d'ensemble</PillAt>
  <Title at={496.5} y={268} text="Même logique pour le SMI" hl={{SMI: GOLD}} fs={58} />
  <Slide at={499.1} x={90} y={430} dx={120}><div style={{width: 900, height: 160, background: '#fff', borderRadius: 26, boxShadow: SHADOW, borderLeft: `10px solid ${QC}`, display: 'flex', alignItems: 'center', gap: 16, padding: '0 24px', boxSizing: 'border-box'}}>{DMS.map((d) => <Insigne key={d} d={d} s={84} />)}<div style={{fontWeight: 700, fontSize: 34, color: INK, marginLeft: 10}}>Plusieurs domaines de management</div></div></Slide>
  <Slide at={500.8} x={90} y={610} dx={120}><WideCard n="normes-iso" l="Des exigences spécifiques" c={SC} w={900} h={160} /></Slide>
  <Slide at={502.6} x={90} y={790} dx={120}><WideCard n="gouvernail" l="Une organisation coordonnée pour piloter l'ensemble" c={GOLD} w={900} h={160} fs={34} /></Slide>
</Sc>;

/* ═════════════ 04 — la véritable valeur ajoutée ═════════════ */
const SP4Hero: React.FC = () => <PartHero num="04" a={I4 + 1.15} b={519.6} title="La véritable valeur ajoutée" hl={{valeur: GOLD}} c={GOLD} photo="photo-salle-pilotage" keys={[['Pas seulement moins de documents', 515.4, 'documents-doublons', true], ['Pas seulement des procédures simplifiées', 517.5, 'procedures', true]]} />;
const SPilot: React.FC = () => <Sc a={519.6} b={530.7}>
  <Title at={519.9} y={268} kicker="ELLE RÉSIDE SURTOUT DANS" text="La capacité à piloter" hl={{piloter: GOLD}} fs={58} />
  <PhotoCard n="photo-salle-pilotage" at={520.4} x={90} y={440} w={900} h={460} c={GOLD} />
  <PillAt at={522.6} y={940} bg={GOLD} fs={34}>piloter simultanément plusieurs enjeux</PillAt>
  <PillAt at={525.5} y={1030} bg={NV} fs={34}>mieux coordonner ses processus</PillAt>
  <PillAt at={527.2} y={1120} bg="#fff" fg={NV} line={NV} fs={32}>décider en tenant compte des interactions</PillAt>
</Sc>;
const VALUE: [string, string, number][] = [['La cohérence organisationnelle', 'puzzle', 534.1], ['La maîtrise des risques', 'bouclier', 536.1], ["L'utilisation des ressources", 'argent', 537.8], ["L'amélioration continue", 'courbe-hausse', 540.2], ['La compréhension des responsabilités', 'organigramme', 543.7], ['Une approche globale de la performance', 'trophee', 545.9]];
const SValue: React.FC = () => <Sc a={530.7} b={I5 - 0.75}>
  <Title at={530.9} y={268} text="Un SMI bien conçu améliore" hl={{conçu: GR}} fs={56} />
  {VALUE.map(([l, n, at], i) => <Pop key={l} at={at} x={60 + (i % 3) * 330} y={420 + Math.floor(i / 3) * 330}><Tile n={n} l={l} w={300} h={310} fs={26} c={[GR, NV, GOLD, GR, QC, GOLD][i]} ok={at + 0.6} /></Pop>)}
  <Pop at={547.2} x={540 - 80} y={1110}><Insigne d="smi" s={160} /></Pop>
</Sc>;

/* ═════════════ conclusion ═════════════ */
const SRetenons: React.FC = () => <Sc a={I5 + 1.15} b={566.8}>
  <Ribbon at={551.4} y={262} c={NV}>L'ESSENTIEL</Ribbon>
  <Pop at={553.3} x={90} y={390} from={0.8}><div style={{width: 900, background: '#fff', borderRadius: 30, boxShadow: SHADOW, borderTop: `10px solid ${NV}`, padding: '22px 30px', boxSizing: 'border-box'}}>
    {([['Une approche organisationnelle', 556.0], ['qui coordonne plusieurs systèmes de management', 557.5], ['dans une structure commune', 560.3]] as [string, number][]).map(([l, at], i) => <RevealLine key={l} at={at}><div style={{fontWeight: 700, fontSize: i ? 34 : 44, color: i ? INK : NV, lineHeight: 1.25}}>{l}</div></RevealLine>)}
  </div></Pop>
  <Pop at={560.3} x={540 - 210} y={640} from={0.7}><Obj n="maison-integree" size={420} float={2} /></Pop>
  <Row y={1090} gap={12}>
    <PopI at={563.1}><DmLabel d="q" short fs={26} s={46} /></PopI>
    <PopI at={563.9}><DmLabel d="e" short fs={26} s={46} /></PopI>
    <PopI at={564.9}><DmLabel d="s" short fs={26} s={46} /></PopI>
  </Row>
</Sc>;
const SRecap: React.FC = () => <Sc a={566.8} b={581.9}>
  <Title at={567.1} y={268} text="Sa mise en place nécessite" hl={{nécessite: GR}} fs={56} />
  <Steps y={400} h={140} gap={18} c={NV} fs={33} items={[['Un engagement réel de la direction', 568.3, 'directeur'], ['La compréhension du contexte', 570.9, 'loupe'], ['Une planification rigoureuse', 573.3, 'calendrier'], ['Une harmonisation des processus', 575.2, 'engrenages-imbriques'], ['Une évaluation et une amélioration permanentes', 577.7, 'courbe-hausse']]} />
</Sc>;
const SJuxta: React.FC = () => <Sc a={581.9} b={592.6}>
  <Title at={582.1} y={268} text="Un SMI efficace" hl={{efficace: GR}} fs={62} />
  <Pop at={584.2} x={70} y={420} from={0.7}><div style={{width: 450, height: 560, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${RED}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box'}}>
    <Obj n="pieces-separees" size={360} gray={0.4} />
    <div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1, padding: '0 20px'}}>Juxtaposer plusieurs normes</div>
  </div></Pop>
  <Cross at={584.9} x={490} y={440} r={44} />
  <Pop at={587.2} x={560} y={420} from={0.7}><div style={{width: 450, height: 560, borderRadius: 32, background: '#fff', boxShadow: SHADOW, borderBottom: `10px solid ${GR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box'}}>
    <Obj n="temple-trois-piliers" size={360} />
    <div style={{fontWeight: 700, fontSize: 34, color: INK, textAlign: 'center', lineHeight: 1.1, padding: '0 20px'}}>Faire fonctionner leurs exigences ensemble</div>
  </div></Pop>
  <Check at={588.9} x={980} y={440} r={44} />
  <PillAt at={589.6} y={1040} bg={NV} fs={34}>au service d'une même organisation</PillAt>
</Sc>;
const SPoll: React.FC = () => {
  const ts = useS();
  const sel = ts > 597.2 && ts < 602.8 ? Math.floor((ts - 597.2) / 0.6) % 2 : -1;
  const OPT: [string, React.ReactNode][] = [['Oui, nous avons un SMI', <Insigne key="a" d="smi" s={70} />], ['Non, des systèmes séparés', <div key="b" style={{display: 'flex', gap: 4}}>{DMS.map((d) => <Insigne key={d} d={d} s={46} />)}</div>]];
  return <Sc a={592.6} b={606.7}>
    <Pop at={592.8} x={90} y={290} from={0.8}><div style={{width: 900, borderRadius: 34, background: '#fff', boxShadow: SHADOW, padding: '34px 40px', boxSizing: 'border-box', borderTop: `10px solid ${GR}`}}>
      <div style={{fontWeight: 700, fontStyle: 'italic', fontSize: 60, color: GR}}>Et vous ?</div>
      <div style={{fontWeight: 700, fontSize: 38, color: INK, marginTop: 6}}>Dans votre entreprise, disposez-vous déjà d'un SMI ?</div>
      {OPT.map(([l, ic], i) => { const k = prog(ts, 594.2 + i * 0.3, 594.5 + i * 0.3); const on = sel === i; return <div key={l} style={{marginTop: i ? 16 : 30, height: 104, borderRadius: 24, border: `3px solid ${on ? GR : '#E3E9F2'}`, background: on ? '#E8F5EB' : '#fff', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', opacity: k, transform: `translateX(${(1 - k) * 60}px)`}}>
        <div style={{width: 34, height: 34, borderRadius: 17, border: `4px solid ${GR}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <div style={{width: 16, height: 16, borderRadius: 8, background: GR}} />}</div>
        {ic}
        <div style={{fontWeight: 700, fontSize: 36, color: NV}}>{l}</div>
      </div>; })}
    </div></Pop>
    <PillAt at={603.8} y={1010} bg={GR} fs={36}>partagez votre expérience en commentaire</PillAt>
    <Pop at={604.5} x={760} y={1090}><Obj n="bulle-commentaire" size={220} float={5} /></Pop>
  </Sc>;
};
const SThanks: React.FC = () => <Sc a={606.7} b={END - 0.05}>
  <Pop at={606.9} x={540 - 180} y={300}><Img src={staticFile(LOGO)} style={{width: 360}} /></Pop>
  <Title at={607.3} y={640} text="Merci pour votre attention" hl={{Merci: GR}} fs={58} />
  <Title at={608.6} y={760} text="À très bientôt !" hl={{bientôt: GR}} fs={58} />
  <PillAt at={609.7} y={900} bg={NV} fs={32}>pour une nouvelle capsule de formation</PillAt>
  <Row y={1020} gap={20}>{(['q', 's', 'e', 'smi'] as Dm[]).map((d, i) => <PopI key={d} at={610.4 + i * 0.12}><Insigne d={d} s={100} /></PopI>)}</Row>
</Sc>;

/* ═════════════ après la voix : sur le terrain, fiche réflexe, mini-quiz ═════════════ */
const STerrain: React.FC = () => <Sc a={X0} b={X1}>
  <Title at={X0 + 0.1} y={280} kicker="SUR LE TERRAIN" text="Ce que vérifie l'auditeur" hl={{"l'auditeur": GR}} fs={58} />
  <AuditStamp x={540} y={620} at={o(X0 + 0.4)} out={o(X1 - 0.4)} cls="DOUBLONS DOCUMENTAIRES ENTRE SYSTÈMES" clause="ISO 9001:2015 · § 7.5" />
  <AuditorAsk y={930} at={o(X0 + 2.3)} out={o(X1 - 0.4)} q="Comment votre programme d'audits internes couvre-t-il à la fois la qualité, l'environnement et la santé-sécurité ?" clause="ISO 9001 · ISO 14001 · ISO 45001 · § 9.2" />
</Sc>;
const SFiche: React.FC = () => <Sc a={X1} b={X2}>
  <Title at={X1 + 0.1} y={260} text="Fiche réflexe" hl={{réflexe: GR}} fs={64} />
  <Fiche at={o(X1 + 0.3)} y={400} />
</Sc>;
const SQuiz: React.FC = () => <Sc a={X2} b={X3 + 0.3}>
  <Title at={X2 + 0.1} y={260} text="Mini quiz" hl={{quiz: GR}} fs={64} />
  <Quiz at={o(X2 + 0.2)} go={o(X2 + 2.2)} ans={o(X2 + 5.2)} out={o(X3 - 0.2)} y={400} q="Quelle est la première étape de la mise en place d'un SMI ?" opts={[['A', "L'analyse du contexte", QC], ['B', "L'engagement de la direction", NV], ['C', 'La planification', GOLD]]} ok="B" refl="la direction fixe les orientations et donne les ressources" />
</Sc>;

/* ═════════════ éléments des anciennes capsules : métro, bandeaux, caméra, effets ═════════════ */
const STATIONS: Station[] = [
  {n: '•', s: 'Intro', at: 2.8}, {n: '1', s: 'Pourquoi', at: o(I1)}, {n: '2', s: 'Mise en place', at: o(I2)}, {n: '5', s: '5 étapes', at: o(250.9)},
  {n: '3', s: 'Fonctionnement', at: o(I3)}, {n: '4', s: 'Valeur', at: o(I4)}, {n: '★', s: 'Conclusion', at: o(I5)},
];
const R44: Ref = ['ISO 9001', 'ISO 9001:2015, § 4.4', 'Système de management de la qualité et ses processus'];
const BANDS: [number, number, Ref[], string][] = [
  [2.9, o(I1) - 0.8, [R44, ['ISO 14001', 'ISO 14001:2015, § 4.4', 'Système de management environnemental']], 'Cartographie des processus du SMI'],
  [o(I1) + 1.2, o(I2) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 4.2', 'Compréhension des besoins et des attentes des parties intéressées'], ['ISO 45001', 'ISO 45001:2018, § 6.1.3', 'Détermination des exigences légales et autres exigences']], 'Registre des exigences et des parties intéressées'],
  [o(I2) + 1.2, o(299.6), [['ISO 45001', 'ISO 45001:2018, § 5.1', 'Leadership et engagement'], ['ISO 9001', 'ISO 9001:2015, § 4.1', "Compréhension de l'organisme et de son contexte"]], 'Politique signée et analyse du contexte'],
  [o(299.6), o(I3) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 6.1', 'Actions à mettre en œuvre face aux risques et opportunités'], ['ISO 45001', 'ISO 45001:2018, § 9.3', 'Revue de direction']], "Plans d'actions et comptes rendus de revue"],
  [o(I3) + 1.2, o(I4) - 0.8, [['ISO 14001', 'ISO 14001:2015, § 5.2', 'Politique environnementale'], ['ISO 9001', 'ISO 9001:2015, § 9.2', 'Audit interne']], "Politique intégrée et programme d'audits"],
  [o(I4) + 1.2, o(I5) - 0.8, [['ISO 9001', 'ISO 9001:2015, § 10.3', 'Amélioration continue'], ['ISO 45001', 'ISO 45001:2018, § 9.1', 'Surveillance, mesure, analyse et évaluation des performances']], 'Tableau de bord intégré'],
  [o(I5) + 1.2, OUTRO_AT - 0.2, [R44, ['ISO 45001', 'ISO 45001:2018, § 4.4', 'Système de management de la SST']], 'Cartographie ou manuel du SMI'],
];
/* débuts de scène (temps de la voix) : travelling de caméra et bascule */
const SCENE_A = [0, 9.2, 21.0, 33.9, 51.6, 59.6, 66.7, 79.9, 92.8, I1 + 1.15, 113.9, 125.4, 137.0, 149.4, 162.3, 170.9, 187.4, 200.4, 210.1, I2 + 1.15, 237.9, 250.9, 264.9, 275.2, 286.7, 299.6, 310.6, 319.9,
  334.5, 344.6, 359.6, 377.1, 386.2, I3 + 1.15, 406.0, 424.3, 434.8, 443.6, 450.9, 465.7, 475.3, 491.9, I4 + 1.15, 519.6, 530.7, I5 + 1.15, 566.8, 581.9, 592.6, 606.7, X0, X1, X2];
const IMPACT = [61.4, 126.9, X0 + 0.4];
const LEAK = [33.9, 66.7, I1 + 1.15, 125.4, 170.9, I2 + 1.15, 250.9, 275.2, 299.6, 319.9, 359.6, 386.2, I3 + 1.15, 475.3, I4 + 1.15, I5 + 1.15, 592.6, X0, X1, X2];
const NEON: [number, string][] = [[I1 + 1.15, QC], [I2 + 1.15, SC], [I3 + 1.15, EC], [I4 + 1.15, GOLD], [I5 + 1.15, NV], [386.2, GR]];
const SLAM: [number, string, string][] = [[61.4, 'CLOISONNÉE', RED], [126.9, 'DÉFAILLANCE', RED], [266.2, 'INDISPENSABLE', GOLD], [326.1, 'ÉTAPE CLÉ', SC], [522.6, 'PILOTER', NV], [588.9, 'COHÉRENCE', GR]];
/* bruitages des éléments repris (temps vidéo) */
const OLD_CUES = [
  ...BANDS.map(([a]) => ({at: a, s: 'sfx/swish', v: 0.2})), ...STATIONS.slice(1).map((x) => ({at: x.at + 1.2, s: 'sfx/click', v: 0.2})),
  ...LEAK.map((a) => ({at: o(a), s: 'soft-whoosh', v: 0.2, dur: 1})), ...SLAM.map(([a]) => ({at: o(a), s: 'deep-hit', v: 0.3})), ...IMPACT.map((a) => ({at: o(a), s: 'bass-hit', v: 0.28})),
  ...PDCA_W.map(([, , a]) => ({at: o(a), s: 'sfx/pop', v: 0.3})),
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
  <div style={{position: 'absolute', left: 0, right: 0, top: 370, textAlign: 'center', fontWeight: 700, fontSize: 30, letterSpacing: 8, color: GR}}>MANAGEMENT QHSE</div>
  <div style={{position: 'absolute', left: 60, right: 60, top: 420, textAlign: 'center', fontWeight: 700, fontSize: 66, lineHeight: 1.1, color: NV}}>Le système de management intégré</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 600, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24}}><Insigne d="smi" s={150} /><span style={{fontWeight: 700, fontSize: 160, color: NV, letterSpacing: 6, lineHeight: 1}}>SMI</span></div>
  <Img src={staticFile(src('maison-integree')[0])} style={{position: 'absolute', left: 540 - 270, top: 800, width: 540, height: 540, objectFit: 'contain', filter: 'drop-shadow(0 20px 30px rgba(20,25,40,0.22))'}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 1370, display: 'flex', justifyContent: 'center', gap: 14}}>{DMS.map((d) => <DmLabel key={d} d={d} short fs={26} s={46} />)}</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', fontWeight: 700, fontSize: 38, color: '#7E8796'}}>fonctionnement · <span style={{color: GR}}>avantages</span> · mise en place</div>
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
const AT_PDCA: [number, number][] = [[0, 0], [o(I1), 0], [o(I2), 0], [o(320.1), 1], [o(359.8), 2], [o(383.3), 3], [o(390.9), 0], [o(391.7), 1], [o(392.6), 2], [o(393.6), 3], [o(I3), 1], [o(I4), 3], [o(I5), 0]];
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

export const SmiCompletEpure: React.FC = () => (
  <AbsoluteFill className="cambria" style={{background: '#FFFFFF', fontFamily: SERIF}}>
    <style>{CAMBRIA_CSS}</style>
    <PartGlow />
    <Cam scenes={SCENE_A.map(o)} impacts={IMPACT.map(o)} end={OUTRO_AT} base={0.9}>
    <STitle /><SHello /><SSimple /><SHouse /><SSilos /><SCloison /><SCommon /><SDef /><SQuestions />
    <SP1Hero /><SLinked /><SFailure /><SDomino /><SGlobal /><SBenefits1 /><SSkills /><SStake /><SCondition /><SNotBinder />
    <SP2Hero /><SDepends /><SE1 /><SE1b /><SE2 /><SE2b /><SE3 /><SE3b /><SE4 /><SE4b /><SE4c /><SE5 /><SE5b /><SPdca />
    <SP3Hero /><SIso /><SIsoDef /><SIsoUse /><SHls /><SExamples /><SSpecific /><SCar /><SDriver />
    <SP4Hero /><SPilot /><SValue />
    <SRetenons /><SRecap /><SJuxta /><SPoll /><SThanks />
    <STerrain /><SFiche /><SQuiz />
    </Cam>
    <Leak at={LEAK.map(o)} /><Neon at={NEON.map(([a, c]) => [o(a), c] as [number, string])} /><Shock at={IMPACT.map(o)} />
    <Vignette danger={[[o(59.8), o(66.2)], [o(126.7), o(136.4)]]} /><Glitch at={[o(126.9)]} />
    <Speed w={[[o(30.2), o(30.9), 540, 820]]} /><Slam w={SLAM.map(([a, l, c]) => [o(a), l, c] as [number, string, string])} />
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
    <Sequence from={0} layout="none"><Audio src={staticFile('voix-smi-complet-epure.m4a')} /></Sequence>
    <SoundDesign cues={[...CUES.map((c) => ({...c, at: o(c.at), v: (c.v ?? 0.3) * SFX_GAIN})), {at: 0.55, s: 'soft-whoosh', v: 0.5 * SFX_GAIN, dur: 1.5}, ...OLD_CUES.map((c) => ({...c, v: c.v * SFX_GAIN})), {at: OUTRO_AT + 0.4, s: 'signature-marque', v: 0.6, dur: 3.2}]} />
  </AbsoluteFill>
);
