#!/usr/bin/env bash
# Version YouTube 16:9 d'une pub verticale « promo parcours iPhone » : la vidéo au centre (hauteur 1024),
# papier et bordure barrière de la série, accroche à gauche (2 lignes), marque à droite.
# Usage : L1="Ton audit" L2="en 4 étapes" bash scripts/promo-parcours-youtube.sh livraisons/<slug>-hd.mp4 livraisons/<slug>-youtube.mp4
set -euo pipefail
cd "$(dirname "$0")/.."
IN=$1; OUT=$2; F=/usr/share/fonts/truetype/crosextra/Caladea-Bold.ttf
T1=$(mktemp); T2=$(mktemp); printf '%s' "${L1:-}" > "$T1"; printf '%s' "${L2:-}" > "$T2"
ffmpeg -v error -y -i "$IN" -loop 1 -i public/formats/papier-16x9.png -loop 1 -i public/formats/bordure-16x9.png -filter_complex \
"[0:v]scale=-2:1024[v];[1:v][v]overlay=(W-w)/2:28:shortest=1[a];[a][2:v]overlay=0:0,\
drawtext=fontfile=$F:textfile=$T1:fontsize=64:fontcolor=0x1E120E:x=(W-576)/4-text_w/2:y=440,\
drawtext=fontfile=$F:textfile=$T2:fontsize=64:fontcolor=0xE7432B:x=(W-576)/4-text_w/2:y=520,\
drawtext=fontfile=$F:text='UNIVERSNORMES':fontsize=52:fontcolor=0x1E120E:x=W-(W-576)/4-text_w/2:y=470,\
drawtext=fontfile=$F:text='Qualité · Sécurité · Environnement':fontsize=26:fontcolor=0xE7432B:x=W-(W-576)/4-text_w/2:y=540,format=yuv420p[o]" \
  -map "[o]" -map 0:a:0 -c:v libx264 -preset slow -crf "${CRF:-22}" -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a copy -movflags +faststart \
  -t "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")" "$OUT"
echo "OK $OUT"
