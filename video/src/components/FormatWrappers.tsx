import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {PaperGoldBg, PAPER_CREME} from '../reglesOrPapier/PaperDecor';
import {FPS} from '../theme';

/**
 * Déclinaisons de format d'une capsule verticale 1080 × 1920.
 * - TikTokFrame (1080 × 1920) : la capsule est réduite dans la zone sûre de TikTok (haut ≈ 110 px, bas ≈ 330 px et
 *   colonne de droite ≈ 120 px masqués par l'interface), pour que sous-titres et bandeaux restent visibles.
 * - YouTubeFrame (1920 × 1080) : la capsule au centre, titre et chapitre en cours à gauche, chapitres à droite.
 */
export type FmtSect = {at: number; n: string; title: string; c: string};
const SERIF = "Cambria, 'Caladea', Georgia, serif";
const INK = '#151A26';
const NAVY = '#0E2A5C';
const LOGO = 'promo/logo.png';

const Inner: React.FC<{C: React.FC; scale: number; x: number; y: number; r?: number}> = ({C, scale, x, y, r = 28}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 1080 * scale, height: 1920 * scale, borderRadius: r, overflow: 'hidden', boxShadow: '0 18px 50px rgba(0,0,0,0.35)', border: `4px solid ${INK}`}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <C />
    </div>
  </div>
);

export const TikTokFrame: React.FC<{C: React.FC}> = ({C}) => {
  const scale = 0.74;
  return (
    <AbsoluteFill style={{background: PAPER_CREME}}>
      <PaperGoldBg />
      <Inner C={C} scale={scale} x={(960 - 1080 * scale) / 2 + 20} y={112} />
    </AbsoluteFill>
  );
};

const fmtT = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export const YouTubeFrame: React.FC<{C: React.FC; title: string; sub: string; sects: FmtSect[]; outro: number}> = ({C, title, sub, sects, outro}) => {
  const t = useCurrentFrame() / FPS;
  const scale = 1040 / 1920;
  const w = 1080 * scale;
  const x0 = (1920 - w) / 2;
  const cur = sects.reduce((a, x, k) => (t >= x.at ? k : a), 0);
  const cs = sects[cur];
  const p = Math.min(1, t / outro);
  return (
    <AbsoluteFill style={{background: PAPER_CREME, fontFamily: SERIF}}>
      <PaperGoldBg />
      {/* gauche : marque, titre, chapitre en cours */}
      <div style={{position: 'absolute', left: 60, top: 60, width: x0 - 120, display: 'flex', flexDirection: 'column', gap: 28}}>
        <div style={{background: '#fff', borderRadius: 20, padding: '10px 22px', alignSelf: 'flex-start', boxShadow: '0 8px 24px rgba(0,0,0,0.12)'}}><Img src={staticFile(LOGO)} style={{height: 64, display: 'block'}} /></div>
        <div style={{fontWeight: 900, fontSize: 58, lineHeight: 1.05, color: INK}}>{title}</div>
        <div style={{fontFamily: '"JetBrains Mono", "DejaVu Sans Mono", monospace', fontWeight: 800, fontSize: 20, letterSpacing: 3, color: NAVY}}>{sub}</div>
        <div style={{marginTop: 40, background: '#fff', border: `5px solid ${INK}`, borderRadius: 20, boxShadow: `8px 8px 0 ${cs.c}`, padding: '20px 24px'}}>
          <div style={{fontFamily: '"JetBrains Mono", "DejaVu Sans Mono", monospace', fontWeight: 800, fontSize: 18, letterSpacing: 3, color: cs.c}}>{cur === 0 ? 'INTRODUCTION' : `PARTIE ${cs.n}`}</div>
          <div style={{fontWeight: 900, fontSize: 44, color: INK, lineHeight: 1.1, marginTop: 6}}>{cs.title}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 60, bottom: 70, width: x0 - 120, height: 16, borderRadius: 8, background: '#d8d0bd', border: `3px solid ${INK}`, overflow: 'hidden'}}>
        <div style={{width: `${p * 100}%`, height: '100%', background: cs.c}} />
      </div>
      <Inner C={C} scale={scale} x={x0} y={20} r={24} />
      {/* droite : chapitres */}
      <div style={{position: 'absolute', left: x0 + w + 60, top: 70, width: 1920 - (x0 + w) - 120}}>
        <div style={{fontFamily: '"JetBrains Mono", "DejaVu Sans Mono", monospace', fontWeight: 800, fontSize: 22, letterSpacing: 4, color: NAVY, marginBottom: 18}}>CHAPITRES</div>
        {sects.map((x, k) => {
          const done = k < cur, on = k === cur;
          return (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px', marginBottom: 12, borderRadius: 14, background: on ? '#fff' : 'transparent', border: on ? `4px solid ${INK}` : '4px solid transparent', boxShadow: on ? `6px 6px 0 ${x.c}` : 'none', opacity: done || on ? 1 : 0.55}}>
              <div style={{width: 46, height: 46, borderRadius: 23, flexShrink: 0, background: done || on ? x.c : '#fff', border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: done || on ? '#fff' : INK, fontWeight: 900, fontSize: 22}}>{done ? '✓' : k === 0 ? '•' : x.n}</div>
              <div style={{flex: 1, fontWeight: 900, fontSize: 26, color: INK, lineHeight: 1.1}}>{x.title}</div>
              <div style={{fontFamily: '"JetBrains Mono", "DejaVu Sans Mono", monospace', fontWeight: 700, fontSize: 18, color: '#5d6675'}}>{fmtT(k === 0 ? 0 : x.at)}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
