# Monster Hunter Now 全武器配裝攻略站

純靜態單檔 HTML + Tailwind CDN (`https://cdn.tailwindcss.com`)，內嵌官方武器／防具／魔物 Base64 實圖，支援本機直接開啟與 GitHub Pages (`main` 分支根目錄 `/`) 自動部署。

## 現有頁面
- `index.html`：全武器攻略總入口首頁
- `insect-glaive.html`：操蟲棍全階段＆六大屬性 19 套配裝（內嵌 240 張官方實圖）
- `bow.html`：弓箭全階段＆六大屬性 19 套配裝（2026/12 集中 Lv3 改版，內嵌 213 張官方實圖）
- `light-bowgun.html`：輕弩全階段＆六大屬性 18 套配裝（內嵌 152 張官方實圖）
- `part-breaks.html`：全 70 隻大型魔物部位破壞 RARE 等級掉落一覽表（內嵌官方圖示與 3D 立繪，支援關鍵字搜尋與屬性篩選）

## 本機預覽與部署
- 直接用瀏覽器開啟 `index.html`，或執行 `python -m http.server 8080`
- Windows 首次建站／後續更新請執行 `.\deploy.ps1`（詳見 `HANDOFF.md`）
