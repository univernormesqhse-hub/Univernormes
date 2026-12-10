---
name: Flux croisés de coactivité, grue de chantier tracée et tableau comparatif à lignes révélées
section: assets
slug: flux-croises-coactivite
description: Trois motions de la capsule « DUERP, PDP et PPSPS » (version premium). `DxCross` fait circuler deux flux de pastilles (entreprise extérieure à la verticale, salariés de l'usine à l'horizontale) qui se croisent dans une zone rouge pulsante ; au mot « anticiper », un bouclier tombe sur le croisement et les pastilles s'arrêtent avant la zone. `DxCrane` trace une grue de chantier en treillis sur un site isométrique, flèche qui oscille et charge suspendue. `DxTable` révèle un tableau comparatif document / domaine / objectif ligne par ligne, la ligne citée surlignée.
quand: Coactivité, plan de prévention, interférences entre entreprises, chantiers BTP, comparaisons de documents ou de dispositifs ; sur fond blanc avec le décor métro.
component: src/duerpPremiumMetro/DuerpPremiumMetro.tsx
demo: Demo-DuerpPremiumCoactivite
tags: [coactivité, plan de prévention, PDP, PPSPS, DUERP, chantier, grue, tableau, comparaison, flux, métro]
---

## Utilisation
Composants internes à `src/duerpPremiumMetro/DuerpPremiumMetro.tsx` : `<DxCross at shield />`, `<DxCrane at ox oy />` (dans un `K.CamWorld` avec `K.IsoSite`), `<DxTable at />` (lignes dans `DX_ROWS`). Les sites isométriques et la caméra viennent de `src/cinemaKit/kit4.tsx`, les cartes distribuées et la liste cochée de `kit5.tsx`, les mots-titres de `kit6.tsx`.

## Notes
- Bruitages à `SFX_GAIN = 0.25` (environ −12 dB) : la voix reste parfaitement claire.
