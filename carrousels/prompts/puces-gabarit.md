# Prompts : jeu complet de puces du gabarit de carrousel UNIVERSNORMES

Ce jeu couvre les **13 icônes** utilisées par le gabarit. Il tient en **3 planches de 6 icônes**. La 3ᵉ planche contient aussi 5 icônes de réserve, pour les prochains carrousels.

## Comment faire

1. Utilisez **une seule conversation** (ChatGPT de préférence). Collez d'abord le **bloc style**, puis les trois planches, une par une.
2. Demandez un **fond transparent** (PNG). Si l'outil ne sait pas le faire, gardez le fond blanc : je le retirerai moi-même.
3. Si une icône contient du texte ou une lettre, demandez « même planche, sans aucun texte ».
4. Envoyez-moi les trois planches : `planche-1-listes.png`, `planche-2-actions.png` et `planche-3-themes.png`. Je les découpe, je les place dans `gabarit/assets/puces/` et elles remplacent automatiquement les icônes actuelles dans tous les carrousels.

## Bloc style (à coller en premier)

> Pour toutes les images suivantes, utilise exactement ce style : jeu d'icônes premium pour une charte graphique de cabinet de conseil en qualité, sécurité et environnement. Chaque icône est un pictogramme au trait blanc, d'épaisseur régulière et assez épaisse, aux extrémités arrondies, posé au centre d'une tuile carrée aux coins très arrondis (rayon d'environ 28 % de la largeur). La tuile a un léger dégradé vertical de la couleur indiquée, plus clair en haut et plus foncé en bas, un fin reflet intérieur clair sur le bord supérieur et une ombre portée douce et diffuse sous la tuile. Pas de 3D exagérée, pas de brillance plastique, pas d'effet verre, pas d'émoji, pas de personnage. Les pictogrammes sont simples, lisibles en petit et dessinés avec la même géométrie. Format paysage 1536 × 1024, 6 tuiles de même taille sur une grille régulière de 3 colonnes × 2 lignes, avec beaucoup d'espace entre elles. Fond transparent (sinon blanc uni #FFFFFF). Aucun texte, aucune lettre, aucun chiffre, aucun logo.
>
> Couleurs autorisées (tuiles) :
> - vert UNIVERSNORMES : du #14B88C en haut au #00805F en bas ;
> - bleu marine : du #1A3F8F en haut au #0A2669 en bas ;
> - rouge brique : du #D8574D en haut au #B3392F en bas ;
> - vert très pâle, uniquement pour l'ampoule : tuile #E3F3EC et pictogramme vert #00805F au lieu de blanc.

---

## Planche 1 : listes et conseils → `planche-1-listes.png`

> Planche 1, selon le style défini. De gauche à droite, puis de haut en bas :
> 1) une coche simple, tuile verte (élément validé d'une liste de contrôle) ;
> 2) une croix en X, tuile rouge brique (pratique à éviter) ;
> 3) une coche à l'intérieur d'un cercle, tuile bleu marine (bonne pratique à privilégier) ;
> 4) une ampoule au trait avec deux petites lignes sous le culot, tuile vert très pâle et pictogramme vert (conseil, comment agir) ;
> 5) un combiné de téléphone classique, tuile verte (contact, appel) ;
> 6) une flèche droite pointant vers la droite, tuile bleu marine, avec cette exception : la tuile est un cercle et non un carré (bouton « slide suivante »).

| Position | Fichier | Rôle dans le carrousel |
|---|---|---|
| 1 | `check.png` | listes de contrôle |
| 2 | `x.png` | colonne « À éviter » |
| 3 | `ok.png` | colonne « À privilégier » |
| 4 | `bulb.png` | encadrés « À faire » et « Comment agir » |
| 5 | `phone.png` | bouton WhatsApp |
| 6 | `arrow.png` | bouton « suivant » en bas de chaque slide |

## Planche 2 : actions et profils → `planche-2-actions.png`

> Planche 2, selon le style défini. De gauche à droite, puis de haut en bas :
> 1) un signet (marque-page en ruban), tuile verte (enregistrer la publication) ;
> 2) une bulle de dialogue ronde avec une petite pointe en bas à gauche, tuile verte (commenter) ;
> 3) un avion en papier stylisé, tuile verte (partager) ;
> 4) un œil barré d'une diagonale, tuile bleu marine (déni du danger) ;
> 5) un presse-papiers avec trois lignes de liste à puces, tuile bleu marine (application des consignes) ;
> 6) deux dés à jouer qui se chevauchent, tuile bleu marine (hasard, fatalité).

| Position | Fichier | Rôle dans le carrousel |
|---|---|---|
| 1 | `bookmark.png` | « Enregistrer » sur la slide finale |
| 2 | `comment.png` | « Commenter » sur la slide finale |
| 3 | `share.png` | « Partager » sur la slide finale |
| 4 | `eyeoff.png` | profil « négateur » (sans portrait) |
| 5 | `clipboard.png` | profil « conformiste » (sans portrait) |
| 6 | `dices.png` | profil « fataliste » (sans portrait) |

## Planche 3 : thèmes QHSE (dernier profil + réserve) → `planche-3-themes.png`

> Planche 3, selon le style défini. De gauche à droite, puis de haut en bas :
> 1) deux flèches courbes formant une boucle de répétition, tuile bleu marine (routine, habitude) ;
> 2) un triangle de danger aux coins arrondis contenant un point d'exclamation dessiné comme une barre et un point (pas un caractère typographique), tuile rouge brique (risque) ;
> 3) un bouclier avec un casque de chantier au centre, tuile verte (prévention, protection) ;
> 4) une loupe posée sur une feuille de document, tuile bleu marine (audit, contrôle) ;
> 5) une feuille d'arbre avec une goutte d'eau, tuile verte (environnement) ;
> 6) une médaille ronde avec un ruban et une étoile, tuile bleu marine (qualité, certification).

| Position | Fichier | Rôle dans le carrousel |
|---|---|---|
| 1 | `repeat.png` | profil « expert inconscient » (sans portrait) |
| 2 | `alerte.png` | réserve : risque, danger |
| 3 | `prevention.png` | réserve : prévention, EPI |
| 4 | `audit.png` | réserve : audit, contrôle |
| 5 | `environnement.png` | réserve : environnement |
| 6 | `qualite.png` | réserve : qualité, certification |
