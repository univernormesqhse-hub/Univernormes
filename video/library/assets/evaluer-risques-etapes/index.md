---
name: Évaluer les risques en 5 étapes — capsule métro 2D courte (56 s), identifier les dangers, les personnes exposées, évaluer (probabilité et gravité), décider des mesures (hiérarchie des contrôles en pyramide), documenter le DUERP, acteurs en photos réelles détourées, musique de fond retirée, bandeaux ISO 45001:2018 / Code du travail vérifiés, fiche réflexe
section: assets
slug: evaluer-risques-etapes
description: Capsule verticale 1080 × 1920 de 56 s sur une voix d'origine de 48 s dont la musique de fond a été retirée par séparation de sources (UVR MDX-Net Voc_FT en onnx), puis nettoyée ; transcription Whisper turbo (sherpa-onnx) horodatée par alignement sur le zipformer FR. Suite de la série danger / risque : habillage métro court (deux séquences « étapes 1-3 » et « étapes 4-5 », transitions gyrophare, barrière et rubalise, ligne de métro à 5 stations, bandeaux, preuves à garder, fiche réflexe). Brique nouvelle - `HierPyr` (hiérarchie des mesures de prévention en bandes de plus en plus étroites : éliminer, substituer, protéger collectivement, organiser et former, équiper en EPI) ; `RiskCombo` repris de « Le risque ».
quand: Capsule sur la démarche d'évaluation des risques professionnels, ses étapes, la hiérarchie des mesures de prévention, le document unique et sa mise à jour.
component: src/evaluerRisquesEtapesMetro/EvaluerRisquesEtapesMetro.tsx
demo: Demo-EvaluerRisquesEtapesMetro
tags: [évaluation des risques, cinq étapes, dangers, personnes exposées, probabilité, gravité, hiérarchie des contrôles, mesures de prévention, document unique, DUERP, mise à jour, ISO 45001, Code du travail, capsule courte, photos détourées, acteurs réels, bandeaux, métro, 2D, sans musique]
---

## Utilisation
Composition `EvaluerRisquesEtapesMetro`. `HierPyr` {y, at} : les cinq bandes entrent toutes les 0,35 s à partir de `at`. `RiskCombo` {y, p, g, r}. Deux entrées dans `GY`, cinq stations, `OUTRO_AT` placé 4 s après la fin de la voix pour la fiche réflexe. Bandeaux ISO 45001 (§ 3.21, 6.1.2, 6.1.2.1, 6.1.2.2, 8.1.2) et Code du travail (art. L.4121-2, L.4121-3, R.4121-1, R.4121-2).
