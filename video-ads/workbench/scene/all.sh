#!/usr/bin/env bash
# 重算全部場景底圖（約 20 分鐘，4 核 CPU）。BPY=含 bpy 的 python；需先有 assets/plate/ui.png 與兩張 HDRI
cd "$(dirname "$0")"; P=${BPY:-python3}
$P desk.py still 115 64; $P laptop.py base 115 64; $P laptop.py glow 60 48
$P desk.py open 45 16 0 45; node pack.js
