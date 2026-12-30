#!/usr/bin/env bash
# AUDIO_ONLY=1 只重混音，沿用 build/ 內已渲染畫面
# 一鍵輸出 3 支 × 2 尺寸 → out/   （PYTHON 可指定含 numpy/scipy 的直譯器）
set -euo pipefail; cd "$(dirname "$0")"; mkdir -p out build
export NODE_PATH="${NODE_PATH:-$(npm root -g)}"
${PYTHON:-python3} audio.py &
[ -n "${AUDIO_ONLY:-}" ] || printf '%s\n' sv0{1,2,3}\ {9x16,4x5} | WORKERS=1 xargs -P4 -L1 node render.js
wait
for v in sv01 sv02 sv03; do n=$(node -p "require('./config.js').$v.file"); for f in 9x16 4x5; do
  ffmpeg -v error -y -i build/${v}_$f.mp4 -i build/$v.wav -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-15:TP=-2.5:LRA=9,aresample=48000" -c:a aac -b:a 256k -shortest -movflags +faststart "out/$n-$f.mp4"; done; done
ls -la out
