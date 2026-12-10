---
name: Kit « outils qualité et PDCA dynamique » — tuiles de sigle, Ishikawa, Pareto, Gantt, carte de contrôle, aiguillage, niveaux, hélice, roue sur la pente
section: assets
slug: kit-outils-qualite-pdca
description: Montage très rythmé (une sous-scène toutes les 4 à 6 s) sur fond studio blanc. `LetterTiles` retourne un sigle tuile par tuile et révèle le mot sous chaque lettre (PDCA, QQOQCP, 5M). `Fishbone` trace l'arête d'Ishikawa et fait jaillir les 5M. `Pareto` pousse des barres décroissantes et trace la courbe cumulée sans valeur chiffrée. `Gantt` étire un planning et fait avancer la ligne « aujourd'hui ». `ControlChart` imprime une carte de contrôle point par point jusqu'au signal statistique. `DecisionFork` fait descendre un jeton vers OUI (standardiser) ou NON (corriger). `NestedRings` emboîte système, processus et actions avec une mini-roue PDCA qui tourne dans chacun. `DnaHelix` fait tourner une double hélice Lean / Six Sigma autour du PDCA. `DemingRamp` fait gravir une pente à la roue PDCA avec une cale qui bloque chaque gain.
quand: Capsules qualité / ISO 9001 / amélioration continue / résolution de problèmes à rythme rapide. Combiner avec une roue PDCA récurrente (fil rouge), `K.WaveWipe` entre sous-scènes et `K.CamWorld` pour une frise que la caméra parcourt. Garder la bordure barrière, le métro et les bandeaux.
component: src/cinemaKit/kit7.tsx
demo: Demo-PdcaIso9001Dynamique
tags: [qualité, pdca, deming, iso 9001, ishikawa, pareto, gantt, carte de contrôle, lean, six sigma, dynamique, métro]
---

## Utilisation
`import * as K7 from '../cinemaKit/kit7';` puis par exemple :
- `<K7.LetterTiles y items={[[t, 'P', 'Plan', couleur], …]} tw={200} />`
- `<K7.Fishbone y at effect="Effet constaté" bones={[[t, 'Matière'], …]} />`, `<K7.Pareto x y w h at />`
- `<K7.Gantt x y w at rows={[[libellé, début, fin, couleur]]} />` (début et fin entre 0 et 1)
- `<K7.ControlChart x y w h at signal cause />`, `<K7.DecisionFork y at q yes={[t, titre, sous-titre]} no={[…]} />`
- `<K7.NestedRings y at levels={[[t, libellé, couleur]]} />`, `<K7.DnaHelix y at left right merge />`, `<K7.DemingRamp y at steps={[t, …]} />`

Exemple complet : `src/pdcaIso9001Metro/PdcaIso9001Metro.tsx` (scènes `PcIntro` à `PcEnd`, roue `PcWheel`, volets `PcWipes`).

## Notes
- Aucun chiffre inventé : Pareto, Gantt, tableau de bord et carte de contrôle n'affichent aucune valeur.
- Couleurs PDCA alignées sur l'indicateur du gabarit : P bleu, D vert, C orange, A rouge.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
