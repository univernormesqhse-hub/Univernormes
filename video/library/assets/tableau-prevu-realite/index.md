---
name: Tableau « Prévu / Réalité » par secteur — l'écart de jure / de facto qui se révèle ligne par ligne
section: assets
slug: tableau-prevu-realite
description: "`DjTable` affiche un tableau à trois colonnes (Secteur / Prévu / Réalité). Chaque ligne entre au mot-repère de la voix : pictogramme du secteur, ce que dit la procédure (bleu, coche), puis ce qui se passe sur le terrain (rouge, croix) qui glisse en décalé. Idéal pour montrer l'écart entre le système documenté (de jure) et la pratique réelle (de facto)."
quand: Quand la voix énumère des exemples sectoriels qui opposent une règle écrite et une pratique réelle (procédure vs terrain, prévu vs constaté, papier vs réalité).
component: src/deJureDeFactoMetro/DeJureDeFactoMetro.tsx
demo: Demo-TableauPrevuRealite
tags: [tableau, comparaison, de jure, de facto, prévu, réalité, écart, terrain, métro]
---

## Utilisation
`<DjTable y={570} at={152.0} rows={[[t, 'Secteur', 'Prévu', 'Réalité', 'IconeLucide'], …]} />` — `t` est le temps (secondes) où la ligne apparaît, calé sur le mot de la voix.

## Notes
- 3 lignes maximum dans la zone utile (x 90–990, y 470–1290) ; textes courts (≈ 35 caractères par cellule).
- Plan de cours de cette capsule : extraits de la voix d'origine (recette `plan-de-cours-voix-origine`), car les crédits ElevenLabs étaient épuisés.
- Bruitages : `SFX_GAIN = 0.25`.
