# MHNow 武器攻略站｜跨 Session 交接資訊

## 1. 給下一個本機 Session 直接複製貼上的提示詞

```text
我要在現有的 GitHub Pages 專案上新增／更新內容，以下是專案資訊：
- 本機路徑：C:\Users\lovew\.gemini\antigravity\scratch\mhnow-weapon-guide
- GitHub Repo：https://github.com/lovewei704/mhnow-weapon-guide（分支 main，根目錄 / 自動部署 GitHub Pages）
- 公開網址：https://lovewei704.github.io/mhnow-weapon-guide/
- 現有頁面：index.html（總入口首頁）、insect-glaive.html（操蟲棍）、bow.html（弓箭）
- 技術與風格規範：
  1. 純靜態單檔 HTML + https://cdn.tailwindcss.com
  2. 沿用現有頁面的 :root（深色預設）／html.light CSS 變數、頂部固定導覽列與 localStorage('mhn_guide_theme') 主題切換邏輯
  3. 裝備卡採「官方單件武器／防具實圖＋右下角魔物圓形頭像」雙標示，點擊開啟魔物詳情彈窗（官方 3D 立繪＋弱點＋出沒生態＋可破壞部位）
  4. 圖片一律內嵌為 Base64 WebP，現有官方圖資與資料庫快取位於：
     - data/mhn_assets_cache.json（61 隻魔物頭像與 3D 立繪 + 80 件防具實圖 + 38 把操蟲棍實圖）
     - data/official_armors_zh.json（官方 360 件防具 G6/G8 繁中技能與漂流孔數）
     - data/official_monsters.json（官方 70 隻魔物弱點、生態、可破壞部位與圖示 URL）
  5. 支援核心裝備進度勾選（localStorage 記憶）與「展開全部階段」切換
- 新增武器頁面後請同步更新 index.html 入口卡片與各頁面的頂部導覽列，並 git commit & push 到 origin main 自動部署（本機已登入 GitHub CLI / HTTPS）。
```

## 2. 本機預覽與部署指令（Windows PowerShell）

### 本機預覽（擇一）
- 直接雙擊 `index.html` 用瀏覽器開啟即可（全部圖片皆為 Base64 內嵌，免伺服器）。
- 或在本資料夾執行：
  ```powershell
  python -m http.server 8080
  # 瀏覽器開啟 http://localhost:8080/
  ```

### 一鍵建站／更新部署到 GitHub Pages
```powershell
.\deploy.ps1
```
