# AI 在外科手術的應用 — 教學影片簡報

針對醫學生 / 住院醫師的 AI 與外科手術應用教學簡報，從一篇 ~3000 字的醫學綜述
改寫成 9 章 / 47 步的點擊驅動 16:9 網頁簡報。

🌐 **線上瀏覽**：[haobbc.github.io/ai-surgery-video](https://haobbc.github.io/ai-surgery-video/)

---

## 內容大綱

| 章 | 標題 | 步數 | 估時 |
|---|---|---|---|
| 1 | coldopen — 週一會診的入場 | 4 | ~30s |
| 2 | three-phases — AI 在三個 phase 的角色 | 4 | ~40s |
| 3 | preop — 術前規劃深挖 | 5 | ~50s |
| 4 | intraop — 術中即時輔助 | 5 | ~50s |
| 5 | postop — 術後預測與報告 | 5 | ~50s |
| 6 | tech-stack — 三個技術骨架 | 3 | ~25s |
| 7 | bottleneck — 四道高牆 | 8 | ~80s |
| 8 | neurosurg-future — 神經外科尖端 | 7 | ~65s |
| 9 | takeaway — 住院醫師的功課 + 結語 | 6 | ~55s |

總長度 ~7 分鐘 / 主題：blueprint（工程藍圖風）

## 創作素材

- [`article.md`](article.md) — 原文（醫學綜述）
- [`script.md`](script.md) — 口播稿（1664 字 / B 站知乎教學風格）
- [`outline.md`](outline.md) — 開發計畫（章節 + step 切分 + 信息池）
- [`source-mindmap.md`](source-mindmap.md) — 原始心智圖

## 技術 stack

- Vite + React + TypeScript
- 主題：[`web-video-presentation`](https://github.com/ConardLi/garden-skills/tree/main/skills/web-video-presentation) skill 的 `blueprint` 主題（IBM Plex Mono · 深藏青底 · 青色強調 · drafting-board aesthetics）
- 全 CSS / SVG 合成視覺（無真實醫療影像，避免 PHI 問題）

## 本機開發

```bash
cd presentation
npm install
npm run dev          # http://localhost:5174
npm run build        # 產出 dist/
```

點空白或 → 鍵推進 step；滑鼠移到底部出現進度條；右上角隱藏模式切換。

## 引用文獻

詳見 `article.md` 末尾 14 篇 reference。主要引用：

- Dundar et al. *Front Surg* 2022 — 神經外科 entry point planning
- Madani et al. *Ann Surg* 2022 — 腹腔鏡 segmentation
- Knudsen et al. *J Robot Surg* 2024 — 機器人手術 tool tracking
- Hassan et al. *Am Surg* 2023 — 疝氣復發預測
- Bian et al. *JMIR* 2020 — AI 語音追蹤
- Khalighi et al. *npj Precis Oncol* 2024 — 腦瘤分類
- Philip et al. *Life* 2023 — 基因組學個人化治療

## 製作方法論

整個專案用 [`web-video-presentation`](https://github.com/ConardLi/garden-skills/tree/main/skills/web-video-presentation) skill 配合 Claude 完成 — Article → Script → Outline → Chapter agents → Web。詳細工作流見該 skill 文件。
