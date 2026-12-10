---
name: Kit « indicateurs qualité » — jauge, couloir de trajectoire, données brutes, pont fait / résultat, radar à angle mort, triangle des dimensions, anneau de KPI, grille d'étapes
section: assets
slug: kit-indicateurs-qualite
description: Habillage premium sur fond studio blanc pour parler de mesure et de pilotage. `DialGauge` est une jauge à aiguille qui vit en permanence et peut « mourir » (indicateur stérile, passage en gris). `Corridor` fait suivre à un point une trajectoire de processus entre deux limites. `DataStream` fait défiler des colonnes de données brutes puis les fige. `FactBridge` relie un fait observable à un résultat attendu et verrouille un signe égal. `BlindRadar` balaie un radar dont un secteur noir, l'angle mort, s'élargit. `DimTriangle` fait tourner le triangle efficacité / efficience / adaptabilité pour amener la dimension active en haut, avec une bille qui cherche l'équilibre et une secousse sur « encaisser les chocs ». `KpiRing` extrude le segment du KPI actif, sans pourcentage. `StepGrid` allume six étapes en serpentin et peut mettre l'une d'elles en avant.
quand: Capsules indicateurs, KPI, tableaux de bord, surveillance et mesure (ISO 9001 § 9.1), NF X50-171, déploiement d'indicateurs. Garder la bordure barrière, le métro et les bandeaux.
component: src/cinemaKit/kit8.tsx
demo: Demo-IndicateursQualite
tags: [indicateur, kpi, tableau de bord, jauge, mesure, surveillance, iso 9001, nf x50-171, efficacité, efficience, adaptabilité, métro]
---

## Utilisation
`import * as K8 from '../cinemaKit/kit8';` puis par exemple :
- `<K8.DialGauge cx cy r at keys={[[t, 0 à 1], …]} die={t} label="INDICATEUR" />`
- `<K8.Corridor x y w h at dur lock />`, `<K8.DataStream x y w h at freeze title />`
- `<K8.FactBridge y left={[t, titre, sous-titre, icône]} right={[…]} lock ic={(n) => <Ico … />} />`
- `<K8.BlindRadar cx cy r at blind grow />`, `<K8.DimTriangle cx cy r at dims={[[t, libellé, couleur, icône]]} shake />`
- `<K8.KpiRing cx cy r at kpis={[[t, libellé, couleur]]} />`, `<K8.StepGrid y at steps={[[t, titre, sous-titre, couleur, icône]]} focus={[t, index]} />`

Exemple complet : `src/indicateursIso9001Metro/IndicateursIso9001Metro.tsx` (scènes `IxIntro` à `IxEnd`).

## Notes
- Aucune valeur chiffrée affichée : jauges, anneau et tableaux de bord restent qualitatifs.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
