---
name: Pyramide des obligations — trois étages qui se posent au mot-repère, du socle au sommet
section: assets
slug: pyramide-obligations-seveso
description: "`SvPyramid` empile trois trapèzes colorés (vert, orange, rouge). Chaque étage passe du gris au plein au moment où la voix le nomme, et une étiquette blanche facultative précise ce qu'il ajoute (« + PPAM et POI », « + préparation externe : PPI »). Idéal pour un classement par niveaux où chaque niveau cumule les obligations du précédent. La capsule ajoute aussi `SvCycle` (échéances année 1 / 5 / 10 reliées par une ligne qui se trace) et `SvPerimeter` (périmètre du site pour le POI, zone autour avec habitations pour le PPI)."
quand: Quand la voix décrit des niveaux qui s'accumulent (non Seveso / seuil bas / seuil haut, régimes ICPE, niveaux de maturité, pyramide de Bird…), ou un calendrier d'échéances, ou l'opposition interne / externe.
component: src/sitesSevesoClassementMetro/SitesSevesoClassementMetro.tsx
demo: Demo-PyramideObligationsSeveso
tags: [pyramide, niveaux, classement, Seveso, ICPE, POI, PPI, cycle, échéances, métro]
---

## Utilisation
`<SvPyramid y={570} tiers={[[t, 'Non Seveso', 'Règles générales ICPE', AT_G], [t2, 'Seveso seuil bas', '+ PPAM et POI', AT_O], [t3, 'Seveso seuil haut', '+ préparation externe : PPI', AT_R]]} />` — ordre du socle au sommet ; le 3ᵉ champ peut être vide.

## Notes
- Zone utile : 900 × 534 px ; le sommet reste lisible jusqu'à environ 18 caractères (titre) et 28 (étiquette).
- Plan de cours de cette capsule : le plan d'origine de la voix (« Abordons l'ordre du jour… ») a été déplacé juste après la couverture, puis l'intro, puis le contenu ; le passage du plan n'est pas répété (montage en 3 segments, décalage par morceaux dans `shift.py`).
- Bruitages : `SFX_GAIN = 0.25`.
