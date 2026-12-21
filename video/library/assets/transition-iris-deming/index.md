---
name: Transition « Iris de Deming » (diaphragme PDCA)
section: transitions
slug: transition-iris-deming
description: "`DemingTransition` transforme la roue PDCA en bague de diaphragme de caméra. L'iris se referme sur la scène en cours pendant que les quatre quarts P, D, C, A se verrouillent l'un après l'autre, avec traînées et clics. Au centre, un moyeu blanc présente le libellé, un grand numéro et un titre en italique serif. Autour : lunette graduée dorée, reflet qui court sur la bague, lueurs colorées, poussière d'or et éclat anamorphique au verrouillage. L'iris se rouvre ensuite sur la scène suivante. Le flou de mouvement est un vrai flou de caméra (`CameraMotionBlur`, 14 échantillons, seulement pendant les phases rapides) et la roue bascule en 3D à l'arrivée et au départ. Durée : 1,8 s par transition, centrée sur l'instant `a`."
quand: Entre deux parties ou méthodes d'une capsule QHSE, quand on veut une transition très haut de gamme liée à la roue de Deming.
component: src/methodesRisquesEpureMetro/MethodesRisquesEpureMetro.tsx
demo: Demo-TransitionIrisDeming
tags: [transition, roue de Deming, PDCA, iris, diaphragme, premium, flou de mouvement, 3D, chapitre]
---

## Utilisation
`<DemingTransition items={[[a, '01', "L'APR", '', 0], …]} label="PARTIE" />`
- `a` : l'instant où l'écran est entièrement couvert. La transition dure de `a - 0,7` à `a + 1,1`.
- 5ᵉ valeur : le quart PDCA mis en avant (0 = P, 1 = D, 2 = C, 3 = A).
- Bruitages intégrés : souffle, 4 clics, impact sourd, souffle de sortie. `sfx={false}` pour les couper.

Le rendu est plus lent pendant les phases floues (14 échantillons par image) : compter environ 30 s de calcul en plus par transition.
