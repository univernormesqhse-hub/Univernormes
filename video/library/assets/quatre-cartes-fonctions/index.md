---
name: Quatre cartes photo calées sur la voix — les cartes volent à leur place au mot prononcé, anneau central « même domaine », critères qui s'allument, jauges de niveau, résumés qui apparaissent carte par carte
section: assets
slug: quatre-cartes-fonctions
description: `FnFour` présente quatre profils (ou quatre éléments) en cartes photo 2 × 2 sur fond studio blanc. Chaque carte arrive en vol depuis le bord, avec une mise au point qui passe du flou au net, exactement au temps donné (le mot prononcé par la voix), et reçoit son numéro. Un anneau central relie les cartes (« même domaine »). Trois critères s'allument sous la grille (ici responsabilité, autonomie, pouvoir de décision) et chaque carte reçoit une jauge de niveau. En mode récapitulatif, chaque carte se met en avant à son tour et affiche son résumé.
quand: Ouverture de capsule qui annonce « ces quatre… », comparaison de quatre rôles, de quatre normes ou de quatre étapes, récapitulatif final. Garder la bordure barrière, le métro et les bandeaux.
component: src/quatreFonctionsQhseMetro/QuatreFonctionsQhseMetro.tsx
demo: Demo-QuatreCartesFonctions
tags: [ouverture, quatre fonctions, cartes photo, calé sur la voix, récapitulatif, métiers qhse, métro]
---

## Utilisation
Composant interne à la capsule (préfixe `Fn`), contenu des cartes dans la table `FN` (titre, photo, couleur, résumé) :
- ouverture : `<FnFour ats={[t1, t2, t3, t4]} link={t} crit={[tA, tB, tC]} />`
- récapitulatif : `<FnFour ats={[…]} hl={[t1, t2, t3, t4]} />`

## Notes
- Caler `ats` sur les mots de la voix, au dixième de seconde (transcription mot à mot).
- Pour une ouverture immédiate, retirer l'écran de couverture et les effets de changement de scène avant 1 s.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
