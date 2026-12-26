# Accident du travail, incident et presque accident — prompt du clip vidéo

Les illustrations de la capsule viennent toutes du stock, rien n'est à générer. Seul ce clip vidéo est demandé. Il remplace, en vraie scène, le moment où la charge tombe à côté de l'opérateur.

**Place dans la vidéo** : de 1:28 à 1:33, pendant « Imaginons qu'une charge tombe d'un chariot élévateur à proximité d'un opérateur, sans le toucher ».
- Le clip passe en plein écran, sans son, recadré pour masquer un éventuel filigrane, comme le clip du moteur éclaté de l'AMDEC.
- La séquence 3D garde le montage du chariot avant le clip, puis le constat, la vue éclatée et la remontée après.

## Réglages
- Format vertical 9:16.
- Durée de 5 secondes, ou 10 secondes si l'outil le permet : je garde les meilleures secondes.
- Qualité maximale (mode « Pro » ou équivalent).
- Le son n'a pas d'importance : je le coupe.

## Prompt (texte vers vidéo)

> Vidéo réaliste de reportage, format vertical 9:16, caméra fixe à hauteur d'homme, légère profondeur de champ, éclairage industriel neutre et lumineux. Dans un grand entrepôt en Afrique de l'Ouest, avec des racks métalliques bleus et orange chargés de cartons et un sol en béton gris où sont peintes une voie de circulation jaune et une allée piétonne verte, un chariot élévateur jaune soulève lentement une palette de cartons bruns jusqu'à environ deux mètres et demi de hauteur. Au sommet de la pile, deux cartons glissent, basculent et tombent au sol. Ils rebondissent et soulèvent un peu de poussière à environ un mètre d'un ouvrier africain qui marche dans l'allée piétonne : gilet haute visibilité orange, casque blanc, pantalon de travail bleu marine, chaussures de sécurité. L'ouvrier s'arrête net et recule d'un pas, surpris mais indemne. Personne n'est touché. Mouvements naturels, physique réaliste de la chute des cartons, aucun texte à l'écran.

## Prompt négatif (si l'outil le propose)

> texte, sous-titres, logo, filigrane, marque, inscription lisible, blessure, sang, ouvrier touché, ouvrier qui tombe, mains déformées, doigts en trop, membres en trop, visage déformé, flou de mouvement excessif, caméra qui tremble

## Variante en deux temps (image, puis animation)

Si le texte vers vidéo donne une scène peu crédible, générer d'abord l'image de départ, puis l'animer avec le prompt ci-dessus.

**Image de départ** (format vertical 9:16) :
> Photo réaliste de reportage dans un grand entrepôt en Afrique de l'Ouest, racks métalliques bleus et orange chargés de cartons, sol en béton gris avec une voie jaune et une allée piétonne verte ; un chariot élévateur jaune, fourches levées à environ deux mètres et demi, porte une palette de cartons bruns ; à droite, dans l'allée piétonne, un ouvrier africain en gilet haute visibilité orange, casque blanc et chaussures de sécurité marche vers la caméra ; lumière industrielle neutre, aucun texte, aucun logo, aucun filigrane.

**Animation** : reprendre le prompt principal, à partir de « Au sommet de la pile, deux cartons glissent… ».
