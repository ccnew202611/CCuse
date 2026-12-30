# AI 自動剪輯工作台廣告（SV-01～06）

Blender 實景底圖 ＋ HTML/GSAP 介面 → Playwright 逐格渲染 → FFmpeg 合成。成片、底圖與人像素材不進 git。

- `config.js`：文案、價格、成片選段、節奏點（改內容只動這裡）
- SV-01～03：`index.html` / `main.js` / `style.css`，螢幕放在書桌上（`scene/desk.py`）
- SV-04～06：`color.html` / `color.js` / `color.css`，彩色筆電近景（`scene/laptop.py`）；配色變數在 `color.css` 最上方
- `shared.js`：六支共用的結尾 CTA、把介面貼進照片的投影
- `audio.py`：配樂與音效，讀同一份節奏點自動對齊

```bash
npm install && mkdir -p assets && python3 textures.py   # 需 numpy scipy pillow
node prepare.js <成片.mov>                                # 選段改動後要重跑
scene/stills.sh <成片.mov>                                # SV-04～06 分層圖
BPY=<含 bpy 的 python> scene/all.sh                       # 底圖，約 20 分鐘；HDRI 取自 npm @pmndrs/assets（CC0）
./build.sh                                                # 輸出到 out/；VS="sv04" 只做一支；AUDIO_ONLY=1 只重混音
```
