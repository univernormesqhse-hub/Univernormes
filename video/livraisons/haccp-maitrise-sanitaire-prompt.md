# Prompt « TikTok 9:16 » enrichi — modèle UNIVERSNORMES

Le prompt d'origine décrivait une vidéo « SncTikTok » de 15 s (450 images) sur le suivi des non-conformités. La voix fournie dure 40 s et parle de la méthode HACCP. La vidéo livrée garde donc le modèle épuré UNIVERSNORMES, applique les techniques du prompt au sujet HACCP et cale sa durée sur la voix.

Ce fichier contient :
- la liste de ce qui a été ajouté ;
- le prompt d'origine enrichi, réutilisable pour l'application SNC ;
- la version HACCP réellement montée.

## Ce qui a été ajouté au prompt

1. **Durée calée sur la voix** : `durationInFrames = Math.round((durée de la voix + 1 s de couverture + 5 s de fin) × 30)`, au lieu de 450 images fixes.
2. **Le modèle de la marque** : fond blanc, police Cambria / Caladea, bordure barrière jaune et noire, logo et panneau PDCA, roues de Deming dans les coins, transitions « Iris de Deming » à plat, ligne de métro des parties, barre de progression.
3. **Sous-titres mot à mot** : la phrase en gras, les mots à venir en gris, le dernier mot en grand italique ; environ 0,15 s d'avance sur la voix.
4. **Zones de sécurité TikTok** :
   - en-tête descendu sous les 150 px du haut ;
   - métro, bandeaux et sous-titres remontés au-dessus des 350 px du bas ;
   - texte important gardé hors de la colonne de boutons à droite (x > 930, y 700 à 1500).
5. **Une séquence 3D** (three.js, 15 s au moins) : l'équipement du sujet monté pièce par pièce avec étiquettes, mis en marche, puis vue éclatée verticale avec une coche sur chaque pièce contrôlée, et remontée. La caméra tourne en orbite, calée sur la voix.
6. **Bandeaux de références** : texte et article exacts, avec la « preuve à garder », par exemple Règlement (CE) n° 852/2004 art. 5, ISO 22000:2018 § 8.2 et § 8.5.4, Codex CXC 1-1969.
7. **Mots-chocs, vignette rouge et glitch** sur les moments de danger.
8. **Aucun chiffre inventé** : les compteurs du tableau de bord comptent des éléments réels (7/7 principes). Si une maquette d'application doit montrer des données, ajouter l'étiquette « exemple ».
9. **Appel à l'action adapté au réseau** : « Écrivez HACCP en commentaire », avec une flèche vers l'icône des commentaires (au lieu de « Lien en bio »). La phrase finale est tapée mot par mot.
10. **Emplacements audio sûrs** : la musique a un volume de 0 par défaut (règle maison : pas de musique) ; whoosh et ding sont dans `public/audio/<slug>/` et se remplacent sans toucher au code.
11. **Couverture** : une première image prévue pour la miniature TikTok.
12. **Rendu robuste** :
    - 2D en `--gl=swiftshader`, 3D en GL par défaut ;
    - rendu par morceaux avec relance ;
    - image et son réassemblés au nombre d'images exact.

## Prompt d'origine enrichi (application SNC)

> Crée une composition Remotion (TypeScript) « SncTikTok », 1080 × 1920, 30 fps, dans le modèle UNIVERSNORMES. Garde le fond blanc, la police Cambria, la bordure barrière, le logo `promo/logo.png`, le panneau PDCA, les roues de Deming dans les coins et les transitions « Iris de Deming » à plat. Les couleurs d'accent sont #0B1F3A, #22C55E, #EF4444, #F59E0B.
>
> La durée suit la voix off : 1 s de couverture, puis la voix, puis 5 s de fin. Sans voix, compter 450 images.
>
> 1. **Accroche.** Les icônes Excel, WhatsApp, e-mail et papier tombent avec spring() et rebond, l'une après l'autre à 8 images d'écart. Le texte « Tes non-conformités sont perdues dans Excel et WhatsApp ? » s'écrit mot par mot, et la caméra tremble légèrement à l'impact. Une notification WhatsApp « C'est fait ? » reste sans réponse.
> 2. **Le problème.** Trois cartes glissent depuis la droite, en décalé de 8 images : « Actions jamais suivies », « Retards jamais détectés », « Aucune preuve que ça marche ». Un badge rouge « EN RETARD » pulse. Une ligne de tableur passe au rouge.
> 3. **La solution.** Transition glitch, puis une maquette de téléphone avec l'interface SNC :
>    - l'identifiant « NC-2026-0001 » est tapé à la machine ;
>    - un stepper s'anime : Déclaration > Affectation > Actions > Causes > Vérification > Clôture ;
>    - un badge passe d'orange à vert « EFFICACE », avec une coche tracée ;
>    - un tableau de bord apparaît : compteurs animés, jauge du taux de clôture, camembert des statuts, histogramme de gravité. Ses chiffres portent l'étiquette « exemple ».
> 4. **Schéma 3D, 15 s.** Le circuit d'une non-conformité en volume : la fiche part de l'atelier, passe par les postes de traitement et arrive au classeur des preuves. Vue éclatée avec une coche sur chaque étape.
> 5. **Fin.** Logo UNIVERSNORMES QHSE, puis « Centralisé. Automatisé. Traçable. » mot par mot, puis « Lien en bio » avec une flèche animée vers le bas. Ajouter « WhatsApp · UNIVERSNORMES », sans numéro.
>
> Les sous-titres sont synchronisés mot à mot sur la voix, avec le dernier mot en grand italique. Respecter les zones de sécurité : 150 px en haut, 350 px en bas, et la colonne de boutons à droite.
>
> Côté son : `public/audio/snc/` contient `musique.m4a` (volume 0 par défaut), `whoosh.wav` et `ding.wav`.
>
> Commande de rendu :
> `npx remotion render src/index.ts SncTikTok out/snc-tiktok.mp4 --codec=h264 --image-format=png --crf=10 --color-space=bt709`

## Version montée pour la voix HACCP

| Séquence (en-tête) | Temps de la voix | Technique du prompt appliquée |
|---|---|---|
| ACCROCHE · UNE ERREUR, TOUTE UNE PRODUCTION | 0 – 5,7 s | aliments qui tombent avec spring() et rebond, titre mot par mot, badge rouge « ERREUR » qui pulse, contamination à 8 images d'écart, tremblement de caméra, tampon |
| EXPLICATION · PAS SEULEMENT LE LABORATOIRE | 5,9 – 10,7 s | toit « Sécurité sanitaire des aliments » sur un seul pilier qui penche, boîte de Petri dont les colonies poussent |
| EXIGENCES · LES FONDATIONS DE LA MAÎTRISE | 10,7 – 20,7 s | fondation PRP et cartes qui glissent depuis la droite à 8 images d'écart, dangers biologiques, chimiques et physiques au mot près, piliers, coche tracée |
| SCHÉMA 3D · LA LIGNE ET SON POINT CRITIQUE | 21 – 25 s | ligne montée pièce par pièce (three.js) |
| TERRAIN · LE DANGER ÉCARTÉ DE LA LIGNE | 25 – 28,6 s | fragment métallique détecté, tunnel rouge, éjection dans le bac |
| AUDIT · CHAQUE PIÈCE CONTRÔLÉE | 28,6 – 32,4 s | vue éclatée verticale, une coche par pièce |
| MÉTHODE · LES 7 PRINCIPES HACCP | 33,6 – 37,9 s | glitch, téléphone, « Formation HACCP » tapé à la machine, stepper des 7 principes, badge orange → vert « MAÎTRISÉ », compteur 7/7 et jauge |
| À VOUS · ÉCRIVEZ HACCP | 38 – 40,7 s | écran des commentaires, « HACCP » tapé puis publié, flèche vers l'icône des commentaires ; fin « Identifier. Analyser. Maîtriser. » mot par mot |

Commande de rendu :
```
npx remotion render src/index.ts HaccpMaitriseSanitaire out/haccp-maitrise-sanitaire-hd.mp4 --codec=h264 --image-format=png --crf=10 --color-space=bt709 --concurrency=3
```
