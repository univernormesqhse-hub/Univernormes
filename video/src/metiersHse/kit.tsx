import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeIn, easeOut, prog, useT} from '../anim';

/**
 * Briques de la capsule « Métiers HSE : quelle est la différence ? » (modèle épuré UNIVERSNORMES, voix de 2 min 20 du
 * 1er janvier 2027). Copie de `valeurSecuriteTravailleur/kit.tsx` : mêmes animations (Pop, Slide, Title, Check, Cross,
 * PhotoCard…) et mêmes sources d'images, complétées par les photos et personnages détourés du stock utilisés pour les six
 * métiers. Aucune image générée. Toutes les animations sont écrites en temps de la voix (`useS`) ; la voix démarre à P = 1,0 s.
 */
export const P = 1.0;
export const o = (x: number) => x + P;
export const useS = () => useT() - P;
export const NV = '#0D2B5E', GR = '#2E9E46', MUTE = '#8A93A3', INK = '#14213D', RED = '#D7263D', GOLD = '#D4A017', YEL = '#F2B705';
export const SHADOW = '0 18px 44px rgba(14,42,92,0.13), 0 3px 10px rgba(14,42,92,0.06)';
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
export const sp = (t: number, at: number, k = 7, w = 13) => { const x = t - at; return x <= 0 ? 0 : 1 - Math.exp(-k * x) * Math.cos(w * x); };

/* ═════════════ les trois notions ═════════════ */
export type Dm = 'd' | 'r' | 'm';
export const DMS: Dm[] = ['d', 'r', 'm'];
export const DOM: Record<Dm, {c: string; d: string; l: string; t: string; ins: string; ico: string; iso: string}> = {
  d: {c: '#C62828', d: '#8E1B1B', l: '#FBE9E9', t: 'Le danger', ins: 'insigne-danger', ico: 'danger', iso: ''},
  r: {c: '#F28C28', d: '#B05E0E', l: '#FEF1E2', t: 'Le risque', ins: 'insigne-risque', ico: 'de', iso: ''},
  m: {c: '#7A3EB1', d: '#55287E', l: '#F1E8F8', t: 'Le dommage', ins: 'insigne-dommage', ico: 'pansement', iso: ''},
};
/** libellé court d'une notion */
export const SHORT: Record<Dm, string> = {d: 'Danger', r: 'Risque', m: 'Dommage'};

/* ═════════════ images : fournies (dossier de la capsule), en stock, ou provisoires ═════════════ */
export const DIR = 'metiers-hse';
/** Noms des images reçues et détourées (à compléter à chaque envoi). */
export const HAVE = new Set<string>([
]);
/** personnages photographiés à mi-cuisse : fondu en bas, pas de disque au sol */
export const HALF = new Set<string>(['assistant', 'responsable', 'narrateur', 'narrateur-bras', 'ingenieur-pers']);
const AM = 'amdec-neuf-etapes-epure', CN = 'cout-non-qualite-epure', FQ = 'fonctions-qhse-epure', SM = 'smi-complet-epure', AI = 'audit-inspection-env-epure', CJ = 'conformite-jure-facto-epure', AA = 'analyse-accident-epure', G = (n: string) => `guide-iso-epure/objets/${n}.png`, Q = (n: string) => `sigles-qhse-epure/objets/${n}.png`, F = (n: string) => `fluent/${n}.png`;
/** images réelles déjà en stock (autres capsules) */
const STOCK: Record<string, string> = {
  responsable: `${FQ}/personnages/responsable.png`, charge: `${FQ}/personnages/charge.png`, animateur: `${FQ}/personnages/animateur.png`, assistant: `${FQ}/personnages/assistant.png`, directeur: `${SM}/personnages/directeur.png`,
  auditrice: `${AI}/personnages/auditrice.png`, inspecteur: `${AI}/personnages/inspecteur.png`, 'operateur-maintenance': `${CJ}/personnages/operateur-maintenance.png`, 'operateur-marche': `${AA}/personnages/operateur-marche.png`,
  ...Object.fromEntries(['archives', 'boussole', 'certificat', 'chrono', 'cible', 'classeurs', 'cle', 'compas', 'courbe-hausse', 'gouvernail', 'jauge', 'loupe', 'mallette', 'megaphone', 'organigramme', 'parcours', 'procedures', 'puzzle', 'rapports', 'signature', 'tableau-bord', 'tampon-nc', 'avion-papier', 'jumelles', 'cone', 'affiche-securite', 'carrefour', 'tour'].map((n) => [n, `${FQ}/objets/${n}.png`])),
  ...Object.fromEntries(['scene-direction', 'scene-services', 'scene-audit', 'scene-causerie', 'scene-analyse', 'scene-enquete', 'scene-assistant-terrain', 'scene-sans-lunettes'].map((n) => [n, `${FQ}/photos/${n}.jpg`])),
  ...Object.fromEntries(['calendrier', 'dechets-industriels', 'normes-iso', 'balance-risques-opportunites', 'engrenages-imbriques', 'engrenages-bloques', 'bouclier', 'dominos', 'caisse-outils', 'temple-trois-piliers', 'pieces-defectueuses', 'labyrinthe'].map((n) => [n, `${SM}/objets/${n}.png`])),
  ...Object.fromEntries(['photo-formation', 'photo-revue-direction', 'photo-salle-pilotage', 'photo-travailleur-expose', 'photo-planification'].map((n) => [n, `${SM}/photos/${n}.jpg`])),
  'insigne-sst': `${SM}/insignes/insigne-sst.png`, 'insigne-qualite': `${SM}/insignes/insigne-qualite.png`, 'insigne-environnement': `${SM}/insignes/insigne-environnement.png`, 'insigne-smi': `${SM}/insignes/insigne-smi.png`,
  ...Object.fromEntries(['fiche-inspection', 'rapport-audit', 'livre-reglementation', 'kit-antipollution', 'bac-retention', 'armoire-produits-chimiques', 'fuite-huile', 'bacs-tri', 'camion-dechets'].map((n) => [n, `${AI}/objets/${n}.png`])),
  ...Object.fromEntries(['photo-inspection-terrain', 'photo-bidon-abandonne', 'photo-melange-dechets', 'photo-visite-audit', 'photo-usine-agro'].map((n) => [n, `${AI}/photos/${n}.jpg`])),
  'dossier-conforme': `${CJ}/objets/dossier-conforme.png`, 'fiche-verification-epi': `${CJ}/objets/fiche-verification-epi.png`, 'machine-industrielle': `${CJ}/objets/machine-industrielle.png`, 'photo-audit-terrain': `${CJ}/photos/photo-audit-terrain.jpg`,
  'rapport-accident': `${AA}/objets/rapport-accident.png`, 'panneau-sol-glissant': `${AA}/objets/panneau-sol-glissant.png`, 'trousse-secours': `${AA}/objets/trousse-secours.png`, 'photo-reparation-fuite': `${AA}/photos/photo-reparation-fuite.jpg`,
  'armoire-electrique': `${CJ}/objets/armoire-electrique.png`, 'cadenas-consignation': `${CJ}/objets/cadenas-consignation.png`, 'cones-balisage': `${AA}/objets/cones-balisage.png`, 'tableau-amdec': `${AM}/objets/tableau-amdec.png`,
  'photo-consignation': `${CJ}/photos/photo-consignation.jpg`, 'photo-reglage-machine': `${CN}/photos/photo-reglage-machine.jpg`, 'photo-sol-humide': `${AA}/photos/photo-sol-humide.jpg`, 'photo-maintenance-sans-consignation': `${CJ}/photos/photo-maintenance-sans-consignation.jpg`,
  /* images du stock pour « la hiérarchie des mesures de prévention » */
  'epi-travailleur': 'epi-reels/travailleur.png', 'epi-casque': 'epi-reels/casque.png', 'epi-gants': 'epi-reels/gants.png', 'epi-lunettes': 'epi-reels/lunettes.png',
  'epi-chaussures': 'epi-reels/chaussures.png', 'epi-masque': 'epi-reels/masque.png', bidon: 'danger2/bidon.png', 'sgh-toxique': 'sgh9/sgh06-d.png',
  aspirateur: 'epiepc/aspirateur-d.png', 'photo-garde-corps': 'epi/garde-corps.jpg', 'photo-captage': 'sgh9/captage-aspiration.jpg', 'kit-epi': 'epiepc/kit-epi2-d.png',
  'photo-hauteur': 'epiepc/garde-corps.jpg', 'photo-hotte': 'sgh9/hotte-aspirante.jpg',
  /* images du stock pour « eau de Javel : les erreurs à ne jamais faire » */
  'photo-etiquette': 'sgh-gen/lecture-etiquette.jpg', 'photo-etagere-menage': 'sgh9/etagere-menage.jpg', 'photo-aerer': 'sgh9/aerer-capter-laver.jpg',
  'photo-secours': 'sgh9/secours-malaise.jpg', 'photo-fds': 'sgh9/fds-classeur.jpg', 'photo-vapeurs': 'dangerrisque-gen/vapeurs.jpg', 'photo-poumons': 'sgh9/poumons-vapeurs.jpg',
  'photo-mal-stockes': 'missions-service-qhse-epure/photos/photo-produits-mal-stockes.jpg', 'photo-usine': 'audit-inspection-env-epure/photos/photo-usine-agro.jpg',
  'photo-nettoyage-usine': 'conformite-jure-facto-epure/photos/photo-nettoyage-agro.jpg', 'photo-armoire': 'sgh-gen/armoire-stockage.jpg',
  'appel-secours': 'analyse-accident-epure/objets/appel-secours.png', 'bouteille-jus': 'cout-non-qualite-epure/objets/bouteille-jus.png', 'chariot-nettoyage': 'conformite-jure-facto-epure/objets/chariot-nettoyage.png',
  'maison-coupe': 'smi-complet-epure/objets/maison-integree.png', 'panier-produits': 'sigles-qhse-epure/objets/produits-conso.png',
  'sgh-corrosif': 'sgh9/sgh05-d.png', 'sgh-exclamation': 'sgh9/sgh07-d.png', 'sgh-environnement': 'sgh9/sgh09-d.png',
  /* images du stock pour « combien vaut réellement la sécurité d'un travailleur ? » */
  'photo-equipe-chantier': 'heures-gen/equipe-chantier.jpg', 'photo-equipe-performance': 'swotmetro-gen/equipe-forces.jpg', 'photo-equipe-briefing': 'livre-iso14001/photos/equipe.jpg',
  /* images du stock pour « métiers HSE : quelle est la différence ? » */
  'photo-inspecteur': 'missions-service-qhse-epure/photos/photo-inspection-qhse.jpg', 'photo-auditeur': 'fonctions-qhse-epure/photos/scene-audit.jpg',
  'photo-officier': 'induction/technicien-hse.jpg', 'photo-ingenieur': 'induction/ingenieur-chantier.jpg', 'photo-sante': 'audit13-gen/medical.jpg',
  'photo-hygieniste': 'guide-iso-epure/qualite-inspection.jpg', 'photo-terrain-usine': 'audit-inspection-env-epure/photos/photo-usine-agro.jpg',
  'photo-equipements': 'conformite-jure-facto-epure/photos/photo-audit-terrain.jpg', 'photo-installations': 'hazid-gen/chantier-chimique.jpg', 'photo-activites': 'cout-non-qualite-epure/photos/photo-reglage-machine.jpg', 'photo-site': 'guide-iso-epure/mase-petrochimie.jpg',
  narrateur: 'personnages/equipe-hse/superviseur.png', 'narrateur-bras': 'personnages/equipe-hse/responsable.png', 'officier-pers': 'missions-service-qhse-epure/personnages/chef-equipe.png',
  'ingenieur-pers': 'personnages/ingenieur.png',
  /* images reprises des envois précédents, sous le nom demandé pour cette capsule */
  'insigne-danger': `${AM}/insignes/insigne-gravite.png`, 'insigne-risque': `${AM}/insignes/insigne-occurrence.png`,
  'bidon-toxique': 'sgh9/sgh06-d.png', intoxication: 'sgh9/sgh08-d.png', brulure: 'sgh9/sgh02-d.png', echafaudage: 'epiepc/echafaudage.jpg', 'main-pansee': 'ishikawa-gen/blessure.jpg', 'garde-corps': 'epi/garde-corps.jpg',
  'photo-evaluation-terrain': 'induction/technicien-hse.jpg', 'photo-operateur-lame': 'missions-service-qhse-epure/photos/photo-travailleur-sans-epi.jpg', 'photo-poste-securise': 'amelioration-gen/atelier-5s.jpg', 'photo-situation-dangereuse': 'diag-gen/poste.jpg',
  'masque-epi': 'epi-reels/masque.png', harnais: 'epi-reels/harnais.png', 'casque-epi': 'epi-reels/casque.png', 'gants-epi': 'epi-reels/gants.png', 'lunettes-epi': 'epi-reels/lunettes.png',
  ...Object.fromEntries(['argent', 'balance', 'casque', 'clipboard', 'danger', 'diplome', 'engrenage', 'equipe', 'globe', 'graphique', 'medaille', 'pouce', 'trophee', 'usine', 'eclair'].map((n) => [n, G(n)])),
  ...Object.fromEntries(['bulle-commentaire', 'chaine-production', 'population', 'feuille', 'code-travail', 'hygiene', 'agent-hse', 'produits-conso', 'sol', 'recyclage'].map((n) => [n, Q(n)])),
};
/** repli : aucune image réelle de dés dans le stock, pictogramme à la place */
const FB: Record<string, string> = {des: 'de'};
/** personnage à mi-cuisse, y compris l'image provisoire d'un personnage pas encore reçu */
export const isHalf = (n: string) => HALF.has(n) || (!HAVE.has(n) && !!FB[n] && HALF.has(FB[n]));
/** Chemin de l'image et indique s'il s'agit d'une image réelle (sinon pictogramme Fluent). */
export const src = (n: string): [string, boolean] => {
  if (HAVE.has(n)) {
    const sub = n.startsWith('insigne-') ? 'insignes' : n.startsWith('photo-') ? 'photos' : 'objets';
    return [`${DIR}/${sub}/${n}.${sub === 'photos' ? 'jpg' : 'png'}`, true];
  }
  if (FB[n]) return src(FB[n]);
  const f = STOCK[n] ?? F(n);
  return [f, !f.startsWith('fluent/')];
};

/* ═════════════ objets, personnages, insignes, photos ═════════════ */
export const Obj: React.FC<{n: string; size: number; float?: number; style?: React.CSSProperties; glow?: string; gray?: number}> = ({n, size, float = 0, style, glow, gray = 0}) => {
  const ts = useS();
  const [s, real] = src(n);
  if (s.endsWith('.jpg')) return <div style={{width: size, height: size, position: 'relative', flexShrink: 0, borderRadius: size * 0.14, overflow: 'hidden', boxShadow: '0 10px 18px rgba(20,25,40,0.22)', border: '4px solid #fff', boxSizing: 'border-box', transform: `translateY(${Math.sin(ts * 2.2 + size) * float}px)`, ...style}}><Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', filter: gray ? `grayscale(${gray})` : undefined}} /></div>;
  const k = real ? 1.12 : 0.88;
  return <div style={{width: size, height: size, position: 'relative', flexShrink: 0, ...style}}>
    <Img src={staticFile(s)} style={{position: 'absolute', left: size * (1 - k) / 2, top: size * (1 - k) / 2, width: size * k, height: size * k, objectFit: 'contain', transform: `translateY(${Math.sin(ts * 2.2 + size) * float}px)`, filter: `drop-shadow(0 12px 14px rgba(20,25,40,0.18))${glow ? ` drop-shadow(0 0 26px ${glow})` : ''}${gray ? ` grayscale(${gray})` : ''}`}} />
  </div>;
};

/** Personnage détouré, pieds en (x, y), qui monte du sol ; disque coloré au sol. */
export const Persona: React.FC<{n: string; at: number; x: number; y: number; h: number; c: string; out?: number; glow?: number; dim?: number; floor?: boolean; flip?: boolean; style?: React.CSSProperties}> = ({n, at, x, y, h, c, out, glow = 0, dim = 0, floor = true, flip, style}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.04, sp(ts, at, 6, 10));
  const q = out ? 1 - prog(ts, out, out + 0.35, easeIn) : 1;
  if (q <= 0) return null;
  const br = 1 + 0.006 * Math.sin(ts * 1.8 + x);
  const [s] = src(n);
  return <div style={{position: 'absolute', left: x, top: y, width: 0, height: 0, opacity: cl(prog(ts, at, at + 0.25)) * q * (1 - 0.55 * dim), ...style}}>
    {floor && !isHalf(n) && <div style={{position: 'absolute', left: -h * 0.24, top: -h * 0.035, width: h * 0.48, height: h * 0.07, borderRadius: '50%', background: `radial-gradient(closest-side, ${c}55, ${c}00)`, transform: `scale(${0.4 + 0.6 * k})`}} />}
    {glow > 0 && <div style={{position: 'absolute', left: -h * 0.32, top: -h * 0.85, width: h * 0.64, height: h * 0.64, borderRadius: '50%', background: `radial-gradient(closest-side, ${c}${Math.round(glow * 60).toString(16).padStart(2, '0')}, ${c}00)`}} />}
    <Img src={staticFile(s)} style={{position: 'absolute', left: 0, bottom: 0, height: h, transform: `translateX(-50%) translateY(${(1 - k) * 80}px) scale(${flip ? -1 : 1}, ${br})`, transformOrigin: '50% 100%', filter: `drop-shadow(0 14px 18px rgba(20,25,40,0.20))${dim ? ` grayscale(${dim * 0.8})` : ''}`, ...(isHalf(n) ? {WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)', maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)'} : {})}} />
  </div>;
};

/** Médaillon rond : tête et épaules du personnage. */
export const Head: React.FC<{n: string; d: number; ring: string; bg?: string; bw?: number}> = ({n, d, ring, bg = '#fff', bw = 6}) => {
  const [s] = src(n);
  return <div style={{width: d, height: d, borderRadius: d / 2, overflow: 'hidden', background: `radial-gradient(circle at 50% 35%, #fff, ${bg})`, border: `${bw}px solid ${ring}`, boxSizing: 'border-box', boxShadow: SHADOW, position: 'relative', flexShrink: 0}}>
    <Img src={staticFile(s)} style={{position: 'absolute', left: '50%', top: d * (isHalf(n) ? 0.04 : 0.06), height: d * (isHalf(n) ? 2.15 : n === 'charge' ? 3.4 : 3.1), transform: 'translateX(-50%)'}} />
  </div>;
};

/** Insigne émaillé du domaine (image fournie, sinon insigne dessiné). */
export const Insigne: React.FC<{d: Dm; s: number; shine?: number}> = ({d: dm, s: d, shine = 0}) => {
  const c = DOM[dm];
  if (HAVE.has(c.ins) || STOCK[c.ins]) return <Obj n={c.ins} size={d} />;
  const metal = ['#FFFFFF', '#C3CAD6', '#7D8797'];
  const id = `ins${dm}${Math.round(d)}`;
  return <div style={{width: d, height: d, position: 'relative', flexShrink: 0}}>
    <svg width={d} height={d} viewBox="-50 -50 100 100" style={{position: 'absolute', inset: 0, overflow: 'visible', filter: 'drop-shadow(0 8px 10px rgba(14,42,92,0.28))'}}>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={metal[0]} /><stop offset="0.5" stopColor={metal[1]} /><stop offset="1" stopColor={metal[2]} /></linearGradient>
        <radialGradient id={`${id}e`} cx="0.38" cy="0.32" r="0.75"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="0.35" stopColor={c.c} /><stop offset="1" stopColor={c.d} /></radialGradient>
      </defs>
      <circle r={48} fill={`url(#${id}m)`} />
      {Array.from({length: 24}).map((_, i) => <circle key={i} cx={44 * Math.cos(i * Math.PI / 12)} cy={44 * Math.sin(i * Math.PI / 12)} r={1.3} fill={metal[2]} opacity={0.55} />)}
      <circle r={39} fill={`url(#${id}m)`} transform="rotate(180)" />
      <circle r={35} fill={`url(#${id}e)`} />
      <path d="M -30 -12 A 33 33 0 0 1 22 -26" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} strokeLinecap="round" />
      {shine > 0 && <rect x={-60 + 120 * shine} y={-60} width={14} height={120} fill="#fff" opacity={0.35 * Math.sin(Math.PI * shine)} transform="rotate(25)" />}
    </svg>
    {<Img src={staticFile(`fluent/${c.ico}.png`)} style={{position: 'absolute', left: d * 0.25, top: d * 0.25, width: d * 0.5, height: d * 0.5, objectFit: 'contain', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.3))'}} />}
  </div>;
};

/** Photo réelle dans un cadre blanc : sort du flou, lent zoom. */
export const PhotoCard: React.FC<{n: string; at: number; x: number; y: number; w: number; h: number; out?: number; c?: string; pos?: string; children?: React.ReactNode}> = ({n, at, x, y, w, h, out, c = NV, pos = '50% 50%', children}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.6, easeOut);
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  if (q <= 0) return null;
  const z = 1.06 + 0.05 * cl((ts - at) / 9);
  const [s] = src(n);
  const ico = s.startsWith('fluent/');
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 30, background: '#fff', padding: 10, boxSizing: 'border-box', boxShadow: SHADOW, opacity: k * q, transform: `translateY(${(1 - k) * 40}px) scale(${0.94 + 0.06 * k})`}}>
    <div style={{position: 'absolute', left: 10, top: 10, right: 10, bottom: 10, borderRadius: 22, overflow: 'hidden', borderBottom: `6px solid ${c}`}}>
      {ico ? <div style={{width: '100%', height: '100%', background: '#EEF2F8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Img src={staticFile(s)} style={{width: '45%', height: '60%', objectFit: 'contain'}} /></div>
        : <Img src={staticFile(s)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos, transform: `scale(${z})`, filter: k < 1 ? `blur(${(1 - k) * 14}px)` : undefined}} />}
    </div>
    {children}
  </div>;
};

/* ═════════════ mise en scène ═════════════ */
/** Scène : entre par la droite (balayage flou), sort vers la gauche. */
export const Sc: React.FC<{a: number; b: number; children: React.ReactNode}> = ({a, b, children}) => {
  const ts = useS();
  if (ts < a - 0.05 || ts > b + 0.4) return null;
  const i = prog(ts, a, a + 0.38, easeOut);
  const q = prog(ts, b, b + 0.36, easeIn);
  const x = (1 - i) * 150 - q * 170;
  const bl = (1 - i) * 12 + q * 14;
  return <AbsoluteFill style={{opacity: cl(i * 1.6) * (1 - q), transform: `translateX(${x}px)`, filter: bl > 0.3 ? `blur(${bl}px)` : undefined}}>{children}</AbsoluteFill>;
};
export const Pop: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; origin?: string; from?: number; z?: number}> = ({at, x, y, children, out, origin = '50% 50%', from = 0.35, z}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, zIndex: z, opacity: cl(prog(ts, at, at + 0.2)) * q, transform: `scale(${from + (1 - from) * k})`, transformOrigin: origin}}>{children}</div>;
};
export const Slide: React.FC<{at: number; x: number; y: number; children: React.ReactNode; out?: number; dx?: number; dy?: number; w?: number; center?: boolean}> = ({at, x, y, children, out, dx = 160, dy = 0, w, center}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.45, easeOut);
  const q = out ? 1 - prog(ts, out, out + 0.3, easeIn) : 1;
  if (q <= 0) return null;
  return <div style={{position: 'absolute', left: center ? 0 : x, right: center ? 0 : undefined, top: y, width: w, display: center ? 'flex' : undefined, justifyContent: center ? 'center' : undefined, opacity: k * q, transform: `translate(${(1 - k) * dx}px, ${(1 - k) * dy}px)`, filter: k < 1 ? `blur(${(1 - k) * 8}px)` : undefined}}>{children}</div>;
};
export const Pill: React.FC<{bg?: string; fg?: string; fs?: number; children: React.ReactNode; max?: number; line?: string}> = ({bg = NV, fg = '#fff', fs = 40, children, max = 940, line}) => <div style={{maxWidth: max, background: bg, color: fg, fontWeight: 700, fontSize: fs, lineHeight: 1.15, padding: `${fs * 0.36}px ${fs * 0.8}px`, borderRadius: fs * 0.9, boxShadow: bg === '#fff' ? SHADOW : `0 12px 28px ${bg}55`, textAlign: 'center', border: line ? `3px solid ${line}` : undefined}}>{children}</div>;
export const PillAt: React.FC<{at: number; y: number; bg?: string; fg?: string; fs?: number; out?: number; children: React.ReactNode; max?: number; line?: string}> = ({at, y, out, children, ...p}) => <Slide at={at} x={0} y={y} out={out} center><Pill {...p}>{children}</Pill></Slide>;

/** Sur-titre (petites capitales vertes) + titre qui sort d'un masque mot par mot. */
export const Title: React.FC<{at: number; y: number; kicker?: string; text: string; hl?: Record<string, string>; fs?: number; c?: string; kc?: string; x?: number; w?: number; align?: 'center' | 'left'; stagger?: number}> = ({at, y, kicker, text, hl = {}, fs = 64, c = NV, kc = GR, x = 60, w = 960, align = 'center', stagger = 0.06}) => {
  const ts = useS();
  if (ts < at - 0.2) return null;
  const words = text.split(' ');
  const kk = prog(ts, at - 0.2, at + 0.3);
  return <div style={{position: 'absolute', left: x, top: y, width: w, textAlign: align}}>
    {kicker && <div style={{fontWeight: 700, fontSize: 26, letterSpacing: 6, color: kc, opacity: kk, marginBottom: 10}}>{kicker}</div>}
    <div style={{fontWeight: 700, fontSize: fs, lineHeight: 1.1, color: c}}>
      {words.map((wd, i) => { const k = prog(ts, at + i * stagger, at + i * stagger + 0.4); const key = wd.replace(/[,.;:!?«»]/g, ''); const hk = hl[key] ? prog(ts, at + i * stagger + 0.3, at + i * stagger + 0.75) : 0; return <span key={i} style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', marginRight: fs * 0.24, paddingBottom: fs * 0.12}}><span style={{display: 'inline-block', transform: `translateY(${(1 - k) * 105}%)`, color: hl[key] ?? c, fontStyle: hl[key] ? 'italic' : undefined, backgroundImage: hl[key] ? 'linear-gradient(#F5C400, #F5C400)' : undefined, backgroundRepeat: 'no-repeat', backgroundSize: `${hk * 100}% 38%`, backgroundPosition: '0 92%'}}>{wd}</span></span>; })}
    </div>
    {kicker && <div style={{margin: align === 'center' ? '10px auto 0' : '10px 0 0', width: 120 * prog(ts, at + 0.2, at + 0.7), height: 7, borderRadius: 4, background: kc}} />}
  </div>;
};

/** Bandeau qui se déroule (« EXEMPLE »). */
export const Ribbon: React.FC<{at: number; y?: number; children: React.ReactNode; c?: string; w?: number}> = ({at, y = 280, children, c = RED, w = 600}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = prog(ts, at, at + 0.5, easeOut);
  return <div style={{position: 'absolute', left: 540 - w / 2, top: y, width: w, height: 84, clipPath: `inset(0 ${(1 - k) * 100}% 0 0)`}}>
    <svg width={w} height={84} style={{position: 'absolute', left: 0, top: 0}}><polygon points={`0,0 ${w - 36},0 ${w},42 ${w - 36},84 0,84 26,42`} fill={c} /><polygon points={`0,0 ${w - 36},0 ${w - 25},13 0,13`} fill="#fff" opacity={0.18} /></svg>
    <div style={{position: 'absolute', left: 50, right: 60, top: 0, height: 84, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 36, letterSpacing: 5, color: '#fff'}}>{children}</div>
  </div>;
};

/** Coche verte qui se trace dans un disque. */
export const Check: React.FC<{at: number; x: number; y: number; r?: number; c?: string}> = ({at, x, y, r = 40, c = GR}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const d = prog(ts, at + 0.1, at + 0.45);
  return <svg width={2 * r} height={2 * r} style={{position: 'absolute', left: x - r, top: y - r, overflow: 'visible', transform: `scale(${0.3 + 0.7 * k})`, filter: `drop-shadow(0 8px 14px ${c}55)`}}>
    <circle cx={r} cy={r} r={r - 3} fill={c} />
    <path d={`M ${r * 0.52} ${r * 1.02} L ${r * 0.86} ${r * 1.36} L ${r * 1.5} ${r * 0.66}`} fill="none" stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${r * 1.6 * d} 999`} />
  </svg>;
};
/** Croix rouge qui se trace dans un disque. */
export const Cross: React.FC<{at: number; x: number; y: number; r?: number}> = ({at, x, y, r = 40}) => {
  const ts = useS();
  if (ts < at) return null;
  const k = Math.min(1.06, sp(ts, at));
  const d1 = prog(ts, at + 0.08, at + 0.3), d2 = prog(ts, at + 0.25, at + 0.47);
  return <svg width={2 * r} height={2 * r} style={{position: 'absolute', left: x - r, top: y - r, overflow: 'visible', transform: `scale(${0.3 + 0.7 * k})`, filter: `drop-shadow(0 8px 14px ${RED}55)`}}>
    <circle cx={r} cy={r} r={r - 3} fill={RED} />
    <path d={`M ${r * 0.6} ${r * 0.6} L ${r * 1.4} ${r * 1.4}`} stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeDasharray={`${r * 1.2 * d1} 999`} />
    <path d={`M ${r * 1.4} ${r * 0.6} L ${r * 0.6} ${r * 1.4}`} stroke="#fff" strokeWidth={r * 0.2} strokeLinecap="round" strokeDasharray={`${r * 1.2 * d2} 999`} />
  </svg>;
};
/** Anneau qui se trace autour d'un élément. */
export const Ring: React.FC<{at: number; cx: number; cy: number; r: number; c?: string; dur?: number}> = ({at, cx, cy, r, c = GR, dur = 0.9}) => {
  const ts = useS();
  if (ts < at || ts > at + dur + 0.4) return null;
  const k = prog(ts, at, at + 0.4);
  const q = 1 - prog(ts, at + dur, at + dur + 0.35);
  return <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', overflow: 'visible'}}>
    <circle cx={cx} cy={cy} r={r * (0.9 + 0.1 * k)} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" opacity={q} strokeDasharray={`${2 * Math.PI * r * k} 9999`} transform={`rotate(-90 ${cx} ${cy})`} />
    <circle cx={cx} cy={cy} r={r * (1 + 0.25 * k)} fill="none" stroke={c} strokeWidth={2} opacity={0.4 * q * (1 - k)} />
  </svg>;
};

/* ═════════════ cartes ═════════════ */
/** Carte large : objet à gauche, libellé à droite, coche optionnelle. */
export const WideCard: React.FC<{n?: string; l: React.ReactNode; c?: string; w?: number; h?: number; fs?: number; num?: string; ok?: number; sub?: string}> = ({n, l, c = NV, w = 900, h = 160, fs = 42, num, ok, sub}) => <div style={{position: 'relative', width: w, height: h, borderRadius: 28, background: '#fff', boxShadow: SHADOW, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', boxSizing: 'border-box', borderLeft: `10px solid ${c}`}}>
  {num && <div style={{width: h * 0.46, height: h * 0.46, borderRadius: h * 0.23, background: c, color: '#fff', fontWeight: 700, fontSize: h * 0.24, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{num}</div>}
  {n && <Obj n={n} size={h * 0.78} />}
  <div style={{flex: 1}}>
    <div style={{fontWeight: 700, fontSize: fs, color: INK, lineHeight: 1.1}}>{l}</div>
    {sub && <div style={{fontStyle: 'italic', fontSize: fs * 0.66, color: MUTE, marginTop: 4}}>{sub}</div>}
  </div>
  {ok !== undefined && <div style={{position: 'relative', width: 70, height: 70, flexShrink: 0}}><Check at={ok} x={35} y={35} r={32} c={c === NV ? GR : c} /></div>}
</div>;
/** Tuile : objet au-dessus, libellé dessous, coche dans le coin. */
export const Tile: React.FC<{n: string; l: React.ReactNode; w?: number; h?: number; fs?: number; c?: string; ok?: number}> = ({n, l, w = 440, h = 300, fs = 34, c = NV, ok}) => <div style={{position: 'relative', width: w, height: h, borderRadius: 30, background: '#fff', boxShadow: SHADOW, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 18, boxSizing: 'border-box', borderBottom: `9px solid ${c}`}}>
  <Obj n={n} size={h * 0.5} />
  <div style={{fontWeight: 700, fontSize: fs, color: INK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>
  {ok !== undefined && <Check at={ok} x={w - 30} y={30} r={28} c={c === NV ? GR : c} />}
</div>;
/** Disque blanc avec un objet et son libellé dessous. */
export const Node: React.FC<{n: string; r: number; c: string; l?: string; fs?: number; w?: number}> = ({n, r, c, l, fs = 28, w = 260}) => <div style={{width: w, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
  <div style={{width: 2 * r, height: 2 * r, borderRadius: r, background: '#fff', border: `6px solid ${c}`, boxSizing: 'border-box', boxShadow: SHADOW, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Obj n={n} size={r * 1.3} /></div>
  {l && <div style={{marginTop: 10, fontWeight: 700, fontSize: fs, color: INK, textAlign: 'center', lineHeight: 1.1}}>{l}</div>}
</div>;
/** Étiquette de domaine : insigne + nom. */
export const DmLabel: React.FC<{d: Dm; fs?: number; s?: number; short?: boolean}> = ({d, fs = 32, s = 54, short}) => <div style={{display: 'inline-flex', alignItems: 'center', gap: 12, background: '#fff', borderRadius: 40, padding: '8px 22px 8px 10px', boxShadow: SHADOW, border: `3px solid ${DOM[d].c}`}}>
  <Insigne d={d} s={s} />
  <div style={{fontWeight: 700, fontSize: fs, color: DOM[d].d, whiteSpace: 'nowrap'}}>{short ? SHORT[d] : DOM[d].t}</div>
</div>;
