---
name: capsule-tableau-blanc
description: Crée une capsule verticale au format « tableau blanc dessiné à la main » (référence analysée : TikTok @williamangora « 10 formats pour sortir de la prison des 300 vues », 3 min 22) — fond blanc pur, petite étiquette orange « Format n/N », titre noir très gras écrit au feutre par une vraie main, puis la même main trace un dessin au trait (avatar cartoon récurrent + objets), qui se colorise d'un coup en diagonale pendant que la main sort de l'image ; structure en liste numérotée (accroche visuelle, N formats en 2 à 3 temps chacun, appel à commenter un mot-clé). Utiliser quand on demande une vidéo « dessinée à la main », « whiteboard », « tableau blanc », « comme la vidéo des 10 formats », une liste de conseils ou d'étapes, ou une capsule pédagogique illustrée simple et très lisible.
---

# Capsule « tableau blanc dessiné à la main »

Recette tirée de l'analyse image par image d'une vidéo de référence (201,6 s, 9:16, 576 × 1024 natif, 30 i/s).
Elle se produit dans ce dépôt avec Remotion (`video/`), avec trois outils déjà prêts :
- `video/tools/lineart.py` : tire le dessin au trait d'une illustration en couleurs ;
- `video/tools/trace-path.py` : calcule l'ordre dans lequel la main trace ce dessin ;
- `video/src/tableaublanc/TableauBlanc.tsx` : composants `TitreEcrit`, `Dessin`, `Main` et la démo `TableauBlancDemo`.

Ne pas copier la référence : ni son avatar (c'est le visage de son créateur), ni ses textes, ni sa marque.
On reprend la mécanique avec l'avatar et le contenu de l'utilisateur.

## 1. Anatomie du format

### Structure (référence)

| Temps | Bloc | Écran |
|---|---|---|
| 0–7 s | **Accroche visuelle** | titre écrit au feutre (« 10 formats pour sortir de la prison des 300 vues »), puis la main dessine l'avatar derrière les barreaux d'une cellule, colorisation |
| ~7–25 s | **Format 1/10** en 3 temps | ① nom du format (« Le fond vert ») + dessin qui le montre ; ② « Pourquoi ça marche ? » + dessin qui l'explique (cerveau, téléphone, public) ; ③ temps facultatif : « L'erreur que tout le monde fait » / « Adapte-la à ta niche » |
| … | **Formats 2 à 10** | même mécanique, 2 ou 3 temps par format |
| fin | **Appel à commenter** | étiquette « Commente » + titre entre guillemets (« Alloco + noix de cajou ») = mot-clé à écrire en commentaire, dessin d'une bulle avec un cœur au-dessus de l'objet |
| derniers s | Plaque de fin de la plateforme | ajoutée par TikTok, ne pas la reproduire |

**Un temps = 6 à 8 s**, toujours dans le même ordre :
1. La main entre et **écrit le titre** (environ 16 lettres par seconde). L'étiquette « Format n/N » reste en place pendant tous les temps d'un même format ; seul le titre change.
2. La main **trace le dessin au trait** au centre de l'écran (2,5 à 4 s), en suivant les lignes.
3. La **couleur balaie le dessin en diagonale**, du haut-gauche vers le bas-droite (0,3 à 0,5 s), pendant que la main sort en bas à droite.
4. **Pause sur l'image colorée** (1,5 à 3 s) pendant que la voix termine l'idée.

Règle d'or : **une idée = un titre court + un seul dessin**. Les comparaisons se font dans le dessin lui-même
(croix rouge contre coche verte, flèche avant → après, deux personnages face à face).

### Direction artistique

| Élément | Règle observée |
|---|---|
| Fond | blanc pur `#FFFFFF`, sans texture, sans cadre. |
| Étiquette | « Format 1/10 », « Commente » : orange brique `#C45129`, grotesque grasse, ≈ 3,7 % de la largeur, en haut à gauche (x ≈ 5,5 %, y ≈ 7 %). |
| Titre | noir `#0F0F0F`, grotesque **très grasse** (Inter Black, SF Pro Black ou Montserrat 900), ≈ 7,5 % de la largeur, aligné à gauche sous l'étiquette, 1 à 3 lignes, phrase courte. |
| Illustration | style « avatar cartoon » : traits noirs nets et réguliers, aplats de couleurs vives, ombrage doux, centrée dans la moitié basse (y ≈ 40 à 80 %), largeur ≈ 65 à 75 % de l'écran. |
| Avatar | un même personnage dans toutes les scènes (dans la référence : le créateur en avatar, sweat orange, jean, baskets blanches) : il crée la familiarité. |
| Couleurs d'accent | rouge pour l'erreur (croix), vert pour la bonne pratique (coche), sinon couleurs naturelles des objets. |
| Main | vraie photo d'un avant-bras à la peau foncée tenant un feutre de tableau blanc (corps blanc, capuchon noir), entrant par le bas à droite ; la pointe suit exactement le trait. |
| Mouvement | aucun mouvement de caméra, aucune transition : le décor ne bouge jamais, seuls la main, l'écriture, le tracé et la colorisation animent l'écran. |
| Son | voix off continue (à vérifier sur la vidéo à reproduire), petits bruits de feutre pendant l'écriture et le tracé. |

## 2. Adaptation UNIVERSNORMES

- Étiquette : « Règle 1/7 », « Étape 2/5 », « Erreur 3/10 » ; elle peut passer au vert `#22B573` ou rester orange.
- Avatar : créer **l'avatar de l'utilisateur** (ou un personnage QHSE inventé : technicien HSE en gilet orange et casque blanc), jamais celui d'une autre personne.
- Sujets adaptés : « 7 erreurs qui font échouer une certification ISO », « 5 EPI que tout le monde porte mal »,
  « 10 réflexes du responsable QHSE », « les 4 étapes d'une analyse d'accident ».
- Mot-clé final : « Commente « AUDIT » et je t'envoie la check-list » (seulement si l'utilisateur envoie vraiment quelque chose).

## 3. Production pas à pas

### 3.1 Script
Accroche (1 phrase choc) → N formats × 2 ou 3 temps (titre ≤ 6 mots + 1 à 2 phrases de voix chacun) → appel à commenter.
≈ 150 mots par minute. Noter pour chaque temps : titre, dessin à produire, couleurs d'accent.

### 3.2 Illustrations (générées par l'utilisateur avec ChatGPT)
Donner ces prompts à l'utilisateur, il renvoie les images.

Avatar de référence (une seule fois, à partir d'une photo de l'utilisateur, avec son accord) :
```text
Transforme cette photo en avatar cartoon de style « Bitmoji » : traits noirs nets et réguliers, aplats de couleurs vives, ombrage doux, proportions légèrement cartoon. Tenue : [sweat orange, jean, baskets blanches]. Fiche personnage : de face, de trois quarts, en pied, sur fond blanc pur. Pas de texte.
```

Chaque scène (en gardant l'avatar en référence) :
```text
Même avatar, même style cartoon à traits noirs nets et aplats de couleurs. Scène : [description précise, ex. l'avatar devant un fond vert, montrant un tableau, un téléphone sur trépied filme]. Fond blanc pur #FFFFFF, aucun décor autour, aucune ombre au sol, aucun texte. Format carré, sujet centré avec une marge de 10 %.
```

Version au trait (pour un rendu identique à la référence, plus propre que l'outil automatique) :
```text
Reprends exactement cette image en dessin au trait : uniquement des contours noirs nets sur fond blanc pur, sans couleur ni gris ni remplissage, mêmes proportions et même cadrage au pixel près.
```

La main (une seule fois) :
```text
Photo réaliste d'un avant-bras et d'une main à la peau foncée tenant un feutre de tableau blanc (corps blanc, capuchon noir), vue de dessus, la main venant du bas à droite de l'image, la pointe du feutre en haut à gauche. Fond transparent (PNG détouré), éclairage doux de studio, aucune ombre portée.
```

### 3.3 Préparer chaque dessin
```bash
cd video
# 1. trait : version au trait fournie par ChatGPT, ou extraction automatique
python3 -I tools/lineart.py public/<sujet>/scene1-couleur.png public/<sujet>/scene1-trait.png
# 2. ordre de tracé (case de 8 à 10 px ; plus petit = tracé plus fin et plus long)
python3 -I tools/trace-path.py public/<sujet>/scene1-trait.png src/<sujet>/scene1-chemin.json 8
```
Les deux images d'une scène (couleur et trait) doivent avoir **exactement la même taille et le même cadrage**.
Si l'illustration n'est pas sur fond blanc pur, la détourer ou la poser sur du blanc avant l'extraction.

### 3.4 Composition `video/src/<sujet>/`
```tsx
<TitreEcrit etiquette="Erreur 1/7" lignes={['Le classeur', 'parfait']} at={0.2} jusqua={7.8} main="<sujet>/main.png" />
<Dessin id="s1" trait="<sujet>/scene1-trait.png" couleur="<sujet>/scene1-couleur.png" chemin={scene1Chemin}
  at={1.6} duree={3.2} x={140} y={620} largeur={800} main="<sujet>/main.png" />
```
- Sans `main`, un feutre dessiné en code remplace la main (utile pour les tests).
- `pointe` (composant `Main`) règle où se trouve la pointe du feutre dans l'image de la main (fractions 0–1).
- Caler `at` de chaque titre sur le début de la phrase dans la voix (`tools/asr-timestamps.py`, modèle sherpa-onnx
  FR ; à défaut, transcription ElevenLabs), et la colorisation sur le mot clé de la phrase.
- Bruits de feutre : `sfx2/stylo` toutes les 0,6 s pendant l'écriture et le tracé, `soft-whoosh` sur la colorisation.

### 3.5 Contrôle
Images fixes à chaque temps : titre jamais coupé (≤ 3 lignes), pointe du feutre posée sur le trait en cours, dessin
dans la zone y 40–80 %, colorisation complète avant la phrase suivante. Rendu, puis loudnorm `I=-14:TP=-1.5:LRA=11`.
