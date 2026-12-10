#!/usr/bin/env bash
# Version YouTube 16:9 « paysage » d'une capsule verticale livrée (livraisons/<slug>-hd.mp4) :
# la capsule est redistribuée sur toute la largeur 1920 × 1080, bordure barrière jaune et noire tout autour.
#  - à gauche : la zone de contenu (cartes, illustrations, acteurs), pleine hauteur ;
#  - à droite : l'en-tête (étape PDCA, logo, roue, progression), le titre de la séquence,
#    la ligne de métro, les bandeaux de référence et les sous-titres en grand.
# Zones relevées sur la mise en page métro 1080 × 1920 (bordure de 28 px).
# Usage : TITRE="Titre de la capsule" bash scripts/youtube-paysage.sh <slug> [dossier_sortie] [image_seule.png]
# Option : PAPIER=public/formats/blanc-16x9.png pour un fond blanc (capsules sur fond studio blanc).
set -euo pipefail
cd "$(dirname "$0")/.."
G=$1; O=${2:-out}
IN=livraisons/$G-hd.mp4
COV=out/couverture-$G.png
TT=$(mktemp); BB=$(mktemp); printf '%s' "${TITRE:-}" > "$TT"; printf '%s' "UNIVERSNORMES · QUALITÉ · SÉCURITÉ · ENVIRONNEMENT" > "$BB"
FT=/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf; FM=/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf
TXT="drawtext=fontfile=$FT:textfile=$TT:fontsize=50:fontcolor=0x0E2A5C:x=1499-text_w/2:y=72,drawbox=x=1379:y=134:w=240:h=6:color=0xF0C442:t=fill,drawtext=fontfile=$FM:textfile=$BB:fontsize=19:fontcolor=0x0E2A5C:x=1499-text_w/2:y=968"
F="[0:v]split=4[a][b][c][d];\
[a]crop=1016:992:32:400,scale=1049:1024[cont];\
[b]crop=1016:370:32:30,scale=797:290,pad=805:298:4:4:color=0x111111[p1];\
[c]crop=1016:226:32:1392,scale=797:177,pad=805:185:4:4:color=0x111111[p2];\
[d]crop=797:160:142:1626,pad=805:168:4:4:color=0x111111[p3];\
[1:v][cont]overlay=28:28[v1];[v1]drawbox=x=1077:y=28:w=6:h=1024:color=0x111111:t=fill[v1b];\
[v1b][p1]overlay=1097:170[v2];[v2][p2]overlay=1097:494[v3];[v3][p3]overlay=1097:705[v4];[v4][2:v]overlay=0:0,$TXT,format=yuv420p"
if [ "${3:-}" != "" ]; then
  ffmpeg -v error -y -i "$3" -i ${PAPIER:-public/formats/papier-16x9.png} -i public/formats/bordure-16x9.png -filter_complex "$F" -frames:v 1 "$O/$(basename "$3" .png)-paysage.png"; exit 0
fi
ffmpeg -v error -y -i "$COV" -i ${PAPIER:-public/formats/papier-16x9.png} -i public/formats/bordure-16x9.png -filter_complex "$F" -frames:v 1 "$O/couverture-$G-youtube.png"
ffmpeg -v error -y -i "$IN" -loop 1 -i ${PAPIER:-public/formats/papier-16x9.png} -loop 1 -i public/formats/bordure-16x9.png -i "$O/couverture-$G-youtube.png" \
  -filter_complex "${F}[v]" -map "[v]" -map 0:a -map 3 -t "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")" \
  -c:v:0 libx264 -preset slow -crf "${CRF:-22}" -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:v:1 png -disposition:v:1 attached_pic -c:a copy -movflags +faststart "$O/$G-youtube.mp4"
echo "OK $G"
