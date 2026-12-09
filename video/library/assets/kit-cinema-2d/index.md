---
name: Kit « cinéma 2D » — caméra virtuelle, site isométrique, engrenages, orbite, loupe, FLIP
section: assets
slug: kit-cinema-2d
description: Dix-neuf techniques de motion design avancées, toutes en 2D, pilotées par le temps de la voix. Caméra virtuelle `CamWorld` qui survole un monde plus grand que le cadre (trajectoire lissée, zoom logarithmique, flou de bougé calculé sur la vitesse), plan de site isométrique `IsoSite` (bâtiments extrudés, périmètre en fourmis marchantes), engrenages `GearTrain` à rapports de dents réels et calage de phase, orbite en pseudo-profondeur `OrbitSystem` (la planète citée vient devant, satellites qui se déplient), loupe optique `Lens` (copie agrandie découpée dans un disque mobile), tableau trié en FLIP `RankSort`, carte de processus à flux `FlowRail` avec jeton, avant / après à poignée `SplitSlider`, forme qui se transforme `MorphBadge`, roue PDCA `CycleWheel`, entonnoir à feuilles `Funnel`, signature à la plume `Signature`, fléchette en parabole `TargetShot`, jeune pousse `SproutGrow`, tableau de bord qui se construit `DashBuild`, onde de choc `ShockRing`, volet liquide `WaveWipe`, tracé `InkPath`, typographie cinétique surlignée `HiliteText`.
quand: Capsules longues qui demandent une mise en scène « haut de gamme » sur le modèle métro (méthode en étapes, déploiement d'un système, cartographie, parties intéressées, objectifs). À poser dans la zone de contenu (y 450–1340) ; ne remplace ni la bordure barrière, ni le métro, ni les bandeaux.
component: src/cinemaKit/kit4.tsx
demo: Demo-DeployerQhseCinema2D
tags: [cinéma, caméra, isométrique, engrenages, orbite, loupe, flip, pdca, signature, entonnoir, métro, déploiement]
---

## Utilisation
`import * as K from '../cinemaKit/kit4';` puis, par exemple :
- `<K.CamWorld y h at keys={[[t, x, y, zoom], …]}><K.IsoSite ox oy boxes={…} fence={…} /></K.CamWorld>` : survol d'un site (étapes « diagnostic », « périmètre »).
- `<K.GearTrain y start m gears={[{x, y, n, c, at, icon}]} />` : chaîne tangente (distance = (n1 + n2) × m / 2), le sens et la phase sont calculés.
- `<K.OrbitSystem center planets={[{at, label, c, icon, subs, open, close}]} focus={[[i, t]]} />` : la planète `i` vient devant à l'instant `t`.
- `<K.Lens x y w h path={[[t, x, y]]}>{contenu}</K.Lens>` : loupe qui suit un chemin, le contenu est agrandi dessous.
- `<K.HiliteText words={[[t, mot]]} hl={['mot-clé']} />` : mots qui montent sous masque, surligneur jaune sur les mots-clés.

Exemple complet : `src/deployerQhseMetro/DeployerQhseMetro.tsx` (scènes `QdIntro` à `QdEnd`).

## Notes
- 2D uniquement, sans particules, déterministe (aucun hasard non semé).
- `CamWorld` : garder des zooms entre 0,9 et 2,1 ; au-delà, le flou de bougé devient visible.
- `GearTrain` : les engrenages doivent être tangents, sinon les dents se chevauchent.
- `OrbitSystem` : prévoir environ 2 s par planète si ses satellites s'ouvrent.
