---
name: Kit « infographies cinématiques » — plan de machine-outil, barrières, matrice de criticité, phases, anticipation, supervision
section: assets
slug: kit-infographies-cinematiques
description: Direction artistique corporate éditoriale et motion technique, sur fond studio blanc. `MachineBlueprint` dessine trait par trait le plan d'une machine-outil (cotes, aplats acier, broche qui tourne, table qui va-et-vient), puis hachure la zone dangereuse, pose des renvois DANGER / RISQUE, fait approcher une main et peut fermer un protecteur. `BarrierLayers` montre un flux de danger arrêté par des barrières qui s'interposent une à une. `RiskHeatmap` révèle une matrice en vague diagonale, balaie les axes probabilité et gravité et pose la formule. `PhasePipeline` allume des phases en chevrons sur un panneau marine avec jauge lumineuse. `AnticipationLine` projette un faisceau depuis « maintenant » qui neutralise l'accident à venir. `LiveMonitor` affiche une supervision en temps réel (courbe qui défile, alertes détectées puis maîtrisées). `KineticWord` écrit un mot-titre lettre à lettre avec soulignement.
quand: Capsules risques / prévention / sécurité machine au rendu « présentation de direction » ; danger vs risque, démarche d'analyse, cotation, plan d'action, culture proactive. Garder la bordure barrière, le métro et les bandeaux.
component: src/cinemaKit/kit6.tsx
demo: Demo-AnalyseRisquesCinematique
tags: [infographie, corporate, machine, danger, risque, matrice, criticité, barrières, prévention, anticipation, supervision, métro]
---

## Utilisation
`import * as K6 from '../cinemaKit/kit6';` puis par exemple :
- `<K6.MachineBlueprint x y s at fill run danger risk hand guard ff={sansFont} />` (à poser dans un `K.CamWorld` pour zoomer sur la zone dangereuse)
- `<K6.BarrierLayers y at barriers={[[t, libellé, couleur]]} src={…} dst={…} />`
- `<K6.RiskHeatmap x y at pAt gAt formula />`
- `<K6.PhasePipeline y at phases={[[t, titre, sous-titre, icône]]} />`
- `<K6.AnticipationLine y at beam kill />`, `<K6.LiveMonitor x y w h at alerts ok />`, `<K6.KineticWord x y w at text />`

Exemple complet : `src/analyseRisquesMetro/AnalyseRisquesMetro.tsx` (scènes `ArIntro` à `ArEnd`).

## Notes
- La matrice ne cote aucun cas : les réticules balaient les axes en continu.
- Bruitages : la capsule applique `SFX_GAIN = 0.25` (environ −12 dB) pour garder la voix parfaitement claire.
