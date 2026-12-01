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
const ROW1: W[] = [
  {w: 'Formation', I: GraduationCap, c: '#1F5BD8'},
  {w: 'Audit', I: ClipboardCheck, c: '#14A35A'},
  {w: 'Coaching', I: MessagesSquare, c: '#F28C28'},
];
const ROW2: W[] = [{w: '& Accompagnement', I: Handshake, c: '#7A3EB1'}];
export const COUVERTURE_TIKTOK_FRAMES = 8 * FPS;
// roue de Deming à la place de la médaille, dans la bande visible
const WX = 490;
const WY = 432;
const WS = 236;
const ROWS_X = 1000; // centre horizontal des cartes, décalé à droite de la roue
const ROW1_Y = 318;
const ROW2_Y = 424;

const Card: React.FC<{d: W; k: number}> = ({d, k}) => {
  const f = useCurrentFrame();
  const st = Math.round((0.6 + k * 0.4) * FPS);
  const sp = spring({frame: f - st, fps: FPS, config: {damping: 13, stiffness: 140, mass: 0.8}});
  const {w, I, c} = d;
  const bar = interpolate(f - st, [8, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const shine = interpolate(f, [Math.round((4.4 + k * 0.15) * FPS), Math.round((5.2 + k * 0.15) * FPS)], [-30, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{opacity: Math.min(1, sp * 1.4), transform: `translateY(${(1 - sp) * 60}px) scale(${0.7 + 0.3 * sp})`}}>
      <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 14, background: '#fff', border: `4px solid ${NAVY}`, borderRadius: 18, boxShadow: `7px 7px 0 ${GOLD}`, padding: '9px 24px 9px 12px'}}>
        <div style={{width: 58, height: 58, borderRadius: 29, background: c, border: `3px solid ${NAVY}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <I size={31} color="#fff" strokeWidth={2.4} />
        </div>
        <div>
          <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 44, color: NAVY, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{w}</div>
          <div style={{height: 5, borderRadius: 3, background: c, width: `${bar * 100}%`, marginTop: 3}} />
        </div>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${shine}%`, width: 60, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </div>
  );
};

const Row: React.FC<{items: W[]; y: number; k0: number}> = ({items, y, k0}) => (
  <div style={{position: 'absolute', top: y, left: ROWS_X - 600, width: 1200, display: 'flex', justifyContent: 'center', gap: 22}}>
    {items.map((d, i) => <Card key={i} d={d} k={k0 + i} />)}
  </div>
);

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
        {/* roue de Deming (PDCA) qui tourne en continu : un tour complet sur la durée, pour une boucle sans à-coup */}
        <Img src={staticFile('couverture-tiktok/roue-deming.png')} style={{position: 'absolute', left: WX - WS / 2, top: WY - WS / 2, width: WS, height: WS, filter: 'drop-shadow(0 10px 14px rgba(14,42,92,0.28))', transform: `scale(${wIn}) rotate(${(f / COUVERTURE_TIKTOK_FRAMES) * 360}deg)`}} />
      </div>
      <div style={{position: 'absolute', left: ROWS_X - 520, top: 250, width: 1040, height: 380, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,253,246,${glow}), transparent)`}} />
      <Row items={ROW1} y={ROW1_Y} k0={0} />
      <Row items={ROW2} y={ROW2_Y} k0={3} />
    </AbsoluteFill>
  );
};
