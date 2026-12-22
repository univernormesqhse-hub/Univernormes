# Carrousels UNIVERSNORMES

Gabarit « Édition premium » pour les carrousels LinkedIn, Instagram et Facebook (format 4:5).

- **Typographie :** une seule police, Cambria. Si elle n'est pas installée sur la machine de build, c'est Caladea qui est utilisée : son équivalent libre, aux mêmes métriques, rangé dans `gabarit/fonts/`. Pour la vraie Cambria, copiez `cambria.ttc` (C:\Windows\Fonts) dans `gabarit/fonts/` ou installez-la. Les mots-clés des titres passent en italique vert. Le texte courant est justifié, avec une césure française automatique (paquet `hyphen`, à installer une fois avec `cd carrousels && npm install`). Les titres ne sont jamais coupés.
- **Fonds :**
  - « ivoire » : papier chaud avec un grain fin ;
  - « blanc » ;
  - « nuit » : marine profond avec des halos verts ;
  - couverture photo sous un voile marine.
- **Décor :** une orbite (rappel de l'emblème) court d'une slide à l'autre, dans les marges, pour que le carrousel se lise comme un panorama. Le filigrane du globe apparaît sur les slides d'énoncé, de chiffre, de citation et d'appel à l'action.
- **Couleurs :** celles du logo, marine #0A2669 et vert #00A078.

## Produire un carrousel

```bash
node carrousels/gabarit/build.mjs carrousels/contenu/<slug>.json
```

Les fichiers sont créés dans `carrousels/livraisons/<slug>/` :
- `slide-01.png` … : pour Instagram et Facebook, rendu en 2160 × 2700 (2x) pour une netteté maximale ;
- `<slug>.pdf` : document LinkedIn, à publier comme « document » ;
- `instagram/01.jpg` … : les slides en JPG 1080 × 1350, prêtes pour Instagram ;
- `<slug>.html` : aperçu.

## Les 8 types de slides

| Type | Usage | Champs |
|---|---|---|
| `cover` | Accroche (photo + voile marine) | `kicker`, `titre`, `sous_titre`, `photo`, `cadrage` |
| `statement` | Constat, problème, contexte | `label`, `titre`, `texte`, `norme` |
| `point` | Idée numérotée (01, 02…) | `num`, `titre`, `texte`, `conseil`, `conseil_label`, `norme` |
| `profil` | Persona (icône, phrase type, comment le reconnaître, comment agir) | `label`, `icone` (eyeoff, clipboard, dices, repeat), `titre`, `phrase`, `reconnaitre`, `agir` |
| `stat` | Chiffre clé sourcé | `label`, `chiffre`, `unite`, `titre`, `texte`, `source` |
| `compare` | Avant / après, erreur / bonne pratique | `titre`, `gauche{titre,items}`, `droite{titre,items}` |
| `checklist` | Liste à cocher | `titre`, `items` (texte ou `[texte, détail]`) |
| `quote` | Citation | `citation`, `auteur` |
| `cta` | Appel à l'action final | `titre`, `texte`, `bouton`, `contact` |

Images personnalisées :
- `portrait` (sur `profil`) : un visage remplace le pictogramme, par exemple `"portraits/negateur.jpg"`, avec un `cadrage` facultatif.
- Puces : une image déposée dans `gabarit/assets/puces/` remplace l'icône vectorielle du même nom : `check`, `x`, `ok`, `bulb`, `phone`, `arrow`, `bookmark`, `comment`, `share`, `eyeoff`, `clipboard`, `dices`, `repeat` (en `.png`). Les prompts du jeu complet sont dans `prompts/puces-gabarit.md`. Les prompts se trouvent dans `prompts/`.

Options communes :
- `texture: "metal"` (au niveau du carrousel, à côté de `serie`) : fond en métal brossé sur les slides claires ; les slides marine ne changent pas.
- `bandeau: true` (sur `cover`) : la photo occupe le haut de la slide sur toute sa largeur, ce qui est idéal pour une photo de groupe en paysage.
- `fond` : `"ivoire"`, `"blanc"` ou `"nuit"`. Ce champ est facultatif, car chaque type a déjà un fond par défaut. Les points numérotés alternent blanc et ivoire.
- `photo` et `cadrage` : sur `cover` et `point`, par exemple `"../brochure/assets/photos/source/securite-briefing.jpg"` avec `"50% 35%"`.
- `norme` : `["ISO 45001 · §5.4", "Intitulé"]` affiche une étiquette de référence normative.

Mise en forme du texte :
- `**mot**` passe le mot en italique vert dans les titres, en gras vert dans le texte ;
- `==mot==` le surligne ;
- `__mot__` le met en gras.

### Type « duo »

Deux points numérotés par slide (`label`, `items` : liste de 2 objets `{num, titre, texte}`). Utile pour les listes longues (12 points tiennent en 6 slides) afin de rester sous la limite de 10 images d'Instagram.

## Brief à fournir pour chaque carrousel

```
Sujet / angle :
Objectif (notoriété, leads, vente…) :
Cible :
Réseau + format :
Nb de slides :
CTA final :
Sources / chiffres (avec référence) :
Mon point de vue / anecdote terrain :
Photo souhaitée (dans brochure/assets/photos/source/ ou fournie) :
```

Exemple complet : `contenu/exemple-audit-iso-45001.json`.

## Publication automatique sur Instagram

Règle convenue : **après chaque carrousel généré, il est publié directement sur le compte Instagram** (via Zapier, action « Instagram for Business – Publish Photo(s) »).

1. Générer le carrousel, puis commiter et pousser `livraisons/<slug>/instagram/*.jpg` (le dépôt est public).
2. Les images sont passées à Instagram par leurs URL publiques :
   `https://raw.githubusercontent.com/univernormesqhse-hub/Univernormes/<branche>/carrousels/livraisons/<slug>/instagram/NN.jpg`
   (10 images maximum par carrousel, ordre 01 → 10).
3. Légende : contenu de `livraisons/<slug>/legende-instagram.md` (2 200 caractères maximum).

Prérequis : compte Instagram **professionnel (Business)** relié à une Page Facebook dont vous êtes administrateur, connecté une fois à Zapier.
