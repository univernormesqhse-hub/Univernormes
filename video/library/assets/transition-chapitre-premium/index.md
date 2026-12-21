---
name: Transition « chapitre » premium (voile clair + panneau marine, numéro en contour, titre italique serif)
section: assets
slug: transition-chapitre-premium
description: "Entre deux parties, un voile gris clair puis un panneau bleu marine traversent l'écran de droite à gauche avec un léger décalage (effet de profondeur). Sur le panneau : liseré doré, pastille couleur + « RAISON » en capitales espacées, grand numéro en contour blanc (« 01 »…), titre en italique serif (Caladea), trait doré qui se trace, logo en bas à droite. Le panneau ressort vers la gauche en découvrant la scène suivante, avec un léger flou de mouvement et un souffle discret. Remplace gyrophare et rubalise pour un rendu sobre et haut de gamme."
quand: Quand l'utilisateur veut des transitions plus professionnelles, sans gyrophare ni rubalise, ou une version « épurée » d'une capsule.
component: src/reglesContourneesEpureMetro/ReglesContourneesEpureMetro.tsx
demo: Demo-TransitionChapitrePremium
tags: [transition, chapitre, premium, épuré, panneau, numéro, serif, sans rubalise, sans gyrophare]
---

## Utilisation
`RC_CH` : liste `[instant (s, temps absolu), numéro, titre, couleur]` ; la carte couvre l'écran autour de l'instant (−0,55 s → +1,0 s). Placer `<AbsoluteFill style={{zIndex: 106}}><EpChapters /></AbsoluteFill>` au-dessus des sous-titres.
