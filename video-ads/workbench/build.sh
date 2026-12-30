#!/usr/bin/env bash
# 一鍵輸出 8 支 × 2 尺寸 → out/ 。VS="sv04 sv05" 只做指定幾支；AUDIO_ONLY=1 只重混音；PYTHON 可指定含 numpy/scipy 的直譯器
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p out build
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"; VS="${VS:-sv01b sv01c sv02 sv03b sv03c sv04 sv05 sv06}"
${PYTHON:-python3} audio.py $VS
[ -n "${AUDIO_ONLY:-}" ] || for v in $VS; do echo "$v 9x16"; echo "$v 4x5"; done | WORKERS=1 xargs -P4 -L1 node render.js
for v in $VS; do n=$(node -p "require('./config.js').$v.file"); g=$(node -p "require('./config.js').$v.page?-1.2:.3"); for f in 9x16 4x5; do
  ffmpeg -v error -y -i build/${v}_$f.mp4 -i build/$v.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-2.5:LRA=9,volume=${g}dB,aresample=48000,alimiter=limit=0.7:level=0" -c:a aac -b:a 256k -shortest -movflags +faststart "out/$n-$f.mp4"; done; done
ls -la out
