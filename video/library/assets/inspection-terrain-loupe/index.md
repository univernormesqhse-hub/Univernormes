---
name: Inspection de terrain — loupe sur site isométrique, rail des 7 étapes, observation → risque, curseurs de critères, rapport, tableau de suivi, cinq erreurs
section: assets
slug: inspection-terrain-loupe
description: Habillage premium sur fond studio blanc pour une méthode d'inspection. `K.Lens` balaie un site isométrique pendant que `InPins` épingle les anomalies une à une. `InSteps` est un rail de sept étapes numérotées qui sert de fil rouge : l'étape active grossit et pulse en rouge. `InMap` relie une observation à son risque par une flèche qui se trace. `InCriteria` fait glisser des curseurs vert-orange-rouge sans aucune valeur. `InReport` remplit un rapport d'inspection champ par champ. `InTracker` fait évoluer les statuts d'un tableau de suivi (à faire, en cours, réalisé, vérifié terrain). `InTeam` empile les rôles de l'équipe. `InErrors` allume cinq erreurs en grille.
quand: Capsules inspection, visite de sécurité, ronde terrain, audit ou inspection, méthode en étapes, suivi d'actions correctives. Garder la bordure barrière, le métro et les bandeaux.
component: src/inspectionSecuriteMetro/InspectionSecuriteMetro.tsx
demo: Demo-InspectionTerrain
tags: [inspection, terrain, loupe, anomalie, danger, risque, rapport, suivi, actions correctives, iso 45001, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `In`) : copier le bloc « éléments propres » de `src/inspectionSecuriteMetro/InspectionSecuriteMetro.tsx`, puis par exemple :
- `<K.Lens x y w h at path={[[t, x, y], …]}><K.IsoSite … /><InPins pins={…} ox oy /></K.Lens>`
- `<InSteps y at cur />` (ou `seq` pour allumer les sept pastilles en cascade)
- `<InMap y rows={[[t, observation, icône, t2, risque, icône, couleur]]} />`, `<InCriteria y rows={[[t, libellé, couleur, position]]} />`
- `<InReport at fields={[[t, champ, icône]]} />`, `<InTracker at rows={[[anomalie, action, responsable, [t1, t2, t3]]]} />`

## Notes
- Aucune valeur chiffrée inventée : les curseurs restent qualitatifs, le « 11 éléments » vient de la voix.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
