---
name: Kit « premium » sur fond studio blanc — radar, liste cochée, curseur de progression, cartes distribuées
section: assets
slug: kit-premium-fond-blanc
description: Complément du kit « cinéma 2D » pour un rendu premium sur fond blanc. `WhiteStudioBg` remplace le papier crème doré (blanc pur, micro-grille gris perle qui défile, deux halos bleu et turquoise très légers, vignettage gris froid). `RadarChart` trace un radar à n axes dont les sommets jaillissent un à un avec ressort, polygone en dégradé, axe actif mis en valeur et légende « 01 / 07 ». `TickList` coche une liste (tracé de la coche, ligne surlignée, compteur n / total). `ProgressRail` fait glisser une poignée d'un libellé à l'autre sur une piste en dégradé. `DealCards` distribue des cartes depuis un paquet le long d'une trajectoire courbe avec ombre qui se pose.
quand: Capsules longues demandées sur fond blanc ou « rendu premium » : qualités / compétences (radar), grilles d'auto-évaluation (liste cochée), passage d'un état à un autre (curseur), documents à produire (cartes distribuées). Garder la bordure barrière, le métro et les bandeaux.
component: src/cinemaKit/kit5.tsx
demo: Demo-ProQhseZeroPremium
tags: [premium, fond blanc, radar, compétences, checklist, curseur, cartes, documents, métro]
---

## Utilisation
- Fond blanc : dans la capsule, importer `{WhiteStudioBg as PaperGoldBg, PAPER_BLANC as PAPER_CREME}` depuis `../cinemaKit/WhiteBg` à la place de `../reglesOrPapier/PaperDecor`.
- `<K5.RadarChart cx cy r at axes={[{at, label, sub, c, icon}]} ff={sansFont} />`
- `<K5.TickList x y w at title rows={[[t, libellé]]} ff={sansFont} />`
- `<K5.ProgressRail y at go={[t0, t1]} from to title />`
- `<K5.DealCards from={[x, y]} cards={[{at, x, y, w, h, node}]} />`

Exemple complet : `src/proQhseZeroMetro/ProQhseZeroMetro.tsx` (scènes `PzIntro` à `PzEnd`).

## Notes
- Radar : 5 à 8 axes ; prévoir environ 3 s par axe pour laisser lire la légende.
- Les noms de logiciels sont écrits en toutes lettres sur des tuiles de couleur ; aucun logo de marque n'est reproduit.
