---
name: Parcours mois par mois + pyramide documentaire + grille d'auto-évaluation
section: assets
slug: parcours-mois-pyramide-docs
description: "Trois blocs épurés (cartes blanches, ombres douces). `QpMonths` affiche un parcours mois par mois : une pastille colorée par mois, le thème, puis le livrable en étiquette qui apparaît au mot près, avec un halo sur le mois en cours. `QpPyramid` empile des niveaux de plus en plus larges (stratégique → opérationnel → contrôle et suivi) dont les documents se posent un à un. `QpQuest` déroule une grille « sait-on le faire ? » : domaine, question, puis une coche qui se trace. `QpNorms` aligne des référentiels numérotés dans l'ordre d'apprentissage."
quand: Quand la voix décrit un parcours de formation, un plan d'apprentissage, une hiérarchie documentaire, une liste de référentiels à suivre dans l'ordre ou une auto-évaluation de compétences.
component: src/qhseCompetentEpureMetro/QhseCompetentEpureMetro.tsx
demo: Demo-ParcoursMoisPyramideDocs
tags: [parcours, mois, livrables, pyramide documentaire, référentiels, auto-évaluation, compétences, épuré]
---

## Utilisation
`<QpMonths y={580} items={[[t, 'Thème', 'Livrable', tLivrable], …]} />` (jusqu'à 6 mois).
`<QpPyramid y={580} levels={[[t, 'STRATÉGIQUE', [[t1, 'Politique QHSE'], …], couleur], …]} />`
`<QpQuest y={580} items={[[t, 'DOMAINE', 'Question', couleur], …]} />`
`<QpNorms y={590} items={[[t, 'ISO 9001', 'Management de la qualité', couleur], …]} />`
