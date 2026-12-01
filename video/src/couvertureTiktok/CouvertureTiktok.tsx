import React from 'react';
import {AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, Easing} from 'remotion';
import {GraduationCap, ClipboardCheck, MessagesSquare, Handshake} from 'lucide-react';
import {FPS} from '../theme';

/**
 * Arrière-plan de profil TikTok UNIVERSNORMES (1920 × 1080) : illustration fournie, mots
 * « Formation · Audit · Coaching & Accompagnement » qui entrent en cascade au centre.
 */
const NAVY = '#0E2A5C';
const GOLD = '#F2B705';
const SERIF = "Cambria, 'Caladea', Georgia, serif";
const WORDS: {w: string; I: React.FC<{size?: number; color?: string; strokeWidth?: number}>; c: string}[] = [
  {w: 'Formation', I: GraduationCap, c: '#1F5BD8'},
  {w: 'Audit', I: ClipboardCheck, c: '#14A35A'},
  {w: 'Coaching', I: MessagesSquare, c: '#F28C28'},
  {w: '& Accompagnement', I: Handshake, c: '#7A3EB1'},
];
export const COUVERTURE_TIKTOK_FRAMES = 8 * FPS;

const Card: React.FC<{k: number}> = ({k}) => {
  const f = useCurrentFrame();
  const st = Math.round((0.5 + k * 0.45) * FPS);
  const sp = spring({frame: f - st, fps: FPS, config: {damping: 13, stiffness: 140, mass: 0.8}});
  const dir = k % 2 === 0 ? -1 : 1;
  const {w, I, c} = WORDS[k];
  const bar = interpolate(f - st, [8, 22], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
  const shine = interpolate(f, [Math.round((4.2 + k * 0.15) * FPS), Math.round((5.0 + k * 0.15) * FPS)], [-30, 130], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const bob = Math.sin((f / FPS) * 1.6 + k) * 3 * Math.min(1, Math.max(0, (f - st - 20) / 20));
  return (
    <div style={{opacity: Math.min(1, sp * 1.4), transform: `translateX(${(1 - sp) * dir * 260}px) translateY(${bob}px) scale(${0.7 + 0.3 * sp})`, display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', gap: 22, background: '#fff', border: `5px solid ${NAVY}`, borderRadius: 22, boxShadow: `9px 9px 0 ${GOLD}`, padding: '14px 34px 14px 18px'}}>
        <div style={{width: 74, height: 74, borderRadius: 37, background: c, border: `4px solid ${NAVY}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <I size={40} color="#fff" strokeWidth={2.4} />
        </div>
        <div style={{position: 'relative'}}>
          <div style={{fontFamily: SERIF, fontWeight: 900, fontSize: 62, color: NAVY, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{w}</div>
          <div style={{height: 7, borderRadius: 4, background: c, width: `${bar * 100}%`, marginTop: 4}} />
        </div>
        <div style={{position: 'absolute', top: 0, bottom: 0, left: `${shine}%`, width: 70, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)', transform: 'skewX(-20deg)'}} />
      </div>
    </div>
  );
};

export const CouvertureTiktok: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, COUVERTURE_TIKTOK_FRAMES], [1.0, 1.045]);
  const fade = interpolate(f, [0, 12], [0, 1], {extrapolateRight: 'clamp'});
  const glow = interpolate(f, [0, 30], [0, 0.55], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: '#F6F1E6', overflow: 'hidden'}}>
      <Img src={staticFile('couverture-tiktok/fond.jpg')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${z})`, opacity: fade}} />
      <div style={{position: 'absolute', left: 960 - 420, top: 10, width: 840, height: 600, borderRadius: '50%', background: `radial-gradient(closest-side, rgba(255,253,246,${glow}), transparent)`}} />
      <AbsoluteFill style={{justifyContent: 'flex-start', alignItems: 'center', paddingTop: 46}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 26, alignItems: 'center'}}>
          {WORDS.map((_, k) => <Card key={k} k={k} />)}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
