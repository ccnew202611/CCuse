# Studiv Mia 工具第一批圖片素材：編碼、對標原圖與完整提示詞（M1，Mia 工具）

日期：2026-12-10　｜　強調色先用 `#FF5A1F`，有品牌主色就全部替換

順序和簡報「第一批：4 個廣告組」完全一致；每張都附一張對標原圖，放在 `studiv-image-prompts-M1-refs/` 資料夾，檔名開頭就是編碼（例如 `M1-B-01_ref_yonko_i000.jpg`）。

---

## 一、編碼規則

**格式：`M1-A-01-F`**

| 位置 | 意思 | 可用值 |
|---|---|---|
| `M1` | 產品＋第幾批 | M1 = Mia 工具第 1 批；K1 = AI 剪輯課程第 1 批 |
| `A` | 廣告組（賣點） | A 省時間／B 省錢／C 不用學／D 成品夠好 |
| `01` | 組內第幾張 | 01–03 主測，04 以後備用 |
| `F` / `S` | 尺寸 | F = 4:5 動態消息（Feed）／S = 9:16 限時動態、Reels（Story） |

**重生的版本**：在後面加 `v2`、`v3`，例如 `M1-B-01-F-v2`。

**同一個編碼用在三個地方：**
1. 圖片檔名：`M1-B-01-F.png`
2. Meta 廣告名稱：`M1-B-01｜帳單算式｜省錢`（同一則廣告放 F、S 兩個尺寸，所以廣告名稱不帶 F/S）
3. 最後的復盤表

廣告組名稱：`M1-A｜省時間`、`M1-B｜省錢`、`M1-C｜不用學`、`M1-D｜成品夠好`

---

## 二、總表（和簡報順序一致）

| 編碼 | 簡報裡的名稱 | 狀態 | 對標原圖（排名＝該廣告主在投廣告的曝光排名） | 原圖檔 |
|---|---|---|---|---|
| M1-A-01 | I2 深夜情緒圖 | 主測 | Simone 第 8/294 名，廣告 1789781302074070 | `M1-A-01_ref_simone_i002.jpg` |
| M1-A-02 | I8 大實話人像：剪輯最無聊 | 主測 | Simone 第 58/294 名，廣告 995834943071307 | `M1-A-02_ref_simone_i016.jpg` |
| M1-A-03 | I8 大實話人像：Stop editing | 主測 | Simone 第 77/294 名，廣告 1999606797373288 | `M1-A-03_ref_simone_i020.jpg` |
| M1-B-01 | I4 帳單算式 | 主測 | Yonko 第 3/67 名（跑 57 天），廣告 1575925143805117 | `M1-B-01_ref_yonko_i000.jpg` |
| M1-B-02 | I3 一次付清 | 主測 | Simone 第 9/294 名，廣告 1605657198250680 | `M1-B-02_ref_simone_i004.jpg` |
| M1-B-03 | 一年花多少在 AI 訂閱 | 主測 | Yonko 第 8/67 名（跑 57 天），廣告 1566765765134723 | `M1-B-03_ref_yonko_i004.jpg` |
| M1-C-01 | I6 老闆版 | 主測 | Simone 第 38/294 名，廣告 1723919292462387 | `M1-C-01_ref_simone_i010.jpg` |
| M1-C-02 | You don't have to learn editing | 主測 | Simone 第 44/294 名，廣告 2153597295279156 | `M1-C-02_ref_simone_i012.jpg` |
| M1-C-03 | No timeline 字卡 | 主測 | Simone 第 148/294 名，廣告 1645214070736737 | `M1-C-03_ref_simone_i030.jpg` |
| M1-D-01 | I1 Can you tell | 主測 | Simone 第 5/294 名，廣告 999244562704485 | `M1-D-01_ref_simone_i000.jpg` |
| M1-D-02 | I7 我拍 AI 剪 | 主測 | Simone 第 44/294 名，廣告 2153597295279156 | `M1-D-02_ref_simone_i012.jpg` |
| M1-D-03 | 5 種風格並排 | 主測 | Simone 第 148/294 名，廣告 1645214070736737 | `M1-D-03_ref_simone_i030.jpg` |
| M1-A-04 | 深夜情緒圖（寫實版） | 備用 | 同 A-01 | `M1-A-04_ref_simone_i002.jpg` |
| M1-A-05 | 大實話人像：還在自己剪就落後了 | 備用 | Simone 第 57/294 名，廣告 28842337848770674 | `M1-A-05_ref_simone_i014.jpg` |
| M1-A-06 | 大實話人像：拍幾分鐘、剪幾小時 | 備用 | Simone 第 144/294 名，廣告 5863418943882335 | `M1-A-06_ref_simone_i028.jpg` |

C-02／C-03 在簡報裡沒有專屬對標，這裡配的是版式最接近的 Simone 圖：C-02 用它的「人像＋時間軸」排法，C-03 用它的「大字標題＋下方 3 格」排法。

---

## 三、使用方式

1. 在 Gemini（Nano Banana Pro）**先上傳對標原圖**（人像那幾張要再加上 Ethan 的照片），再貼提示詞。
2. 每段提示詞開頭都寫了「參考圖只學版式和質感，不抄文字、品牌、顏色和人」。這句不要刪：對標圖上有競品的品牌、綠色和真人，照抄會撞品牌，人像也可能被換成對方的臉。
3. 先生 4:5（`-F`）。滿意後在同一個對話接著輸入下面這句，生 9:16（`-S`）：

```
Same design and same text, now as a vertical 9:16 image. Put all text and graphics inside the middle band, between 17% and 77% of the image height. Leave the top 17% and bottom 23% as plain background, with no text, logos or important details there.
```

4. 字拼錯就回覆：

```
Fix the text. It must read exactly: "（把正確的那句英文貼在這裡）". Change nothing else.
```

5. 下載後用編碼改檔名，例如 `M1-A-01-F.png`、`M1-A-01-S.png`。

---

## 四、A 組：省時間

### M1-A-01｜深夜情緒圖（3D 動畫，跟對標同風格）｜主測
上傳：`M1-A-01_ref_simone_i002.jpg`

```
The attached image is a reference ad. Use it only for style, lighting, composition and quality. Create a new, original scene: do not copy the character, room or details one to one.
Vertical 4:5 image in a 3D animated film style, soft cinematic lighting, expressive character. A content creator in his late 20s wearing a grey hoodie has fallen asleep with his head on the keyboard at a home desk late at night. The monitor glows with a video editing timeline full of clips and audio waveforms. Warm desk lamp, three empty coffee cups, crumpled sticky notes, a phone on the desk. Dark blue night outside the window. The mood is quiet, tired and a little funny. No text, no logos, no watermarks anywhere in the image.
```

### M1-A-02｜大實話人像：剪輯最無聊｜主測
上傳： `M1-A-02_ref_simone_i016.jpg`

```
The person is a fictional American content creator (call him ALEX): a man in his early 30s, light-brown short hair, light stubble, friendly and expressive face, plain dark t-shirt. He must look like an ordinary real person, not a model, and must not resemble any real or famous person. The reference image on this page is a competitor ad. Recreate its scene around ALEX: a similar background, room, lighting, camera angle and framing (a dim home studio, warm window light, a podcast microphone in front of him, talking to camera), and copy its caption-bar layout, size and position. Never use the face or body of the person in the reference image, and do not copy its brand, logo or green color.
Make it vertical 4:5 and photorealistic, like a paused frame from a talking-head video, not a polished studio portrait. Add two caption bars just below his chin, centered, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "Editing is the most boring part of making content,"
Bar 2: #FF5A1F background, bold white text: "and we all know it."
No other text, no logos, no watermarks.
```

### M1-A-03｜大實話人像：Stop editing｜主測
上傳： `M1-A-03_ref_simone_i020.jpg`

```
The person is a fictional American content creator (call him ALEX): a man in his early 30s, light-brown short hair, light stubble, friendly and expressive face, plain dark t-shirt. He must look like an ordinary real person, not a model, and must not resemble any real or famous person. The reference image on this page is a competitor ad. Recreate its scene around ALEX: a similar background, room, lighting, camera angle and framing (a dim home studio, warm window light, a podcast microphone in front of him, talking to camera), and copy its caption-bar layout, size and position. Never use the face or body of the person in the reference image, and do not copy its brand, logo or green color.
Make it vertical 4:5 and photorealistic, like a paused frame from a talking-head video, not a polished studio portrait. Add two caption bars just below his chin, centered, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "Stop editing your videos."
Bar 2: #FF5A1F background, bold white text: "Filming takes minutes. Editing takes hours."
No other text, no logos, no watermarks.
```

---

## 五、B 組：省錢

### M1-B-01｜帳單算式｜主測
上傳：`M1-B-01_ref_yonko_i000.jpg`

```
The reference image on this page is a competitor ad. Match its layout, spacing, typography and polish as closely as possible, but do not copy its logo, brand name, currency or lime-green color. Use only the text below.
Vertical 4:5 graphic ad, warm off-white background (#F6F3EE) with a faint grid and a soft orange glow in the lower right.
Top-left: a small #FF5A1F square icon and the text "Studiv Mia".
Grey text: "25 videos × $50 an editor"
Below it, a huge black number "$1,250" with a thick red strikethrough line.
Small grey text: "every single month"
Small grey italic text: "...or"
A rounded card with #FF5A1F background and a soft shadow, left-aligned, containing white text: small "Studiv Mia", huge "$59", and smaller "One payment. 25+ videos a month, forever."
Lower down, a wide black rounded bar with white text: "One month of editor bills pays for this " followed by "21 times over." in #FF5A1F.
Under it, a small black pill with a #FF5A1F dot and white text: "No AI plan needed. Also works in ChatGPT, Claude, Gemini & Grok."
Clean, modern, fintech-style layout with lots of space. Render all text exactly as written, no other text.
```

### M1-B-02｜一次付清，沒有月費｜主測
上傳：`M1-B-02_ref_simone_i004.jpg`

```
The reference image on this page is a competitor ad. Match its layout, spacing, typography and polish as closely as possible, but do not copy its logo, brand name, footer text or green color. Use only the text below.
Vertical 4:5 graphic ad, near-black background (#111111) with a subtle grain and a soft dark-orange glow near the bottom.
Huge bold sans-serif headline, left-aligned, stacked on six lines:
"One" (white)
"payment." (white)
"Lifetime" (white)
"access." (white)
"No /month" — "No" in #FF5A1F; "/month" in grey, smaller and thinner, with a thin red strikethrough line across it, like a crossed-out price suffix
"subscription." (#FF5A1F)
Below, smaller light-grey text on two lines: "$59 once. Use it on every video you make." and "Free updates for life."
Footer row: on the left, a small rounded #FF5A1F square icon with a white sparkle, next to two lines of text: "Mia" (white, bold) and "by Studiv" (grey, small). On the right, a dark rounded pill with a small shield icon and grey text: "7-day money-back guarantee".
Minimal, typographic, lots of negative space. Render all text exactly as written, no other text.
```

### M1-B-03｜一年花多少在 AI 訂閱｜主測
上傳：`M1-B-03_ref_yonko_i004.jpg`

```
The attached image is a reference ad. Match its receipt-card style, spacing, typography and polish, but do not copy its text, logo, brand name, currency or lime-green color. Use only the text below.
Vertical 4:5 graphic ad, warm off-white background with a faint grid. Headline in bold black at the top: "How much did you spend on AI subscriptions this year?"
In the middle, a messy stack of overlapping receipt-style cards, each showing one generic line: "Monthly plan  $29.99", "Pro plan  $49.00", "Renewal  $19.99" (no brand names, no logos).
On top of the stack, one clean card with #FF5A1F background and white bold text: "$59. Once." and smaller "AI video editor. No monthly fee."
Footer: "Studiv · Mia   |   7-day money-back guarantee".
Render all text exactly as written, no real company names, no other text.
```

---

## 六、C 組：不用學

### M1-C-01｜老闆版：不用會剪輯｜主測
上傳：`M1-C-01_ref_simone_i010.jpg`

```
The attached image is a reference ad. Match its layout, spacing, typography and polish, but do not copy its logo, brand name, footer or green color. Use only the text below.
Vertical 4:5 graphic ad, near-black background with a soft dark glow. Small rounded label at the top-left in #FF5A1F: "For business owners".
Big bold white headline: "Professional videos."
Second line in #FF5A1F: "No editing skills needed."
Below, a clean chat-style input box (dark grey, rounded) with the typed text "Make it look like my brand." and a small round #FF5A1F send button.
Under the box, three font samples "Aa  Aa  Aa" in different typefaces and a small grid of round color swatches.
Footer: "Studiv · Mia   |   Runs in your browser".
Minimal UI style, flat design. Render all text exactly as written, no other text.
```

### M1-C-02｜不用學剪輯（時間軸 vs 一句話）｜主測
上傳：`M1-C-02_ref_simone_i012.jpg`

```
The attached image is a reference ad. Match its dark style, spacing, typography and the look of its editing-timeline graphic, but do not copy its text, person, logo, brand name or green color. Use only the text below.
Vertical 4:5 graphic ad, near-black background. Bold white headline at the top: "You don't have to"; second line in #FF5A1F: "learn video editing."
Left half: a complicated professional video editing timeline with many tracks, keyframes and tiny buttons, greyed out and crossed out with a big red X.
Right half: one simple chat bubble that says "Cut the pauses. Add captions." and below it a small #FF5A1F badge that says "Done."
Footer: "Studiv · Mia   |   First cut in about a minute".
Clean, flat UI style. Render all text exactly as written, no other text.
```

### M1-C-03｜No timeline 字卡｜主測
上傳：`M1-C-03_ref_simone_i030.jpg`

```
The attached image is a reference ad. Match its layout (big headline on top, a row of three small cards below), spacing, typography and polish, but do not copy its text, logo, brand name or green color. Use only the text below.
Vertical 4:5 graphic ad, near-black background. Huge bold white text on two lines: "No timeline." "No keyframes."
Third line in #FF5A1F: "Just say what you want."
Below, a row of three small dark rounded cards, each with a simple icon and a short label: "Cut the pauses", "Add captions", "Make it punchy".
Footer: "Studiv · Mia   |   $59 once".
Minimal and typographic. Render all text exactly as written, no other text.
```

---

## 七、D 組：成品夠好（不用 AI 生成）

這組賣的是真實成品，用 AI 生成的畫面當成品證明會傷信任，也可能違反廣告政策。給我真實截圖，我照對標原圖的版式排版，輸出 F、S 兩個尺寸。

| 編碼 | 對標原圖 | 需要的素材 |
|---|---|---|
| M1-D-01 | `M1-D-01_ref_simone_i000.jpg`（2×3 成品格子） | 一支 Mia 剪好的影片，成品截圖 6 張（畫面要有字幕） |
| M1-D-02 | `M1-D-02_ref_simone_i012.jpg`（人像＋時間軸＋步驟標註） | 同一支影片：原始素材截圖 1 張 + Mia 編輯畫面截圖 1 張 |
| M1-D-03 | `M1-D-03_ref_simone_i030.jpg`（大標題＋3 格） | 同一支素材套 5 種不同風格，每種 1 張截圖 |

---

## 八、備用（主測有張圖跑不動時換上）

### M1-A-04｜深夜情緒圖（寫實版）｜備用
上傳：`M1-A-04_ref_simone_i002.jpg`

```
The attached image is a reference ad. Use it only for composition and mood. Create a new, original scene in a realistic photographic style, not 3D animation.
Vertical 4:5 image, cinematic and realistic, like a candid photo. A content creator in his late 20s wearing a grey hoodie has fallen asleep with his head on the keyboard at a home desk late at night. The monitor glows with a video editing timeline full of clips and audio waveforms. Warm desk lamp, three empty coffee cups, crumpled sticky notes, a phone on the desk. Dark blue night outside the window. The mood is quiet, tired and a little funny. No text, no logos, no watermarks anywhere in the image.
```

### M1-A-05｜大實話人像：還在自己剪就落後了｜備用
上傳： `M1-A-05_ref_simone_i014.jpg`

```
The person is a fictional American content creator (call him ALEX): a man in his early 30s, light-brown short hair, light stubble, friendly and expressive face, plain dark t-shirt. He must look like an ordinary real person, not a model, and must not resemble any real or famous person. The reference image on this page is a competitor ad. Recreate its scene around ALEX: a similar background, room, lighting, camera angle and framing (a dim home studio, warm window light, a podcast microphone in front of him, talking to camera), and copy its caption-bar layout, size and position. Never use the face or body of the person in the reference image, and do not copy its brand, logo or green color.
Make it vertical 4:5 and photorealistic, like a paused frame from a talking-head video, not a polished studio portrait. Add two caption bars just below his chin, centered, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "If you're still editing your own videos,"
Bar 2: #FF5A1F background, bold white text: "you're missing the biggest shift."
No other text, no logos, no watermarks.
```

### M1-A-06｜大實話人像：拍幾分鐘、剪幾小時｜備用
上傳： `M1-A-06_ref_simone_i028.jpg`

```
The person is a fictional American content creator (call him ALEX): a man in his early 30s, light-brown short hair, light stubble, friendly and expressive face, plain dark t-shirt. He must look like an ordinary real person, not a model, and must not resemble any real or famous person. The reference image on this page is a competitor ad. Recreate its scene around ALEX: a similar background, room, lighting, camera angle and framing (a dim home studio, warm window light, a podcast microphone in front of him, talking to camera), and copy its caption-bar layout, size and position. Never use the face or body of the person in the reference image, and do not copy its brand, logo or green color.
Make it vertical 4:5 and photorealistic, like a paused frame from a talking-head video, not a polished studio portrait. Add two caption bars just below his chin, centered, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "If you're tired of editing your own videos,"
Bar 2: #FF5A1F background, bold white text: "let AI do it."
No other text, no logos, no watermarks.
```

---

## 九、復盤表（上線後填）

每張圖至少跑到 1,000–3,000 次曝光再下判斷。

| 編碼 | 上線日 | 花費 | 曝光 | CTR | CPC | 落地頁瀏覽 | 加購 | 購買 | CPA | 結論（保留／關掉／換圖） |
|---|---|---|---|---|---|---|---|---|---|---|
| M1-A-01 | | | | | | | | | | |
| M1-A-02 | | | | | | | | | | |
| M1-A-03 | | | | | | | | | | |
| M1-B-01 | | | | | | | | | | |
| M1-B-02 | | | | | | | | | | |
| M1-B-03 | | | | | | | | | | |
| M1-C-01 | | | | | | | | | | |
| M1-C-02 | | | | | | | | | | |
| M1-C-03 | | | | | | | | | | |
| M1-D-01 | | | | | | | | | | |
| M1-D-02 | | | | | | | | | | |
| M1-D-03 | | | | | | | | | | |
