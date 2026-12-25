---
name: Capsule longue « audit ou inspection environnementale » dans le modèle épuré — deux démarches colorées (inspection verte, audit bleu), cartes qui se mélangent puis se séparent, liste de contrôle terrain avec grand objet, liste d'audit avec articles ISO 14001, comparatif en deux colonnes pour cinq différences
section: assets
slug: audit-inspection-env-epure
description: "Capsule de 6 min 51 montée sur une voix fournie (6 min 23), avec les techniques de « méthodes risques épuré » (copies adaptées de `smiCompletEpure/kit.tsx` et `old.tsx`). Une démarche = une couleur et un insigne (`DOM.i` inspection vert, `DOM.a` audit bleu, `DOM.e` ISO 14001 ; insigne dessiné en SVG tant que l'image manque). Briques de la capsule : `ConfCard` + échange de place animé (« deux démarches confondues ») puis trait de séparation, `CheckRow` (objet + libellé + sous-titre d'article + coche, numérotable), liste de contrôle à grand objet qui change à chaque point, `SAudList` (4 points d'audit avec « ISO 14001 · § … »), `Col` / `SDiff` (en-tête « DIFFÉRENCE n SUR 5 », deux colonnes inspection / audit avec objet ou photo, phrase et pastilles qui poppent au mot prononcé, signe ≠ entre les colonnes), `RoleCard`, `OnlyCard` (cas « uniquement des audits / des inspections » avec conséquence en rouge), `SumCard` (médaillon du personnage + démarche + phrase), sondage à trois choix. Éléments repris : `PartHero`, métro 6 stations, bandeaux ISO 14001 / ISO 19011 + preuve à garder, sous-titres à mot-clé, barre de progression, caméra, fuites de lumière, néon, mots-chocs, vignette et glitch sur les écarts, sur le terrain, fiche réflexe « Inspection ou audit ? », mini-quiz, extinction cathodique. Images : 24 illustrations réelles demandées (`livraisons/audit-inspection-env-epure-prompts.md`), repli automatique sur le stock (`HAVE`, `STOCK`, `FB`)."
quand: Capsule qui compare deux notions ou deux démarches (audit / inspection, contrôle / surveillance, danger / risque…) ; dès qu'il faut un comparatif point par point en deux colonnes colorées, une liste de contrôle terrain ou une liste de points d'audit avec leurs articles de norme.
component: src/auditInspectionEnvEpure/AuditInspectionEnvEpure.tsx
demo: Demo-AuditInspectionEnvEpure
tags: [modèle épuré, audit environnemental, inspection environnementale, ISO 14001, ISO 19011, comparatif, deux colonnes, liste de contrôle, insignes, iris de Deming, voix fournie]
---

## Utilisation
Les scènes sont écrites en temps de la voix (`useS() = useT() - P`, P = 1,0 s après la couverture).
`DOM.i / DOM.a / DOM.e` donnent couleur, couleur foncée, teinte claire, nom, insigne et pictogramme de repli.
`<SDiff a={247.0} b={263.5} num={2} title="Le périmètre" i={{at: 249.7, n: 'cible', l: 'Un périmètre précis', chips: [['une zone', 251.7]]}} au={{at: 256.8, n: 'usine', l: 'Un périmètre plus large'}} />` compare un point ; `ph` remplace `n` pour mettre une photo.
`<CheckRow at={166.4} y={440} n="feuille" l="Les aspects et impacts sont identifiés" c={AC} num="1" sub="ISO 14001 · § 6.1.2" h={170} />` ajoute un point coché.
Images fournies : les déposer dans `public/audit-inspection-env-epure/{personnages,insignes,objets,photos}/` puis ajouter leur nom à `HAVE` (`kit.tsx`).
Bruitages : relancer le script de génération de `cues.ts` après avoir modifié des temps d'apparition.
