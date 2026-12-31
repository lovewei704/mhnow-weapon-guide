# Game Guides Hub (`mhnow-weapon-guide`) — 專案必讀規範

> 本倉庫為「多遊戲攻略總站」，託管於 GitHub Pages：`https://lovewei704.github.io/mhnow-weapon-guide/`（分支 `main`，根目錄 `/`）。

---

## 1. 核心架構與技術規範

- **前端技術**：全面漸進遷移至 **Vue 3 CDN**（`https://unpkg.com/vue@3/dist/vue.global.prod.js`）＋ **Tailwind CDN**，**免建置步驟**、純靜態單檔 HTML，直接透過 `.\deploy.ps1` 或 `git push` 部署。
  - 已完成 Vue 3 遷移：根目錄 `index.html`（總站）、`games/poe2/index.html`。
  - 既有未遷移專區（`games/mhnow/`、`games/gbf-relink/`）：**未經指示不得更動既有內容**，未來可逐一升級。
- **共享深／淺色主題**：沿用 `localStorage` Key `mhn_guide_theme` ＋ `html.light` CSS 變數（勿用 Tailwind `dark:` 類名）。
- **總站整合規則**：
  - 所有遊戲註冊於根目錄 `games.json` 的 `games` 陣列。
  - 總站卡片必須**整張卡片皆可點擊導向 `entry`**（保留內部 `quickLinks` 各自獨立點擊）。
  - 每個遊戲子頁頁首必須附上 **`← 總站`（`../../index.html`）** 返回按鈕。
- **視覺與圖示品質**：
  - **嚴禁使用自訂 emoji**，一律改用官方圖片（優先下載至 `games/<slug>/assets/` 本地託管，避免外部防盜連破圖）或簡潔文字／標籤。
  - 總站卡片 `icon` 必須使用**遊戲官方 Logo / Favicon**（如 PoE 2 使用 `games/poe2/assets/poe2-favicon.ico`），不要隨便放單一角色圖。
  - 外部圖片若保留 CDN 連結，必加 `referrerpolicy="no-referrer"` 與 `onerror` 備援。
- **用語標準**：預設一律使用 **台港澳服繁體中文用語**（例：《流亡黯道 2》、昇華、精魂、通貨、崇高石 E、神聖石 D、拓荒、平替）。

---

## 2. 遊戲攻略頁黃金結構（統整 10 萬+ YouTube 頻道、Mobalytics/Maxroll 與巴哈姆特實戰標準）

建立或擴充任何 RPG / ARPG 流派攻略（特別是 `games/poe2/`）時，**必須資料驅動**（寫在資料檔如 `builds-data.js`，不寫死在 HTML）並涵蓋以下模組：

1. **流派體檢卡（Hero Scorecard）**：
   - **造價分級**（以台服通貨單位標示，如 `開荒 0E → 啟動 15E → 進階 5D → 畢業 50D+`）。
   - **四維視覺評分條**（清圖速度／打王爆發／生存硬度／新手友善）。
   - **誠實優缺點（Pros / Cons）**（明確寫出適合誰與避坑點）。
   - **核心數值門檻（Breakpoints）**（三抗 75%、精魂門檻、轉型護盾／防禦線、能力值解法）。
   - **武器組 I / II 分工**（明確寫出兩套武器的用途差異）。
2. **刷圖 vs 打王雙連招切換**：
   - 以官方技能圖示串接步驟，支援切換「刷圖清怪」與「打王爆發」。
3. **全域階段篩選器（跨分頁持久化）**：
   - 階段切換（如 `全部 / 前期 Lv1~35 / 中期 / 過渡 / 終局`）必須置於分頁列上方並存入 `localStorage`，切換分頁與重整都自動保留，同步篩選技能、路線並高亮裝備卡對應階段。
4. **互動技能連線圖 ＋ 新手操作避坑**：
   - 橫向官方寶石連線節點圖（點擊任一主技或輔助寶石，即時顯示白話功用與連線目的）。
   - 必附 **「未切割技能／輔助／精魂寶石 3 步驟操作說明」** 與 **「高階輔助石 Tier 差異提示（找不到記得切『全部有效』）」**。
5. **精簡視覺化配裝卡（拒絕純文字牆）**：
   - 卡片呈現：官方實圖 ＋ 最多 4 個精簡詞綴標籤 ＋ 三格階段對照（`前期 → 中期／過渡 → 終局`）。
   - 傳奇裝備必須標示 **`核心必買`** vs **`終局追夢選配`**，並提供綠色 **`平替方案`**。
   - 頂部附 **一鍵複製 NPC 商店篩選關鍵字（Vendor Regex）**。
6. **明確的「轉型門檻檢查」與「卡關除錯 / FAQ」**：
   - 路線頂部必寫 **「滿足哪 3 個條件才能轉型」**（避免新手太早轉 CI 或換裝把角色玩壞）。
   - 獨立 **「卡關除錯 / FAQ」** 折疊分頁（解決缺魔、缺精魂、暴斃、買不起追夢裝、試煉避坑）。

---

## 3. PoE 2 內嵌向量互動天賦樹規範（`games/poe2/`）

- **必須直接內嵌於「昇華・天賦樹・支線」分頁內**（Vue 元件 `<passive-tree-viewer>` + HTML5 Canvas），不要另開獨立頁或塞模糊 PNG 截圖。
- **資料來源與檔案位置**：
  - 底圖節點與連線：`games/poe2/assets/base-tree.json`（來自官方 `grindinggear/poe2-skilltree-export` 1.0）。
  - 繁中譯名覆蓋字典：`games/poe2/assets/zh-tw-dict.json`（5,458 個官方繁中節點譯名，覆蓋率 97%）。
  - 官方 WebP 圖素與雕花框：`games/poe2/assets/sprites/`（`skills.webp`、`skills-disabled.webp`、`frame.webp`、`group-background.webp`、`background-*.webp`）。
  - 各流派真實節點清單：`games/poe2/assets/build-trees.json`（新增流派必須**從原始來源 / PoB Export 還原 100% 真實起點與節點 ID**，禁止猜測起點或亂連）。
- **繪製防呆規則**：
  - 節點半徑必須嚴格遵守 GGG `scale=0.5` 真實比例（小點 `34/50`、大點 `49/74`、關鍵天賦 `68/105`），避免節點互疊。
  - 標籤僅顯示於「已點大點／關鍵天賦／搜尋命中」，並套用 **2D 碰撞防重疊** 與避開右上角圖例。

---

## 4. 開發、部署與強制驗收流程

1. 修改後必先執行 `node --check` 驗證所有 `.js` 與 HTML 內嵌 `<script>` 語法無誤，並驗證所有 `.json` 可正常解析。
2. 執行 `git add` / `git commit` / `git push -u origin main`（或 `.\deploy.ps1`）。
3. **強制瀏覽器實機預覽驗證（不可跳過）**：部署後必須開瀏覽器（或獨立 QA subagent）實測線上公開網址，確認：
   - 所有圖片／圖素 HTTP 200 且**無破圖、無重疊**。
   - **0 Console 錯誤**、桌機與手機 RWD **無水平溢出／裁切**。
   - 所有互動元件（分頁、全域階段持久化、複製按鈕、天賦樹縮放與 Tooltip）皆正常生效。
