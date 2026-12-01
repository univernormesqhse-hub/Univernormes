import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {GraduationCap, ClipboardCheck, MessagesSquare, Handshake} from 'lucide-react';
import {FPS} from '../theme';

/**
 * Arrière-plan de profil TikTok UNIVERSNORMES (1920 × 1080).
 * Zone réellement visible dans l'appli (relevée sur capture) : bande y ≈ 310 → 640.
 * Au-dessus : barre d'état ; en dessous : nom du compte et bulle « Quoi de neuf ? » ;
 * à gauche (x < 215, y 405 → 555) le crayon ; à droite (x > 1310, y 405 → 565) les boutons.
 * Tout le contenu utile (mots + roue de Deming) est donc placé dans cette bande.
 */
const NAVY = '#0E2A5C';
const GOLD = '#F2B705';
const SERIF = "Cambria, 'Caladea', Georgia, serif";
type W = {w: string; I: React.FC<{size?: number; color?: string; strokeWidth?: number}>; c: string};
const ROWS: W[][] = [
  [{w: 'Formation', I: GraduationCap, c: '#1F5BD8'}],
  [{w: 'Audit', I: ClipboardCheck, c: '#14A35A'}],
  [{w: 'Coaching', I: MessagesSquare, c: '#F28C28'}],
  [{w: '& Accompagnement', I: Handshake, c: '#7A3EB1'}],
];
export const COUVERTURE_TIKTOK_FRAMES = 8 * FPS;
// roue de Deming à la place de la médaille, dans la bande visible
const WX = 572;
const WY = 472;
const WS = 192;
const COL_X = 912; // centre horizontal de la colonne de cartes, entre la roue et le panneau de droite
const COL_Y = 312;
// photos réelles détourées (dossier public, déjà fournies pour les capsules)
const PH_H = 900;
const MAN = {src: 'edifice-acteurs/b02.png', x: 332, y: 292};
const WOMAN = {src: 'piliers-acteurs/a01.png', x: 1302, y: 292};

const Card: React.FC<{d: W; k: number}> = ({d, k}) => {
  const f = useCurrentFrame();
  const st = Math.round((0.6 + k * 0.4) * FPS);
  const sp = spring({frame: f - st, fps: FPS, config: {damping: 13, stiffness: 140, mass: 0.8}});
  const {w, I, c} = d;
  const bar = interpolate(f - st, [8, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const shine = interpolate(f, [Math.round((4.4 + k * 0.15) * FPS), Math.round((5.2 + k * 0.15) * FPS)], [-30, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{opacity: Math.min(1, sp * 1.4), transform: `translateY(${(1 - sp) * 60}px) scale(${0.7 + 0.3 * sp})`}}>
      <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `4px solid ${NAVY}`, borderRadius: 18, boxShadow: `7px 7px 0 ${GOLD}`, padding: '7px 22px 7px 10px'}}>
        <div style={{width: 50, height: 50, borderRadius: 25, background: c, border: `3px solid ${NAVY}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <I size={27} color="#fff" strokeWidth={2.4} />
        </div>
        <div>
          <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 37, color: NAVY, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{w}</div>
          <div style={{height: 5, borderRadius: 3, background: c, width: `${bar * 100}%`, marginTop: 3}} />
        </div>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${shine}%`, width: 60, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </div>
  );
};

const Person: React.FC<{p: {src: string; x: number; y: number}; at: number; dir: number}> = ({p, at, dir}) => {
  const f = useCurrentFrame();
  const sp = spring({frame: f - Math.round(at * FPS), fps: FPS, config: {damping: 16, stiffness: 110}});
  return (
    <Img src={staticFile(p.src)} style={{position: 'absolute', top: p.y, left: p.x, height: PH_H, transform: `translateX(-50%) translateX(${(1 - sp) * dir * 120}px)`, opacity: sp, filter: 'drop-shadow(0 0 2px rgba(242,183,5,0.9)) drop-shadow(0 18px 22px rgba(0,0,0,0.45))'}} />
  );
};

const Panel: React.FC<{side: 'left' | 'right'; edge: number; fadeW: number}> = ({side, edge, fadeW}) => {
  const left = side === 'left';
  const solid = left ? edge : 1920 - edge;
  const g = left ? 'to right' : 'to left';
  return (
    <div style={{position: 'absolute', top: 0, bottom: 0, [side]: 0, width: solid + fadeW, background: `linear-gradient(${g}, #0B2250 0px, #0E2A5C ${solid * 0.6}px, #12336E ${solid}px, rgba(18,51,110,0) ${solid + fadeW}px)`}}>
      <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at ${left ? '55%' : '45%'} 42%, rgba(242,183,5,0.22), transparent 55%)`}} />
    </div>
  );
};

export const CouvertureTiktok: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, COUVERTURE_TIKTOK_FRAMES], [1.0, 1.03]);
  const fade = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const wIn = spring({frame: f - 4, fps: FPS, config: {damping: 12, stiffness: 120}});
  const glow = interpolate(f, [0, 30], [0, 0.6], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#F6F1E6', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '960px 470px', opacity: fade}}>
        <Img src={staticFile('couverture-tiktok/fond-sans-roue.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}} />
      </div>
      <Panel side="left" edge={525} fadeW={130} />
      <Panel side="right" edge={1305} fadeW={150} />
      {/* roue de Deming (PDCA) qui tourne en continu : un tour complet sur la durée, pour une boucle sans à-coup */}
      <Img src={staticFile('couverture-tiktok/roue-deming.png')} style={{position: 'absolute', left: WX - WS / 2, top: WY - WS / 2, width: WS, height: WS, filter: 'drop-shadow(0 10px 14px rgba(14,42,92,0.28))', transform: `scale(${wIn}) rotate(${(f / COUVERTURE_TIKTOK_FRAMES) * 360}deg)`}} />
      <Person p={MAN} at={0.3} dir={-1} />
      <Person p={WOMAN} at={0.45} dir={1} />
      <div style={{position: 'absolute', left: COL_X - 300, top: 270, width: 600, height: 420, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,253,246,${glow}), transparent)`}} />
      <div style={{position: 'absolute', top: COL_Y, left: COL_X - 400, width: 800, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 11}}>
        {ROWS.map((r, i) => (
          <div key={i} style={{display: 'flex', gap: 20}}>
            {r.map((d, j) => <Card key={j} d={d} k={ROWS.slice(0, i).flat().length + j} />)}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
