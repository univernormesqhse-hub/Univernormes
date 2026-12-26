import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont} from '@remotion/fonts';
import {FPS, sansFont} from '../theme';
import {Mot} from './captions';

/**
 * Moteur « épuré HD » (reproduction de la mise en page de la vidéo de référence « Analyse d'un accident du travail ») :
 * bordure ruban de chantier, roues PDCA en coins qui tournent vers l'étape en cours, badge PDCA, logo, rubrique,
 * suivi d'étapes 1–7, titre serif avec mot-clé rouge surligné, cartes (photo, icônes, listes), frise métro,
 * deux bandeaux de références ISO 45001, sous-titre mot à mot, intercalaires « PARTIE 0n ».
 */
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-Bold.ttf'), weight: '700'});
loadFont({family: 'Caladea', url: staticFile('fonts/Caladea-BoldItalic.ttf'), weight: '700', style: 'italic'});

export const SERIF = "'Caladea', Cambria, Georgia, serif";
export const K = {
  navy: '#142B45',
  bleu: '#2D6FD8',
  vert: '#1F9D55',
  jaune: '#F2B705',
  rouge: '#D94141',
  orange: '#F39A32',
  violet: '#7B4FC9',
  gris: '#9AA3AE',
  texte: '#1E2733',
  papier: '#F7F8FA',
};
export type Pdca = 'P' | 'D' | 'C' | 'A';
const PDCA: Record<Pdca, {c: string; nom: string; i: number}> = {
  P: {c: K.bleu, nom: 'PLANIFIER', i: 0},
  D: {c: K.vert, nom: 'FAIRE', i: 1},
  C: {c: K.jaune, nom: 'VÉRIFIER', i: 2},
  A: {c: K.rouge, nom: 'AGIR', i: 3},
};

export const useT = () => useCurrentFrame() / FPS;
export const app = (t: number, at: number, d = 0.45) => interpolate(t, [at, at + d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
const ressort = (f: number, fps: number, at: number) => spring({frame: f - Math.round(at * fps), fps, config: {damping: 14, stiffness: 140, mass: 0.7}});

/** Élément qui apparaît (ressort + glissement). */
export const Pop: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties; dy?: number}> = ({at, children, style, dy = 26}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = ressort(f, fps, at);
  return <div style={{...style, opacity: Math.min(1, p * 1.4), transform: `translateY(${(1 - p) * dy}px) scale(${0.92 + 0.08 * p})`}}>{children}</div>;
};

/** Texte avec *mot-clé* rouge italique surligné jaune. */
export const Riche: React.FC<{txt: string; t?: number; at?: number}> = ({txt, t = 99, at = 0}) => {
  const parts = txt.split(/(\*[^*]+\*)/);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith('*') ? (
          <span key={i} style={{color: K.rouge, fontStyle: 'italic', backgroundImage: `linear-gradient(${K.jaune}, ${K.jaune})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 88%', backgroundSize: `${app(t, at + 0.35, 0.5) * 100}% 22%`, padding: '0 4px'}}>
            {p.slice(1, -1)}
          </span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
};

/* ---------------------------------------------------------------- Décor fixe */

const Ruban: React.FC = () => {
  const b = 'repeating-linear-gradient(45deg, #F2C200 0 20px, #151515 20px 40px)';
  const e = 22;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: e, background: b, zIndex: 50}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, right: 0, height: e, background: b, zIndex: 50}} />
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: e, background: b, zIndex: 50}} />
      <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: e, background: b, zIndex: 50}} />
    </>
  );
};

const arc = (r1: number, r2: number, a0: number, a1: number) => {
  const p = (r: number, a: number) => `${(r * Math.cos((a * Math.PI) / 180)).toFixed(2)},${(r * Math.sin((a * Math.PI) / 180)).toFixed(2)}`;
  return `M${p(r2, a0)} A${r2},${r2} 0 0,1 ${p(r2, a1)} L${p(r1, a1)} A${r1},${r1} 0 0,0 ${p(r1, a0)} Z`;
};
const NOMS_ROUE: Record<Pdca, string> = {P: 'PLANIFIER', D: 'DÉROULER', C: 'CONTRÔLER', A: 'AGIR'};

/** Roue PDCA (P en haut à droite, sens horaire). rot en degrés. */
export const Roue: React.FC<{r: number; rot: number; actif?: Pdca; anneau?: boolean}> = ({r, rot, actif, anneau}) => {
  const ri = anneau ? r * 0.82 : r * 0.42;
  return (
    <svg width={r * 2} height={r * 2} viewBox={`${-r} ${-r} ${r * 2} ${r * 2}`} style={{overflow: 'visible'}}>
      <g transform={`rotate(${rot})`}>
        {(['P', 'D', 'C', 'A'] as Pdca[]).map((k, i) => {
          const a0 = -90 + i * 90 + 1.2;
          const a1 = a0 + 87.6;
          const am = (a0 + a1) / 2;
          const on = !actif || actif === k;
          const lr = (r + ri) / 2;
          return (
            <g key={k} opacity={on ? 1 : 0.92}>
              <path d={arc(ri, r, a0, a1)} fill={PDCA[k].c} />
              {!anneau && (
                <g transform={`rotate(${am}) translate(${lr},0) rotate(${-am - rot})`}>
                  <text y={r * 0.06} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={r * 0.3} fill="#fff">
                    {k}
                  </text>
                  <text y={r * 0.15} textAnchor="middle" fontFamily={sansFont} fontWeight={800} fontSize={r * 0.065} letterSpacing={2} fill="#ffffffcc">
                    {NOMS_ROUE[k]}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        {!anneau && <circle r={ri - 2} fill="#fff" />}
      </g>
    </svg>
  );
};

/* ---------------------------------------------------------------- Types de scène */

export type Scene = {
  at: number;
  fin: number;
  pdca: Pdca;
  station: number;
  etape?: number;
  rubrique: string;
  sur?: string;
  titre: string;
  tag?: string;
  iso: [string, string];
  preuve?: string;
  contenu: (t: number) => React.ReactNode;
};
export type Partie = {at: number; n: number; titre: string};

/* ---------------------------------------------------------------- Bandeaux */

const EnTete: React.FC<{s: Scene; t: number}> = ({s, t}) => {
  const p = PDCA[s.pdca];
  return (
    <>
      <div style={{position: 'absolute', left: 50, top: 46, height: 92, padding: '0 22px 0 12px', background: '#fff', borderRadius: 18, boxShadow: '0 6px 18px #0E2A5C1f', display: 'flex', alignItems: 'center', gap: 14, zIndex: 20}}>
        <Roue r={30} rot={0} />
        <div style={{fontFamily: sansFont, lineHeight: 1.1}}>
          <div style={{fontSize: 15, fontWeight: 800, color: K.gris, letterSpacing: 3}}>PDCA · ÉTAPE</div>
          <div style={{fontSize: 27, fontWeight: 900, color: p.c === K.jaune ? '#D49A00' : p.c}}>{p.nom}</div>
          <div style={{fontSize: 13, fontWeight: 800, color: K.navy, letterSpacing: 1.5}}>ISO 45001</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 420, top: 40, width: 240, height: 104, background: '#fff', borderRadius: 18, boxShadow: '0 6px 18px #0E2A5C1f', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 20}}>
        <Img src={staticFile('promo/logo.png')} style={{width: 190}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 182, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 23, letterSpacing: 5, color: K.navy, opacity: app(t, s.at, 0.3), zIndex: 5}}>
        {s.rubrique}
      </div>
    </>
  );
};

const Etapes: React.FC<{n: number; t: number; at: number}> = ({n, t, at}) => {
  const L = ['Principe', 'Cas', 'Causes', 'Violation', 'Équité', 'Signaler', 'Audit'];
  return (
    <div style={{position: 'absolute', left: 80, right: 80, top: 236, height: 90, opacity: app(t, at, 0.3)}}>
      <div style={{position: 'absolute', left: 40, right: 40, top: 26, height: 4, background: '#DCE1E7'}} />
      <div style={{position: 'absolute', left: 40, top: 26, height: 4, width: `${((n - 1) / 6) * 840}px`, background: K.vert}} />
      {L.map((l, i) => {
        const fait = i + 1 < n;
        const cur = i + 1 === n;
        const pulse = cur ? 1 + 0.06 * Math.sin(t * 5) : 1;
        return (
          <div key={i} style={{position: 'absolute', left: 40 + i * 140 - 30, top: 0, width: 60, textAlign: 'center'}}>
            <div style={{width: 56, height: 56, borderRadius: 28, margin: '0 auto', transform: `scale(${pulse})`, background: fait || cur ? K.vert : '#fff', border: `3px solid ${fait || cur ? K.vert : '#C7CED6'}`, color: fait || cur ? '#fff' : K.gris, fontFamily: sansFont, fontWeight: 800, fontSize: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: cur ? `0 0 0 8px ${K.vert}2a` : 'none'}}>
              {fait ? '✓' : i + 1}
            </div>
            <div style={{fontFamily: sansFont, fontSize: 15, fontWeight: 700, color: cur ? K.vert : K.gris, marginTop: 6, marginLeft: -30, width: 120}}>{l}</div>
          </div>
        );
      })}
    </div>
  );
};

const Titre: React.FC<{s: Scene; t: number}> = ({s, t}) => {
  const y = s.etape ? 352 : 250;
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', zIndex: 5}}>
      {s.sur && <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 22, letterSpacing: 5, color: K.vert, marginBottom: 14, opacity: app(t, s.at, 0.3)}}>{s.sur}</div>}
      <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: s.etape ? 50 : 62, color: K.navy, lineHeight: 1.12, opacity: app(t, s.at + 0.05, 0.35), transform: `translateY(${(1 - app(t, s.at + 0.05, 0.35)) * 18}px)`}}>
        {s.tag && (
          <span style={{fontFamily: sansFont, fontSize: 20, fontWeight: 800, letterSpacing: 2, color: '#fff', background: K.vert, borderRadius: 6, padding: '4px 10px', marginRight: 14, verticalAlign: 'middle'}}>{s.tag}</span>
        )}
        <Riche txt={s.titre} t={t} at={s.at} />
      </div>
      {!s.etape && <div style={{width: 70 * app(t, s.at + 0.4, 0.4), height: 5, background: K.vert, borderRadius: 3, margin: '18px auto 0'}} />}
    </div>
  );
};

const STATIONS = ['Accroche', 'Principe', 'Distinguer', 'Analyser', 'Répondre', 'Mettre en place', 'Audit', 'Retenir'];
const COUL = [K.navy, K.bleu, K.vert, K.orange, K.jaune, K.violet, K.rouge, K.navy];
const Metro: React.FC<{s: Scene; t: number}> = ({s, t}) => {
  const x0 = 70;
  const w = 800;
  const xs = STATIONS.map((_, i) => x0 + (i * w) / 7);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 1366, height: 100, background: '#fff', borderRadius: 18, border: `3px solid ${K.navy}`, boxShadow: '0 8px 20px #0E2A5C22', zIndex: 10}}>
      {STATIONS.slice(0, -1).map((_, i) => (
        <div key={i} style={{position: 'absolute', left: xs[i], width: w / 7, top: 33, height: 7, background: i < s.station ? COUL[i + 1] : '#D5DAE0', borderRadius: 4}} />
      ))}
      {STATIONS.map((l, i) => {
        const cur = i === s.station;
        return (
          <React.Fragment key={i}>
            <div style={{position: 'absolute', left: xs[i] - (cur ? 22 : 12), top: cur ? 14 : 24, width: cur ? 44 : 24, height: cur ? 44 : 24, borderRadius: 30, background: cur ? K.navy : '#fff', border: `4px solid ${i <= s.station ? COUL[i] : '#C9CFD6'}`, boxShadow: cur ? `0 0 0 ${6 + 3 * Math.sin(t * 4)}px ${K.navy}22` : 'none'}} />
            <div style={{position: 'absolute', left: xs[i] - 60, width: 120, top: 64, textAlign: 'center', fontFamily: sansFont, fontSize: 13, fontWeight: cur ? 800 : 600, color: cur ? K.navy : K.gris}}>{l}</div>
          </React.Fragment>
        );
      })}
      {s.preuve && (
        <div style={{position: 'absolute', right: 14, top: -22, background: '#fff', border: `2px solid ${K.vert}`, borderRadius: 8, padding: '4px 12px', fontFamily: sansFont, fontSize: 14, fontWeight: 700, color: K.texte, opacity: app(t, s.at + 0.6, 0.4)}}>
          <span style={{color: K.vert, fontWeight: 900, letterSpacing: 1}}>PREUVE À GARDER</span> · {s.preuve}
        </div>
      )}
    </div>
  );
};

const Iso: React.FC<{s: Scene; t: number}> = ({s, t}) => (
  <div style={{position: 'absolute', left: 30, right: 30, top: 1490, zIndex: 10}}>
    {s.iso.map((txt, i) => (
      <div key={i} style={{height: 44, marginBottom: 8, background: K.navy, borderRadius: 6, display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 10, overflow: 'hidden', transform: `translateX(${(1 - app(t, s.at + 0.1 + i * 0.12, 0.45)) * -1100}px)`}}>
        <span style={{background: K.rouge, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 16, padding: '4px 10px', borderRadius: 4, letterSpacing: 1}}>ISO 45001</span>
        <span style={{color: '#fff', fontFamily: sansFont, fontWeight: 600, fontSize: 19, whiteSpace: 'nowrap'}}>{txt}</span>
      </div>
    ))}
  </div>
);

/** Sous-titre mot à mot : groupe de ≤ 6 mots, mot prononcé foncé, à venir gris, mot-clé rouge italique. */
export const SousTitre: React.FC<{phrases: {s: number; e: number; mots: Mot[]}[]; t: number}> = ({phrases, t}) => {
  const ph = phrases.find((p) => t >= p.s - 0.05 && t < p.e);
  if (!ph) return null;
  const groupes: Mot[][] = [];
  let g: Mot[] = [];
  ph.mots.forEach((m, i) => {
    g.push(m);
    const fin = /[,.:;?!]$/.test(m.w) && g.length >= 3;
    if (g.length >= 6 || fin || i === ph.mots.length - 1) {
      groupes.push(g);
      g = [];
    }
  });
  let gi = 0;
  groupes.forEach((gg, i) => {
    if (t >= gg[0].t - 0.05) gi = i;
  });
  const gr = groupes[gi];
  const debut = gr[0].t;
  return (
    <div style={{position: 'absolute', left: 250, right: 50, top: 1610, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 30}}>
      <div style={{textAlign: 'center', fontFamily: SERIF, fontWeight: 700, fontSize: 46, lineHeight: 1.18, opacity: app(t, debut - 0.05, 0.15)}}>
        {gr.map((m, i) => {
          const dit = t >= m.t;
          return (
            <span key={i} style={m.k ? {color: dit ? K.rouge : '#E3B5B5', fontStyle: 'italic', fontSize: 58} : {color: dit ? K.navy : '#B9C0C8'}}>
              {m.w}{' '}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- Intercalaire */

const Intercalaire: React.FC<{p: Partie; t: number}> = ({p, t}) => {
  const D = 1.7;
  const loc = t - p.at;
  if (loc < 0 || loc > D) return null;
  const ent = app(t, p.at, 0.35);
  const sor = 1 - app(t, p.at + D - 0.35, 0.35);
  const r = Math.max(0, Math.min(ent, sor)) * 1400;
  return (
    <AbsoluteFill style={{clipPath: `circle(${r}px at 540px 960px)`, background: 'radial-gradient(circle at 50% 45%, #1F3D66 0%, #0B1A30 70%)', zIndex: 45}}>
      <div style={{position: 'absolute', left: 540 - 330, top: 960 - 330, transform: `rotate(${loc * 40}deg)`}}>
        <Roue r={330} rot={0} anneau />
      </div>
      <div style={{position: 'absolute', left: 540 - 268, top: 960 - 268, width: 536, height: 536, borderRadius: 268, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 60px #0008'}}>
        <div style={{fontFamily: sansFont, fontWeight: 800, letterSpacing: 8, fontSize: 24, color: K.gris}}>PARTIE</div>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 150, color: K.navy, lineHeight: 1}}>{String(p.n).padStart(2, '0')}</div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontWeight: 700, fontSize: 44, color: K.navy, textAlign: 'center', width: 420, lineHeight: 1.15, marginTop: 10}}>{p.titre}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- Composition */

export const Epure: React.FC<{scenes: Scene[]; parties: Partie[]; phrases: {s: number; e: number; mots: Mot[]}[]; sortie: React.ReactNode; finAt: number}> = ({scenes, parties, phrases, sortie, finAt}) => {
  const t = useT();
  const idx = Math.max(0, scenes.findIndex((s) => t >= s.at && t < s.fin));
  const s = t >= finAt ? scenes[scenes.length - 1] : scenes[idx];
  const prev = scenes[Math.max(0, scenes.indexOf(s) - 1)];
  // rotation des roues vers l'étape PDCA courante
  const cible = (k: Pdca) => -PDCA[k].i * 90;
  const k = app(t, s.at, 0.9);
  let r0 = cible(prev.pdca);
  let r1 = cible(s.pdca);
  if (r1 - r0 > 180) r1 -= 360;
  if (r0 - r1 > 180) r1 += 360;
  const rot = r0 + (r1 - r0) * k + Math.sin(t * 0.6) * 3;
  const sortieOn = t >= finAt;
  const fondu = app(t, s.at, 0.3);
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #FFFFFF 0%, ${K.papier} 60%, #EEF1F5 100%)`, overflow: 'hidden'}}>
      {/* roues : quartier courant tourné vers l'intérieur (haut-droite : vers bas-gauche ; bas-gauche : vers haut-droite) */}
      <div style={{position: 'absolute', left: 1080 - 210, top: -250, zIndex: 3}}>
        <Roue r={290} rot={rot + 180} actif={s.pdca} />
      </div>
      <div style={{position: 'absolute', left: -370, top: 1920 - 330, zIndex: 3}}>
        <Roue r={290} rot={rot} actif={s.pdca} />
      </div>
      {!sortieOn && (
        <>
          <EnTete s={s} t={t} />
          {s.etape ? <Etapes n={s.etape} t={t} at={s.at} /> : null}
          <Titre key={s.at} s={s} t={t} />
          <div key={`c${s.at}`} style={{position: 'absolute', left: 50, right: 50, top: s.etape ? 470 : 420, bottom: 1920 - 1345, opacity: fondu, zIndex: 6, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
            {s.contenu(t)}
          </div>
          <Metro s={s} t={t} />
          <Iso s={s} t={t} />
          <SousTitre phrases={phrases} t={t} />
        </>
      )}
      {sortieOn && sortie}
      {/* barre de progression */}
      <div style={{position: 'absolute', left: 22, bottom: 22, height: 7, width: `${(t / (finAt + 3)) * 1036}px`, background: `linear-gradient(90deg, ${K.bleu}, ${K.vert}, ${K.jaune}, ${K.rouge})`, zIndex: 51}} />
      {parties.map((p) => (
        <Intercalaire key={p.n} p={p} t={t} />
      ))}
      <Ruban />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- Blocs de contenu */

export const ombre = '0 10px 28px #0E2A5C22';
export const Photo: React.FC<{src: string; at: number; tag?: string; tagAt?: number; h?: number; t: number; couleur?: string}> = ({src, at, tag, tagAt, h = 400, t, couleur = K.rouge}) => {
  const z = 1.08 - 0.06 * app(t, at, 4);
  return (
    <Pop at={at} style={{position: 'relative', height: h, borderRadius: 22, overflow: 'hidden', boxShadow: ombre, border: '8px solid #fff', outline: `3px dashed ${couleur}`, outlineOffset: 4}}>
      <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`}} />
      {tag && (
        <div style={{position: 'absolute', left: 18, top: 18, background: couleur, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 22, letterSpacing: 2, padding: '8px 16px', borderRadius: 6, opacity: app(t, tagAt ?? at + 0.4, 0.3), transform: `scale(${0.8 + 0.2 * app(t, tagAt ?? at + 0.4, 0.3)})`, transformOrigin: 'left center'}}>
          {tag}
        </div>
      )}
    </Pop>
  );
};

export const Icone: React.FC<{nom: string; taille?: number}> = ({nom, taille = 90}) => <Img src={staticFile(`fluent/${nom}.png`)} style={{width: taille, height: taille, objectFit: 'contain'}} />;

export const Carte: React.FC<{at: number; icone: string; label: string; n?: number; couleur?: string; t: number; coche?: number; croix?: boolean; w?: number}> = ({at, icone, label, n, couleur = K.rouge, t, coche, croix, w = 300}) => (
  <Pop at={at} style={{position: 'relative', width: w, background: '#fff', borderRadius: 20, boxShadow: ombre, borderBottom: `6px solid ${couleur}`, padding: '26px 14px 20px', textAlign: 'center'}}>
    {n !== undefined && <div style={{position: 'absolute', left: -12, top: -12, width: 40, height: 40, borderRadius: 20, background: couleur, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 20, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>}
    {coche !== undefined && (
      <div style={{position: 'absolute', right: -12, top: -12, width: 44, height: 44, borderRadius: 22, background: croix ? K.rouge : K.vert, color: '#fff', fontSize: 26, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${app(t, coche, 0.25)})`}}>{croix ? '✕' : '✓'}</div>
    )}
    <Icone nom={icone} />
    <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 26, color: K.texte, marginTop: 10, lineHeight: 1.2}}>{label}</div>
  </Pop>
);

export const Pilule: React.FC<{at: number; txt: string; couleur?: string; icone?: string; barre?: number; t: number; taille?: number}> = ({at, txt, couleur = K.rouge, icone, barre, t, taille = 30}) => (
  <Pop at={at} style={{display: 'inline-flex', alignItems: 'center', gap: 14, background: '#fff', border: `3px solid ${couleur}`, borderRadius: 50, padding: '12px 28px', boxShadow: ombre, position: 'relative'}}>
    {icone && <Icone nom={icone} taille={48} />}
    <span style={{fontFamily: sansFont, fontWeight: 800, fontSize: taille, color: couleur}}>{txt}</span>
    {barre !== undefined && <div style={{position: 'absolute', left: 16, top: '50%', height: 6, background: K.rouge, borderRadius: 3, width: `calc(${app(t, barre, 0.35) * 100}% - 32px)`, transform: 'rotate(-4deg)'}} />}
  </Pop>
);

export const Ligne: React.FC<{at: number; n: number; icone: string; txt: string; t: number; badge?: string; badgeAt?: number; couleur?: string}> = ({at, n, icone, txt, t, badge, badgeAt, couleur = K.vert}) => (
  <Pop at={at} dy={0} style={{display: 'flex', alignItems: 'center', gap: 20, background: '#fff', borderRadius: 16, boxShadow: '0 6px 16px #0E2A5C18', padding: '20px 22px', marginBottom: 22, transform: undefined}}>
    <div style={{width: 42, height: 42, borderRadius: 21, background: couleur, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 21, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
    <Icone nom={icone} taille={62} />
    <div style={{flex: 1, fontFamily: sansFont, fontWeight: 700, fontSize: 29, color: K.texte, lineHeight: 1.2}}>{txt}</div>
    {badge && (
      <div style={{border: `3px solid ${couleur}`, color: couleur, fontFamily: sansFont, fontWeight: 900, fontSize: 22, borderRadius: 8, padding: '4px 10px', transform: `rotate(-6deg) scale(${app(t, badgeAt ?? at + 0.5, 0.2)})`}}>{badge}</div>
    )}
  </Pop>
);
