---
name: Roues de Deming qui tournent dans deux coins (haut droite, bas gauche)
section: assets
slug: roues-deming-coins
description: "Deux grandes roues PDCA (P Planifier bleu, D Réaliser vert, C Vérifier jaune, A Agir rouge), à moitié hors cadre, tournent lentement en continu avec une ombre douce, en haut à droite et en bas à gauche, sous la bordure barrière. Elles remplacent la petite roue de l'en-tête. Inspiré d'une vidéo de référence à formes noires tournantes dans les coins. Existe aussi en version épurée sur fond blanc (`src/epiApercu/EpiApercu.tsx`)."
quand: Sur toute capsule du gabarit métro quand on veut un décor plus vivant, ou une capsule sur le PDCA, l'amélioration continue ou les systèmes de management.
component: src/epiProtectionMetro/EpiProtectionMetro.tsx
demo: Demo-RouesDemingCoins
tags: [PDCA, roue de Deming, coins, décor, rotation, gabarit métro, amélioration continue]
---

## Utilisation
`<AbsoluteFill style={{zIndex: 35}}><EpCorners /></AbsoluteFill>` juste avant le `Metro` ; dans l'en-tête, `DemingCorner` reçoit `show={0}` pour retirer la petite roue.
`EpDeming` prend `cx`, `cy`, `r` (rayon) et `rot` (degrés) : `rot = t * 22` donne une rotation lente.
