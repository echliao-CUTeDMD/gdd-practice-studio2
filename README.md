# GDD 遊戲企劃實戰研究室 PRO — 互動式企劃書練習網站

專為大一「數位遊戲企劃」課程打造的純靜態互動式 GDD（Game Design Document）教學與寫作網站。免後端、免資料庫，直接上傳 **GitHub Pages** 即可讓全班同學線上練習、看實機影片拆解並匯出完整企劃書！

## ✨ 網站核心特色
1. **九大核心章節 × 27 個結構化欄位**：涵蓋遊戲概念、類型與目標玩家、世界觀、核心玩法、遊戲規則、遊戲流程、角色設定、美術設定與關卡設計。
2. **43 張官方實機高畫質截圖 ＋ 20 支內嵌可播放 YouTube 官方實機影片**：每章精選 2–4 款經典與 TGA 2026 遊戲實機案例，點按鈕直接在站內播放官方實機影片並搭配觀察重點。
3. **十一套完整 9 章示範範例**：含 2 套學生規模原創示範（《夜校送信員》、《轉角早餐店》）、5 套商業大作深度分析（《薩爾達傳說：王國之淚》、《空洞騎士》、《傳送門 2》、《九日 Nine Sols》、《死亡細胞 Dead Cells》），以及 4 套 **TGA 2026 獨立遊戲趨勢分析**（🥇 最佳獨立得主《探地者米娜》、🥇 最佳新晉得主《軌道雙子星 Orbitals》、寫實生存攀岩《孤山獨影 Cairn》、療癒職人模擬《Dressmaker》），支援分類篩選與一鍵載入改寫。
4. **互動教學實驗室與內建創作教具**：
   - 第 04 章：互動式 4 節點「核心循環圖產生器」（一鍵存成圖片附在企劃書內）
   - 第 07 章：互動式「0.5 秒純黑剪影測試實驗室」
   - 第 08 章：互動式「黑白灰階可讀性實測」＋「60-30-10 色票規劃器」
   - 第 09 章：互動式「短路 vs. 長路」SVG 動線解析 ＋ 內建「2D 關卡草圖畫板」
5. **完整交件檢核與 Word（`.docx`）雙向上傳／多格式匯出**：10 項定稿自我檢核表、A4 連續預覽彈窗、純前端零外部依賴支援 **上傳 Word（`.docx`）自動解析九章 27 欄位與內嵌圖片（覆蓋或合併補填）**，並可一鍵下載 **可編輯 Word（`.docx`）／獨立 HTML 企劃書／Markdown (`.md`)／列印 PDF／JSON 備份還原**。

## 🚀 上傳至 GitHub Pages 步驟
1. 在 GitHub 建立新公開儲存庫（例如 `gdd-practice-studio`）。
2. 上傳 `gdd-practice-studio/` 內全部檔案至 `main` 分支：
   ```bash
   cd gdd-practice-studio
   git init
   git add .
   git commit -m "Initial commit: GDD Practice Studio PRO"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/gdd-practice-studio.git
   git push -u origin main
   ```
3. 到儲存庫 **Settings → Pages → Build and deployment**，選擇 `Deploy from a branch` → `main` → `/(root)` → **Save**，約 1 分鐘後即可上線！
