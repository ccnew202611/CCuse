# Studiv 第一批圖片素材：編碼與完整提示詞（W1）

日期：2026-12-10　｜　強調色先用 `#FF5A1F`，有品牌主色就全部替換

---

## 一、編碼規則

**格式：`W1-A-01-F`**

| 位置 | 意思 | 可用值 |
|---|---|---|
| `W1` | 第幾批素材 | W1、W2、W3… |
| `A` | 廣告組（賣點） | A 省時間／B 省錢／C 不用學／D 成品夠好 |
| `01` | 組內第幾張 | 01、02、03… |
| `F` / `S` | 尺寸 | F = 4:5 動態消息（Feed）／S = 9:16 限時動態、Reels（Story） |

**重生的版本**：在後面加 `v2`、`v3`，例如 `W1-B-01-F-v2`。

**三個地方都用同一個編碼：**
1. 圖片檔名：`W1-B-01-F.png`
2. Meta 廣告名稱：`W1-B-01｜帳單算式｜省錢`（同一則廣告放 F、S 兩個尺寸，所以廣告名稱不帶 F/S）
3. 下面的復盤表

廣告組名稱：`W1-A｜省時間`、`W1-B｜省錢`、`W1-C｜不用學`、`W1-D｜成品夠好`

---

## 二、總表

「主測」= 第一批要上的 3 張；「備用」= 主測有張圖跑不動時，換上去的替補。

| 編碼 | 名稱 | 廣告組 | 狀態 | 製作方式 | 對標 | 搭配文案 |
|---|---|---|---|---|---|---|
| W1-A-01 | 深夜剪片情緒圖（寫實） | A 省時間 | 主測 | Nano Banana | Simone 圖片第 8 名 | A 組文案 |
| W1-A-02 | 深夜剪片情緒圖（3D 動畫） | A 省時間 | 備用 | Nano Banana | Simone 圖片第 8 名 | A 組文案 |
| W1-A-03 | 大實話人像①：剪輯最無聊 | A 省時間 | 主測 | 上傳 Ethan 照片 + Nano Banana | Simone 大實話人像系列 | A 組文案 |
| W1-A-04 | 大實話人像②：拍幾分鐘、剪幾小時 | A 省時間 | 主測 | 上傳 Ethan 照片 + Nano Banana | Simone 大實話人像系列 | A 組文案 |
| W1-A-05 | 大實話人像③：還在自己剪就落後了 | A 省時間 | 備用 | 上傳 Ethan 照片 + Nano Banana | Simone 大實話人像系列 | A 組文案 |
| W1-A-06 | Stop editing 字卡 | A 省時間 | 備用 | Nano Banana | Simone 影片第 19、20 名 | A 組文案 |
| W1-B-01 | 剪輯師帳單算式 | B 省錢 | 主測 | Nano Banana | Yonko 第 3 名（跑 57 天） | B 組文案 |
| W1-B-02 | 一次付清，沒有月費 | B 省錢 | 主測 | Nano Banana | Simone 圖片第 9 名 | B 組文案 |
| W1-B-03 | 一年花多少在 AI 訂閱 | B 省錢 | 主測 | Nano Banana | Simone 圖片第 9 名 | B 組文案（訂閱版） |
| W1-C-01 | 給老闆：不用會剪輯 | C 不用學 | 主測 | Nano Banana | Simone 圖片第 38 名 | C 組文案 |
| W1-C-02 | 不用學剪輯（時間軸 vs 一句話） | C 不用學 | 主測 | Nano Banana | Simone 圖片第 38 名 | C 組文案 |
| W1-C-03 | 沒有時間軸字卡 | C 不用學 | 主測 | Nano Banana | Simone 圖片第 38 名 | C 組文案 |
| W1-D-01 | 你看得出是 AI 剪的嗎 | D 成品夠好 | 主測 | 真實 Mia 截圖排版 | Simone 圖片第 5 名 | D 組文案 |
| W1-D-02 | 我拍，AI 剪 | D 成品夠好 | 主測 | 真實 Mia 截圖排版 | Simone、Yonko | D 組文案 |
| W1-D-03 | 同一支素材 5 種風格 | D 成品夠好 | 主測 | 真實 Mia 截圖排版 | Simone、Ryan | D 組文案 |

---

## 三、使用方式

1. 每段提示詞整段複製，貼到 Gemini（Nano Banana Pro）。
2. 先生 4:5（編碼 `-F`）。滿意後在同一個對話接著輸入下面這句，生 9:16（編碼 `-S`）：

```
Same design and same text, now as a vertical 9:16 image. Keep all important text inside the middle area, away from the top 14% and bottom 20% of the image.
```

3. 字拼錯就回覆：

```
Fix the text. It must read exactly: "（把正確的那句英文貼在這裡）". Change nothing else.
```

4. 下載後用編碼改檔名，例如 `W1-A-01-F.png`、`W1-A-01-S.png`。

---

## 四、A 組：省時間

### W1-A-01｜深夜剪片情緒圖（寫實）｜主測

```
Vertical 4:5 image, cinematic and realistic, like a candid photo. A content creator in his late 20s wearing a grey hoodie has fallen asleep with his head on the keyboard at a home desk late at night. The monitor glows with a video editing timeline full of clips and audio waveforms. Warm desk lamp, three empty coffee cups, crumpled sticky notes, a phone on the desk. Dark blue night outside the window. The mood is quiet, tired and a little funny. No text, no logos, no watermarks anywhere in the image.
```

### W1-A-02｜深夜剪片情緒圖（3D 動畫）｜備用

```
Vertical 4:5 image in a 3D animated film style, soft cinematic lighting, expressive characters. A content creator in his late 20s wearing a grey hoodie has fallen asleep with his head on the keyboard at a home desk late at night. The monitor glows with a video editing timeline full of clips and audio waveforms. Warm desk lamp, three empty coffee cups, crumpled sticky notes, a phone on the desk. Dark blue night outside the window. The mood is quiet, tired and a little funny. No text, no logos, no watermarks anywhere in the image.
```

### W1-A-03｜大實話人像①：剪輯最無聊｜主測

先上傳 Ethan 的真實照片，再貼提示詞（不要讓 AI 生成假的人像）。

```
Use the uploaded photo of this man exactly as it is. Do not change his face, hair, body, expression or clothes. Crop to vertical 4:5 so it looks like a paused frame from a talking-head video. Add two caption bars in the lower third, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "Editing is the most boring part of making content."
Bar 2: #FF5A1F background, bold white text: "And we all know it."
No other text, no logos, no watermarks.
```

### W1-A-04｜大實話人像②：拍幾分鐘、剪幾小時｜主測

先上傳 Ethan 的真實照片（最好和 A-03 用不同的一張），再貼提示詞。

```
Use the uploaded photo of this man exactly as it is. Do not change his face, hair, body, expression or clothes. Crop to vertical 4:5 so it looks like a paused frame from a talking-head video. Add two caption bars in the lower third, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "Filming takes minutes. Editing takes hours."
Bar 2: #FF5A1F background, bold white text: "Stop editing your videos."
No other text, no logos, no watermarks.
```

### W1-A-05｜大實話人像③：還在自己剪就落後了｜備用

先上傳 Ethan 的真實照片，再貼提示詞。

```
Use the uploaded photo of this man exactly as it is. Do not change his face, hair, body, expression or clothes. Crop to vertical 4:5 so it looks like a paused frame from a talking-head video. Add two caption bars in the lower third, styled like short-video captions with rounded corners:
Bar 1: white background, bold black text: "If you're still editing your own videos,"
Bar 2: #FF5A1F background, bold white text: "you're missing the biggest shift."
No other text, no logos, no watermarks.
```

### W1-A-06｜Stop editing 字卡｜備用

```
Vertical 4:5 graphic ad, near-black background (#111111) with a subtle film-grain texture. Large bold sans-serif headline, left-aligned, on three lines:
"Stop editing" (white)
"your videos." (white)
"Let AI do it." (#FF5A1F)
Below in smaller grey text: "First cut in about a minute. Captions on every word."
At the bottom, a thin footer line in small white text: "Studiv · Mia   |   7-day money-back guarantee".
Clean, minimal, lots of empty space. Render all text exactly as written, no other text.
```

---

## 五、B 組：省錢

### W1-B-01｜剪輯師帳單算式｜主測

```
Vertical 4:5 graphic ad, warm off-white background (#F6F3EE) with a faint grid. Top-left small grey label: "What editing really costs".
Large bold black math line: "10 videos × $150 ="
Below it, a very large number "$1,500" with a thick red strikethrough line, and small grey text "every single month".
Small grey word "or" in between.
Then a bold card with #FF5A1F background and rounded corners containing white text: large "$59" and smaller "AI video editor. One payment."
At the bottom, a black pill-shaped bar with white text: "Pays for itself on the first video."
Tiny footer: "Studiv · Mia   |   7-day money-back guarantee".
Clean, modern, fintech-style layout. Render all text exactly as written, no other text.
```

### W1-B-02｜一次付清，沒有月費｜主測

```
Vertical 4:5 graphic ad, near-black background (#111111). Huge bold white sans-serif text stacked on the left, four lines:
"One"
"payment."
"No monthly"
"fee."
The word "monthly" is in #FF5A1F with a strikethrough line across it.
Below, smaller grey text: "$59 once. Unlimited re-edits. Yours to keep."
Footer in small white text: "Studiv · Mia   |   7-day money-back guarantee".
Minimal, typographic, lots of negative space. Render all text exactly as written, no other text.
```

### W1-B-03｜一年花多少在 AI 訂閱｜主測

```
Vertical 4:5 graphic ad, off-white background. Headline in bold black at the top: "How much did you spend on AI subscriptions this year?"
In the middle, a messy stack of five overlapping receipt-style cards, each showing a generic line like "Monthly plan  $29.99", "Pro plan  $49.00", "Renewal  $19.99" (no brand names, no logos).
On top of the stack, one clean card with #FF5A1F background and white bold text: "$59. Once." and smaller "AI video editor. No monthly fee."
Footer: "Studiv · Mia   |   7-day money-back guarantee".
Render all text exactly as written, no real company names.
```

---

## 六、C 組：不用學

### W1-C-01｜給老闆：不用會剪輯｜主測

```
Vertical 4:5 graphic ad, near-black background. Small rounded label at the top-left in #FF5A1F: "For business owners".
Big bold white headline: "Professional videos."
Second line in #FF5A1F: "No editing skills needed."
Below, a clean chat-style input box (white, rounded) with the typed text "Make it look like my brand." and a small round send button.
Under the box, three font samples "Aa  Aa  Aa" in different typefaces and a row of five round color swatches.
Footer: "Studiv · Mia   |   Runs in your browser".
Minimal UI style, flat design. Render all text exactly as written, no other text.
```

### W1-C-02｜不用學剪輯（時間軸 vs 一句話）｜主測

```
Vertical 4:5 graphic ad, off-white background. Bold black headline at the top: "You don't have to learn video editing."
Left half: a complicated professional video editing timeline with many tracks, keyframes and tiny buttons, greyed out and crossed out with a big red X.
Right half: one simple chat bubble that says "Cut the pauses. Add captions." and below it a small #FF5A1F badge that says "Done."
Footer: "Studiv · Mia   |   First cut in about a minute".
Clean flat illustration style. Render all text exactly as written, no other text.
```

### W1-C-03｜沒有時間軸字卡｜主測

```
Vertical 4:5 graphic ad, near-black background. Huge bold white text on two lines: "No timeline." "No keyframes."
Third line in #FF5A1F: "Just say what you want."
Behind the text, a faint, blurred editing timeline graphic at 15% opacity.
Footer: "Studiv · Mia   |   $59 once".
Minimal and typographic. Render all text exactly as written, no other text.
```

---

## 七、D 組：成品夠好（不用 AI 生成）

這組賣的是真實成品，用 AI 生成的畫面當成品證明會傷信任，也可能違反廣告政策。提供真實截圖後由我排版，輸出 F、S 兩個尺寸。

| 編碼 | 需要的素材 |
|---|---|
| W1-D-01 | 一支 Mia 剪好的影片，成品截圖 3–4 張（畫面要有字幕） |
| W1-D-02 | 同一支影片：原始素材截圖 2–3 張 + 成品截圖 2–3 張 |
| W1-D-03 | 同一支素材套 5 種不同風格，每種 1 張截圖 |

---

## 八、復盤表（上線後填）

每張圖至少跑到 1,000–3,000 次曝光再下判斷。

| 編碼 | 上線日 | 花費 | 曝光 | CTR | CPC | 落地頁瀏覽 | 加購 | 購買 | CPA | 結論（保留／關掉／換圖） |
|---|---|---|---|---|---|---|---|---|---|---|
| W1-A-01 | | | | | | | | | | |
| W1-A-03 | | | | | | | | | | |
| W1-A-04 | | | | | | | | | | |
| W1-B-01 | | | | | | | | | | |
| W1-B-02 | | | | | | | | | | |
| W1-B-03 | | | | | | | | | | |
| W1-C-01 | | | | | | | | | | |
| W1-C-02 | | | | | | | | | | |
| W1-C-03 | | | | | | | | | | |
| W1-D-01 | | | | | | | | | | |
| W1-D-02 | | | | | | | | | | |
| W1-D-03 | | | | | | | | | | |
