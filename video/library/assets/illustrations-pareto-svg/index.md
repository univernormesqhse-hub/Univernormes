---
name: Illustrations semi-réalistes des causes + diagramme de Pareto animé
section: assets
slug: illustrations-pareto-svg
description: "Illustrations dessinées en code (SVG, sans crédits d'IA) dans `public/illustrations/pareto-epure/` : entrepôt isométrique de palettes de cartons avec étiquettes rouges « NC », piles de pièces d'or sur bureau en bois, courrier de réclamations tamponné, carton à l'étiquette de travers et code-barres maculé, carton qui fuit avec flaque, camion de livraison, carton écrasé et déchiré, petites pièces diverses, presse-papiers avec un Pareto imprimé. `PzIll` les pose en carte blanche (entrée floue, lente dérive), `PzCauses` en fait une liste à compteurs et barres, `PzChart` un diagramme de Pareto (barres classées, courbe des cumuls qui se trace, ligne de seuil, accolade), `PzBadge` des pourcentages et `PzFocus` des jauges effort / résultat."
quand: Capsule Pareto / 80-20, priorisation de causes, tri de non-conformités, logistique (étiquetage, emballage, livraison, conditionnement), ou dès qu'il faut un exemple concret dessiné de façon réaliste.
component: src/paretoEpureMetro/ParetoEpureMetro.tsx
demo: Demo-IllustrationsPareto
tags: [pareto, 80/20, illustration, semi-réaliste, svg, carton, entrepôt, camion, graphique, épuré]
---

## Utilisation
Les SVG sont générés par un script Python (fonctions `box`, `pallet`, `coin_stack`, `roue`… en projection isométrique, lumière en haut à gauche), puis affichés avec `<Img src={staticFile('illustrations/pareto-epure/<nom>.svg')} />`.
`<PzIll f="entrepot-nc" x={90} y={560} w={900} h={520} at={t} />`
`<PzCauses y={585} ats={[t1, t2, t3, t4, t5]} total={tTotal} />` (données dans `PZ_CAUSES`).
`<PzChart y={560} sort={t} cum={t} line={t} brace={t} focus={t} />`
