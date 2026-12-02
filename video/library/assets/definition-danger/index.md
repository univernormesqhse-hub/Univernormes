---
name: Le danger — capsule métro 2D courte (30 s), définition du danger, indépendant de la présence humaine, quatre origines (substance, machine, situation, méthode de travail), acteurs en photos réelles détourées, musique de fond retirée, bandeaux ISO 45001:2018 / Code du travail vérifiés, fiche réflexe
section: assets
slug: definition-danger
description: Capsule verticale 1080 × 1920 de 26 s sur une voix d'origine de 22 s dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée ; transcription Whisper turbo (sherpa-onnx) horodatée par alignement sur le zipformer FR. Version courte de l'habillage métro (« Les 3 types de processus ») - deux séquences, une seule transition gyrophare, ligne de métro à 4 stations, bandeaux d'exigences, preuve à garder, fiche réflexe en 5 points, acteurs en photos réelles détourées. Aucune brique nouvelle : `VerbCard`, `PopChip`, `Stamp2`, `PiSteps` (les quatre origines avec photos), `AtActor`, `AtFiche`.
quand: Capsule courte (moins de 30 s) sur une définition SST - le danger, sa différence avec le risque, l'identification des dangers ; modèle pour décliner l'habillage métro sur un extrait très court.
component: src/definitionDangerMetro/DefinitionDangerMetro.tsx
demo: Demo-DefinitionDangerMetro
tags: [danger, risque, SST, ISO 45001, identification des dangers, Code du travail, principes de prévention, document unique, capsule courte, photos détourées, acteurs réels, bandeaux, métro, 2D, sans musique]
---

## Utilisation
Composition `DefinitionDangerMetro`. Une seule entrée dans `GY` (une transition), quatre stations, `OUTRO_AT` placé 4 s après la fin de la voix pour laisser la fiche réflexe à l'écran. Acteurs `A02`, `A03`, `A04`, `A05`, `A07`, `A09`, `A14`. Bandeaux ISO 45001 (§ 3.19, § 6.1.2.1) et Code du travail (art. L.4121-2).
