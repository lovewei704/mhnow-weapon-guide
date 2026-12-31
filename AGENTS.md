# Workspace Rules — Game Guides Hub (`mhnow-weapon-guide`)

本專案詳細必讀規範位於根目錄 `CLAUDE.md`（與本檔同步）。在此倉庫作業時請嚴格遵守以下核心原則：

1. **技術與遷移方向**：
   - 使用 **Vue 3 CDN + Tailwind CDN**（純靜態免建置，直接部署 GitHub Pages：`https://lovewei704.github.io/mhnow-weapon-guide/`）。
   - 共享深／淺色主題（`localStorage` key: `mhn_guide_theme` + `html.light`，禁用 Tailwind `dark:`）。
   - 總站 `index.html` 卡片必須**整張卡片皆可點擊導頁**（保留 `quickLinks` 獨立點擊）；子頁頁首必含 `← 總站`（`../../index.html`）。
   - 未經要求不得更動 `games/mhnow/` 既有內容。
2. **視覺與在地化**：
   - **全站不使用自訂 emoji**；使用官方圖片並優先本地託管於 `games/<slug>/assets/`（總站卡片 Logo 必用遊戲官方 Icon/Favicon，不可用隨便截圖或單一角色圖）。
   - 一律使用 **台港澳服繁體中文用語**（崇高石 E、神聖石 D、昇華、精魂、平替等）。
3. **攻略內容與 UX 黃金標準（資料驅動）**：
   - 必備 6 大模組：**流派體檢卡**（造價分級、四維評分條、優缺點、數值門檻、武器組 I/II 分工）、**刷圖／打王雙連招切換**、**跨分頁記憶的全域階段篩選器**、**互動技能連線圖＋未切割寶石操作指南**、**視覺化配裝卡**（必買 vs 追夢標籤、平替方案、一鍵複製 NPC 商店篩選正則）、**轉型門檻檢查＋卡關除錯 FAQ**。
4. **PoE 2 天賦樹標準**：
   - 直接內嵌於頁面內（Vue `<passive-tree-viewer>` + Canvas），使用官方 `base-tree.json`、`zh-tw-dict.json`（5,458 繁中譯名）與 `assets/sprites/` 官方 WebP 圖素／雕花框；節點比例遵守 GGG `scale=0.5` 防重疊，新流派必須匯入原始精準 PoB 節點 ID。
5. **驗證底線**：
   - 推送前必跑 `node --check` 驗語法；推送後**必須用瀏覽器（建議另開獨立 QA subagent）實機檢查公開網址**，確認 0 破圖、0 重疊、0 Console 錯誤與 RWD 正常。
