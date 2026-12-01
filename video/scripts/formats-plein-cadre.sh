#!/usr/bin/env bash
# Déclinaisons plein cadre d'une capsule verticale livrée (livraisons/<slug>-hd.mp4) :
#  - <slug>-tiktok.mp4  : 9:16 plein écran 1080 × 1920, encodage allégé pour la mise en ligne ;
#  - <slug>-youtube.mp4 : 16:9 plein écran 1920 × 1080, capsule pleine hauteur au centre,
#    côtés remplis par la même vidéo agrandie et floutée (aucune marge vide) ;
#  - couverture-<slug>-youtube.png : miniature 16:9 construite de la même façon.
# Usage : bash scripts/formats-plein-cadre.sh <slug> [dossier_sortie]
set -euo pipefail
cd "$(dirname "$0")/.."
G=$1; O=${2:-out}
IN=livraisons/$G-hd.mp4
COV=out/couverture-$G.png; [ -f "$COV" ] || { ffmpeg -v error -y -ss 1.2 -i "$IN" -map 0:v:0 -frames:v 1 "$O/cov-$G.png"; COV=$O/cov-$G.png; }
FILL='split[a][b];[a]scale=480:270:force_original_aspect_ratio=increase,crop=480:270,boxblur=12:3,eq=brightness=-0.06:saturation=0.85,scale=1920:1080[bg];[b]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p'
ffmpeg -v error -y -i "$COV" -vf "$FILL" -frames:v 1 "$O/couverture-$G-youtube.png"
X264="-c:v:0 libx264 -preset slow -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:v:1 png -disposition:v:1 attached_pic -c:a copy -movflags +faststart"
ffmpeg -v error -y -i "$IN" -i "$O/couverture-$G-youtube.png" -filter_complex "[0:v:0]$FILL[v]" -map "[v]" -map 0:a -map 1 $X264 -crf 23 "$O/$G-youtube.mp4"
ffmpeg -v error -y -i "$IN" -i "$COV" -map 0:v:0 -map 0:a -map 1 $X264 -crf 26 "$O/$G-tiktok.mp4"
echo "OK $G"
