#!/usr/bin/env bash
# SV-04～06 分層圖：抽格 → 去背 → 線稿／輪廓。 scene/stills.sh <成片.mov>   需 npm i --no-save @imgly/background-removal-node、python 的 numpy pillow
set -euo pipefail; S=$1; cd "$(dirname "$0")/.."; T=build/k; mkdir -p $T
while read -r n c f; do ffmpeg -nostdin -v error -y -ss $c -i "$S" -frames:v 1 -vf scale=720:-2 $T/${n}_c.png; ffmpeg -nostdin -v error -y -ss $f -i "$S" -frames:v 1 -vf scale=720:-2 $T/${n}_f.png; done <<'L'
hook 0.03 2.7
raw 40.66 15.7
ask 9.75 9.3
pop 10.75 11.7
mag 10.5 13.4
never 37.65 39.6
pace 41.7 43.2
L
node scene/mask.mjs $T; ${PYTHON:-python3} scene/stills.py $T
