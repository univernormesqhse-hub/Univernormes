---
name: illustration-semi-realiste-svg
description: Dessine en code (SVG pur, gratuit, sans IA d'image ni crédits) une illustration SEMI-RÉALISTE de n'importe quel sujet — véhicule (camion-citerne, chariot élévateur, engin), équipement (extincteur, bouteille de gaz, cuve, vanne, compresseur), EPI (casque, gants, harnais), bâtiment, machine, outil, personnage en tenue de travail, scène de chantier ou d'usine. Méthode en couches (ombre portée, volume, dégradés de matière, ombres internes, reflets spéculaires, détails réglementaires), bibliothèque de dégradés de matières (inox, chrome, peinture carrosserie, caoutchouc, verre, plastique, béton, bois, liquide, peau, tissu), filtres d'ombre, composants réutilisables, rendu PNG de contrôle et intégration animée dans Remotion / HyperFrames. Utiliser quand on demande une image « plus réaliste », « semi-réaliste », « comme un vrai camion », « pas en flat design », une illustration détaillée en SVG, ou quand il n'y a pas de crédits pour Higgsfield / Midjourney.
---

# Illustration semi-réaliste en SVG

Objectif : un dessin **crédible comme un vrai objet** (volumes, matières, lumière, détails réglementaires)
tout en restant **du code** : léger, net à toute taille, modifiable (couleurs, logo, textes) et animable pièce
par pièce dans une vidéo. Ce n'est pas du photoréalisme : on vise le niveau « illustration de manuel technique
haut de gamme / jeu mobile soigné ».

Exemple de référence : `exemples/camion-citerne.svg` (rendu : `exemples/camion-citerne.png`). Le relire avant
de commencer : il montre toutes les techniques ci-dessous appliquées.

## 1. Flat design vs semi-réaliste : ce qui change

| Élément | Flat design | Semi-réaliste (ce skill) |
|---|---|---|
| Couleur | aplat unique | **dégradé de matière** (4 à 9 arrêts) |
| Contour | trait noir épais uniforme | trait fin (1,5–2,5 px) **teinté de la couleur sombre de l'objet**, jamais noir pur |
| Volume | aucun | ombre propre + lumière + reflet spéculaire |
| Ombre | absente ou décalée dure | **ombre portée floue au sol** + ombre de contact sous les appuis |
| Proportions | simplifiées | **proportions réelles** (mesurer une photo de référence mentalement) |
| Détails | 2–3 | 15–40 : boulons, joints, vannes, rétroviseurs, plaques, étiquettes, marquages |

## 2. Méthode : toujours dessiner en 8 couches, dans cet ordre

1. **Décor minimal** : ciel en léger dégradé + sol, ou fond transparent si l'objet sera posé dans une vidéo.
2. **Ombre portée au sol** : une `ellipse` noire, opacité 0,3–0,4, filtre `feGaussianBlur` 10–16.
3. **Pièces arrière** (châssis, pieds, roues du fond, bras opposés d'un personnage).
4. **Volume principal** : la forme de base remplie avec le dégradé de matière.
5. **Ombres internes** : un 2ᵉ calque du même tracé rempli d'un dégradé noir transparent (bords du cylindre,
   dessous d'une caisse, creux).
6. **Pièces avant et détails** : composants (`<g id>` + `<use>`), boulons, poignées, textes, pictogrammes.
7. **Reflets spéculaires** : bandes ou traits blancs à opacité 0,25–0,85, côté lumière.
8. **Ombre de contact** : petites ellipses floues très sombres sous chaque point d'appui (roues, pieds, socle).

**Lumière fixe : en haut à gauche.** Toutes les zones claires en haut/à gauche, sombres en bas/à droite,
reflets en haut. Ne jamais mélanger deux directions de lumière dans une même image.

## 3. Bibliothèque de matières (copier dans `<defs>`)

Les dégradés « cylindre » sont verticaux (`x1=0 y1=0 x2=0 y2=1`) pour un objet couché (citerne, tuyau
horizontal) et horizontaux (`x2=1 y2=0`) pour un objet debout (extincteur, bouteille, poteau).

```xml
<!-- Inox poli / citerne : alternance de bandes = reflets d'un cylindre -->
<linearGradient id="inox" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#4e5860"/><stop offset="0.10" stop-color="#9aa5ae"/>
  <stop offset="0.22" stop-color="#f4f7f9"/><stop offset="0.30" stop-color="#ffffff"/>
  <stop offset="0.42" stop-color="#b9c3ca"/><stop offset="0.62" stop-color="#8b959d"/>
  <stop offset="0.80" stop-color="#c7cfd5"/><stop offset="0.90" stop-color="#7a848c"/>
  <stop offset="1" stop-color="#3c444a"/>
</linearGradient>
<!-- Chrome (jantes, poignées, raccords) : contraste fort, horizon sombre au milieu -->
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#ffffff"/><stop offset="0.3" stop-color="#9aa3aa"/>
  <stop offset="0.5" stop-color="#2f363b"/><stop offset="0.55" stop-color="#d9dfe3"/>
  <stop offset="1" stop-color="#6c757c"/>
</linearGradient>
<!-- Peinture carrosserie / extincteur : couleur de base C, du clair au très sombre -->
<linearGradient id="peinture" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="C éclaircie +25 %"/><stop offset="0.18" stop-color="C éclaircie +8 %"/>
  <stop offset="0.55" stop-color="C"/><stop offset="1" stop-color="C assombrie −50 %"/>
</linearGradient>
<!-- Caoutchouc (pneu, flexible, gants nitrile) -->
<radialGradient id="caoutchouc" cx="0.4" cy="0.35" r="0.7">
  <stop offset="0.55" stop-color="#3a3d40"/><stop offset="0.85" stop-color="#1b1d1f"/>
  <stop offset="1" stop-color="#0a0b0c"/>
</radialGradient>
<!-- Verre teinté (vitre, visière, hublot) + reflets en bandes obliques blanches à 0,25–0,35 -->
<linearGradient id="verre" x1="0" y1="0" x2="1" y2="1">
  <stop offset="0" stop-color="#cfe6f5"/><stop offset="0.45" stop-color="#6f9bbb"/>
  <stop offset="1" stop-color="#20384d"/>
</linearGradient>
<!-- Acier peint noir (châssis, socle, pare-chocs) -->
<linearGradient id="acierNoir" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#5a5f64"/><stop offset="0.35" stop-color="#2c3034"/>
  <stop offset="1" stop-color="#111315"/>
</linearGradient>
<!-- Plastique mat (casque, boîtier) : peu d'arrêts, reflet doux unique -->
<radialGradient id="plastiqueJaune" cx="0.35" cy="0.3" r="0.8">
  <stop offset="0" stop-color="#fff1a6"/><stop offset="0.35" stop-color="#f5c518"/>
  <stop offset="1" stop-color="#a87a00"/>
</radialGradient>
<!-- Béton / sol -->
<linearGradient id="beton" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#c9c4ba"/><stop offset="1" stop-color="#9d978b"/>
</linearGradient>
<!-- Bois : base + veinage en <path> fins #6b4a2b opacité 0,3 -->
<linearGradient id="bois" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#c8935a"/><stop offset="0.5" stop-color="#b07a43"/>
  <stop offset="1" stop-color="#8a5a2c"/>
</linearGradient>
<!-- Liquide (carburant, eau) : surface plus claire + ménisque -->
<linearGradient id="liquide" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#ffd27a"/><stop offset="0.08" stop-color="#f29a2e"/>
  <stop offset="1" stop-color="#b85d0c"/>
</linearGradient>
<!-- Peau foncée (personnages UNIVERSNORMES) -->
<radialGradient id="peau" cx="0.4" cy="0.35" r="0.75">
  <stop offset="0" stop-color="#a86b45"/><stop offset="0.6" stop-color="#7a4a2c"/>
  <stop offset="1" stop-color="#4a2a17"/>
</radialGradient>
<!-- Tissu (bleu de travail) : dégradé doux + plis en <path> sombres opacité 0,2 -->
<linearGradient id="tissuBleu" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#3d5d9a"/><stop offset="1" stop-color="#1f3360"/>
</linearGradient>
<!-- Assombrissement des bords d'un cylindre (calque superposé au volume) -->
<linearGradient id="bordsSombres" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#000" stop-opacity="0.45"/><stop offset="0.06" stop-color="#000" stop-opacity="0"/>
  <stop offset="0.94" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.40"/>
</linearGradient>
<!-- Reflet spéculaire -->
<linearGradient id="reflet" x1="0" y1="0" x2="1" y2="0">
  <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.85"/>
  <stop offset="1" stop-color="#fff" stop-opacity="0"/>
</linearGradient>

<!-- Filtres -->
<filter id="ombreSol" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="14"/></filter>
<filter id="ombreDouce" x="-10%" y="-10%" width="130%" height="140%">
  <feDropShadow dx="3" dy="6" stdDeviation="5" flood-color="#000" flood-opacity="0.35"/>
</filter>
<filter id="flou2"><feGaussianBlur stdDeviation="2"/></filter>
```

## 4. Recettes de formes fréquentes

- **Cylindre couché** (citerne, tuyau, extincteur couché) : `rect` à grand `rx` (= moitié de la hauteur) +
  dégradé vertical + calque `bordsSombres` + bande de reflet `reflet` au premier tiers + cerclages.
- **Cylindre debout** (bouteille de gaz, extincteur, fût) : `rect` arrondi + dégradé **horizontal**, ellipse
  claire au sommet pour l'épaisseur, ellipse sombre à la base.
- **Roue** : pneu `radialGradient` + sculptures en `stroke-dasharray` + jante + 6 boulons + moyeu + arc de reflet.
  Définir une fois dans `<defs>` (`<g id="roue">`) puis `<use href="#roue" x y/>`.
- **Flexible annelé** : même `path` tracé 3 fois : épaisseur + dégradé ; spires `stroke-dasharray="2 8"`
  noires à 0,45 ; filet de lumière blanc fin décalé vers le haut.
- **Vitre** : dégradé `verre` + 1 ou 2 bandes obliques blanches (opacité 0,25–0,35).
- **Peinture/carrosserie** : dégradé + trait de lumière blanc 0,55 le long de l'arête supérieure + face avant
  plus sombre (2ᵉ dégradé horizontal) pour donner la profondeur.
- **Personnage** : silhouette réaliste (tête = 1/7,5 de la hauteur), peau en `radialGradient`, vêtements avec
  2–3 plis sombres, EPI avec bandes réfléchissantes (`#d9dde0` + reflet blanc).

## 5. Détails réglementaires (QHSE) qui rendent l'image crédible

Toujours les ajouter quand le sujet s'y prête, avec les bonnes valeurs :

| Sujet | Détails attendus |
|---|---|
| Camion-citerne / matières dangereuses | plaque orange ADR (code danger / n° ONU, ex. 33/1203 essence, 30/1202 gazole, 23/1965 GPL), losange de classe (3 = liquide inflammable, rouge flamme blanche ; 2.1 = gaz inflammable), vanne à volant rouge, raccord, flexible, échelle, garde-corps, trous d'homme |
| Extincteur | corps rouge, étiquette blanche avec classes de feu (A, B, C), manomètre à aiguille dans le vert, goupille + scellé, poignée et levier chrome, tuyau noir |
| Bouteille de gaz | ogive colorée selon la norme EN 1089-3 (jaune = toxique, rouge = inflammable, bleu = oxydant, vert vif = inerte), robinet, chapeau de protection, chaîne de fixation |
| EPI | casque avec jugulaire et logo, gilet haute visibilité avec 2 bandes réfléchissantes, chaussures à embout, gants, lunettes |
| Cuve / stockage | cuvette de rétention, jauge de niveau, évent, pictogramme SGH en losange rouge |
| Signalisation | respecter les formes et couleurs ISO 7010 (rond bleu = obligation, triangle jaune = danger, rond rouge barré = interdiction, carré vert = secours) |

## 6. Démarche pas à pas

1. **Cadrer** : vue de profil (la plus lisible en vidéo) ou ¾ si on veut du volume. Choisir le `viewBox`
   (ex. `0 0 1200 620` pour un véhicule, `0 0 600 900` pour un objet debout ou un personnage).
2. **Lister les pièces** avec leurs proportions réelles (ex. camion : roue Ø ≈ 1/4 de la hauteur de la cabine,
   citerne ≈ 65 % de la longueur totale).
3. **Écrire les `<defs>`** : matières, filtres, composants répétés.
4. **Dessiner couche par couche** (section 2), chaque grande pièce dans un `<g id="…">` nommé en français
   (`citerne`, `cabine`, `vanne`, `flexible`…) : c'est ce qui permettra de l'animer.
5. **Rendre et regarder** :
   `node .claude/skills/illustration-semi-realiste-svg/scripts/rendre-svg.cjs mon-image.svg mon-image.png 1`
   puis ouvrir le PNG (outil Read). Corriger, re-rendre. Minimum 2 allers-retours.
6. **Livrer** le `.svg` (et le `.png` à `echelle` 2 si l'utilisateur veut une image).

## 7. Pièges connus

- **Dégradé invisible sur une ligne droite** : un `stroke="url(#…)"` sur une `line` parfaitement verticale ou
  horizontale ne s'affiche pas (boîte englobante de largeur 0). Utiliser une couleur unie, un `rect` fin, ou
  `gradientUnits="userSpaceOnUse"`.
- **`<use>` avec `x/y` ET `transform`** : les deux se cumulent. Pour redimensionner un composant, écrire
  `<use href="#id" transform="translate(X Y) scale(S)"/>` sans `x/y`.
- **Flexible ou câble qui passe devant les roues** : faire passer les éléments souples dans un espace libre,
  sinon l'image paraît fausse.
- **Contours noirs épais** = retour au flat design. Contours fins et teintés.
- **Trop de blanc pur** : réserver `#fff` aux reflets ; les surfaces claires restent légèrement grises.
- Polices : `Arial, Helvetica, sans-serif` pour les plaques et étiquettes (rendu fiable partout).

## 8. Intégration vidéo (Remotion `video/` ou HyperFrames)

- **Remotion** : coller le SVG dans un composant TSX (`<svg>` inline, attributs en camelCase :
  `stopColor`, `strokeWidth`, `href`). Animer les groupes nommés avec `interpolate(frame, …)` :
  liquide qui monte (`height` d'un `rect` masqué par `clipPath`), flexible qui se dessine
  (`strokeDasharray` / `strokeDashoffset`), volant de vanne qui tourne (`rotate` autour de son centre),
  roues qui tournent, gyrophare qui clignote, zoom/caméra sur une pièce avec `transform` du groupe parent.
- **HyperFrames** : SVG inline dans la composition, animations GSAP sur les `id` des groupes
  (voir skills `hyperframes-core` et `hyperframes-animation`).
- Garder **un fichier SVG source** par sujet dans `video/public/illustrations/` pour le réutiliser.

## 9. Variantes rapides à proposer

Le même SVG se décline en changeant uniquement des valeurs : couleur de cabine (dégradé `peinture`),
logo UNIVERSNORMES sur la portière, plaque ADR (gazole 30/1202, GPL 23/1965), version de nuit (ciel sombre,
phares allumés avec halo flou), version « incident » (flaque de liquide au sol avec dégradé `liquide`
et reflet), version éclatée (pièces écartées avec étiquettes).
