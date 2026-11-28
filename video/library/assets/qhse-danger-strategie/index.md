---
name: QHSE, du danger à la stratégie — capsule métro 2D (6 min 04), musique de fond retirée, 4 lettres Q-H-S-E, frise des briques depuis 1900, moyeu à 4 piliers, sans particules
section: assets
slug: qhse-danger-strategie
description: Capsule verticale 1080 × 1920 sur une voix d'origine dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée. Habillage papier cramé + deux cercles dorés, ligne de métro à 12 stations, transitions gyrophare + carillon, sans particules ni musique. Briques - `QsLetters` (les 4 lettres Q-H-S-E qui tombent et se posent), `QsVs` (colonnes-photos face à face avec lignes qui se dévoilent au mot près), `QsHub` (moyeu « chef d'orchestre » et 4 cartes-photos lettrées reliées par des pointillés), `QsBricks` (frise d'époques en briques qui arrivent alternativement de gauche et de droite puis s'illuminent), `QsRow` (rangée de pastilles), `QsTile` (tuile icône + titre + sous-titre), `QsCard` (carte-photo à pastille-icône).
quand: Capsule sur le QHSE comme démarche stratégique, l'histoire des normes (années 70, 90, 2000), l'intégration qualité / hygiène / sécurité / environnement, le passage de la contrainte à la performance ; toute frise chronologique empilée.
component: src/qhseDangerStrategieMetro/QhseDangerStrategieMetro.tsx
demo: Demo-QhseDangerStrategieMetro
tags: [QHSE, qualité, hygiène, sécurité, environnement, stratégie, risque, ISO 9001, HACCP, histoire, frise, piliers, séparation de sources, sans musique, sans particules, métro, gyrophare, 2D]
---

## Utilisation
Composition `QhseDangerStrategieMetro`. `QsBricks` : `items` = [époque, libellé, icône, couleur, instant], empilées depuis `base`. `QsHub` : `cards` = [lettre, titre, sous-titre, couleur, photo, instant]. Seules les dates et chiffres prononcés sont affichés.
