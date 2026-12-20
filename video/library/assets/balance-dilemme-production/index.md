---
name: Balance « procédures / raccourci » qui penche vers la production, et équipe qui contamine le nouveau
section: assets
slug: balance-dilemme-production
description: "`PqBalance` dessine une balance en SVG : plateau vert « Appliquer les procédures », plateau rouge « Prendre un raccourci ». Elle oscille pendant le dilemme, puis penche franchement vers la production au mot-repère (« le management valorise les résultats »). La capsule ajoute `PqCrowd` (une équipe déjà « en raccourci », un nouveau arrive en bleu, observe, puis passe au rouge : Observer / Imiter / Être accepté) et `PqRepeat` (compteur « × 500 sans accident » avec une jauge de confiance qui grimpe : l'illusion de maîtrise)."
quand: Quand la voix oppose deux priorités (sécurité / production, qualité / délai), décrit la pression du groupe ou l'habituation au risque.
component: src/reglesContourneesMetro/ReglesContourneesMetro.tsx
demo: Demo-BalanceDilemmeProduction
tags: [balance, dilemme, production, sécurité, pression du groupe, imitation, habituation, comportement, métro]
---

## Utilisation
`<PqBalance y={680} at={a0} a={t1} b={t2} tip={t3} />` : `a` et `b` allument les plateaux, `tip` fait pencher vers le raccourci.
`<PqCrowd y={560} at={a0} obs={t1} copy={t2} acc={t3} />` ; `<PqRepeat y={480} at={a0} stop={t1} />`.

## Notes
- Plan de cours de cette capsule : extraits de la voix d'origine (« Examinons maintenant la première raison… »), recette `plan-de-cours-voix-origine`.
- Une phrase parasite en tout début de source (« Une zébrure, j'adore ce terme ») a été coupée.
- Bruitages : `SFX_GAIN = 0.25`.
