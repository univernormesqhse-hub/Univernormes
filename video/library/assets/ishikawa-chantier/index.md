---
name: Capsule « Diagramme d'Ishikawa de A à Z » (4 min 46) qui se résume au remplissage du diagramme sur la voix — tête du poisson, flèche principale, six branches 6M et 24 causes écrites mot par mot au stylo, caméra qui suit le tracé, causes confirmées et actions correctives
section: assets
slug: ishikawa-chantier
description: "Diagramme d'Ishikawa horizontal (tête à droite) dessiné dans un canevas de 2200 × 1560 unités et cadré par une caméra (centre + échelle) : vue d'ensemble (échelle 0,45), zoom sur la tête (1,3), sur chaque branche pendant son remplissage (1,3) et sur une cause (1,55), trajets avec léger creux de zoom (`MOVES`, `camAt`). Toutes les apparitions sont calées sur la voix (`diagram.ts` : temps de chaque branche, étiquette, cause mot par mot et coche, extraits de l'alignement de la voix par recherche des phrases). Briques : `Pen` (trait tracé au stylo par pathLength), `Wr` (mots qui s'écrivent chacun à son temps), `PenTip` (stylo qui suit l'écriture), `Check` (coche tracée), tête du poisson tracée autour du problème, emplacements des branches en pointillés, flèches des causes, textes toujours du côté de l'arête (sous la flèche en haut, au-dessus en bas) pour ne jamais croiser la branche oblique, loupe qui parcourt le diagramme, cercle vert + tampon « confirmée », cartes d'actions correctives en surimpression reliées à la cause par un trait (position calculée par la caméra), pastilles d'avancement des 6M dans l'en-tête, voiles blancs sous l'en-tête et les sous-titres. Fond blanc quadrillé qui suit la caméra."
quand: Capsule où un diagramme (Ishikawa, arbre des causes, logigramme) doit se construire et se remplir en grand au fil de la voix, avec une caméra qui suit le tracé ; ou dès qu'il faut écrire des textes mot par mot sur la voix dans un schéma.
component: src/ishikawaChantier/IshikawaChantier.tsx
demo: Demo-IshikawaChantier
tags: [Ishikawa, 6M, diagramme causes-effet, arête de poisson, remplissage progressif, caméra, zoom, stylo, mot par mot, causes confirmées, actions correctives, chutes de hauteur, BTP, voix fournie]
---

## Utilisation
Temps de la voix : `useS() = useT() - P` (P = 0,5 s). Les temps du diagramme viennent de `diagram.ts`, généré par un script qui retrouve chaque phrase dans l'alignement des mots.
Géométrie : `AX` (points d'attache sur l'arête), `brEnd` (extrémité des branches), `FR` (position des quatre causes le long de la branche), `causePt` / `causeCenter`.
Caméra : ajouter une ligne à `MOVES` ([début, durée, cible, creux]) ; `toScreen` donne la position à l'écran d'un point du canevas (pour relier une carte en surimpression à un élément du diagramme).
