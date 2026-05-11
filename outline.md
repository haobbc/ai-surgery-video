# Video Outline — AI 在外科手術的應用（醫學生 / 住院醫師教學版）

> **主題**：待 Checkpoint Plan 選定（推薦 `blueprint` / `midnight-press` / `warm-keynote` 三選一）
> **總時長**：約 7 分鐘（口播 ~1660 字 ÷ 4 字/秒）
> **章節數**：9 章 / 47 步
> **觀眾**：醫學生、PGY、R1-R3 住院醫師

---

## 1. coldopen — 週一會診的入場（4 steps · ~30s）

**信息池**（chapter agent 按需挂角标 / 副标 / pull-quote / mono cue）：
- 案例設定：thalamus 深部腫瘤 — 經典神經外科 entry point 規劃題（來源：自設 case，呼應 article §1 引言提到的「術前路徑規劃」用例）
- 對比錨點：「五年前 vs 現在」/「翻 atlas vs AI 70 分鐘」 —— 來源 article §1 引言 + §2 神經外科應用
- 數字：70 分鐘規劃複雜路徑 —— 來源 article §1 第一部分 Dundar 研究
- 影像線索：CT 報告 / MRI / 顱骨 trajectory line —— 來源 article §1
- mono cue：`thalamus`、`entry point`、`trajectory` —— 醫學術語應出現在畫面上加深學員印象

**開發計畫**：
- step 1 (~6s) — hero：左側 CT 報告片段（thalamus 深部腫瘤），右側值班鈴 / 會診單視覺
- step 2 (~8s) — hero 切到「主治提問」氛圍：entry point 問號 + 路徑要避開的關鍵結構（紅色標示血管、白質束）
- step 3 (~8s) — 反差對照：左 = 老派 atlas 翻書 + 熬夜時鐘；右 = AI 流程
- step 4 (~8s) — 標題式 reveal：「70 分鐘」大字 hero + 「外科應用之一」副標，啟動全片主題

**口播節選**：
> 週一早上你接到一個會診。CT 報告寫著「右側 thalamus 深部腫瘤」。主治問你：entry point 應該選哪裡？...現在 AI 看一張 MRI，70 分鐘規劃好整條路徑。

---

## 2. three-phases — AI 在三個 phase 的角色（4 steps · ~40s）

**信息池**：
- 三 phase 結構：術前 → 術中 → 術後 —— 來源 article §1 + 心智圖
- 術前關鍵詞：CT / MRI、3D 模型、手術路徑 —— 來源 article §1
- 術中關鍵詞：即時影像辨識、解剖結構（血管/腫瘤/safe/danger）—— 來源 article §1 (Madani 研究)
- 術後關鍵詞：自動寫報告、預測併發症、語音追蹤、雲端 —— 來源 article §1 (Khanna, Bian)
- 角色轉變：醫師 → AI 監督者 —— 來源 article §1 引言結尾「醫護人員的角色將逐漸轉變為與AI協作的監督者」
- 視覺骨架：時間軸/三段並列卡 + 接力動態

**開發計畫**：
- step 5 (~10s) — 三段時間軸概念建立：刀房前 → 刀房內 → 刀房後（橫向 timeline，AI 圖標貫穿）
- step 6 (~10s) — 術前卡：CT/MRI 縮圖 + 3D 模型線稿 + 路徑線
- step 7 (~10s) — 術中卡：解剖辨識視野模擬（safe zone 綠 / danger zone 紅）
- step 8 (~10s) — 術後卡 + 角色轉變金句：「監督者」字樣 hero

**口播節選**：
> AI 在手術裡的角色，從你進刀房前就已經開始，到病人出院都還沒結束。... 你的角色，慢慢變成 AI 的監督者。

---

## 3. preop — 術前規劃深挖（5 steps · ~50s）

**信息池**：
- TKA 研究（Frontiers 2022）：39.7% 計畫調整次數減少 —— 來源 article §1 / Ref 5
- 植入物尺寸命中率：股骨 82.2% / 脛骨 85.0% —— 來源 article §1 / Ref 5
- 神經外科：強化學習分析 MRI / 70 分鐘 / 顱骨 entry point —— 來源 article §1 / Ref 2 (Dundar 2022)
- 適用：深部腦腫瘤、複雜路徑規劃 —— 來源 article §1
- 學習價值（給住院醫師）：「review 一遍就能上台」——住院醫師上台前的工作流轉變
- 視覺道具：膝關節 X-ray + 植入物尺寸對照、神經外科 MRI 切片 + trajectory 線

**開發計畫**：
- step 9 (~5s) — chapter 過場：「先講術前」標題引導
- step 10 (~12s) — TKA 視覺：膝關節線稿 + 數字 hero「39.7%」+ 副標「計畫調整次數減少」
- step 11 (~13s) — 遞進列表：股骨 82.2% / 脛骨 85.0%（兩個百分比 hero，逐個 reveal）
- step 12 (~10s) — 場景轉移：神經外科 MRI hero + 強化學習圖示（agent + reward loop）
- step 13 (~10s) — 大數字 hero：「70 min」+ 副標「complete trajectory plan」+ 學員 workflow 提示「review 一遍即可」

**口播節選**：
> TKA 膝關節置換，2022 那篇研究。AI 工具讓術前計畫的調整次數，整整少了 39.7%... AI 70 分鐘交付完整 trajectory plan — 你只要 review 一遍就能上台。

---

## 4. intraop — 術中即時輔助（5 steps · ~50s）

**信息池**：
- Madani 研究：290 段手術影片 / 腹腔鏡膽囊切除術 / segmentation —— 來源 article §1 / Ref 3
- 量化指標：IOU + F1 score —— 來源 article §1
- safe zone / danger zone 概念 —— 來源 article §1
- 機器人手術：工具追蹤 + 觸覺回饋 / sensitivity 93.02% —— 來源 article §1 / Ref 6 (Knudsen 2024)
- 教育價值：fellow 訓練的力道反饋 —— 衍生自 article 對 sensitivity 的描述
- 視覺道具：腹腔鏡視野模擬 / segmentation overlay 半透明色塊 / 機器人手臂線稿

**開發計畫**：
- step 14 (~5s) — chapter 過場：「進手術房 AI 換一張臉」
- step 15 (~12s) — 腹腔鏡視野 hero + 數字角標「N = 290 surgical videos」+ 「segmentation model」
- step 16 (~13s) — overlay 上色：safe zone 綠 / danger zone 紅 + 角標「IOU · F1」量化指標
- step 17 (~10s) — 機器人手臂視覺 + 數字 hero「93.02%」+ 副標「sensitivity（tool tracking + haptic）」
- step 18 (~10s) — 教學情境：縫合圖示 + 「fellow training」+「force feedback ≠ guesswork」反差訊息

**口播節選**：
> 腹腔鏡膽囊切除術。Madani 團隊收了 290 段手術影片訓練 segmentation 模型... 機器人手術再往前一步... 對 fellow 訓練特別有用。

---

## 5. postop — 術後預測與報告（5 steps · ~50s）

**信息池**：
- 腹壁重建 / 疝氣復發預測：AUC 0.71 / 12 個關鍵預測因子 —— 來源 article §1 / Ref 7 (Hassan 2023)
- 「為什麼會復發」/ 「哪些變數要追」—— 解釋性的另一面（即便黑箱，因子重要性可解讀）
- AI 對話系統 / 語音識別 / 模擬人聲 / 自動報告 / 雲端 —— 來源 article §1 / Ref 8 (Bian 2020)
- 個人化護理建議 + 降低成本 —— 來源 article §1
- 文書負擔減半（學員價值）—— 衍生自 article 對自動化價值的描述
- 視覺道具：ROC 曲線 + AUC = 0.71 標示 / 12 因子卡片 / 電話通話 + 雲端上傳示意

**開發計畫**：
- step 19 (~5s) — chapter 過場：「刀做完 AI 還沒下班」
- step 20 (~12s) — ROC 曲線視覺 + 數字 hero「AUC = 0.71」+ 副標「hernia recurrence prediction」
- step 21 (~13s) — 12 個預測因子卡片陣列 + 兩條問題引導：「會不會復發」/「為什麼會復發」
- step 22 (~10s) — AI 對話系統情境：電話訊號波形 + 語音識別 + 報告上雲端動線
- step 23 (~10s) — 文書負擔對比：左 = 一疊紙堆 / 右 = AI 自動生成（清爽）+ 「+2 hr sleep」溫情角標

**口播節選**：
> 腹壁重建手術預測疝氣復發。AI 集成模型的 AUC 達 0.71... 它列出 12 個關鍵預測因子。你看到的不只是「會不會復發」，是「為什麼」、「哪些變數要追」。

---

## 6. tech-stack — 三個技術骨架（3 steps · ~25s）

**信息池**：
- 三個核心技術：機器學習 / 深度學習 / 自然語言處理（NLP）—— 來源 article §2
- ML/DL 對應應用：3D 模型重建、術中 segmentation —— 來源 article §2 + §1
- NLP 對應應用：自動寫報告、語音追蹤 —— 來源 article §2 + §1
- 視覺道具：三技術圖標（ML symbol / 深度神經網路 layer / 文字氣泡 NLP）

**開發計畫**：
- step 24 (~7s) — 開場提問 hero：「這些應用底下是什麼？」
- step 25 (~10s) — ML / DL 雙圖標 + 應用對照（3D 模型 + segmentation 縮圖）
- step 26 (~8s) — NLP 圖標加入第三格 + 副標「report + voice follow-up」+ 三技術疊加 reveal

**口播節選**：
> 這些應用底下是什麼？三個技術。機器學習跟深度學習處理影像... 自然語言處理 NLP 寫報告做語音追蹤。

---

## 7. bottleneck — 四道高牆（8 steps · ~80s）

**信息池**：
- 第一道：資料隱私 / HIPAA / GDPR / 模型吃不飽 —— 來源 article §2 / Ref 9, 10
- 數據格式不統一 / 手術場景複雜多變 / 跨醫院適用性 —— 來源 article §2 (Hassan 2023 Ref 7)
- 第二道：解釋性 / 黑箱 / 為什麼某結構被識別為血管 —— 來源 article §2
- 性命攸關情境 / 主治依賴自身經驗 —— 來源 article §2
- 第三道：算力 / 即時處理 / real-time inference / 動態手術環境 —— 來源 article §2
- 第四道：責任歸屬 / AI 誤判 / 醫師-醫院-廠商三方 —— 來源 article §2
- 動搖醫護人員 + 患者信心 —— 來源 article §2
- 視覺隱喻：四道實體牆 / 磚塊 / 路障

**開發計畫**：
- step 27 (~6s) — chapter 過場：「但 AI 在手術房有四道牆」hero + 四面牆圖示骨架（先空著）
- step 28 (~12s) — 第一道牆建起：privacy 鎖頭 + HIPAA / GDPR 標誌 + 「醫療資料碰不到」
- step 29 (~12s) — 第一道牆延伸：A 院 vs B 院 兩個 hospital icon + accuracy drop 視覺
- step 30 (~10s) — 第二道牆建起：黑箱方塊 + 問號 + 「這條結構 = 血管？」對話氣泡
- step 31 (~10s) — 黑箱 + 醫師圖示 + 自身經驗 vs AI 建議 對峙
- step 32 (~10s) — 第三道牆：時鐘 / lag bar / real-time 失敗示意
- step 33 (~10s) — 第四道牆：三方問號（醫師 / 醫院 / 廠商）+ 「誰扛？」
- step 34 (~10s) — 四面牆全部建好的全景視覺 + 「沒有醫院敢全面上線」收束

**口播節選**：
> 第一道：資料隱私。HIPAA 跟 GDPR 卡得很死... 第二道：解釋性。深度學習是黑箱... 第三道：算力... 第四道：責任歸屬。

---

## 8. neurosurg-future — 神經外科尖端（7 steps · ~65s）

**信息池**：
- VR / AR 應用：3D 腦部模型 / 深部腫瘤模擬 / 手術視野疊加 —— 來源 article §3 / Ref 11 (Durrani 2022)
- 多用於培訓 / 臨床尚待技術成熟 —— 來源 article §3
- 微創神經外科機器人：內視鏡輔助 / 穩定操作 / 減少人為誤差 / 縮短手術時間 —— 來源 article §3 / Ref 12 (Dagnino 2024)
- 高成本 / 操作門檻 —— 來源 article §3
- DBS 整合 AI：神經回饋實時調整參數 / Parkinson / 癲癇 —— 來源 article §3
- 腦瘤深度學習：組織分類 + 惡性度預測 —— 來源 article §3 / Ref 13 (Khalighi 2024)
- 基因組學 + 個人化治療：藥物反應預測 —— 來源 article §3 / Ref 14 (Philip 2023)
- 視覺道具：腦部 3D wireframe、AR overlay、DBS 電極示意、組織切片、DNA helix + 藥物分子

**開發計畫**：
- step 35 (~7s) — chapter 過場：「但研究端跑得比商業化快」hero + 神經外科徽章
- step 36 (~10s) — VR/AR：腦部 3D wireframe + 手術視野疊加示意（split view）
- step 37 (~8s) — 培訓 vs 臨床 對照：左 = 訓練場景 ✓ / 右 = 手術室 待 ⏳
- step 38 (~10s) — 內視鏡機器人：endoscope 圖示 + 穩定手 vs 顫抖手對比 + 成本 $ 警示
- step 39 (~10s) — DBS：腦部 + 電極 + 神經波形 + 自動調節 indicator + Parkinson/Epilepsy 標籤
- step 40 (~10s) — 腦瘤切片視覺：tissue type 分類 reveal + 惡性度色階
- step 41 (~10s) — DNA helix + 藥物分子 + 「personalized」hero + 入口箭頭

**口播節選**：
> VR 跟 AR。把腦部 3D 模型疊在手術視野上... DBS 裝置整合 AI... 腦瘤這塊更有意思。深度學習做組織分類加上預測惡性度。

---

## 9. takeaway — 住院醫師的功課 + 結語（6 steps · ~55s）

**信息池**：
- 三件功課結構：技術整合 / 持續學習 / 倫理思考 —— 來源 article §4
- 技術整合：AI 工具進臨床流程 / 不只當旁觀者 —— 來源 article §4
- 持續學習：paper、培訓、新 model —— 來源 article §4
- 倫理：資料隱私、決策透明度、責任歸屬 —— 來源 article §4
- 醫學教育 AI 培訓內建 / 跨學科人才橋樑 —— 來源 article §4
- 結語金句：「它是助手，不是主治」+「不要 copy paste 進病歷」—— 給住院醫師最直接的行為準則
- 視覺道具：三張卡片 / 教育時間軸 / 病歷貼紙

**開發計畫**：
- step 42 (~7s) — chapter 過場：「對你 — 訓練中的住院醫師 — 三件功課」hero + 三張空卡片占位
- step 43 (~10s) — 卡片 1 點亮：「技術整合」+ 圖標（AI 工具接入臨床圖示）
- step 44 (~10s) — 卡片 2 點亮：「持續學習」+ 圖標（paper / 培訓 / 新 model loop）
- step 45 (~10s) — 卡片 3 點亮：「思考倫理」+ 三角警示圖標（隱私 / 透明度 / 責任）
- step 46 (~10s) — 未來教育時間軸：「next 10 yr · 醫學教育內建 AI 培訓」+ 「跨學科橋樑」徽章
- step 47 (~10s) — 終 hero：病歷貼紙 + 「Don't copy-paste. It's an assistant, not the attending.」+ 收尾留白

**口播節選**：
> 所以對你 — 一個訓練中的住院醫師 — 三件功課... 下次值班碰到 AI 出來的報告，不要直接 copy paste 進病歷。它是助手，不是主治。

---

## 素材清單

### 1. coldopen
- ⚠️ CT 報告片段（thalamus 深部腫瘤示意）— 待 placeholder 或從現有教學資料挑（建議用合成 sketch 而非真實 patient 影像，避免 PHI 問題）
- ⚠️ MRI trajectory line 示意圖（合成）

### 2. three-phases
- ⚠️ CT / MRI 縮圖（同上）
- ⚠️ 腹腔鏡視野模擬圖（合成或 free stock）
- ⚠️ 病歷報告 mockup

### 3. preop
- ⚠️ 膝關節 X-ray 線稿（合成或 Wikimedia anatomy）
- ⚠️ TKA 植入物 (femur / tibia) 示意
- ⚠️ 腦部 MRI 切片 + entry point trajectory（合成 wireframe）
- ⚠️ 強化學習 agent + reward loop 圖示

### 4. intraop
- ⚠️ 腹腔鏡視野（含 cystic duct 區域辨識，合成）
- ⚠️ Segmentation overlay 色塊
- ⚠️ 機器人手臂線稿

### 5. postop
- ⚠️ ROC 曲線 SVG（純合成，標 AUC = 0.71）
- ⚠️ 12 個 predictor 卡片陣列（純合成）
- ⚠️ 電話波形 + 雲端示意（純合成）

### 6. tech-stack
- ⚠️ ML / DL / NLP 三圖標（純合成，主題 token）

### 7. bottleneck
- ⚠️ 四面牆視覺（純合成 SVG）
- ⚠️ HIPAA / GDPR logo 暗示性圖示（自繪 lock icon 而非真實 logo，避免商標）
- ⚠️ 醫院 A / B icon
- ⚠️ 黑箱方塊 + 問號（純合成）

### 8. neurosurg-future
- ⚠️ 腦部 3D wireframe（純合成）
- ⚠️ AR overlay 示意（合成 split view）
- ⚠️ 內視鏡圖示
- ⚠️ DBS 電極 + 神經波形 SVG
- ⚠️ 組織切片色階圖（合成）
- ⚠️ DNA helix + 藥物分子 SVG

### 9. takeaway
- ⚠️ 三張卡片 base layout（純 CSS）
- ⚠️ 病歷貼紙 mock-up（純 CSS / SVG）

> **整體策略**：本影片走 illustration-first 路線，幾乎不需要真實影像素材 — 用主題 token 驅動的 CSS + SVG 合成視覺。避開 PHI / 版權問題，也避開真實醫療影像的 misinterpretation 風險。
