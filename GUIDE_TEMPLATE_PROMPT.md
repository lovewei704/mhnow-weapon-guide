# 多遊戲攻略站（Game Guides Hub）— 其他 Session 快速接軌指南

> 本倉庫已改版為**多遊戲攻略總站**，支援不同對話 Session 各自產出不同遊戲的攻略頁面並統一部署至同一個 GitHub Pages 站台。

- **本機倉庫路徑**：`C:\Users\lovew\.gemini\antigravity\scratch\mhnow-weapon-guide`
- **GitHub Repo**：`https://github.com/lovewei704/mhnow-weapon-guide`（分支 `main`，根目錄 `/` 自動部署 GitHub Pages）
- **公開首頁網址**：`https://lovewei704.github.io/mhnow-weapon-guide/`

---

## 一、目錄結構規範

```text
mhnow-weapon-guide/
├── index.html                  # 遊戲攻略總站首頁（自動讀取 games.json）
├── games.json                  # 遊戲清單設定檔（新增遊戲只需改這裡！）
├── deploy.ps1                  # 一鍵 git add/commit/push 部署腳本
├── GUIDE_TEMPLATE_PROMPT.md    # 本文件（其他 Session 接軌範本）
└── games/
    ├── mhnow/                  # Monster Hunter Now 專區（7 個頁面）
    │   ├── index.html
    │   ├── bow.html
    │   ├── insect-glaive.html
    │   ├── light-bowgun.html
    │   ├── hunting-horn.html
    │   ├── part-breaks.html
    │   └── winter-fest-2026.html
    └── <your-game-slug>/       # 新遊戲資料夾（全小寫英數與連字號，例如 genshin、palworld、poe2）
        ├── index.html          # 新遊戲首頁（必填）
        └── <subpage>.html      # 其他分頁（選填）
```

---

## 二、如何新增一個新遊戲（3 步驟）

1. **建立資料夾與頁面**：在 `games/<game-slug>/` 內建立 `index.html`（及需要的子分頁）。
   - 頂部導覽列請加上返回總站按鈕：`<a href="../../index.html">← 總站</a>`。
   - 站內子分頁之間使用相對路徑（例如 `./tier-list.html`）。
2. **註冊至 `games.json`**：在根目錄 `games.json` 的 `"games"` 陣列中新增一筆物件（總站 `index.html` 會自動 fetch 並渲染卡片，**不需修改根目錄 `index.html`**）：

```json
{
  "id": "your-game-slug",
  "title": "遊戲名稱",
  "subtitle": "版本或一句話副標",
  "category": "RPG / 動作 / 卡牌 / 生存",
  "status": "active",
  "updatedAt": "2026-12-27",
  "entry": "./games/your-game-slug/index.html",
  "accent": "sky",
  "icon": "",
  "description": "簡短介紹此遊戲專區收錄哪些攻略、配裝或查詢工具。",
  "tags": ["版本號", "配裝速查", "資料表"],
  "quickLinks": [
    { "label": "攻略首頁", "href": "./games/your-game-slug/index.html", "highlight": false },
    { "label": "熱門分頁", "href": "./games/your-game-slug/guide.html", "highlight": true }
  ]
}
```
> `accent` 支援 `"amber"`、`"sky"`、`"emerald"`、`"rose"`；`icon` 可放 Base64 WebP data URI 或留空 `""`（會顯示遊戲前兩字縮寫）。

3. **驗證並部署**：
   - 使用 `node --check` 確認所有 inline `<script>` 語法無誤。
   - 在倉庫根目錄執行：
     ```powershell
     .\deploy.ps1 -Message "Add <遊戲名稱> guide pages"
     ```

---

## 三、全站一致的視覺與品質規範

- **純靜態單檔 HTML**：使用 Tailwind CDN (`https://cdn.tailwindcss.com`)，無須建置步驟即可直接開箱瀏覽。
- **共享深／淺色主題**：沿用 `localStorage` Key `mhn_guide_theme` 與 `html.light` CSS 變數（勿用 Tailwind `dark:` 類名，改用 `:root` / `html.light` 變數）。
- **手機優先 RWD**：`overflow-x-hidden`、手機版兩列固定導覽列不重疊、表單／搜尋框不破版。
- **圖示規範**：不要使用自訂 emoji，請使用官方實圖（建議轉成輕量 Base64 WebP 內嵌）或簡潔文字／SVG。

---

## 四、直接複製給其他 Session 的萬用 Prompt

```text
請幫我把這次討論的《【填入遊戲名稱】》攻略內容，製作並部署到我的「多遊戲攻略總站」GitHub Pages 倉庫：

- 本機倉庫路徑：C:\Users\lovew\.gemini\antigravity\scratch\mhnow-weapon-guide
- 公開網址：https://lovewei704.github.io/mhnow-weapon-guide/
- 規範文件：請先讀取倉庫根目錄的 GUIDE_TEMPLATE_PROMPT.md 與 games.json。

請依規範完成以下動作：
1. 在 games/<game-slug>/ 下建立獨立的純靜態 HTML 頁面（index.html 與所需分頁），使用 Tailwind CDN、共享深／淺色主題（localStorage key: mhn_guide_theme + html.light）、手機優先 RWD，且頁首加上「← 總站」（../../index.html）返回連結。
2. 全站不使用自訂 emoji（改用官方圖片或簡潔文字／標籤），若有表格或清單請加上即時關鍵字搜尋與篩選功能。
3. 在根目錄 games.json 的 games 陣列中新增或更新本遊戲的卡片與 quickLinks（不要改動 games/mhnow/ 內既有的魔物獵人攻略）。
4. 用 node --check 驗證 JS 語法無誤後，執行 .\deploy.ps1 推送至 origin main，並確認 GitHub Pages 部署成功且公開網址回傳 200 OK。
```
