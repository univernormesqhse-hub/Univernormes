---
name: Plan de cours « Au programme » en questions, lu par une voix de synthèse, puis transition vers la voix d'origine
section: assets
slug: plan-de-cours-questions-script
description: "Juste après la couverture, une voix de synthèse française (ElevenLabs « Rose – Calme & engageante », non clonée) lit un script court : « Bienvenue dans la présentation de notre programme… », puis une question par partie, puis « Sans plus attendre, entrons dans le vif du sujet ». À l'écran, `PsPlanScene` (ou `DxPlanScene`) affiche une carte par question : elle s'allume au mot-repère (« Un. », « Deux. »…), puis passe à la coche verte, et un bandeau rouge « Entrons dans le vif du sujet » arrive sur la transition. Les temps des mots fournis par ElevenLabs alimentent directement les sous-titres du plan. La voix d'origine démarre ensuite, décalée de P secondes."
quand: Quand l'utilisateur veut un sommaire parlé sous forme de questions après la couverture, et que la voix source n'annonce pas ses parties de façon exploitable, ou que l'utilisateur fournit son propre script.
component: src/prisePosteQhseMetro/PrisePosteQhseMetro.tsx
demo: Demo-PlanDeCoursQuestionsScript
tags: [plan de cours, sommaire, questions, voix de synthèse, ElevenLabs, transition, couverture, métro]
---

## Recette
1. Générer la voix avec `creative_generate_speech` (eleven_multilingual_v2, voix Rose `J98ihvzfUhntVxCl0jCF`, 1 prise), puis récupérer le MP3 et le tableau `words`.
2. Monter la piste : 2,6 s de silence pour la couverture, la synthèse à −3 dB, 0,5 s de pause, puis la piste d'origine. P est la durée de cet ensemble.
3. Construire `plan.json`, avec P et les mots de la synthèse décalés de 2,6 s. `fix.py` place ces mots puis décale la transcription d'origine de P.
4. Les repères des cartes (`PS_CLIPS`) sont les temps de « Un. », « Deux. »…, plus 2,6 s. `PS_GO` est le temps de « Sans ».

## Notes
- Signaler dans le récap que la voix du plan est une voix de synthèse, et donner le coût en crédits.
- Bruitages : `SFX_GAIN = 0.25`.
