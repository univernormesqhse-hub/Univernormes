---
name: Audit de chantier en SVG — rail des 8 étapes, inspection vs audit (loupe / porte-documents), bâtiment isométrique mis en sécurité, panneau STOP, grille d'audit et 3 issues
section: assets
slug: audit-chantier-etapes-svg
description: "`AcSteps` affiche un rail vertical des 8 étapes d'audit : l'étape active s'ouvre avec son détail et les autres peuvent être estompées. `AcVs` oppose deux cartes, INSPECTION avec une loupe chromée et AUDIT avec un porte-documents en bois dont les cases se cochent, séparées par un badge VS. `AcRoof` dessine un bâtiment isométrique avec des ouvriers sur la toiture ; le contour clignote en rouge avec un panneau de danger, puis des garde-corps se dressent et une coche verte apparaît. `AcStop` est un panneau STOP semi-réaliste. `AcNine` présente 9 tuiles numérotées, `AcChain` une chaîne en 3 temps, `AcCheck` un porte-documents avec des lignes qui se cochent, `AcIssues` les trois issues (conformité, non-conformité, piste d'amélioration), `AcGrid` la grille Domaine / Point de contrôle / C / NC, et `AcCover` une couverture premium sur fond clair."
quand: Pour les capsules sur l'audit, l'inspection, les constats, les grilles de vérification ou les travaux en hauteur. Garder la bordure barrière, le métro et les bandeaux.
component: src/realiserAuditChantierMetro/RealiserAuditChantierMetro.tsx
demo: Demo-AuditChantierEtapesSvg
tags: [audit, chantier, étapes, inspection, grille, constat, non-conformité, travaux en hauteur, STOP, SVG, semi-réaliste, métro]
---

## Utilisation
- `<AcSteps y at on={[[index, t, 'détail'], …]} dim={[…]} />`
- `<AcVs y a b la={[titre, texte]} lb={[titre, texte]} />`
- `<AcRoof y at safe={t} label="…" n={3} />`
- `<AcGrid y cols={[t1, t2, t3, t4]} rows={[[t, domaine, point, icône], …]} />`
- `<AcIssues y items={[[t, titre, sous-titre, icône, couleur], …]} />`

## Notes
- Contenu tenu dans x 90–990 pour rester dans le cadre quand la caméra zoome.
- Dégradés partagés : `MqDefs` + `PvDefs`.
- Bruitages : `SFX_GAIN = 0.25`.
