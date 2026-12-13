---
name: Cotation et criticité en photos — lettres P et G remplies de photo, échelles de cotation 1 à 4 à bandeau photo, grille de classification à quatre niveaux, matrice 4 × 4 avec case visée et légende, hiérarchie des mesures de prévention en photos, fiche d'évaluation avec criticité, parcours « vous êtes ici »
section: assets
slug: cotation-criticite-photo
description: Éléments pour expliquer l'évaluation d'un risque avec beaucoup de photos, sur fond studio blanc. `CxHead` présente un critère par une grande lettre remplie de photo (P, G) avec son titre. `CxScale` affiche une échelle de cotation 1 à 4 sous un bandeau photo, chaque niveau s'allume avec une jauge qui se remplit. `CxGrid` empile les quatre niveaux de la grille (score, niveau, action) avec un repère optionnel (« Sol mouillé : 6 »). `CxMatrix` construit la matrice 4 × 4 aux couleurs de la grille, fait pulser la case visée et fait apparaître la légende. `CxHier` empile les cinq marches de la hiérarchie des mesures, chacune avec sa photo. `CxSheet` remplit une fiche d'évaluation (activité, danger, risque, P, G) et tamponne la criticité. `CxPath` empile une progression de questions et repère l'étape du jour. Se combine avec les photos « cinéma » (`OxCine`, `OxDepth`, `OxPrints`, `OxSlices`), `GvFormula`, `GvCalc` et `HrPanel`.
quand: Capsules sur l'évaluation des risques, la cotation, la criticité, la matrice des risques, la hiérarchie de prévention, ou toute capsule qui doit montrer une échelle, une grille ou une matrice avec un rendu très photographique. Garder la bordure barrière, le métro et les bandeaux.
component: src/evaluerUnRisqueQhseMetro/EvaluerUnRisqueQhseMetro.tsx
demo: Demo-CotationCriticitePhoto
tags: [évaluation des risques, cotation, criticité, matrice 4x4, grille, hiérarchie des mesures, photo, réaliste, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Cx`), photos prises dans `public/` (table `OX`) :
- `<CxHead ch="P" kicker at name sub src c />`, `<CxScale y kind c src rows={[[t, libellé]]} />`
- `<CxGrid y rows={[[t, '1 à 3', 'faible', action, couleur, icône]]} pin={[ligne, t, texte]} />`
- `<CxMatrix y at hit={[p, g, t]} legend={[t1, t2, t3, t4]} />`, `<CxHier y rows={[[t, titre, sous-titre, photo]]} />`
- `<CxSheet y at src title rows={[[t, CLÉ, valeur]]} score={[t, valeur]} />`, `<CxPath y here items={[[t, question]]} />`

## Notes
- Couleurs de la grille de la vidéo source (seuils pédagogiques) : 1 à 3 vert, 4 à 7 jaune, 8 à 11 orange, 12 à 16 rouge.
- Rester dans la zone x 90 à 990 : la caméra `CamWin` agrandit légèrement le cadre.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
