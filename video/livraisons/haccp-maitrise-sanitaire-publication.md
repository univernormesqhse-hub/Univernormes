# Maîtrise sanitaire et méthode HACCP — capsule TikTok — textes de publication

Fichier livré : `haccp-maitrise-sanitaire-hd.mp4`, vertical 1080 × 1920, 30 images/s, 47 s. Il est monté sur la voix fournie (40 s, sans musique) et contient une séquence 3D de 15 s : la ligne de conditionnement et son détecteur de métaux.

Le modèle épuré UNIVERSNORMES est conservé. Les techniques du prompt « SncTikTok » y sont ajoutées, adaptées au sujet de la voix, qui porte sur la HACCP et non sur le suivi des non-conformités. Aucune image n'a été générée : les icônes et les photos viennent du stock, les dessins sont tracés en code.

**Ce qu'on voit, phrase par phrase**

| Ce que dit la voix | Ce qu'on voit |
|---|---|
| Une erreur de maîtrise sanitaire peut compromettre toute une production | des aliments tombent sur un convoyeur, avec spring() et rebond ; l'un porte un microbe et un badge rouge « ERREUR » qui pulse ; la contamination gagne les voisins à 8 images d'écart ; la caméra tremble ; tampon « PRODUCTION COMPROMISE » |
| La sécurité sanitaire ne repose pas uniquement sur les analyses microbiologiques | le toit « Sécurité sanitaire des aliments » posé sur un seul pilier (boîte de Petri, microscope) penche et oscille ; des « ? » marquent les piliers manquants |
| Elle commence par la maîtrise des programmes prérequis | la fondation « Programmes prérequis (PRP) » glisse depuis la droite avec ses cartes hygiène, nuisibles, maintenance, eau |
| Dangers biologiques, chimiques, physiques ; analyse ; mesures de maîtrise | trois piliers se lèvent : identifier (cartes biologiques, chimiques, physiques qui glissent), analyser (loupe), mesures de maîtrise (bouclier) ; le toit se redresse et passe au vert, avec une coche tracée |
| La méthode HACCP structure la démarche préventive (3D) | la ligne se monte pièce par pièce : bâti inox, rouleaux, bande, motoréducteur, détecteur de métaux, éjecteur, bac de rejet, pupitre |
| Maîtriser les dangers susceptibles d'affecter la sécurité des aliments | les barquettes avancent ; l'une porte un fragment métallique. Le tunnel (point critique, CCP) passe au rouge, l'éjecteur l'écarte dans le bac, la sortie reste « sécurité des aliments » |
| Vous travaillez dans l'agroalimentaire… | vue éclatée verticale : chaque pièce est contrôlée et reçoit sa coche, puis la ligne se remonte et repart |
| UNIVERSNORMES QHSE vous accompagne | transition glitch, puis un téléphone : « Formation HACCP » tapé à la machine, les 7 principes HACCP cochés un à un, badge « EN COURS » orange qui devient « MAÎTRISÉ » vert, compteur 7/7 et jauge des compétences |
| Écrivez HACCP en commentaire | l'écran des commentaires, « HACCP » tapé puis publié, flèche vers l'icône des commentaires ; fin « Identifier. Analyser. Maîtriser. » mot par mot, logo, WhatsApp · UNIVERSNORMES |

**Modèle conservé**
- fond blanc, police Cambria / Caladea, bordure barrière, logo et panneau PDCA ;
- roues de Deming dans les coins, transitions « Iris de Deming » (à plat) ;
- ligne de métro, bandeaux de références avec la preuve à garder ;
- sous-titres phrase en gras et dernier mot en grand italique, barre de progression ;
- caméra, mots-chocs, extinction cathodique, carte de fin.

**Nouveautés reprises du prompt :** chute avec spring(), texte mot par mot synchronisé, tremblement, cartes décalées de 8 images, badge qui pulse, glitch, téléphone, machine à écrire, étapes animées, badge orange → vert avec coche tracée, tableau de bord, flèche finale, emplacements audio.

**Zones de sécurité TikTok :** l'en-tête est descendu de 100 px, le métro, les bandeaux et les sous-titres remontés de 250 px. Les 150 px du haut et les 350 px du bas restent libres de tout élément important.

**Sons :** voix d'origine, bruitages discrets, aucune musique. Les emplacements audio sont dans `public/audio/haccp-maitrise-sanitaire/` :
- `musique.m4a` : silencieuse, avec un volume réglé à 0 ;
- `whoosh.wav` ;
- `ding.wav`.

**Commande de rendu**
```
npx remotion render src/index.ts HaccpMaitriseSanitaire out/haccp-maitrise-sanitaire-hd.mp4 --codec=h264 --image-format=png --crf=10 --color-space=bt709 --concurrency=3
```
Si Chrome plante (« Page crashed! ») sur une machine sans GPU, deux réglages règlent le problème :
- rendre les passages 2D avec `--gl=swiftshader` ;
- rendre la 3D (images 650 à 1140) avec le GL par défaut, en morceaux, par exemple `--frames=650-813`.

## Titre
Méthode HACCP : une seule erreur peut compromettre toute une production (avec une animation 3D)

## Description
Dans l'industrie agroalimentaire, une erreur de maîtrise sanitaire peut compromettre toute une production. La sécurité sanitaire des aliments ne repose pas uniquement sur les analyses microbiologiques.

Elle commence par une bonne maîtrise des programmes prérequis (PRP). Viennent ensuite l'identification des dangers biologiques, chimiques et physiques, l'analyse des dangers et la détermination des mesures de maîtrise appropriées.

La méthode HACCP permet de structurer cette démarche préventive afin de maîtriser les dangers susceptibles d'affecter la sécurité des aliments. Exemple en 3D : sur une ligne de conditionnement, le détecteur de métaux (point critique) repère un fragment métallique et l'éjecteur écarte le produit.

Vous travaillez dans l'agroalimentaire et souhaitez maîtriser concrètement la démarche HACCP ? UNIVERSNORMES QHSE vous accompagne dans le renforcement de vos compétences. Écrivez HACCP en commentaire.

Références affichées à l'écran :
- Règlement (CE) n° 852/2004 (art. 5 ; annexe II, ch. XII) ;
- ISO 22000:2018 (§ 7.2, 8.2, 8.5, 8.5.4) ;
- ISO/TS 22002-1:2009 ;
- Codex Alimentarius CXC 1-1969.

## Chapitres
0:00 Une erreur, toute une production
0:06 Pas seulement les analyses microbiologiques
0:11 Les fondations : programmes prérequis
0:14 Dangers biologiques, chimiques, physiques
0:17 Analyse des dangers et mesures de maîtrise
0:21 La méthode HACCP en 3D
0:26 Le point critique : le fragment écarté
0:29 Vue éclatée : chaque pièce contrôlée
0:34 Les 7 principes HACCP
0:38 Écrivez HACCP en commentaire

## Mots-clés
HACCP, méthode HACCP, sécurité sanitaire des aliments, maîtrise sanitaire, plan de maîtrise sanitaire, PMS, programmes prérequis, PRP, CCP, point critique, dangers biologiques chimiques physiques, analyse des dangers, détecteur de métaux, ISO 22000, Codex Alimentarius, règlement 852/2004, agroalimentaire, formation HACCP, QHSE, UNIVERSNORMES

## TikTok et Facebook
**Légende**
Une seule erreur sanitaire peut compromettre toute une production. 🦠 PRP, dangers, point critique : la méthode HACCP en 3D. Écrivez HACCP en commentaire 👇

**Hashtags**
#HACCP #SécuritéAlimentaire #Agroalimentaire #ISO22000 #QHSE #Formation #UNIVERSNORMES
