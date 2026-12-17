import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile} from 'remotion';
import {easeOut, prog, useT} from '../anim';
import {sansFont, s} from '../theme';
import {Effaceur, MAIN} from '../dicotb/DicoTableauBlanc';
import {Main, TB} from './TableauBlanc';

/**
 * Couverture accrocheuse des capsules tableau blanc : bandeau « CAPSULE QHSE », titre géant écrit au feutre
 * (passages *entre astérisques* en orange, soulignés à main levée), éventail de 3 illustrations façon
 * post-it, pastille d'accroche et la main posée au bout du soulignement. Affichée au début de la vidéo
 * (elle sert aussi de vignette), puis effacée d'un coup d'effaceur.
 */
export const DUREE_COUVERTURE = 1.2;
const ORANGE = TB.etiquette;

export type CouvertureProps = {lignes: string[]; badge: string; accroche: string; images: string[]; modele?: 'collage' | 'dico' | 'duel' | 'parcours' | 'metier' | 'sigles' | 'roles' | 'temple' | 'grille' | 'permis' | 'pictos'; mots?: string[]};

const Ligne: React.FC<{texte: string; taille: number}> = ({texte, taille}) => {
  const morceaux = texte.split('*');
  return (
    <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: taille, lineHeight: 1.02, color: TB.encre, letterSpacing: -2, textAlign: 'center', whiteSpace: 'nowrap'}}>
      {morceaux.map((m, i) => (
        <span key={i} style={i % 2 ? {color: ORANGE} : undefined}>
          {m}
        </span>
      ))}
    </div>
  );
};

const NAVY = '#0D2B6B';
const VERT = '#1F9D55';


/** Zone blanche sous le logo (au-dessus de la courbe verte du cadre), pour garder le logo lisible sur fond coloré. */
const ZoneLogo: React.FC = () => (
  <svg width={1080} height={300} style={{position: 'absolute', left: 0, top: 0}}>
    <path d="M 0 0 L 470 0 C 452 150 430 236 340 252 C 250 268 110 258 0 266 Z" fill="#fff" />
  </svg>
);

/** Dictionnaire : fond marine, titre blanc, mosaïque de tuiles-sigles orange et blanches qui tombent. */
const CouvDico: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #173E8C, ${NAVY} 70%)`}}>
    <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 100, lineHeight: 1.02, color: '#fff', letterSpacing: -2}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: '#FF8A5B'} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 44, color: '#CFE0FF', marginTop: 24}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: mots.length === 9 ? 270 : 60, right: mots.length === 9 ? 270 : 60, top: mots.some((m) => m.length > 9) ? 680 : 800, display: 'flex', flexWrap: 'wrap', gap: mots.some((m) => m.length > 9) ? 16 : 22, justifyContent: 'center'}}>
        {mots.map((m, i) => {
          const p = prog(t, i * 0.04, 0.25 + i * 0.04, easeOut);
          return (
            <div key={m} style={{background: i % 3 === 0 ? ORANGE : '#fff', color: i % 3 === 0 ? '#fff' : NAVY, fontFamily: sansFont, fontWeight: 900, fontSize: mots.some((m) => m.length > 9) ? 46 : 64, padding: mots.some((m) => m.length > 9) ? '12px 24px' : '18px 30px', borderRadius: 18, boxShadow: '0 10px 0 rgba(0,0,0,0.25)', transform: `rotate(${((i * 37) % 9) - 4}deg) translateY(${(1 - p) * -60}px)`, opacity: p}}>
              {m}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 540, top: 1380, width: 330, height: 330, transform: 'translate(-50%, -50%) rotate(-4deg)', background: '#fff', borderRadius: 22, padding: 12, boxSizing: 'border-box', border: `6px solid ${ORANGE}`}}>
        <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1580, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: ORANGE, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 42, padding: '14px 34px', borderRadius: 999}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Duel : écran coupé en deux (marine / orange), deux mots géants face à face, pastille VS au centre. */
const CouvDuel: React.FC<CouvertureProps> = ({accroche, badge, images, mots = ['A', 'B']}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 540, background: NAVY}} />
    <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: 540, background: ORANGE}} />
    <ZoneLogo />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 46, color: '#fff'}}>{accroche}</div>
    {[0, 1].map((i) => (
      <div key={i} style={{position: 'absolute', left: i ? 540 : 0, width: 540, top: 470, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: Math.min(80, Math.floor(470 / (mots[i].length * 0.68))), color: '#fff', letterSpacing: -1}}>{mots[i]}</div>
        <div style={{marginTop: 50, width: 400, height: 400, background: '#fff', borderRadius: 24, padding: 12, boxSizing: 'border-box', transform: `rotate(${i ? 4 : -4}deg)`, boxShadow: '0 24px 40px rgba(0,0,0,0.3)'}}>
          <Img src={staticFile(images[i])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
      </div>
    ))}
    <div style={{position: 'absolute', left: 540, top: 1270, width: 210, height: 210, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: '#fff', border: `12px solid ${TB.encre}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 96, color: TB.encre}}>VS</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1450, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#fff', color: TB.encre, fontFamily: sansFont, fontWeight: 900, fontSize: 48, padding: '16px 36px', borderRadius: 16, boxShadow: '0 12px 24px rgba(0,0,0,0.25)'}}>
        {badge.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: ORANGE} : undefined}>{m}</span>)}
      </div>
    </div>
  </AbsoluteFill>
);

/** Parcours : fond vert, titre blanc, chemin en pointillés du premier jour (induction) au quotidien (sensibilisation). */
const CouvParcours: React.FC<CouvertureProps> = ({lignes, accroche, badge, images, mots = ['', '']}) => (
  <AbsoluteFill style={{background: `linear-gradient(165deg, #23B26A, ${VERT} 55%, #137A40)`}}>
    <ZoneLogo />
    <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center'}}>
      {lignes.map((l, i) => (
        <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: i ? 96 : 140, lineHeight: 1.02, color: '#fff', letterSpacing: -2}}>
          {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: '#FFE08A'} : undefined}>{m}</span>)}
        </div>
      ))}
      <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 42, color: '#E6FFF0', marginTop: 20}}>{accroche}</div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <path d="M 250 1080 C 420 1350, 660 900, 830 1180" fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" />
    </svg>
    {[0, 1].map((i) => (
      <div key={i} style={{position: 'absolute', left: i ? 830 : 250, top: i ? 1150 : 1030, transform: `translate(-50%, -50%) rotate(${i ? 5 : -5}deg)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{background: TB.encre, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 34, padding: '8px 22px', borderRadius: 999, marginBottom: 14}}>{mots[i]}</div>
        <div style={{width: 380, height: 380, background: '#fff', borderRadius: 24, padding: 12, boxSizing: 'border-box', boxShadow: '0 24px 40px rgba(0,0,0,0.3)'}}>
          <Img src={staticFile(images[i])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
      </div>
    ))}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1520, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: '#FFE08A', color: TB.encre, fontFamily: sansFont, fontWeight: 900, fontSize: 48, padding: '16px 36px', borderRadius: 16, transform: 'rotate(-1.5deg)'}}>{badge.replace(/\*/g, '')}</div>
    </div>
  </AbsoluteFill>
);


/** Métier : fond anthracite, grosses tuiles-lettres Q H S E de 4 couleurs, portrait du métier si fourni. */
const CouvMetier: React.FC<CouvertureProps> = ({lignes, accroche, badge, images, mots = []}) => {
  const t = useT();
  const couleurs = ['#2F6FDE', '#1FA67A', '#E0453A', '#F2A93B'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, #3A4150, #1C2029 75%)'}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: ORANGE, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 34, letterSpacing: 5, padding: '10px 28px', borderRadius: 999}}>{accroche.toUpperCase()}</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 430, textAlign: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 112, color: '#fff', letterSpacing: -2}}>{lignes[0]}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 590, display: 'flex', justifyContent: 'center', gap: 22}}>
        {mots.map((m, i) => {
          const p = prog(t, i * 0.06, 0.3 + i * 0.06, easeOut);
          return (
            <div key={m} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateY(${(1 - p) * -80}px) rotate(${(i % 2 ? 4 : -4) * (1 - p)}deg)`, opacity: p}}>
              <div style={{width: 210, height: 230, borderRadius: 30, background: couleurs[i % 4], boxShadow: '0 16px 0 rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: sansFont, fontWeight: 900, fontSize: 170, color: '#fff'}}>{m[0]}</div>
              <div style={{marginTop: 26, fontFamily: sansFont, fontWeight: 800, fontSize: 30, color: '#fff'}}>{m}</div>
            </div>
          );
        })}
      </div>
      {images[0] && (
        <div style={{position: 'absolute', left: 540, top: 1270, width: 420, height: 420, transform: 'translate(-50%, -50%) rotate(-3deg)', background: '#fff', borderRadius: 26, padding: 14, boxSizing: 'border-box', border: `6px solid ${ORANGE}`}}>
          <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: images[0] ? 1530 : 1100, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#fff', color: '#1C2029', fontFamily: sansFont, fontWeight: 900, fontSize: 48, padding: '16px 36px', borderRadius: 16, transform: 'rotate(-1.5deg)'}}>
          {badge.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: ORANGE} : undefined}>{m}</span>)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Couverture: React.FC<CouvertureProps> = (props) => {
  if (props.modele === 'permis') return <CouvPermis {...props} />;
  if (props.modele === 'pictos') return <CouvPictos {...props} />;
  if (props.modele === 'grille') return <CouvGrille {...props} />;
  if (props.modele === 'temple') return <CouvTemple {...props} />;
  if (props.modele === 'roles') return <CouvRoles {...props} />;
  if (props.modele === 'sigles') return <CouvSigles {...props} />;
  if (props.modele === 'metier') return <CouvMetier {...props} />;
  if (props.modele === 'dico') return <CouvDico {...props} />;
  if (props.modele === 'duel') return <CouvDuel {...props} />;
  if (props.modele === 'parcours') return <CouvParcours {...props} />;
  return <CouvCollage {...props} />;
};

const CouvCollage: React.FC<CouvertureProps> = ({lignes, badge, accroche, images}) => {
  const t = useT();
  const taille = Math.min(150, Math.floor(980 / (Math.max(...lignes.map((l) => l.replace(/\*/g, '').length)) * 0.62)));
  const yTitre = 420;
  const ySoul = yTitre + lignes.length * taille * 1.02 + 8;
  const angles = [-9, 3, 10];
  const yImg = ySoul + 470;
  const pos: [number, number][] = [[250, yImg + 50], [540, yImg - 20], [830, yImg + 60]];
  const pop = (i: number) => prog(t, 0.0 + i * 0.06, 0.25 + i * 0.06, easeOut);
  return (
    <AbsoluteFill style={{background: TB.fond}}>
      {/* trame de tableau blanc très légère */}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#E9E6DF 1.4px, transparent 1.4px)', backgroundSize: '34px 34px', opacity: 0.8}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: ORANGE, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 34, letterSpacing: 6, padding: '12px 30px', borderRadius: 999, transform: 'rotate(-2deg)'}}>CAPSULE QHSE</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: yTitre}}>
        {lignes.map((l, i) => (
          <Ligne key={i} texte={l} taille={taille} />
        ))}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <path d={`M 170 ${ySoul} C 380 ${ySoul + 16}, 650 ${ySoul - 10}, 910 ${ySoul + 10}`} fill="none" stroke={ORANGE} strokeWidth={14} strokeLinecap="round" />
      </svg>
      <div style={{position: 'absolute', left: 70, right: 70, top: ySoul + 44, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: accroche.length > 32 ? 40 : 46, lineHeight: 1.2, color: '#3A3A3A'}}>{accroche}</div>
      {images.map((src, i) => {
        const p = pop(i);
        return (
          <div key={src} style={{position: 'absolute', left: pos[i][0], top: pos[i][1], width: 380, height: 380, transform: `translate(-50%, -50%) rotate(${angles[i]}deg) scale(${0.85 + 0.15 * p})`, background: '#fff', borderRadius: 18, padding: 12, boxSizing: 'border-box', boxShadow: '0 22px 40px rgba(0,0,0,0.22)', border: '3px solid #111', zIndex: i === 1 ? 3 : 2}}>
            <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: yImg + 330, display: 'flex', justifyContent: 'center', zIndex: 4}}>
        <div ref={undefined} style={{position: 'relative'}}>
        <div style={{background: TB.encre, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 40, padding: '16px 34px', borderRadius: 16, transform: 'rotate(1.5deg)', boxShadow: '0 12px 24px rgba(0,0,0,0.25)'}}>
          {badge.split('*').map((m, i) => (
            <span key={i} style={i % 2 ? {color: '#F2A07D'} : undefined}>
              {m}
            </span>
          ))}
        </div>
        </div>
      </div>
      <Main x={800} y={yImg + 395} main={MAIN} />
    </AbsoluteFill>
  );
};

/** Affiche la couverture puis décale tout le contenu (voix comprise) de DUREE_COUVERTURE. */
export const AvecCouverture: React.FC<{couverture: CouvertureProps; children: React.ReactNode; cadre?: React.ReactNode}> = ({couverture, children, cadre}) => (
  <AbsoluteFill style={{background: TB.fond}}>
    <Sequence from={s(DUREE_COUVERTURE)} layout="none">
      {children}
    </Sequence>
    <Sequence durationInFrames={s(DUREE_COUVERTURE)} layout="none">
      <Couverture {...couverture} />
      <Effaceur at={DUREE_COUVERTURE - 0.34} />
    </Sequence>
    {cadre}
  </AbsoluteFill>
);

/** Sigles : fond orange, petit tableau blanc incliné couvert de sigles écrits au feutre (marine / orange), titre blanc géant, illustration en vignette. */
const CouvSigles: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  const cols = 4;
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, #F07A3C, ${ORANGE} 60%, #C9431A)`}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 120, lineHeight: 0.98, color: '#fff', letterSpacing: -3, textShadow: '0 8px 0 rgba(0,0,0,0.18)'}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: NAVY} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 42, color: '#FFE7D6', marginTop: 18}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: 70, width: 940, top: 720, height: 640, background: '#fff', borderRadius: 26, border: '14px solid #D9DCE3', boxShadow: '0 22px 0 rgba(0,0,0,0.22)', transform: 'rotate(-2.5deg)', boxSizing: 'border-box', padding: '34px 30px', display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, alignContent: 'space-around', justifyItems: 'center'}}>
        {mots.map((m, i) => {
          const p = prog(t, i * 0.01, 0.18 + i * 0.01, easeOut);
          return (
            <div key={m} style={{fontFamily: sansFont, fontWeight: 900, fontSize: m.length > 4 ? 52 : 64, color: i % 3 === 1 ? ORANGE : NAVY, transform: `rotate(${((i * 53) % 11) - 5}deg) scale(${0.6 + 0.4 * p})`, opacity: p, letterSpacing: -1}}>
              {m}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 690, top: 1300, width: 330, height: 330, transform: 'rotate(5deg)', background: '#fff', borderRadius: 22, padding: 12, boxSizing: 'border-box', border: `6px solid ${NAVY}`}}>
        <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', left: 70, top: 1460}}>
        <div style={{background: NAVY, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 44, padding: '16px 34px', borderRadius: 999, transform: 'rotate(-3deg)'}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Rôles : fond marine en diagonale, « 10 » géant jaune, liste numérotée des rôles en pastilles, illustration en vignette. */
const CouvRoles: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  const JAUNE = '#FFD23F';
  return (
    <AbsoluteFill style={{background: `linear-gradient(155deg, #1A4AA8, ${NAVY} 55%, #071A45)`}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: sansFont, fontWeight: 900, fontSize: 330, lineHeight: 1, color: JAUNE, letterSpacing: -14, textShadow: '0 14px 0 rgba(0,0,0,0.3)'}}>{mots.length}</div>
      <div style={{position: 'absolute', left: 470, right: 50, top: 340}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 76, lineHeight: 1.04, color: '#fff', letterSpacing: -1}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: JAUNE} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 36, color: '#CFE0FF', marginTop: 14}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: 60, top: 740, width: 600, display: 'flex', flexDirection: 'column', gap: 30}}>
        {mots.map((m, i) => {
          const p = prog(t, i * 0.02, 0.2 + i * 0.02, easeOut);
          return (
            <div key={m} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateX(${(1 - p) * -80}px)`}}>
              <div style={{width: 70, height: 70, borderRadius: 999, background: i % 2 ? '#fff' : ORANGE, color: i % 2 ? NAVY : '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 46, color: '#fff'}}>{m}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 640, top: 1010, width: 400, height: 400, transform: 'rotate(4deg)', background: '#fff', borderRadius: 24, padding: 12, boxSizing: 'border-box', border: `7px solid ${JAUNE}`}}>
        <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', left: 650, top: 1500}}>
        <div style={{background: JAUNE, color: NAVY, fontFamily: sansFont, fontWeight: 900, fontSize: 40, padding: '14px 28px', borderRadius: 16, transform: 'rotate(-3deg)', width: 340, textAlign: 'center'}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Temple : fond crème, fronton marine portant le titre, 4 piliers colorés (une lettre + un mot chacun), socle, illustration en médaillon. */
const CouvTemple: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  const couleurs = ['#2F6FDE', '#1FA67A', '#E0453A', '#3E9B3A'];
  const n = mots.length || 4;
  const larg = 200, gap = (940 - n * larg) / (n - 1);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #FFFDF6, #F1E9D6 80%)'}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: sansFont, fontWeight: 800, fontSize: 40, color: ORANGE}}>{accroche}</div>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <polygon points="540,370 1030,640 50,640" fill={NAVY} />
        <rect x={40} y={640} width={1000} height={36} fill="#0A2152" />
        <rect x={40} y={1310} width={1000} height={40} fill="#0A2152" />
        <rect x={10} y={1350} width={1060} height={40} fill={NAVY} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: i ? 58 : 84, lineHeight: 1.05, color: '#fff', letterSpacing: -1}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: '#FFD23F'} : undefined}>{m}</span>)}
          </div>
        ))}
      </div>
      {mots.map((m, i) => {
        const p = prog(t, i * 0.05, 0.3 + i * 0.05, easeOut);
        return (
          <div key={m} style={{position: 'absolute', left: 70 + i * (larg + gap), top: 676 + (1 - p) * 634, width: larg, height: 634 * p, overflow: 'hidden', background: couleurs[i % 4], boxShadow: 'inset -18px 0 0 rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box'}}>
            <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 150, lineHeight: 1, color: '#fff'}}>{m[0]}</div>
            <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: m.length > 10 ? 22 : 30, color: '#fff', marginTop: 10}}>{m}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 540, top: 1470, width: 300, height: 300, transform: 'translate(-50%, 0) rotate(-3deg)', background: '#fff', borderRadius: 24, padding: 10, boxSizing: 'border-box', border: `6px solid ${ORANGE}`}}>
        <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1405, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: ORANGE, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 40, padding: '12px 30px', borderRadius: 999, zIndex: 2}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Grille : le tableau récapitulatif en miniature, fond marine, 4 lignes colorées « norme = domaine ». */
export const COULEURS_GRILLE = ['#2F6FDB', '#2E9B3E', '#E8772E', '#8A4FD0'];
/** palette des tableaux à 9 normes */
export const COULEURS_9 = ['#2F6FDB', '#2E9B3E', '#E8772E', '#C0392B', '#16A085', '#C98A00', '#34495E', '#C2185B', '#8A4FD0'];
const CouvGrille: React.FC<CouvertureProps> = ({lignes, badge, accroche, mots = []}) => {
  const t = useT();
  const dense = mots.length > 5;
  const pal = dense ? COULEURS_9 : COULEURS_GRILLE;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #173E8C, ${NAVY} 70%)`}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 320, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 104, lineHeight: 1.02, color: '#fff', letterSpacing: -2}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: '#FF8A5B'} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 42, color: '#CFE0FF', marginTop: 20}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: dense ? 700 : 760, background: '#fff', borderRadius: 26, padding: dense ? '14px 26px' : '26px 30px', boxShadow: '0 16px 0 rgba(0,0,0,0.25)', transform: 'rotate(-1.5deg)'}}>
        {mots.map((m, i) => {
          const [norme, sens] = m.split('|');
          const p = prog(t, 0.03 + i * (dense ? 0.025 : 0.06), (dense ? 0.15 : 0.3) + i * (dense ? 0.025 : 0.06), easeOut);
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 22, padding: dense ? '9px 0' : '20px 0', borderTop: i ? '3px dashed #D5D5D0' : 'none', opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
              <div style={{background: pal[i % pal.length], color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: dense ? 32 : 50, padding: dense ? '6px 14px' : '10px 20px', borderRadius: 14, whiteSpace: 'nowrap', minWidth: dense ? 290 : 300, textAlign: 'center'}}>{norme}</div>
              <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: dense ? 30 : 38, color: TB.encre, lineHeight: 1.1}}>= {sens}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: dense ? 1640 : 1600, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: ORANGE, color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 42, padding: '14px 34px', borderRadius: 999}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Pictos : les 9 pictogrammes de danger en grand, en grille 3 × 3 sur fond marine, avec leur code sous chacun. */
const CouvPictos: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #173E8C, ${NAVY} 70%)`}}>
      <ZoneLogo />
      <div style={{position: 'absolute', left: 0, right: 0, top: 290, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 92, lineHeight: 1.02, color: '#fff', letterSpacing: -2}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: '#FF5A4E'} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 40, color: '#CFE0FF', marginTop: 14}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 560, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18}}>
        {images.slice(0, 9).map((im, i) => {
          const p = prog(t, 0.02 + i * 0.02, 0.16 + i * 0.02, easeOut);
          return (
            <div key={i} style={{background: '#fff', borderRadius: 24, padding: '10px 10px 6px', textAlign: 'center', boxShadow: '0 10px 0 rgba(0,0,0,0.25)', transform: `scale(${0.6 + 0.4 * p})`, opacity: p}}>
              <Img src={staticFile(im)} style={{width: '100%', display: 'block'}} />
              <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 30, color: TB.encre, marginTop: -4}}>{mots[i] ?? ''}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1680, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: '#E3000F', color: '#fff', fontFamily: sansFont, fontWeight: 900, fontSize: 42, padding: '14px 34px', borderRadius: 999}}>{badge.replace(/\*/g, '')}</div>
      </div>
    </AbsoluteFill>
  );
};

/** Permis : bandes de chantier jaune/noir, feuille « permis de travail » à cases cochées et tampon rouge « AUTORISÉ ». */
const CouvPermis: React.FC<CouvertureProps> = ({lignes, badge, accroche, images, mots = []}) => {
  const t = useT();
  const JAUNE = '#FFC928';
  const bande = (top: number) => (
    <div style={{position: 'absolute', left: 0, right: 0, top, height: 46, background: `repeating-linear-gradient(-45deg, ${JAUNE} 0 34px, #161616 34px 68px)`}} />
  );
  const tampon = prog(t, 0.2, 0.32, easeOut);
  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg, #173E8C, ${NAVY} 60%, #06153A)`}}>
      <ZoneLogo />
      {bande(292)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center'}}>
        {lignes.map((l, i) => (
          <div key={i} style={{fontFamily: sansFont, fontWeight: 900, fontSize: 98, lineHeight: 1.02, color: '#fff', letterSpacing: -2}}>
            {l.split('*').map((m, k) => <span key={k} style={k % 2 ? {color: JAUNE} : undefined}>{m}</span>)}
          </div>
        ))}
        <div style={{fontFamily: sansFont, fontWeight: 700, fontSize: 40, color: '#CFE0FF', marginTop: 16}}>{accroche}</div>
      </div>
      <div style={{position: 'absolute', left: 70, top: 740, width: 600, background: '#fff', borderRadius: 18, padding: '26px 30px', transform: 'rotate(-3deg)', boxShadow: '0 18px 0 rgba(0,0,0,0.3)'}}>
        <div style={{fontFamily: sansFont, fontWeight: 900, fontSize: 38, color: NAVY, borderBottom: `5px solid ${ORANGE}`, paddingBottom: 10, marginBottom: 14}}>PERMIS DE TRAVAIL</div>
        {mots.map((m, i) => {
          const p = prog(t, 0.04 + i * 0.03, 0.12 + i * 0.03, easeOut);
          return (
            <div key={m} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: i ? '2px dashed #D5D5D0' : 'none'}}>
              <div style={{width: 46, height: 46, border: `4px solid ${NAVY}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width={34} height={30} viewBox="0 0 34 30" style={{opacity: p}}><polyline points="3,16 12,26 31,3" fill="none" stroke="#1F9D55" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div style={{fontFamily: sansFont, fontWeight: 800, fontSize: 40, color: TB.encre}}>{m}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 650, top: 1020, width: 380, height: 380, transform: 'rotate(5deg)', background: '#fff', borderRadius: 24, padding: 12, boxSizing: 'border-box', border: `7px solid ${JAUNE}`}}>
        <Img src={staticFile(images[0])} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1520, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: JAUNE, color: NAVY, fontFamily: sansFont, fontWeight: 900, fontSize: 42, padding: '14px 34px', borderRadius: 999}}>{badge.replace(/\*/g, '')}</div>
      </div>
      <div style={{position: 'absolute', left: 100, top: 1290, transform: `rotate(-14deg) scale(${2.2 - 1.2 * tampon})`, opacity: tampon, border: '9px solid #D62828', color: '#D62828', borderRadius: 18, padding: '8px 26px', fontFamily: sansFont, fontWeight: 900, fontSize: 74, letterSpacing: 4, background: 'rgba(255,255,255,0.85)'}}>AUTORISÉ</div>
      {bande(1640)}
    </AbsoluteFill>
  );
};
