---
name: Le DUERP, l'essentiel — capsule métro 2D courte (25 s), musique de fond retirée, document qui s'écrit, armoire à tiroirs, électrocardiogramme, calendrier de mise à jour, sans particules
section: assets
slug: duerp-essentiel
description: Capsule verticale 1080 × 1920 sur une voix d'origine dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée et décalée de 2 s pour laisser la couverture. Habillage papier + ligne de métro à 6 stations, transitions gyrophare + carillon, rubalise, sans particules ni musique. Briques - `DuDoc` (feuille « Document unique » dont les lignes s'écrivent avec pastilles de risque et stylo, option battement de cœur), `DuSteps` (trois étapes grises qui s'allument une à une, flèches qui se tracent), `DuRank` (pastilles de risque qui tombent puis se rangent dans trois barres triées), `DuDrawer` (armoire dont le tiroir avale le document puis le rend), `DuPulse` (électrocardiogramme sur écran sombre + cœur), `DuCal` (douze mois qui se retournent, flèche de mise à jour qui tourne), `DuBig` (mot géant qui claque).
quand: Capsule courte sur le DUERP, un document réglementaire « vivant », une obligation de mise à jour périodique ; toute démarche identifier / évaluer / hiérarchiser ; tout « ce n'est pas un document qu'on range dans un tiroir ».
component: src/duerpEssentielMetro/DuerpEssentielMetro.tsx
demo: Demo-DuerpEssentielMetro
tags: [DUERP, document unique, évaluation des risques, hiérarchiser, mise à jour, obligation, prévention, séparation de sources, sans musique, sans particules, métro, gyrophare, 2D, court]
---

## Utilisation
Composition `DuerpEssentielMetro`. `DuDoc` : {x, y, w, at, out?, fly?, pulse?}. `DuSteps` : `items` = [libellé, icône, couleur, instant]. `DuRank` : {y, at}. `DuDrawer` : {x, y, at, inAt, closeAt, outAt}. `DuPulse` : {y, at, c?}. `DuCal` : {y, at, ring}. `DuBig` : {y, at, l, c, fs?, out?}. Seul le nombre prononcé est affiché (une fois par an).
