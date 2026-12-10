---
name: Dossier DUERP qui se construit — fil rouge « de A à Z » (onglets, rail A→Z, clé de voûte, rétroviseur, dépôt sur portail, quatre pièges)
section: assets
slug: dossier-duerp-construction
description: Fil rouge pour une capsule « méthode pas à pas » sur fond studio blanc. `DzDoc` montre le document unique : un onglet coloré sort à chaque étape franchie (organiser, identifier, évaluer, plan d'actions, déposer, mettre à jour) et une barre de progression avance. `DzRail` allume les lettres de A à Z pendant qu'un curseur porte la lettre courante, sans aucun chiffre. `DzArch` fait tomber la clé de voûte d'une arche (« pierre angulaire »). `DzBubbles` affiche des questions posées aux opérateurs. `DzMirror` fait défiler l'historique dans un rétroviseur. `DzUpload` envoie le document vers un portail numérique. `DzTimeline` construit une frise réglementaire. `DzCal` tourne la page d'un calendrier. `DzErrors` allume quatre pièges barrés d'une croix.
quand: Capsules DUERP, évaluation des risques, construction d'un document réglementaire étape par étape, erreurs fréquentes. Garder la bordure barrière, le métro et les bandeaux.
component: src/duerpAzMetro/DuerpAzMetro.tsx
demo: Demo-DuerpAZ
tags: [duerp, document unique, étapes, méthode, évaluation des risques, plan d'actions, mise à jour, erreurs, métro]
---

## Utilisation
Composants internes à la capsule (préfixe `Dz`) : copier le bloc « éléments propres » de `src/duerpAzMetro/DuerpAzMetro.tsx`, puis par exemple :
- `<DzDoc x y s at />` (régler `DZ_TABS` : instants et libellés des onglets)
- `<DzRail y at go={[t0, t1]} />`, `<DzArch y at key0 />`, `<DzBubbles y items={[[t, question, couleur]]} />`
- `<DzUpload y at done />`, `<DzTimeline y items={[[t, étiquette, texte, couleur, icône]]} />`, `<DzErrors y items={[[t, titre, sous-titre, icône]]} />`

## Notes
- Aucun chiffre inventé : la barre A→Z n'affiche que des lettres.
- Bruitages : `SFX_GAIN = 0.25` (environ −12 dB).
