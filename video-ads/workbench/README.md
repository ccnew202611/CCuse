# AI 自動剪輯工作台廣告（SV-01～03）

HTML/CSS 3D + GSAP 時間軸 → Playwright 逐格渲染 → FFmpeg 合成。成片與素材不進 git。

- `config.js`：文案、價格、成片選段、打勾與價格的時間點（改內容只動這裡）
- `main.js` / `style.css`：介面、運鏡、游標動作、9:16 與 4:5 版面
- `audio.py`：配樂與音效，讀同一份節奏點自動對齊

```bash
npm install && mkdir -p assets && python3 textures.py   # 需 numpy scipy pillow
node prepare.js <成片.mov>                                # 選段改動後要重跑
./build.sh                                                # 輸出到 out/；AUDIO_ONLY=1 只重混音
```
