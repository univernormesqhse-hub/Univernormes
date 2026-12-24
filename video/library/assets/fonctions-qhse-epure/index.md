---
name: Capsule « fonctions comparées » dans le modèle épuré — une couleur et un insigne par fonction, badges à cordon, anneau de périmètre, cercles concentriques, organigramme, résumé ligne par ligne, sondage final
section: assets
slug: fonctions-qhse-epure
description: "Capsule longue (9 min) montée sur une voix fournie, dans le modèle UNIVERSNORMES épuré (fond blanc, Cambria / Caladea, bordure barrière, logo + PDCA, roues de Deming, iris de Deming à 7 parties). Chaque fonction a sa couleur et son insigne (`FN`, `Insigne` : insigne émaillé dessiné en SVG tant que l'image fournie manque). Briques réutilisables (`kit.tsx`) : `Persona` (personnage détouré qui monte du sol, disque coloré, halo), `Head` (médaillon tête et épaules), `PhotoCard` (photo qui sort du flou avec lent zoom), `Title` (sur-titre + titre mot par mot), `Ribbon`, `Check` / `Cross`, `WideCard`, `Tile`, `Node`, `FnLabel` ; et dans la capsule : `Hero` (personnage + insigne + titre + cartes clés), `Lanyard` (badge à cordon qui tombe et se balance), `Steps` (étapes numérotées cochées), anneau segmenté qui se remplit (« une partie seulement »), radar de périmètre (domaines sur un cercle en pointillés), cercles concentriques (périmètre de deux fonctions), diagramme de Venn ISO qui converge (« intégré »), organigramme direction / responsable / services avec barre d'avancement, délégation (fiches qui volent vers les autres fonctions), verbes qui s'empilent, résumé 4 lignes à puces, escalier qui s'aplatit (« pas une hiérarchie »), sondage « Et vous ? ». Éléments des anciennes capsules regroupés dans `old.tsx` : `Metro` (ligne de métro et rame), `Bands` (bandeaux de références + preuve à garder), `KeyCaptions` (phrase + dernier mot en grand italique), `Progress`, `Cam` (travelling, bascule, secousse), `Leak`, `Neon`, `Shock`, `Vignette`, `Glitch`, `Slam`, `Speed`, `CrtOff`, `PhotoNum` (numéro rempli de photo), `AuditStamp`, `AuditorAsk`, `Fiche`, `Quiz`. Images manquantes : repli automatique (`HAVE` + `FB`) sur les personnages, photos et objets déjà en stock ; bruitages générés depuis les temps d'apparition (`cues.ts`)."
quand: Quand une capsule compare des métiers, des fonctions, des rôles ou des niveaux (assistant / animateur / chargé / responsable, agent / superviseur / manager…) ; pour toute capsule longue sur voix fournie qui doit rester variée scène après scène.
component: src/fonctionsQhseEpure/FonctionsQhseEpure.tsx
demo: Demo-FonctionsQhseEpure
tags: [modèle épuré, fonctions QHSE, métiers, assistant, animateur, chargé, responsable, insignes, personnages détourés, badges, organigramme, Venn, sondage, iris de Deming, voix fournie]
---

## Utilisation
Les scènes sont écrites en temps de la voix (`useS() = useT() - P`, P = 1,0 s après la couverture).
`FN.as / FN.an / FN.ch / FN.re` donnent couleur, couleur foncée, teinte claire, nom, symbole et personnage de chaque fonction.
`<Hero f="ch" a={216.2} b={224.2} insAt={216.55} keys={[["Niveau d'autonomie plus important", 219.37, 'cle']]} />` ouvre une fonction.
`<Persona n="responsable" at={302.46} x={540} y={1400} h={700} c={GOLD} glow={0.9} />` : pieds en (x, y).
Images fournies : les déposer dans `public/fonctions-qhse-epure/{personnages,insignes,objets,photos}/` puis ajouter leur nom à `HAVE` (`kit.tsx`) ; sinon `FB[nom]` sert d'image provisoire.
Bruitages : relancer le script de génération de `cues.ts` après avoir modifié des temps d'apparition.
