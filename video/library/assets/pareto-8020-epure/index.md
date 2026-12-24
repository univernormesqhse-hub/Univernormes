---
name: Capsule courte « loi de Pareto » dans le modèle épuré — compteur 150 NC, barres 20 / 80 reliées, causes chiffrées, diagramme de Pareto qui se classe puis se cumule, 73 % rempli de photo, priorisation
section: assets
slug: pareto-8020-epure
description: "Capsule courte (1 min 44) montée sur une nouvelle prise de voix du texte Pareto, avec les techniques de « méthodes risques épuré » et de « fonctions QHSE » (copies adaptées de `kit.tsx` et `old.tsx` : seules les sources d'images, la fiche réflexe et le mini-quiz changent). Scènes : compteur 0 → 150 sur un entrepôt de palettes « NC », grille de 150 pastilles qu'on corrige une à une puis croix « ERREUR ! » (glitch, onde de choc, vignette rouge) ; portrait sépia de l'économiste avec puce « Italie » et loupe ; `Split` (deux barres empilées 20 % / 80 % reliées par une bande en pointillés, rangée de 10 silhouettes dont 2 dorées) ; personnage + batterie qui se vide (« s'épuiser ») ; cinq lignes de causes avec illustration semi-réaliste, barre proportionnelle et chiffre qui compte, ligne TOTAL ; diagramme de Pareto (barres qui arrivent dans le désordre puis se classent, courbe des cumuls 40 / 73 / 90 / 97 / 100 % qui se trace, deux premières barres cerclées d'or, pointillé rouge vers l'axe, badge « 73 % » rempli de photo, accolade « 2 causes sur 5 ») ; cartes N° 1 / N° 2, anneau 73 % « près des 3/4 » et batterie « une fraction de l'énergie » ; données ✓ / impressions ✗ ; bulle « Il faut tout corriger ! » barrée et classeur Pareto sorti avec lignes de vitesse ; appel à commenter (marque-page, bulle, médaille N° 1) ; logo + QHSE. Éléments repris : métro 7 stations, bandeaux ISO 9001 / 45001 + preuve à garder, sous-titres à mot-clé, barre de progression, caméra, fuites de lumière, néon, mots-chocs, sur le terrain (tampon + question de l'auditeur), fiche réflexe Pareto en 6 lignes, mini-quiz chiffré, extinction cathodique."
quand: Pour une capsule courte sur un outil qualité chiffré (Pareto, 80/20, priorisation, analyse de données, tri des non-conformités) ; dès qu'il faut faire apparaître un diagramme de Pareto qui se construit sur la voix.
component: src/pareto8020Epure/Pareto8020Epure.tsx
demo: Demo-Pareto8020Epure
tags: [modèle épuré, Pareto, 80/20, diagramme de Pareto, cumul, priorisation, non-conformités, qualité, compteur, batterie, iris de Deming, voix fournie]
---

## Utilisation
Les scènes sont écrites en temps de la voix (`useS() = useT() - P`, P = 1,0 s après la couverture).
`CAUSES` porte, pour chaque cause, l'illustration, le libellé, la valeur et les temps où la voix dit le libellé (`la`) puis le chiffre (`na`) ; `CUM` en est calculé.
`<Split a={11.21} b={13.14} y={430} c={GOLD} left={['des propriétaires', 'population']} right={['des richesses', 'argent']} />` : barres 20 % / 80 % reliées.
`SChart` : `SHUF` donne l'ordre d'arrivée des barres avant le classement ; l'axe gauche va de 0 au total pour que la courbe des cumuls passe par le sommet de la première barre.
Images : `src()` (`kit.tsx`) cherche d'abord dans `illustrations/pareto-epure` (SVG), puis dans les objets de `fonctions-qhse-epure`, `guide-iso-epure` et `sigles-qhse-epure`.
Bruitages : relancer le script de génération de `cues.ts` après avoir modifié des temps d'apparition.
