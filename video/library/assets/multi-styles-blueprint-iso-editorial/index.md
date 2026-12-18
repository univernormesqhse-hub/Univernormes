---
name: Multi-styles motion — grille suisse, blueprint qui se change en objet réel, atelier isométrique à carte de chaleur, plaques 3D éclatées, lumière volumétrique, page éditoriale de luxe, collage cinétique, transition liquide
section: assets
slug: multi-styles-blueprint-iso-editorial
description: Boîte à styles de la capsule « préventeur » (préfixe `Pv`) : `PvSwiss` (grille cinétique et titre suisse aligné à gauche, barre rouge), `PvBlueprint` (plan technique blanc sur bleu qui se trace avec cotes et nomenclature, puis un scanner le balaie et révèle l'illustration réelle dessous), `PvIso` (atelier en isométrie : machines, rayonnages, fûts, radar qui balaie, carte de chaleur à lignes de niveau, épingles de risques), `PvStack` (plaques 3D en vue éclatée qui s'assemblent), `PvRays` (faisceaux volumétriques et poussière), `PvEditorial` (page magazine : filets, chapitre, titre serif à mot doré en italique, photo verticale, grand numéro en filigrane), `PvCollage` (photos scotchées qui tombent, lettres découpées), `PvLiquid` (gouttes qui fusionnent et balaient l'écran), `PvSpark` (courbe d'indicateurs qui se trace).
quand: Pour monter en gamme une capsule : un objet à présenter (blueprint → réel), une analyse de terrain (isométrie + carte de chaleur), trois compétences qui forment un tout (plaques éclatées), un mot-clé solennel (rayons), un chapitre (page éditoriale), une diversité de tâches (collage). Garder la bordure barrière, le métro et les bandeaux.
component: src/preventeurSanteSecuriteMetro/PreventeurSanteSecuriteMetro.tsx
demo: Demo-MultiStylesBlueprintIso
tags: [blueprint, isométrique, carte de chaleur, vue éclatée, 3D, lumière volumétrique, éditorial, suisse, collage, liquide, data, métro]
---

## Utilisation
- `<PvBlueprint cx cy at morph />` posé au-dessus d'une illustration SVG (ex. `PvHelmet`) au même endroit.
- `<PvIso y h at pins={[[t, x, y, libellé, icône, 'trav' | 'env'], …]} label sub />`
- `<PvStack y at ats join items />`, `<PvRays cx cy at />`, `<PvEditorial y at n l1 l2 gold cap src />`, `<PvCollage y at items word wordAt />`, `<PvLiquid at c c2 />`, `<PvSpark x y w h at />`.

## Notes
- 3D simulée en 2D (isométrie, perspective) : pas de moteur 3D.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
