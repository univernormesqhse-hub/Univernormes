---
name: Le risque — capsule métro 2D courte (24 s), définition du risque (probabilité et gravité), pas de risque sans être humain exposé à un danger, acteurs en photos réelles détourées, musique de fond retirée, bandeaux ISO 45001:2018 / Code du travail vérifiés, fiche réflexe
section: assets
slug: definition-risque
description: Capsule verticale 1080 × 1920 de 24 s sur une voix d'origine de 16 s dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée ; transcription Whisper turbo (sherpa-onnx) horodatée par alignement sur le zipformer FR. Pendant de « Le danger » : même version courte de l'habillage métro (deux séquences, une transition gyrophare, ligne de métro à 4 stations, bandeaux, preuve à garder, fiche réflexe). Brique nouvelle - `RiskCombo` (carte Probabilité qui entre par la gauche, « & », carte Gravité qui entre par la droite, puis pastille « = LE RISQUE »).
quand: Capsule courte sur la définition du risque SST, la différence entre danger et risque, la notion d'exposition, l'évaluation des risques et le document unique.
component: src/definitionRisqueMetro/DefinitionRisqueMetro.tsx
demo: Demo-DefinitionRisqueMetro
tags: [risque, danger, exposition, probabilité, gravité, SST, ISO 45001, évaluation des risques, Code du travail, document unique, capsule courte, photos détourées, acteurs réels, bandeaux, métro, 2D, sans musique]
---

## Utilisation
Composition `DefinitionRisqueMetro`. `RiskCombo` {y, p, g, r} : instants d'entrée de la probabilité, de la gravité et du résultat. Une seule entrée dans `GY`, quatre stations, `OUTRO_AT` placé 4 s après la fin de la voix pour la fiche réflexe. Bandeaux ISO 45001 (§ 3.21, § 6.1.2.2) et Code du travail (art. L.4121-3).
