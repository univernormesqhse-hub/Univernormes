---
name: Portail losange — le pictogramme officiel s'imprime, puis son losange s'ouvre en fenêtre sur l'illustration ; illustrations « crayon → couleur »
section: assets
slug: portail-losange-pictogramme
description: `GhPortal` fait apparaître un pictogramme de danger officiel (cadre rouge qui se trace, symbole révélé par un cercle), puis son losange grandit et devient la fenêtre sur l'illustration de la scène, jusqu'au cadre complet avec bandeau titre. Même capsule : `GhPicto` (pictogramme qui « s'imprime » avec reflet), `GhSketch` (illustration d'abord au crayon, puis colorée au pinceau de gauche à droite), `GhWall` (mur des 9 pictogrammes avec focus qui suit la voix), `GhId` (carte d'identité SGH0x qui s'écrit), `GhNine` (chiffre 9 rempli d'une mosaïque de pictogrammes) et `GhNeq` (signe ≠ qui claque).
quand: Toute capsule sur la signalisation, les pictogrammes (SGH, panneaux ISO 7010, EPI obligatoires) ou des illustrations fournies par l'utilisateur. Garder la bordure barrière, le métro et les bandeaux.
component: src/neufPictogrammesSghMetro/NeufPictogrammesSghMetro.tsx
demo: Demo-PortailLosangePictogramme
tags: [pictogramme, SGH, CLP, losange, portail, illustration, crayon, couleur, signalisation, calé sur la voix, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Gh`) :
- `<GhPortal n src at open h label sub />` : `n` = numéro du pictogramme (fichiers `public/sgh9/sgh0n-d.png`, coins détourés), `open` = moment où le losange s'ouvre.
- `<GhSketch src x y w h at color label sub c />` : `color` = début du passage à la couleur.
- `<GhWall y s ats focus />`, `<GhId n at />`, `<GhPicto n x y size at glow />`, `<GhNine y at />`.

## Notes
- Pictogrammes : utiliser les images officielles fournies, détourées (coins transparents).
- `push={0}` sur la fenêtre caméra d'un portail pour ne pas toucher les bords.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
