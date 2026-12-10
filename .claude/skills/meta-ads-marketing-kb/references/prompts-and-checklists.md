# 可复用 AI Prompt 库 & 日常执行自检清单

---

## 一、可直接复制的 AI Prompt 库

### 1. Sabri Suby「去 AI 味 iPhone 真实自拍」生图 Prompt（适用于 Higgsfield Nano Banana 2 / ChatGPT）
**正向 Prompt：**
```text
Raw unedited iPhone front-camera selfie of a [age]-year-old [ethnicity] [gender], [body type/build], [hair color, length, messy/natural style], wearing [casual everyday clothes], with a [half-smile / mid-laugh / neutral / slightly tired] expression. Taken in a [bedroom / kitchen / everyday setting] with realistic clutter visible in the background ([2-3 specific everyday objects]), [time of day], lit only by [window light / overhead ceiling light / desk lamp / laptop screen glow]. Shot at arm's length, phone held slightly [above / below / at] eye level, arm partially visible at the edge of the frame, slight wide-angle distortion from the front camera, face slightly off-center. Natural skin texture with visible pores, fine lines, minor blemishes, uneven skin tone, flyaway hairs. Casual smartphone photo quality, Smart HDR look, mild digital noise in shadows, slightly soft focus, imperfect white balance, no bokeh, no retouching, no studio lighting. Looks like a real photo posted to Instagram Stories, not a professional shoot. Vertical 9:16 framing.
```
**负向 Prompt（Negative Prompt）：**
```text
professional photography, studio lighting, DSLR, bokeh, beauty filter, airbrush skin, perfect symmetry, model, glamour, cinematic, 3D render, CGI, plastic skin, oversaturated, watermark, text
```
*(⚠️ 合规红线：严禁将 AI 虚构人物与“真实买家好评”绑定投放。)*

---

### 2. Sabri Suby「Claude 直效长文案」Prompt
```text
Act as a direct response copywriter who specializes in writing attention-hijacking Meta ads.
- Specific pain point we solve: [填写核心细分痛点]
- Market research (Halo Strategy worksheet): [粘贴 Reddit/亚马逊/评论区原话调研]
- Free report / core offer details: [粘贴免费报告或课程核心卖点]

Write long-form story-based body copy (minimum 500 words) designed to warm up ice-cold traffic, educate them through a relatable story, present my solution/hero mechanism, and get them to click through to [download my free report / visit the landing page]. Use burning intrigue, hyper-specific benefits, a slippery 11-14 word lead-in, and keep readability at a 5th-grade level with short punchy paragraphs.
```

---

### 3. Sabri Suby「AI 原味风格克隆」Prompt（1 条爆款裂变 300 条）
```text
Read this winning ad carefully and become the exact same author. If we show the next ad I ask you to write to 100 people, not 1 in 100 should be able to tell it was written by a different person.

[粘贴已验证的爆款广告全文]

Now rewrite this winning ad specifically for [目标细分画像，例如：30-year-old women / dental clinic owners / busy freelance video editors], keeping the exact same voice, cadence, and structure while tailoring the relatable details and call-outs to this persona.
```

---

### 4. Sabri Suby「Claude + Meta Ads MCP 免费投手分析」Prompt
```text
You are a highly skilled media buyer that specializes in direct response ads and scaling ad accounts. Look at the last 7 days of data in my ad account and write bullet points of the optimizations you would suggest and why. Also present to me:
1. What are the winning angles?
2. What are the best headlines (by lowest CPL / CPA / cost per booked call)?
3. What new angles and headlines would you suggest testing next based on what you're seeing in the ad account?
```

---

### 5. Jimmy Reilly「Reddit AI 搜索（Ask）三连调研」Prompts

**Prompt A — 挖市场空白（放进 Reddit 搜索栏 `Ask`）：**
```text
Looking at [niche] subreddits for [target audience], what are the most common and urgent problems, frustrations, unanswered questions, and complaints this audience has? Include complaints about existing products or solutions that could be solved with a digital product, such as a guide, checklist, template, prompt pack, automation, spreadsheet, toolkit, or mini course.
```

**Prompt B — 挖被忽视的细分人群（放进 Reddit 搜索栏 `Ask`）：**
```text
Looking at [niche] subreddits, who are underserved subgroups within this niche that have specific problems, needs, or goals that are not being adequately addressed by existing products or content online? Focus on overlooked audiences with clear problems that could be solved with a targeted digital product, such as a guide, checklist, template, prompt pack, AI automation, spreadsheet, toolkit, or mini course.
```

**Prompt C — 汇入 Claude/ChatGPT/Grok 汇总并按赚钱概率排序：**
```text
Analyze all the market research in this project to find the most valuable market gaps, underserved audiences, and unsolved problems. Use these findings to create a master list of digital product ideas that solve specific problems for these audiences, such as a guide, checklist, template, prompt pack, AI automation, spreadsheet, toolkit, or mini course, or other simple digital solution. For each idea, explain the problem it solves and why people would pay for the solution. Finally, rank the ideas from strongest to weakest based on demand, urgency, competition, purchase intent, and likelihood of selling.
```

---

## 二、高频执行与自检清单

### 关停任何广告前必过「三步诊断贴纸」（Sabri + Blue Sense）
- [ ] **是否看满 7 天滚动数据**（严禁看单日波动情绪化关停）？
- [ ] **是否排查了全盘 CPM/CTR 与外部宏观事件**（季节/大促/重大新闻赛事）？
- [ ] **展示频次（Frequency）是否 > 3**（冷流量 < 2 绝对未衰退；> 3 优先换图/换前 3 秒钩子续命，绝不直接删爆款）？
- [ ] **该 Adset 整体是否达标**（达标时严禁关掉内部表观 ROAS 低的 TOF 开路广告）？

### 周期性增长例行清单
- **每周（1 小时）**：产出新原生静态图；用 Trial Reels 免费预测新视频钩子；检查 `CT` 曝光截停与新角度测试（每角度 3 条广告、测满 2–3× CPA）。
- **每 2 周**：按 Campaign 维度查 Show Rate（高客单）或站内漏斗转化（LPV→ATC ≥10%，ATC→IC 流失 ≤50%，IC→Purchase 流失 ≤50%）；把 Meta 跑出的 #1 广告标题 1:1 同步到落地页。
- **每 30 天**：**手动上传最新已购客户/线索名单并在冷流量拉新系列中排除**；检查 Google/TikTok 品牌搜索第一页口碑墙。
- **每月（3 小时）**：老板亲自核对全盘 MER、净自由现金流、库存/现金低谷与 30/60/90/180 天 Max CAC。
- **每 6 个月**：重做一次 Halo Strategy / Reddit AI 一线用户调研，更新痛点原话库。
