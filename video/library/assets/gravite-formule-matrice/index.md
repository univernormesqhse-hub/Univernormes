---
name: Gravité et R = P × G — échelle de gravité de 1 à 4, formule en tuiles, calcul dé × gravité, matrice 4 × 4 qui s'allume, échafaudage semi-réaliste
section: assets
slug: gravite-formule-matrice
description: Suite de la fiche probabilite-semi-realiste, sur fond studio blanc. `GvScale` aligne une échelle de gravité de 1 à 4 (pastille en relief + niveau + conséquence). `GvFormula` assemble la formule R = P × G tuile par tuile, puis fait apparaître la légende de chaque lettre. `GvCalc` pose un dé (P), une tuile de gravité (G) et un compteur de score avec « / 16 ». `GvMatrix` dessine la matrice 4 × 4 des produits colorée du vert au rouge et met en valeur la case calculée. `HrScaffold` dessine un échafaudage semi-réaliste (tubes acier, planches, garde-corps manquant, cote de hauteur). Reprend aussi `HrFloor`, `HrGauge`, `HrDie`, `HrList`, `HrChain`, `HrTag`.
quand: Capsules gravité, criticité, matrice des risques, cotation P × G, risque machine, chute de hauteur. Garder la bordure barrière, le métro et les bandeaux.
component: src/graviteRisqueMetro/GraviteRisqueMetro.tsx
demo: Demo-GraviteFormuleMatrice
tags: [gravité, criticité, matrice des risques, cotation, formule, semi-réaliste, échafaudage, iso 45001, métro]
---

## Utilisation
Composants internes à la capsule (préfixes `Gv` et `Hr`, un `id` unique par instance SVG) :
- `<GvScale y ats={[t1, t2, t3, t4]} />`
- `<GvFormula y ats={[tR, t=, tP, t×, tG]} labs={[tR, tP, tG]} />`
- `<GvCalc y p g at={[tDé, tG, tScore, tSur16]} />`, `<GvMatrix y at hit={[p, g, t]} />`
- `<HrScaffold x y at id="…" />`

## Notes
- Chiffres affichés tirés de la voix (2 × 4 = 8 sur 16) ; la matrice ne montre que des produits P × G.
- Le projet devient lourd à empaqueter : pour les images de contrôle et le rendu, un point d'entrée temporaire qui n'enregistre que la composition visée évite le manque de mémoire.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
