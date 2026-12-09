/**
 * Fond « studio blanc » premium (demande du 09/12) : remplace le papier crème doré par un blanc pur,
 * micro-grille gris perle, deux halos de couleur très légers (bleu et turquoise) qui respirent, et un
 * vignettage gris froid à peine perceptible. Même API que PaperGoldBg / PAPER_CREME.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {useT} from '../anim';

export const PAPER_BLANC = '#FFFFFF';

export const WhiteStudioBg: React.FC = () => {
  const t = useT();
  const b1 = 1 + 0.04 * Math.sin(t * 0.5), b2 = 1 + 0.05 * Math.cos(t * 0.42);
  return (
    <AbsoluteFill style={{background: '#FFFFFF'}}>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(15,23,42,0.045) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(15,23,42,0.045) 1.5px, transparent 1.5px)', backgroundSize: '54px 54px', backgroundPosition: `0 ${(t * 6) % 54}px`}} />
      <div style={{position: 'absolute', left: 660 + Math.sin(t * 0.12) * 30, top: 360 + Math.cos(t * 0.1) * 40, width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle at 40% 40%, rgba(31,91,216,0.10), rgba(31,91,216,0.05) 55%, rgba(31,91,216,0))', transform: `scale(${b1})`}} />
      <div style={{position: 'absolute', left: -240 + Math.cos(t * 0.11) * 30, top: 1160 + Math.sin(t * 0.09) * 40, width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle at 60% 40%, rgba(15,163,163,0.10), rgba(15,163,163,0.05) 55%, rgba(15,163,163,0))', transform: `scale(${b2})`}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, rgba(0,0,0,0) 64%, rgba(100,116,139,0.06) 86%, rgba(71,85,105,0.12) 100%)'}} />
    </AbsoluteFill>
  );
};
