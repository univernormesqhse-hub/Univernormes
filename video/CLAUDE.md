# Projet vidéo UNIVERSNORMES (Remotion)

<!-- motion-library:start -->
## Motion Library — règles de montage

1. Lire `library/index.md` avant de créer un motion. Réutiliser ou adapter avant d'écrire du neuf.
2. Proposer la sauvegarde de chaque motion validé (skill `motion-library`, `steps/03-sauvegarder.md`). Ne jamais clore une session sans l'avoir ajouté ou sans un « non » explicite.
3. Après avoir modifié un composant référencé par une fiche : `node .claude/skills/motion-library/scripts/build-library.mjs --check`, puis build si ça dérive.
4. Sous-titres : toujours demander quel style de la librairie utiliser (`library/subtitles/`), ou s'il en faut un nouveau.
5. Qualité de livraison : piste voix d'origine (jamais le WAV de transcription), render en `--color-space=bt709 --image-format=png --crf=10`, sous-titres avec ~0,15 s d'avance et une entrée de 6 frames max.
6. Chaque capsule est livrée en trois versions qui occupent tout le cadre, sans marge ni bordure ajoutée : la verticale HD habituelle, une version TikTok 9:16 plein écran, produite depuis `livraisons/<slug>-hd.mp4` par `bash scripts/formats-plein-cadre.sh <slug>`, et une version YouTube 16:9 « paysage » qui remplit tout le cadre 1920 × 1080 avec la bordure barrière jaune et noire tout autour (zone de contenu pleine hauteur à gauche ; titre, en-tête, ligne de métro, bandeaux et grands sous-titres à droite), produite par `TITRE="…" bash scripts/youtube-paysage.sh <slug>` (quelques minutes, sans nouveau rendu Remotion ; elle remplace la sortie YouTube floutée du premier script). Ne plus utiliser `TikTokFrame` / `YouTubeFrame` (`src/components/FormatWrappers.tsx`), qui laissent des marges. Joindre un fichier `livraisons/<slug>-publication.md` (titre, description, chapitres horodatés et mots-clés YouTube ; légende et hashtags TikTok).
<!-- motion-library:end -->
7. Mise en scène pédagogique : chaque capsule enchaîne six séquences adaptées au sujet — accroche (situation dangereuse ou problématique en mouvement), explication (schéma technique animé), exigences (références et critères visuellement structurés), terrain (reconstitution réaliste d'une situation industrielle), audit (grille de contrôle et preuves qui apparaissent), méthode (démonstration étape par étape). Le chapitre affiché en en-tête nomme la séquence (ex. « SCHÉMA · LA CONSIGNATION »). Modèle : `src/conformiteJureFactoEpure/`.
