/*
 * Path of Exile 2 (流亡黯道 2) — 多流派攻略資料庫（含官方圖示與互動連線說明）
 * ----------------------------------------------------------------------
 * 擴充方式：在 window.POE2_BUILDS 新增一筆物件即可。
 * 圖片與說明會自動從 window.POE2_ICONS / window.POE2_GEM_INFO 對應（也可個別指定 icon）。
 */
window.POE2_META = {
  version: "1.0 Conquerors of Wraeclast",
  updatedAt: "2027-01-01",
  terminology: "台港澳服繁體中文"
};

window.POE2_ICONS = {
  // Ascendancy Portraits (stored locally to avoid external hotlink blocking)
  "時空幻術師": "./assets/chronomancer.webp",
  "潛伏者": "./assets/infiltrator.webp",

  // Skills & Triggers (Chronomancer)
  "元素異常狀態時施放": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQ2FzdG9uRnJlZXplU2hvY2tJZ25pdGVNZXRhU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/00e4f6ef2c/CastonFreezeShockIgniteMetaSkillGem.png",
  "彗星": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQ29tZXRTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/212d23c28b/CometSkillGem.png",
  "冰牆": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRnJvc3RXYWxsU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b63bdf07e5/FrostWallSkillGem.png",
  "寒霜爆": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRnJvc3RCb21iU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/454c4ecc07/FrostBombSkillGem.png",
  "冰霜新星": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSWNlTm92YVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c22987ca6d/IceNovaSkillGem.png",
  "爆炸轉化": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRXhwZWRpdGlvbkV4cGxvc2l2ZVRyYW5zbXV0YXRpb25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/fb821851df/ExpeditionExplosiveTransmutationGem.png",
  "迸裂": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQ29sZFNuYXBTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3e5c8edb59/ColdSnapSkillGem.png",
  "瀆神": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvV2l0Y2hCbGFzcGhlbXlTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/47fe56538a/WitchBlasphemySkillGem.png",
  "時空鎖鏈": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvVGVtcG9yYWxDaGFpbnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4ff51fb7c6/TemporalChainsSkillGem.png",
  "虹吸元素": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2lwaG9uRWxlbWVudHNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/1c7b480be8/SiphonElementsSkillGem.png",
  "魔力痕跡": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRW5lcmd5UmVtbmFudHNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/7e60342154/EnergyRemnantsSkillGem.png",
  "卡爾葛之痕": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRXhwZWRpdGlvblJlbW5hbnRzb2ZLYWxndXVyR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/0fd5528bd7/ExpeditionRemnantsofKalguurGem.png",
  "冰凍裂片": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",
  "閃電淨化": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",

  // Skills & Triggers (Infiltrator)
  "匕首刺擊": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",
  "蝠翼薄霧": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",
  "替死鬼": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",
  "夜刃": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93QmxhZGVvZk5pZ2h0U2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/eb1d9668fb/ShadowBladeofNightSkillGem.png",
  "冰霜之捷": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSGVyYWxkb2ZJY2VTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4da6fadc12/HeraldofIceSkillGem.png",
  "潛影突襲": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93QXNzYXVsdFNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/7f97be67e4/ShadowAssaultSkillGem.png",
  "潛影撤離": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93QXNzYXVsdFNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/7f97be67e4/ShadowAssaultSkillGem.png",
  "暗影斗篷": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93U21va2VCb21iU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/f906a0b444/ShadowSmokeBombSkillGem.png",
  "日蝕": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93RWNsaXBzZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/e732cefa57/ShadowEclipseSkillGem.png",
  "鬼魂之舞": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvR2hvc3REYW5jZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/5ac9e78c5e/GhostDanceSkillGem.png",
  "風魔舞者": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvV2luZERhbmNlclNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/9205945635/WindDancerSkillGem.png",
  // PaintMasterPoE 1.0 CoA Comet Chronomancer skills
  "寒冰彈": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSWNlTm92YVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/c22987ca6d/IceNovaSkillGem.png",
  "元素要害": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvV2l0Y2hCbGFzcGhlbXlTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/47fe56538a/WitchBlasphemySkillGem.png",
  "力量印記": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRXhwZWRpdGlvblJlbW5hbnRzb2ZLYWxndXVyR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/0fd5528bd7/ExpeditionRemnantsofKalguurGem.png",
  "時空裂隙": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvVGVtcG9yYWxDaGFpbnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4ff51fb7c6/TemporalChainsSkillGem.png",
  "壓倒性存在": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2lwaG9uRWxlbWVudHNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/1c7b480be8/SiphonElementsSkillGem.png",
  "冰霜飛鏢": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQ29sZFNuYXBTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3e5c8edb59/ColdSnapSkillGem.png",
  "烈焰之牆": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRnJvc3RXYWxsU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b63bdf07e5/FrostWallSkillGem.png",
  "活體炸彈": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRnJvc3RCb21iU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/454c4ecc07/FrostBombSkillGem.png",
  "冰霜烈焰": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRnJvc3RCb21iU2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/454c4ecc07/FrostBombSkillGem.png",
  "冰之心": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSGVyYWxkb2ZJY2VTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4da6fadc12/HeraldofIceSkillGem.png",
  "能量保留": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRlZEltcGV0dXNTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/cebc02ce93/AddedImpetusSupportGem.png",
  "崛起風暴": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbnNwaXJhdGlvblN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/744943c6f1/InspirationSupportGem.png",
  "大氣魔力": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BcmNhbmVTdXJnZVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/f380844d3d/ArcaneSurgeSupportGem.png",
  "裂碎刺刃": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93SmFnZ2VkRWRnZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/eb8b95543d/ShadowJaggedEdgeSkillGem.png",
  "迴旋之刃": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93QmxhZGVvZk5pZ2h0U2tpbGxHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/eb1d9668fb/ShadowBladeofNightSkillGem.png",
  "毒蛇打擊": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93QXNzYXVsdFNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/7f97be67e4/ShadowAssaultSkillGem.png",
  "刀鋒亂舞": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93SmFnZ2VkRWRnZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/eb8b95543d/ShadowJaggedEdgeSkillGem.png",
  "虛空匕首": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvQmxhbmtHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/250ec3ed08/BlankGem.png",
  "鮮血之捷": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSGVyYWxkb2ZJY2VTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4da6fadc12/HeraldofIceSkillGem.png",
  "瘟疫之捷": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvSGVyYWxkb2ZJY2VTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4da6fadc12/HeraldofIceSkillGem.png",
    "寒冰彈": { role: "CoA 觸發器＋清圖主力", desc: "搭左手「蛇穴（Snakepit）」戒指讓飛彈分岔引爆，並靠藍焰護腕的冰轉點燃快速充能元素異常狀態時施放。" },
  "元素要害": { role: "武器組 II 破抗詛咒", desc: "綁定武器組 II 鳴響長杖施放，吃滿副武器組詛咒效果與範圍天賦，大幅拉高打王輸出。" },
  "力量印記": { role: "武器組 II 爆發法陣", desc: "由武器組 II 鳴響長杖（Chiming Staff）賦予，打王前先鋪法陣疊滿增傷層數。" },
  "時空裂隙": { role: "4 秒回滿魔力核心", desc: "昇華「沙中足跡」賦予，連冷卻恢復 II 後冷卻壓到 4 秒內，打王魔力見底直接倒轉回滿魔！" },
  "壓倒性存在": { role: "降低敵人異常門檻", desc: "保留 30 精魂大幅降低周圍敵人的冰凍／點燃門檻，讓 CoA 彗星觸發頻率飆升。" },
  "冰霜飛鏢": { role: "拓荒單體爆發", desc: "劇情期配烈焰之牆打出高單體傷害，進異圖轉 CoA 後可替換掉。" },
  "活體炸彈": { role: "CoA 副觸發增傷", desc: "插在元素異常狀態時施放中與彗星連動，補足觸發與爆發傷害。" },
  "冷酷交易": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvV2l0Y2hCbGFzcGhlbXlTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/47fe56538a/WitchBlasphemySkillGem.png",
  "排斥": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvVGVtcG9yYWxDaGFpbnNTa2lsbEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/4ff51fb7c6/TemporalChainsSkillGem.png",

  // Support Gems
  "無盡能量 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRlZEltcGV0dXNTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/cebc02ce93/AddedImpetusSupportGem.png",
  "秘能爆發": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9TcGVsbENhc2NhZGVTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/b39c0f140f/SpellCascadeSupportGem.png",
  "維里西姆強化": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvRXhwZWRpdGlvblZlcmlzaXVtSW5mdXNpb25HZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/a2d8f27423/ExpeditionVerisiumInfusionGem.png",
  "效率 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbnNwaXJhdGlvblN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/744943c6f1/InspirationSupportGem.png",
  "細思施法": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRlZENvbnNpZGVyZWRDYXN0aW5nU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/90352fb0e0/AddedConsideredCastingSupportGem.png",
  "法術迴響": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9TcGVsbEVjaG9TdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/78a72826b3/SpellEchoSupportGem.png",
  "審慎": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9DZXNzYXRpb25TdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a70bb9bb3b/CessationSupportGem.png",
  "冷卻時間恢復 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9Db29sZG93blJlZHVjdGlvblN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/aeed090552/CooldownReductionSupportGem.png",
  "過剩 I": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbmNyZWFzZUxpbWl0U3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/504067e164/IncreaseLimitSupportGem.png",
  "短引線 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9FeHBlZGl0ZVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/e884b653c5/ExpediteSupportGem.png",
  "冰凍": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9IeXBvdGhlcm1pYVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/7cbdd8a882/HypothermiaSupportGem.png",
  "秘能波動": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BcmNhbmVTdXJnZVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/f380844d3d/ArcaneSurgeSupportGem.png",
  "霜咬 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JY2VCaXRlU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/9723b702bd/IceBiteSupportGem.png",
  "增幅光環 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbmNyZWFzZWRBcmVhT2ZFZmZlY3RTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a6082d5155/IncreasedAreaOfEffectSupportGem.png",
  "冰冷專精": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9Db2xkTWFzdGVyeVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/5b94287aed/ColdMasterySupportGem.png",
  "莫里根的洞察": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL01vcnJpZ2Fuc1JlZnVnZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/c024e1609e/MorrigansRefuge.png",
  "仲裁者的燃灼": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0xpbmVhZ2VBcmJpdGVyIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4779bae9fd/LineageArbiter.png",
  "和諧痕跡 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9SdXNoZWRSZW1uYW50c1N1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/bf571a0d70/RushedRemnantsSupportGem.png",
  "豐沛痕跡 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRpdGlvbmFsUmVtbmFudFN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/53b14b07d5/AdditionalRemnantSupportGem.png",
  "儀式詛咒": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9SaXR1YWxpc3RpY0N1cnNlU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/5440925891/RitualisticCurseSupportGem.png",
  "緩速強度": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9FbmN1bWJlcmFuY2VTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/0329448182/EncumberanceSupportGem.png",
  "痕跡強度": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbnRlcmx1ZGVTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a06605b719/InterludeSupportGem.png",
  "疾速攻擊 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9GYXN0ZXJBdHRhY2tTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/1824662136/FasterAttackSupportGem.png",
  "近身戰 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9DbG9zZUNvbWJhdFN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/8a1b540798/CloseCombatSupportGem.png",
  "深度冰凍": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9EZWVwRnJlZXplU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/898dbc6670/DeepFreezeSupportGem.png",
  "裂痕領主的裂隙": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0JyZWFjaGxvcmRzUmVtb3JzZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/251b7e3a38/BreachlordsRemorse.png",
  "燃焰暴擊": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9CbGF6aW5nQ3JpdHNTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/402e939ac2/BlazingCritsSupportGem.png",
  "延長持續時間 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9Nb3JlRHVyYXRpb25TdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/355241f0d2/MoreDurationSupportGem.png",
  "弱點感知": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BbWJ1c2hTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a9776c401f/AmbushSupportGem.png",
  "沃拉娜的圍攻": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL1ZvcmFuYXNTaWVnZSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2c9a1944fc/VoranasSiege.png",
  "烏爾尼多的擁抱": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0xpbmVhZ2VVdWxOZXRvbCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/e861dfbe35/LineageUulNetol.png",
  "先祖怒嚎 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BbmNlc3RyYWxDYWxsU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/606b287fa7/AncestralCallSupportGem.png",
  "元素武裝 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9XZWFwb25FbGVtZW50YWxEYW1hZ2VTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/bc4396d18c/WeaponElementalDamageSupportGem.png",
  "元素專注": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9FbGVtZW50YWxGb2N1c1N1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/0719960753/ElementalFocusSupportGem.png",
  "混沌同調": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRlZENoYW9zRGFtYWdlU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/5d92efd19b/AddedChaosDamageSupportGem.png",
  "托沃的寧靜": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0xpbmVhZ2VUdWwiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/c1383467e3/LineageTul.png",
  "瑞佛的狂暴": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL1JpZ3dhbGQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/3336601782/Rigwald.png",
  "隱藏": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9HYWluRGFya25lc3NTdGVhbHRoU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/1eb698eecd/GainDarknessStealthSupportGem.png",
  "頑強幽影 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9SZXNpbGllbnRTaGFkZXNTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/725fe60a5a/ResilientShadesSupportGem.png",
  "烏特雷的儀式": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL1V0aHJlZHNDaGFsaWNlIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/54bbd90595/UthredsChalice.png",
  "噬亡者": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9EZWF0aGVhdGVyU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/bf14aae5bf/DeatheaterSupportGem.png",
  "榮耀屠戮": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9HbG9yeW9uS2lsbFN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/ac5e6109f4/GloryonKillSupportGem.png",
  "疾速施法 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9GYXN0ZXJDYXN0U3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3242e80646/FasterCastSupportGem.png",
  "機動性": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9Nb2JpbGl0eVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b5771e1aa2/MobilitySupportGem.png",
  "達拉的渴望": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0RpYWxsYSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/0bd65d845a/Dialla.png",
  "食人 II": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9DYW5uaWJhbGlzbVN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/927e914014/CannibalismSupportGem.png",
  "奇襲": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9CbGluZFN1cHBvcnRHZW0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/a0e77e4bc2/BlindSupportGem.png",
  "癱瘓": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9NYWltU3VwcG9ydEdlbSIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/b970a35b11/MaimSupportGem.png",
  "穿刺": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9JbXBhbGVTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/85abf5d762/ImpaleSupportGem.png",
  "氣勢": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9BZGRlZEltcGV0dXNTdXBwb3J0R2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/cebc02ce93/AddedImpetusSupportGem.png",
  "烏特雷的徵兆": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvTmV3U3VwcG9ydC9MaW5lYWdlL0xpbmVhZ2VVaHRyZWRTdGFuZGFyZCIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/daf2b22c67/LineageUhtredStandard.png"
};

// 常見技能與輔助寶石白話說明（點連線圖節點時顯示）
window.POE2_GEM_INFO = {
  "冰霜新星": { role: "主力清圖＋冰凍", desc: "以自身為中心爆發冰霜圓環，兼具清怪、冰凍控場與觸發異常能量。" },
  "寒霜爆": { role: "破抗＋延遲爆發", desc: "遇到菁英或王先丟一顆，降低敵人冰冷抗性並製造高額冰傷。" },
  "冰牆": { role: "卡怪＋擋招＋引爆", desc: "生成冰柱阻擋敵人與投射物，打破時還會造成額外範圍傷害。" },
  "冰凍裂片": { role: "免費遠程補刀", desc: "冰系長杖自帶，不占技能石格子，前期風箏非常順手。" },
  "迸裂": { role: "範圍收尾＋產痕跡", desc: "針對已受冰冷影響的目標引爆並產生大量痕跡供回收。" },
  "魔力痕跡": { role: "回魔續航核心", desc: "收集場上的痕跡回復魔力，大幅減少施放技能時的缺魔壓力。" },
  "虹吸元素": { role: "強化元素循環", desc: "配合冰冷專精與痕跡輔助，拉高元素輸出與持續資源。" },
  "卡爾葛之痕": { role: "符文與痕跡增益", desc: "配合痕跡強度放大各種常駐效益。" },
  "爆炸轉化": { role: "精魂觸發補傷", desc: "自動觸發額外範圍爆炸，加快高階地圖清圖速度。" },
  "瀆神": { role: "詛咒光環化", desc: "把「時空鎖鏈」變成常駐光環，搭配昇華巔峰時刻實現雙減速。" },
  "時空鎖鏈": { role: "全場減速控場", desc: "大幅減緩範圍內敵人的動作速度，生存體感極強。" },
  "元素異常狀態時施放": { role: "終局核心觸發器", desc: "保留 100 精魂，靠冰凍／異常狀態累積能量自動砸下彗星！" },
  "彗星": { role: "自動轟炸大招", desc: "插在異常狀態觸發器裡，單體與群怪都能砸出毀滅性冰冷爆發。" },
  "秘能波動": { role: "施法速度＋回魔", desc: "前期超好用輔助，讓技能手感跟續航同時變順。" },
  "霜咬 II": { role: "冰傷增益", desc: "放大冰冷擊中傷害，並強化冰凍穩定度。" },
  "細思施法": { role: "高增傷輔助", desc: "略降施法速度換取更高的法術傷害倍率。" },
  "增幅光環 II": { role: "範圍擴大", desc: "直接把冰霜新星、光環、爆炸的覆蓋範圍拉大。" },
  "冰冷專精": { role: "技能等級＋1", desc: "直接增加冰冷技能等級，後期倍率極香。" },
  "法術迴響": { role: "重複施放", desc: "讓寒霜爆、冰牆額外再放一次，控場與疊異常翻倍。" },
  "過剩 I": { role: "上限＋1", desc: "可以同時多丟一顆寒霜爆，王戰減抗與爆發更快。" },
  "短引線 II": { role: "引爆加快", desc: "縮短寒霜爆延遲時間，清圖不再等爆炸。" },
  "冷卻時間恢復 II": { role: "冷卻縮短", desc: "加快冰牆、寒霜爆與技能循環節奏。" },
  "秘能爆發": { role: "連鎖多段", desc: "讓法術額外波及周圍區域，適合冰牆與彗星。" },
  "效率 II": { role: "降魔耗", desc: "減少觸發彗星時的魔力壓力，防止瞬間空魔。" },
  "無盡能量 II": { role: "加速觸發", desc: "提高觸發器能量累積效率，彗星砸得更密。" },
  "豐沛痕跡 II": { role: "多掉痕跡", desc: "提高痕跡生成數量，讓魔力與增益不斷檔。" },
  "和諧痕跡 II": { role: "加速回收", desc: "讓痕跡效果更滑順，減少空窗期。" },
  "痕跡強度": { role: "強化效益", desc: "直接拉高每道痕跡帶來的回復與增益。" },
  "暗影斗篷": { role: "核心潛行＋偷襲", desc: "進入潛行狀態觸發偷襲必暴／爆發，擊殺小怪可重置冷卻。" },
  "匕首刺擊": { role: "主攻普攻", desc: "雙持匕首自帶攻擊，免占寶石格，搭配偷襲與冰凍穿刺輸出。" },
  "夜刃": { role: "觸發補傷", desc: "Tier III 切出來，搭配潛行連招補充範圍傷害。" },
  "潛影撤離": { role: "提取穿刺爆發", desc: "Tier VII 核心技能，收割目標身上的穿刺造成巨量爆發。" },
  "日蝕": { role: "進階爆發增益", desc: "Tier XIII 增益技能，提供高額戰鬥爆發並加快刷圖節奏。" },
  "蝠翼薄霧": { role: "打王切換技", desc: "武器組 II「貝爾蒙德之災」賦予，持續範圍物理傷害並配合穿刺提取回血與禁療。" },
  "裂碎刺刃": { role: "常駐輸出增益", desc: "保留精魂提供額外物理／刺刃強化，搭配延長持續時間維持覆蓋。" },
  "替死鬼": { role: "昇華分傷防禦", desc: "由「完美犯罪」昇華賦予，受到擊中傷害的 20% 會先由最近的幽影承受。" },
  "冰霜之捷": { role: "冰凍連爆清圖", desc: "擊殺冰凍敵人引發冰爆，雙匕首清圖核心光環。" },
  "風魔舞者": { role: "閃避防禦反擊", desc: "被打時自動觸發反擊並搭配奇襲／穿刺上負面效果。" },
  "鬼魂之舞": { role: "閃避回 ES 神技", desc: "高閃避流派被擊中時可把閃避值轉成能量護盾瞬間補回。" },
  "疾速攻擊 II": { role: "攻速提升", desc: "最直覺改善近戰匕首手感的基礎輔助。" },
  "近身戰 II": { role: "貼臉高增傷", desc: "對近距離敵人提供穩定且高倍率的物理／攻擊增傷。" },
  "深度冰凍": { role: "穩定冰凍", desc: "讓寒冬嚙蝕的冰凍更牢固，持續觸發穿刺與冰捷。" },
  "隱藏": { role: "潛行強化", desc: "延長或加強暗影斗篷的潛行收益。" },
  "頑強幽影 II": { role: "強化替死鬼", desc: "提升幽影生存力，讓替死鬼分傷更穩定。" },
  "奇襲": { role: "擊中致盲", desc: "配合潛伏者昇華「偷取視覺」降低敵人暴擊率並增傷。" },
  "穿刺": { role: "疊加穿刺", desc: "額外累積穿刺層數，放大潛影撤離的收割傷害。" },
  "迴旋之刃": { role: "投射物清圖＋疊穿刺", desc: "從潛行施放時會依黑暗層數射出額外飛刀，搭分岔／彈射快速清圖並疊滿 20～30 層靈體穿刺。" },
  "毒蛇打擊": { role: "一刀提取穿刺＋毒爆秒王", desc: "切武器組 II 雙五指短劍施放，一口氣提取目標身上所有穿刺並觸發高額中毒與神經毒素秒殺頭目。" },
  "鮮血之捷": { role: "流血連鎖爆破", desc: "搭配午夜短匕偷襲流血與偷血／偷魔輔助，達成刷圖連鎖爆破兼顧續航。" },
  "刀鋒亂舞": { role: "近身收尾／輔助提取", desc: "選配技能，補刀殘血菁英或協助提取穿刺（技能槽吃緊時可略過）。" },
  "虛空匕首": { role: "遠程安全疊穿刺", desc: "打王不敢貼臉時可先從遠距離甩 1～2 發疊滿穿刺，再切毒蛇打擊一刀收割。" },
  "冷酷交易": { role: "高階增傷精魂", desc: "保留 60 精魂大幅拉高輸出與清圖效率，後期精魂充裕時開啟。" }
};

window.POE2_BUILDS = [
  {
    id: "chronomancer-coa-comet",
    name: "時空幻術師｜異常觸發彗星（CoA Comet）",
    shortName: "時空 CoA 彗星",
    portrait: window.POE2_ICONS["時空幻術師"],
    treeImage: "./assets/tree-chronomancer.png",
    treeUrl: "https://mobalytics.gg/poe-2/builds/cold-cast-on-crit-archmage-paintmaster",
    baseClass: "女術士 (Sorceress)",
    ascendancy: "時空幻術師 (Chronomancer)",
    weaponMode: "雙手咆哮長杖（組 II 鳴響長杖）",
    damageType: "冰冷法術／異常觸發彗星",
    difficulty: "拓荒友善（3D 內啟動・1.0 驗證）",
    accent: "sky",
    league: "1.0 Conquerors of Wraeclast",
    reference: {
      character: "CoA Comet Chronomancer (PaintMasterPoE)",
      account: "Mobalytics 1.0 驗證攻略",
      level: 100,
      url: "https://mobalytics.gg/poe-2/builds/cold-cast-on-crit-archmage-paintmaster"
    },
    tags: ["1.0 驗證", "異常觸發彗星", "藍焰護腕", "蛇穴左手戒", "時空裂隙回魔", "3D啟動"],
    summary: "1.0 熱門時空幻術師法術流！核心利用「藍焰護腕」讓冰冷擊中同時累積點燃＋冰凍能量，以「寒冰彈（左手蛇穴分岔）＋冰牆」瘋狂觸發「元素異常狀態時施放 → 彗星」，並靠昇華「時空裂隙＋大氣魔力」實現打王無限魔力。",
    warning: "蛇穴戒指（Snakepit）一定要戴在「左手戒指欄」才會觸發投射物分岔！另外 1.0 賽季「受創回復（Recoup）」版已轉移至巫妖，本套走「血＋高 ES（7k～8.2k）＋迷蹤形態 30% 延遲減傷」，非 1 血 CI。",
    beginnerGemTip: {
      title: "拓荒期（Lv 1～65）還沒有 CoA 彗星怎麼練？",
      points: [
        "劇情期不要硬開元素異常狀態時施放！清圖用「冰霜新星＋迸裂（拿冰冷灌注放大範圍）」搭寒霜爆；打王用「冰霜飛鏢＋烈焰之牆」或手動「彗星＋迸裂」。",
        "剛進異圖（60 精魂）先開「虹吸元素（30）＋壓倒性存在（30）」，等湊到 160 精魂與藍焰護腕＋左手蛇穴，再正式切換「元素異常狀態時施放（100）＋彗星」完全體。",
        "小技巧：把多顆 Lv 1 彗星衝 20% 品質後直接用瓦爾寶珠賭「+1 等級」，賭到再拿高階未切割技能石升級！"
      ]
    },
    comboSteps: [
      { skill: "寒冰彈", label: "左手蛇穴分岔" },
      { skill: "冰牆", label: "疊爆異常能量" },
      { skill: "元素異常狀態時施放", label: "自動砸彗星" },
      { skill: "迸裂", label: "每8秒按維持風暴" }
    ],
    bossComboSteps: [
      { skill: "力量印記", label: "切組 II 鋪增傷陣" },
      { skill: "元素要害", label: "組 II 雙詛咒破抗" },
      { skill: "寒霜爆", label: "上冰冷曝曬" },
      { skill: "寒冰彈", label: "搭冰牆狂砸彗星＋時空裂隙回魔" }
    ],
    scorecard: {
      budget: "開荒 1～5E（Lv66 秒三試煉）→ CoA 啟動 3D 內 → 畢業 10D → 高配追夢 50D+",
      ratings: [
        { label: "清圖速度", score: 5 },
        { label: "打王爆發", score: 5 },
        { label: "生存硬度", score: 4 },
        { label: "新手友善", score: 5 }
      ],
      pros: [
        "3D 內低造價就能啟動 1.0 異常觸發彗星，Lv 66 穿 1～5E 裝即可 10 秒過第 3 次絲克瑪試煉",
        "時空裂隙（<4 秒冷卻）＋虹吸元素「大氣魔力」達成打王永動回魔，完全不怕空魔卡彈",
        "血＋7k～8.2k ES＋昇華「迷蹤形態（先減傷 30%、4 秒後再結算）」容錯率極高，還有雙自製長杖教學"
      ],
      cons: [
        "啟動完全體需湊齊 160 精魂（胸甲＋項鍊補精魂）與兩件核心傳奇「藍焰護腕＋蛇穴戒指」",
        "蛇穴戒指必須戴左手欄，且需要每 8 秒補按一次「迸裂」維持崛起風暴增傷 Buff",
        "非 1 血 CI 配置，裝備與天賦需兼顧生命、ES 與混沌抗性（手插雙混沌抗靈魂核心）"
      ],
      breakpoints: [
        { label: "精魂門檻", target: "160 精魂", note: "異常觸發 100＋虹吸元素 30＋壓倒性存在 30" },
        { label: "核心傳奇", target: "藍焰護腕＋左手蛇穴", note: "藍焰冰轉點燃充能、蛇穴戴左手分岔寒冰彈" },
        { label: "魔力永動", target: "擊殺回2%魔＋時空裂隙", note: "清圖靠珠寶擊殺回魔、打王靠時空裂隙＋大氣魔力" },
        { label: "四系抗性", target: "火冰電混 75%", note: "藍焰護腕雙插塔卡提靈魂核心補 26% 混抗" }
      ],
      weaponSwap: {
        set1: "「咆哮長杖（Roaring Staff，自帶釋放）」＋3～5 冰冷法術等級、更多法傷、額外元素傷、施速與法暴（也可改法杖＋法器）",
        set2: "「鳴響長杖（Chiming Staff，自帶力量印記）」＋3 全部法術等級、詛咒幅度，專配組 II 詛咒天賦放元素要害與力量印記"
      },
      vendorRegex: [
        { label: "前期商店找「+法術等級／施速長杖」", regex: "冰冷法術|法術技能|施放速度|法術傷害|法術暴擊" },
        { label: "前期商店找「高 ES／跑速／抗性防具」", regex: "移動速度|能量護盾|最大生命|抗性|精魂" }
      ],
      swapTrigger: {
        title: "什麼時候從「冰霜新星拓荒」轉進「CoA 異常觸發彗星」？",
        conditions: [
          "入手兩件核心傳奇：「藍焰護腕（Blueflame Bracers）」與「蛇穴戒指（戴左手欄）」",
          "胸甲（+38～46 精魂）＋項鍊（+43～50 精魂）湊滿至少 130～160 精魂",
          "珠寶洗出「擊殺回復 2% 最大魔力」，且虹吸元素已連上「大氣魔力（Atmospheric Mana）」"
        ]
      },
      faq: [
        { q: "為什麼「蛇穴戒指（Snakepit）」一定要戴在左手欄？", a: "蛇穴戒指的傳奇詞綴依左右手位置不同：戴在左手戒指欄才會賦予「法術投射物分岔（Fork）」，讓寒冰彈撞怪分裂成雙發並原地引爆，清圖與疊異常能量翻倍！若初期仍用冰霜新星清圖則可先戴稀有暴擊戒。" },
        { q: "打王一直缺魔放不出彗星怎麼辦？", a: "確認兩件事：(1) 昇華點出「沙中足跡」拿到「時空裂隙」並連上「冷卻時間恢復 II」把冷卻壓到 4 秒內，魔力快見底就按倒轉回滿；(2)「虹吸元素」務必連上「大氣魔力（Atmospheric Mana）」，讓你進入低魔狀態後 4 秒內仍能照常觸發法術，搭時空裂隙就是無限魔力。" },
        { q: "為什麼這套用「藍焰護腕（Blueflame Bracers）」？", a: "藍焰護腕不只把火焰轉冰冷，1.0 關鍵在於讓「冰冷擊中也能累積易燃與點燃幅度」，等於每一發寒冰彈同時幫「元素異常狀態時施放（CoA）」充冰凍＋點燃雙重能量，讓彗星像下雨一樣砸下來！" },
        { q: "長杖太貴買不起，有低預算自製法嗎？", a: "作者提供超省自製法：買物品等級 64 左右的魔法長杖（帶 +3 冰冷法術＋施速或暴率）→ 砸強效巫術精髓拿更多法傷 → 顎骨揭示額外傷／施速／暴率 → 補兩顆崇高石，1～3D 內就能做出異圖神杖！" }
      ]
    },
    gemTiers: {
      skill: [
        { tier: "Tier I", gem: "寒霜爆", action: "必切（破抗曝曬）", desc: "1 等就有！前期搭冰霜新星，終局連強力曝曬＋過剩 II＋法術迴響幫打王大降冰抗。" },
        { tier: "Tier III", gem: "冰霜新星", action: "拓荒主力清圖", desc: "劇情期與剛進異圖的主力清圖技，搭配「迸裂」吃冰冷灌注範圍超大。" },
        { tier: "Tier V", gem: "冰牆", action: "必切（卡怪＋疊能）", desc: "搭法術傾瀉與增幅光環 II，不只擋怪保護自己，擊碎冰柱還能快速充能 CoA。" },
        { tier: "Tier V", gem: "寒冰彈", action: "轉 CoA 核心觸發", desc: "拿到左手「蛇穴」戒指後正式接手清圖與 CoA 觸發器（前期可用冰霜飛鏢打王）。" },
        { tier: "Tier VII", gem: "迸裂", action: "必切（灌注＋風暴）", desc: "拓荒引爆冰凍怪拿灌注；轉 CoA 後每 8 秒按一次維持「崛起風暴（Rising Tempest）」增傷。" },
        { tier: "Tier XIII", gem: "彗星", action: "終局核心爆發", desc: "前期可手動施放打王；湊齊 160 精魂後插進「元素異常狀態時施放」全自動狂砸！" }
      ],
      support: [
        { tier: "Tier I", gem: "細思施法", target: "連「冰霜新星／冰牆／迸裂」", desc: "前期最直接的高倍率法傷輔助；寒霜爆先連「強力曝曬」與「過剩 I」。" },
        { tier: "Tier II", gem: "增幅光環 II", target: "連「冰牆／寒霜爆／元素要害」", desc: "全面擴大冰牆、寒霜爆與詛咒覆蓋範圍，清圖與打王體感大增。" },
        { tier: "Tier III", gem: "冷卻時間恢復 II", target: "連「時空裂隙／冰牆／寒霜爆」", desc: "必備！把時空裂隙冷卻壓到 4 秒內是打王無限魔力的關鍵。" },
        { tier: "Tier IV", gem: "無盡能量 II", target: "連「元素異常狀態時施放」", desc: "搭配「能量保留（Energy Retention）」與「崛起風暴」，大幅拉高彗星觸發頻率。" },
        { tier: "Tier V / 終局", gem: "法術迴響", target: "連「迸裂／寒霜爆」", desc: "終局寒冰彈補齊宗族輔助（維倫塔推進／席歐內鍛造／詭計碎片；平替用狂野碎片 II＋投射物加速 III＋審慎）。" }
      ],
      spirit: [
        { tier: "第 1 顆 (30 精魂)", gem: "虹吸元素", action: "必先開（回魔＋灌注）", desc: "連豐沛痕跡 II＋和諧痕跡 II＋「大氣魔力（Atmospheric Mana）」＋痕跡強度，達成打王不斷魔。" },
        { tier: "第 2 顆 (60 精魂)", gem: "魔力痕跡", action: "拓荒期 30 精魂過渡", desc: "劇情期先開魔力痕跡解決缺魔；進異圖後改換「壓倒性存在（30 精魂）」大幅提高異常觸發率。" },
        { tier: "第 3 顆 (160 精魂)", gem: "元素異常狀態時施放", action: "終局核心（100 精魂）", desc: "內插「彗星＋活體炸彈＋無盡能量 II＋能量保留＋崛起風暴」，湊滿 160 精魂正式起飛！" },
        { tier: "高配選配", gem: "瀆神", action: "精魂充裕時選配", desc: "若精魂極高可搭「時空鎖鏈」與天賦「末日低語（雙詛咒）」進一步控場。" }
      ]
    },
    stats: [
      { label: "生命", value: "1,571～1,641", note: "血＋高 ES 混合" },
      { label: "能量護盾", value: "6,920～8,233", note: "高 ES 防具＋珠寶" },
      { label: "魔力", value: "1,083～1,089", note: "時空裂隙無限續航" },
      { label: "精魂門檻", value: "160", note: "CoA100+虹吸30+壓倒30" },
      { label: "有效生命池", value: "26.5k～29.8k", note: "迷蹤形態 30% 延遲" },
      { label: "火/冰/電/混抗", value: "75/75/75/75%", note: "藍焰手雙插混抗核" },
      { label: "力/敏/智需求", value: "20/30/135+", note: "主智慧撐 ES 與技" },
      { label: "啟動預算", value: "3D 內啟動", note: "Lv66 秒過三試煉" },
      { label: "關鍵天賦", value: "末日低語", note: "雙詛咒（非 CI）" }
    ],
    questRewards: [
      { name: "第二章泰坦谷獎章", effect: "+30% 護符充能獲得 或 +1 護符欄" },
      { name: "第三章劇毒藥水", effect: "+25% 暈眩門檻" },
      { name: "第四章大白鯊／部落醫藥", effect: "+30% 全域護甲／閃避／能量護盾（x2）" },
      { name: "第四章死者大廳三試煉", effect: "火／冰／電抗各 +5%" },
      { name: "第四章正義女神", effect: "+30% 藥劑的生命恢復" }
    ],
    ascendancyOrder: [
      { order: 1, name: "流沙沙漏（Quicksand Hourglass）", phase: "第 1 次昇華（2 點）", effect: "賦予「時間之沙」，週期性提供高額施法速度與範圍加成。", reason: "拓荒前期推圖手感與範圍直接起飛。" },
      { order: 2, name: "沙中足跡（Footprints in the Sand）", phase: "第 2 次昇華（4 點）", effect: "賦予核心技「時空裂隙（Temporal Rift）」，倒轉回 4 秒前的位置、生命與魔力。", reason: "搭配冷卻恢復 II 與大氣魔力，徹底解決打王耗魔問題！" },
      { order: 3, name: "循環往復（Now and Again）", phase: "第 3 次昇華（6 點）", effect: "傾瀉法術有 20% 機率迴響、可重複法術有 20% 機率額外重複一次。", reason: "大幅放大冰牆、寒霜爆與法術爆發上限。" },
      { order: 4, name: "迷蹤形態（Phased Form）", phase: "第 4 次昇華（8 點）", effect: "承受傷害立即降低 30%，並在 4 秒後再結算該次擊中的 30% 傷害。", reason: "終局防猝死神技，搭配高 ES 回復幾乎不會被王一招秒殺。" }
    ],
    roadmap: [
      {
        id: "coa-p1",
        phase: "前期",
        levelRange: "Lv 1～35",
        title: "冰霜新星＋迸裂開荒・優先補抗性與生命",
        goal: "先用「冰霜新星＋迸裂＋寒霜爆」清圖，「冰霜飛鏢＋烈焰之牆」打王。",
        checklist: [
          "劇情裝備優先順序：三抗 > 生命 > ES（前期不用硬撐純 ES）。",
          "清圖用「冰霜新星」配「迸裂」拿冰冷灌注，菁英丟「寒霜爆」破抗。",
          "打王用武器組 II 放「烈焰之牆」再丟「冰霜飛鏢」，前期 60 精魂開「虹吸元素＋魔力痕跡」。",
          "第 1 次昇華先點「流沙沙漏」拉高施速與範圍。"
        ],
        gearFocus: "長杖找 +1～3 冰冷法術等級＋施速；鞋子必帶 15%+ 跑速。"
      },
      {
        id: "coa-p2",
        phase: "中期",
        levelRange: "Lv 35～65",
        title: "拿下時空裂隙・過渡手動彗星秒殺三試煉",
        goal: "完成第 2、3 次昇華，Lv 66 穿 1～5E 裝輕鬆過第 3 次絲克瑪試煉。",
        checklist: [
          "第 2 次昇華點「沙中足跡（時空裂隙）」並立刻連上「冷卻時間恢復 II」。",
          "第 3 次昇華點「循環往復」，此時可用手動「彗星＋寒霜爆＋冰牆」輕鬆融化試煉王。",
          "開始存錢準備兩件核心傳奇：「藍焰護腕」與「蛇穴戒指」。"
        ],
        gearFocus: "武器組 II 準備一把「鳴響長杖（自帶力量印記）」洗出詛咒幅度。"
      },
      {
        id: "coa-p3",
        phase: "過渡",
        levelRange: "Lv 65～85",
        title: "買齊藍焰護腕＋左手蛇穴・啟動 160 精魂 CoA 彗星",
        goal: "湊齊 160 精魂與擊殺回魔珠寶，正式轉為全自動異常觸發彗星！",
        checklist: [
          "裝備「藍焰護腕（雙插塔卡提靈魂核心補混抗）」與「蛇穴戒指（務必戴左手欄！）」。",
          "胸甲（+38～46 精魂）＋項鍊（+43～50 精魂）湊滿 160 精魂，開啟 CoA 彗星（100）＋虹吸元素（30）＋壓倒性存在（30）。",
          "藍寶石珠寶洗出「擊殺回復 2% 最大魔力」，虹吸元素連上「大氣魔力」。",
          "項鍊塗油「冰之韻律（Rhythm of Ice）」，護符裝「萌芽希望（解凍立刻啟動 ES 充能）」。"
        ],
        gearFocus: "自製 +3～4 冰冷法術咆哮長杖；全身防具轉高純 ES 基底（目標 6,500+ ES）。"
      },
      {
        id: "coa-p4",
        phase: "終局",
        levelRange: "Lv 85～100",
        title: "第 4 次昇華迷蹤形態・高配血印與傳奇珠寶收尾",
        goal: "對標 PaintMasterPoE 終局（7k～8.2k ES、29k EHP、四抗 75%）。",
        checklist: [
          "完成第 4 次昇華「迷蹤形態（30% 延遲減傷）」。",
          "買入魔力藥劑「拉維安加之泉」與傳奇珠寶「水井之心（2% 擊殺回魔＋額外火電傷＋跑速）」。",
          "高配升級：胸甲上血印「冰之心（Heart of Ice）」或 5～10% 生命轉 ES；補「妄想症（Megalomaniac）」與 +5 冰冷咆哮長杖。",
          "腰帶抗性夠的話終局可追夢「魔血（Mageblood）」或「獵首（Headhunter）」。"
        ],
        gearFocus: "彗星用 Lv1 20Q 瓦爾賭 +1 等級；寒冰彈補齊宗族輔助拉滿觸發率。"
      }
    ],
    skills: [
      { name: "元素異常狀態時施放", type: "終局核心（100精魂）", stage: "過渡", spirit: 100, note: "240 能量自動砸彗星・雙武器組啟用", supports: ["彗星", "無盡能量 II", "能量保留", "活體炸彈", "崛起風暴"] },
      { name: "寒冰彈", type: "主力觸發（組 I）", stage: "過渡", spirit: 0, note: "配左手蛇穴分岔（平替：狂野碎片 II＋投射物加速 III＋審慎）", supports: ["維倫塔推進", "席歐內鍛造", "變換疾速施法", "詭計碎片", "崛起風暴"] },
      { name: "冰牆", type: "控場疊能（組 I）", stage: "前期", spirit: 0, note: "卡怪＋擊碎幫 CoA 充能", supports: ["法術傾瀉", "增幅光環 II", "冷卻時間恢復 II", "崛起風暴", "細思施法"] },
      { name: "寒霜爆", type: "破抗曝曬（組 I）", stage: "前期", spirit: 0, note: "打菁英與王先手降冰抗", supports: ["增幅光環 II", "過剩 II", "冷卻時間恢復 II", "強力曝曬", "法術迴響"] },
      { name: "迸裂", type: "維持風暴（組 I）", stage: "前期", spirit: 0, note: "拓荒吃冰灌注；終局每 8 秒按維持崛起風暴", supports: ["崛起風暴", "法術迴響", "元素專注", "細思施法", "審慎"] },
      { name: "冰霜新星", type: "拓荒清圖（組 I）", stage: "前期", spirit: 0, note: "Lv 1～65 拓荒主力（不愛寒冰彈也可終局續用）", supports: ["細思施法", "增幅光環 II", "冰凍", "崛起風暴", "審慎"] },
      { name: "元素要害", type: "破抗詛咒（組 II）", stage: "中期", spirit: 0, note: "綁定武器組 II 吃滿詛咒天賦", supports: ["強化詛咒", "增幅光環 II", "火焰專精", "延長持續時間 II", "詛咒地面"] },
      { name: "力量印記", type: "爆發法陣（組 II）", stage: "中期", spirit: 0, note: "武器組 II 鳴響長杖自帶", supports: ["增幅光環 II", "延長持續時間 II", "疾速施法 II", "效率 II", "冷卻時間恢復 II"] },
      { name: "虹吸元素", type: "精魂保留（30精魂）", stage: "前期", spirit: 30, note: "大氣魔力＝打王不斷魔關鍵", supports: ["和諧痕跡 II", "豐沛痕跡 II", "大氣魔力", "痕跡強度"] },
      { name: "壓倒性存在", type: "精魂保留（30精魂）", stage: "過渡", spirit: 30, note: "降低敵人冰凍／點燃門檻", supports: [] },
      { name: "時空裂隙", type: "昇華賦予", stage: "中期", spirit: 0, note: "沙中足跡賦予・冷卻 <4 秒回滿魔", supports: ["冷卻時間恢復 II"] }
    ],
    gear: [
      {
        slot: "武器（長杖）",
        item: "咆哮長杖（Roaring Staff）｜+4～5 冰冷法術",
        rarity: "稀有",
        tierTag: "核心必備",
        budgetAlt: "低預算用魔法底 +3 冰冷長杖＋強效巫術精髓自製（也可改法杖＋法器）",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvQmFzZXR5cGVzL1N0YWZmMDIiLCJ3IjoxLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/39b0c10007/Staff02.png",
        shortMods: ["+4～5 冰冷法術等級", "+1 全部法術符文", "67–76% 更多法傷", "額外元素傷＋施速＋暴率"],
        early: "商店 +1～3 冰冷長杖",
        mid: "+3 冰冷自製長杖",
        end: "+5 冰冷＋智慧符文咆哮長杖"
      },
      {
        slot: "武器組 II",
        item: "鳴響長杖（Chiming Staff）｜力量印記＋詛咒",
        rarity: "稀有",
        tierTag: "進階推薦",
        budgetAlt: "買帶詛咒幅度的鳴響長杖，用完美巫術精髓點出 +3 法術等級",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvQmFzZXR5cGVzL1N0YWZmMDIiLCJ3IjoxLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/39b0c10007/Staff02.png",
        shortMods: ["自帶力量印記", "+3 全部法術等級", "19–25% 詛咒幅度", "施速＋雙魔力符文"],
        early: "前期可不用切",
        mid: "撿到鳴響長杖就放組 II",
        end: "+3 法術＋高詛咒幅度鳴響長杖"
      },
      {
        slot: "頭盔",
        item: "卡瑪桑頭冠｜高純 ES（480+）補抗頭",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL0Jhc2V0eXBlcy9IZWxtZXRJbnQxMSIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/97fc173895/HelmetInt11.png",
        shortMods: ["450+ 純 ES", "混沌／元素抗性", "最大魔力＋智慧", "插強效鋼鐵符文"],
        early: "生命 + 抗性頭",
        mid: "ES 250+ + 抗性",
        end: "480+ ES + 混抗 + 魔力"
      },
      {
        slot: "胸甲",
        item: "聖禮長袍｜700+ 純 ES＋精魂甲",
        rarity: "稀有",
        tierTag: "核心必備",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9CYXNldHlwZXMvQm9keUludDAzIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/72f888e8c2/BodyInt03.png",
        shortMods: ["700+ 純 ES", "+38～46 精魂（關鍵）", "元素抗性", "高配上血印「冰之心」"],
        early: "生命 + 三抗",
        mid: "高 ES + 38+ 精魂",
        end: "720+ ES + 精魂 + 冰之心血印"
      },
      {
        slot: "手套",
        item: "藍焰護腕（Blueflame Bracers）｜冰轉點燃核",
        rarity: "傳奇",
        tierTag: "核心必買",
        budgetAlt: "必買核心！價格親民，進異圖前務必入手並雙插塔卡提靈魂核心補 26% 混抗",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvVW5pcXVlcy9NYWxpZ2Fyb3NWaXJ0dW9zaXR5IiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/08f6808733/MaligarosVirtuosity.png",
        shortMods: ["100% 火傷轉冰冷", "冰傷同時疊易燃點燃", "雙插塔卡提補 26% 混抗", "自帶冰霜烈焰"],
        early: "抗性 + 生命手套",
        mid: "進異圖前必買藍焰護腕",
        end: "雙洞混抗核心（高配加暴擊斬殺血印）"
      },
      {
        slot: "鞋子",
        item: "絲克瑪便鞋｜30% 跑速＋高 ES＋免冰緩",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9CYXNldHlwZXMvQm9vdHNJbnQwNiIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/0fe23f857a/BootsInt06.png",
        shortMods: ["25–30% 移動速度", "高 ES 基底", "混沌／元素抗性", "高配補免疫冰緩"],
        early: "15%+ 跑速鞋",
        mid: "25%+ 跑速 + ES + 抗",
        end: "30% 跑速 + 高 ES + 混抗"
      },
      {
        slot: "項鍊",
        item: "青金／琥珀護身符｜+2～3 法術＋高精魂",
        rarity: "稀有",
        tierTag: "核心必備",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9CYXNldHlwZXMvQWJzZW50QW11bGV0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4f9543d85e/AbsentAmulet.png",
        shortMods: ["+2～3 全部法術等級", "+43～50 精魂", "%最大 ES＋魔回＋施速", "塗油：冰之韻律"],
        early: "生命 + 抗性 + 屬性",
        mid: "+精魂 + 法術等級",
        end: "+3 法術 + 50 精魂 + 塗油冰之韻律"
      },
      {
        slot: "戒指 1",
        item: "蛇穴（Snakepit）｜務必戴左手欄！",
        rarity: "傳奇",
        tierTag: "核心必買",
        budgetAlt: "轉寒冰彈 CoA 必買；若前期仍用冰霜新星清圖可先戴稀有暴擊／裂痕戒",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1BlYXJsUmluZyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/5d008028ac/PearlRing.png",
        shortMods: ["戴左手：法術投射物分岔", "施放速度", "法術傷害", "寒冰彈引爆觸發核"],
        early: "抗性 + 魔力稀有戒",
        mid: "轉寒冰彈前必買戴左手",
        end: "高 roll 蛇穴（高配加保留血印）"
      },
      {
        slot: "戒指 2",
        item: "三相戒指｜最大魔力＋魔回＋三抗",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL0JyZWFjaFJpbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/cffe574bd0/BreachRing.png",
        shortMods: ["+最大魔力 / %魔力", "魔力回復率", "大量元素抗性", "補缺的智慧／敏捷"],
        early: "生命 + 雙抗戒",
        mid: "魔力 + 魔回 + 抗性",
        end: "高魔力 + 全抗三相戒"
      },
      {
        slot: "腰帶",
        item: "亞麻腰帶｜高抗性放大＋最大魔力",
        rarity: "稀有",
        tierTag: "追夢可換魔血",
        budgetAlt: "高抗性放大黃腰帶就非常夠用；終局頂配可追夢「魔血」或「獵首」",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvQmFzZXR5cGVzL0JlbHQwOSIsInciOjIsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3299e86495/Belt09.png",
        shortMods: ["20–30% 抗性詞綴放大", "三系高抗性", "最大魔力＋力量", "頂配換魔血／獵首"],
        early: "生命 + 抗性腰帶",
        mid: "高魔力 + 三抗腰帶",
        end: "抗性放大腰帶（或魔血／獵首）"
      },
      {
        slot: "生命藥劑",
        item: "卓越生命藥劑（高回復率＋每秒充能）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTGlmZTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/8ed5f669f0/FlaskLife09.png",
        shortMods: ["提高恢復速率", "每秒自動獲得充能", "應急保命"],
        early: "隨時換最高階紅水",
        mid: "洗高回復率＋自動充能",
        end: "卓越生命藥劑"
      },
      {
        slot: "魔力藥劑",
        item: "拉維安加之泉（Lavianga's Spirits）",
        rarity: "傳奇",
        tierTag: "高性價比推薦",
        budgetAlt: "前期用終極魔力藥劑＋時空裂隙即可，有預算再換拉維安加之泉解放雙手",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvVW5pcXVlcy9MYXZpYW5nYXNTcGlyaXQiLCJ3IjoxLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIiwibGV2ZWwiOjF9XQ/ef79cd6b0d/LaviangasSpirit.png",
        shortMods: ["常駐自動回魔", "免手動按藍水", "搭時空裂隙永動"],
        early: "一般最高階藍水",
        mid: "終極魔力藥劑",
        end: "拉維安加之泉"
      },
      {
        slot: "護符組合",
        item: "萌芽希望 / 阿拉卡力的贈禮 / 英雄之血",
        rarity: "傳奇",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ2hhcm1zL1VuaXF1ZXMvU2lsdmVyVW5pcXVlQ2hhcm0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b1ede8589d/SilverUniqueCharm.png",
        shortMods: ["解凍立刻啟動 ES 充能", "生命／魔力恢復連動", "解流血鋪奉獻地面"],
        early: "解凍護符＋貝伊拉悲痛",
        mid: "必補萌芽希望",
        end: "萌芽希望＋阿拉卡力＋英雄之血"
      },
      {
        slot: "核心珠寶（藍寶石＋水井之心）",
        item: "稀有藍寶石（2% 擊殺回魔＋%ES）＋水井之心",
        rarity: "傳奇",
        tierTag: "核心必備",
        budgetAlt: "先買 1 顆帶「擊殺回復 2% 最大魔力＋%ES」的稀有藍寶石就能爽刷圖，終局再補水井之心／妄想症／信念稜鏡",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvSmV3ZWxzL1VuaXF1ZXMvUHJpc21PZkJlbGllZiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2b712e8d07/PrismOfBelief.png",
        shortMods: ["擊殺回復 2% 最大魔力", "%最大 ES＋充能加速", "水井之心額外火電傷", "妄想症補充能／異常大點"],
        early: "前期隨便放抗性／ES",
        mid: "必備 2% 擊殺回魔藍寶石",
        end: "水井之心＋妄想症＋信念稜鏡（寒冰彈/彗星）"
      }
    ],
    passiveHighlights: {
      keystones: ["末日低語（Whispers of Doom）：可多施加一個詛咒（本套走血＋7k～8.2k ES，不點 CI / MoM / EB）"],
      clusters: [
        "異常觸發核心：充能（Energise）、祈願效率（Invocated Efficiency）、異常執法者、爆裂增幅與暴擊超載。",
        "冰冷與灌注：無盡暴雪、冰川化、無法逃脫之寒、強化灌注、過度曝曬、火／冰／電三重迴響。",
        "ES 防禦與組 II 詛咒：堅忍屏障、阻尼護盾、純淨能量；武器組 II 專點詛咒大師、縈繞低語、掌控領域與時空掌控。"
      ],
      order: [
        { step: 1, level: "Lv 1～35", title: "頂部起點出發：法傷、冰冷迴響與冰凍", nodes: "原始力量、冰冷迴響、冰川化、元素之力", tip: "從正上方女術士起點出發，先把冰霜新星與寒霜爆的清圖傷害撐起。", focus: { x: 0, y: 80, scale: 2.0 } },
        { step: 2, level: "Lv 35～65", title: "強化灌注、曝曬與純淨能量 ES 基底", nodes: "強化灌注、過度曝曬、堅忍屏障、純淨能量", tip: "進入異圖前把能量護盾基底與曝曬減抗補齊。", focus: { x: -90, y: 165, scale: 2.1 } },
        { step: 3, level: "Lv 65～85", title: "CoA 異常觸發、暴擊與組 II 雙詛咒區", nodes: "異常執法者、暴擊超載、末日低語、詛咒大師", tip: "買到藍焰護腕與左手蛇穴後，補齊觸發效率與組 II 詛咒天賦。", focus: { x: 80, y: 195, scale: 2.1 } },
        { step: 4, level: "Lv 85～100", title: "外圈收尾＋昇華四點迷蹤形態", nodes: "充能、祈願效率、流沙沙漏 → 沙中足跡 → 循環往復 → 迷蹤形態", tip: "完成 138 節點高配 CoA 天賦樹，達成無限魔力彗星雨。", focus: { x: 0, y: 10, scale: 2.4 } }
      ]
    }
  },
  {
    id: "infiltrator-whirling-viper",
    name: "潛伏者｜迴旋毒蛇（物理穿刺毒爆）",
    shortName: "潛伏迴旋毒蛇",
    portrait: window.POE2_ICONS["潛伏者"],
    treeImage: "./assets/tree-infiltrator.png",
    treeUrl: "https://mobalytics.gg/poe-2/builds/screamhearts-shadow-daggers-build-guide",
    baseClass: "暗影刺客 (Shadow)",
    ascendancy: "潛伏者 (Infiltrator)",
    weaponMode: "雙持匕首＋雙武器組切換",
    damageType: "純物理／靈體穿刺／劇毒秒王",
    difficulty: "拓荒友善（0 綁定傳奇・SSF 可通關）",
    accent: "emerald",
    league: "1.0 Conquerors of Wraeclast",
    reference: {
      character: "Whirling Viper (Screamheart)",
      account: "Mobalytics 攻略",
      level: 100,
      url: "https://mobalytics.gg/poe-2/builds/screamhearts-shadow-daggers-build-guide"
    },
    tags: ["0綁定傳奇", "SSF友善", "迴旋之刃", "毒蛇打擊", "靈體穿刺", "一刀秒王"],
    summary: "完全不綁定傳奇武器就能從 1 等順推到 T15 異圖！暗影斗篷進潛行甩「迴旋之刃」疊滿 20～30 層靈體穿刺，打王切武器組 II 雙五指短劍一發「毒蛇打擊」提取穿刺引爆巨額劇毒秒殺頭目。",
    warning: "暗影斗篷保持 Lv 1 省魔力；異圖階段記得把第 4 個昇華從「偷取視覺」洗成「專業規劃」讓潛行冷卻循環更順。",
    beginnerGemTip: {
      title: "1～40 等拓荒過渡怎麼切技能？（不要一開始就硬找迴旋之刃）",
      points: [
        "Lv 1～21：先用「匕首刺擊＋毒蛇打擊＋傳染＋虛空匕首＋暗影斗篷」，精魂開「裂碎刺刃（30 精魂）」，防具先穿高護甲裝硬扛。",
        "Lv 22～32：解鎖「迴旋之刃」立刻轉主力清圖！Lv 26 補開「瘟疫之捷」幫擴散中毒。",
        "Lv 33～40：拿到黑曜石匕首後把「瘟疫之捷」換成「鮮血之捷（30 精魂）」，Lv 41 進異圖前開始把護甲裝轉成「閃避＋能量護盾」並補上鬼魂之舞。"
      ]
    },
    comboSteps: [
      { skill: "暗影斗篷", label: "進潛行拿黑暗" },
      { skill: "迴旋之刃", label: "偷襲多飛刀疊穿刺" },
      { skill: "鮮血之捷", label: "流血連爆清群怪" },
      { skill: "毒蛇打擊", label: "殘血菁英一刀收尾" }
    ],
    bossComboSteps: [
      { skill: "日蝕", label: "開爆發增益窗" },
      { skill: "暗影斗篷", label: "拉開進潛行" },
      { skill: "虛空匕首", label: "遠程／迴旋疊滿穿刺" },
      { skill: "毒蛇打擊", label: "切組 II 雙五指一刀毒爆" }
    ],
    scorecard: {
      budget: "開荒 0E（SSF 可通）→ 異圖全黃裝 2D → 低血過殺 10D → 頂配魔血 80D+",
      ratings: [
        { label: "清圖速度", score: 5 },
        { label: "打王爆發", score: 5 },
        { label: "生存硬度", score: 4 },
        { label: "新手友善", score: 5 }
      ],
      pros: [
        "完全 0 綁定傳奇，靠雙組黃裝匕首就能順推劇情、異圖與巔峰頭目",
        "20～30 層靈體穿刺＋雙五指短劍＋毒蛇打擊，打王爆發可達成一刀秒殺",
        "生命＋閃避＋ES＋高符文保護＋偏斜＋毒物免疫，防禦層數紮實全面"
      ],
      cons: [
        "非一鍵流派，打王需要熟悉「疊穿刺 → 切組 II 毒蛇打擊提取」的節奏",
        "沒有點昇華「替死鬼」，高階圖要注意別站著硬吃大招並維持鬼魂之舞",
        "終局若迴旋之刃單下傷害不足，會影響擊殺重置暗影斗篷冷卻的流暢度"
      ],
      breakpoints: [
        { label: "四系抗性", target: "火冰電混 75%", note: "防具與頭盔後綴優先補滿三抗與混抗" },
        { label: "精魂門檻", target: "150 精魂", note: "開滿卡爾葛之痕＋鬼魂之舞＋鮮血之捷＋冷酷交易" },
        { label: "武器組 I 關鍵", target: "+20–30 最大穿刺", note: "午夜短匕洗出最大穿刺＋偷襲流血" },
        { label: "武器組 II 關鍵", target: "雙五指短劍", note: "每把額外提取 1 層穿刺＋插 25% 中毒幅度符文" }
      ],
      weaponSwap: {
        set1: "主手「午夜短匕（+20–30 最大穿刺＋偷襲流血）」＋副手「華麗獵刀（偷襲幸運傷＋腐化之血）」（清圖與疊穿刺）",
        set2: "雙持「五指短劍（Cinquedea）」（每把擊中額外提取 1 層穿刺＋雙 25% 中毒幅度符文，專供毒蛇打擊秒王）"
      },
      vendorRegex: [
        { label: "前期商店找「物理匕首／血抗跑速」（Screamheart 原版正則）", regex: "adds|nt sp|lee sk|ed phys|all ele|ax lif" },
        { label: "繁中商店找「高物傷匕首／攻速／跑速」", regex: "物理傷害|攻擊速度|攻擊技能|移動速度|最大生命|抗性" }
      ],
      swapTrigger: {
        title: "什麼時候從拓荒裝轉進「異圖完全體（Maps）」？",
        conditions: [
          "Lv 41+ 開始將防具從護甲基底汰換為「閃避＋能量護盾」並開啟鬼魂之舞",
          "武器組 I 備妥高物傷午夜短匕（+最大穿刺）與華麗獵刀，武器組 II 備妥雙五指短劍",
          "進異圖後把第 4 次昇華從「偷取視覺」洗點換成「專業規劃（+1 冷卻次數＋30% 冷卻恢復）」"
        ]
      },
      faq: [
        { q: "這套 SSF 0 傳奇開荒最大的優勢是什麼？", a: "完全不需要存錢等特定傳奇武器就能從 1 等順刷到 T15 異圖！前期靠商店高物傷匕首＋迴旋之刃清圖，中後期湊齊組 I 午夜短匕與組 II 雙五指短劍即可一刀毒爆秒王。" },
        { q: "為什麼「暗影斗篷」要刻意維持 Lv 1？", a: "暗影斗篷主要用來進潛行、位移與觸發偷襲效果，升級只會大幅增加耗魔，維持 Lv 1 就能連刷不缺魔。" },
        { q: "武器組 II 雙五指短劍要怎麼設定才不會每次手動換？", a: "在技能面板（G）展開「毒蛇打擊」與「暗影斗篷」，勾選只在「武器組 II」使用；「迴旋之刃」與「虛空匕首」勾選只在「武器組 I」使用，放技能時系統會自動幫你瞬切武器！" },
        { q: "沒有頂級黃裝胸甲，有沒有推薦平價傳奇過渡？", a: "作者強烈推薦穿「科斯普里的意志（Cospri's Will）」過渡！大多數玩家穿這件比普通黃甲更穩，且還能幫褻瀆詛咒穿透無咒敵人。" }
      ]
    },
    gemTiers: {
      skill: [
        { tier: "Tier I", gem: "暗影斗篷", action: "必切（維持 Lv 1）", desc: "開局就切！搭配武器普攻「匕首刺擊」與「毒蛇打擊」起手，記得別升級暗影斗篷省魔力。" },
        { tier: "Tier I", gem: "毒蛇打擊", action: "必切（打王秒殺核）", desc: "1 級即可切出；前期補刀＋中毒，中後期搭配雙五指短劍一次提取全部穿刺秒王（優先衝品質拉中毒幅度）。" },
        { tier: "Tier III", gem: "虛空匕首", action: "必切（遠程疊穿刺）", desc: "前期遠程補傷，終局打王怕貼臉暴斃時可先從遠處射 1～2 發安全疊滿穿刺。" },
        { tier: "Tier V (Lv 22)", gem: "迴旋之刃", action: "必切（核心清圖）", desc: "Lv 22 解鎖立刻轉主力！從潛行施放會依黑暗層數多射出大量飛刀，清圖與疊穿刺一次搞定。" },
        { tier: "Tier VII", gem: "刀鋒亂舞", action: "選配（近身補刀）", desc: "Lv 41+ 可補切用來處理漏網小怪或輔助提取穿刺；若技能槽吃緊可省略。" },
        { tier: "Tier XIII", gem: "日蝕", action: "必切（爆發增益）", desc: "終局打王前開啟，提供短時間巨額傷害與額外投射物爆發窗。" }
      ],
      support: [
        { tier: "Tier I", gem: "殘暴 II", target: "連「迴旋之刃／虛空匕首」", desc: "純物理核心增傷（前期先用殘暴 I）；暗影斗篷必連「隱藏」拿額外黑暗層數。" },
        { tier: "Tier II", gem: "分岔", target: "連「迴旋之刃」", desc: "讓迴旋之刃飛刀分裂清圖，搭配「彈射 II」刷圖涵蓋整個螢幕。" },
        { tier: "Tier III", gem: "致命劇毒 II", target: "連「毒蛇打擊」", desc: "大幅拉高中毒幅度，搭配「切除（Excision）」與「遞增劇毒」成就一刀毒爆。" },
        { tier: "Tier IV", gem: "冷卻時間恢復 II", target: "連「暗影斗篷／鬼魂之舞」", desc: "搭配「二次蓄力 III（Second Wind）」與「迷惑幽影（Beguiling Shades）」讓潛行循環不斷檔。" },
        { tier: "Tier V / 終局", gem: "先祖怒嚎 II", target: "連「毒蛇打擊」", desc: "終局補齊「撤退 III（Retreat III）」、「內在怒火」、「急速苦痛 II」與「榮耀屠戮」。" }
      ],
      spirit: [
        { tier: "第 1 顆 (30 精魂)", gem: "裂碎刺刃", action: "Lv 1～40 拓荒必開", desc: "前期 30 精魂先開裂碎刺刃（Lv 26 補開瘟疫之捷，Lv 33 換鮮血之捷）。" },
        { tier: "第 2 顆 (60 精魂)", gem: "鮮血之捷", action: "Lv 33+ 清圖連爆", desc: "連增幅光環＋魔力偷取＋生命偷取＋物理專精，刷圖炸群怪兼顧回血回魔。" },
        { tier: "第 3 顆 (90 精魂)", gem: "鬼魂之舞", action: "Lv 41+ 必開保命", desc: "轉閃避／ES 後必開！搭配冷卻時間恢復 II，被打瞬間將閃避轉回能量護盾。" },
        { tier: "第 4 顆 (120 精魂)", gem: "卡爾葛之痕", action: "第 3 次昇華賦予", desc: "昇華「目標：卡迪根的熔爐」給予，連豐沛／和諧／共振痕跡讓符文保護溢出拉滿。" },
        { tier: "終局 (150 精魂)", gem: "冷酷交易", action: "終局增傷補滿", desc: "精魂達 150 後開啟 60 精魂的「冷酷交易」大幅拉高刷圖與打王傷害（缺精魂可改褻瀆＋排斥）。" }
      ]
    },
    stats: [
      { label: "力量需求", value: "70+", note: "兼撐基礎生命" },
      { label: "敏捷需求", value: "95+", note: "匕首＋閃避主屬" },
      { label: "智慧需求", value: "45+", note: "頭盔 ES＋技能" },
      { label: "精魂門檻", value: "150", note: "4 組光環全開" },
      { label: "最大穿刺", value: "20～30 層", note: "午夜短匕＋手裡劍" },
      { label: "火/冰/電/混抗", value: "75/75/75/75%", note: "裝備後綴優先補滿" },
      { label: "防禦核心", value: "血+閃+ES+符文保護", note: "偏斜＋鬼魂之舞" },
      { label: "異常免疫", value: "免毒＋免冰凍", note: "毒物耐受＋鞋子" },
      { label: "核心定位", value: "0 傳奇秒王", note: "SSF 友善起手" }
    ],
    questRewards: [
      { name: "第二章聖物", effect: "+30% 護符充能、+1 護符欄" },
      { name: "第三章劇毒藥水", effect: "+25% 魔力回復率" },
      { name: "第四章防禦獎勵", effect: "+30% 全域護甲／閃避／能量護盾（x2）" },
      { name: "第四章抗性獎勵", effect: "火／冰／電抗各 +5%" },
      { name: "正義女神", effect: "+30% 藥劑的生命恢復" }
    ],
    ascendancyOrder: [
      { order: 1, name: "目標：瑪莉嘉羅工坊", phase: "第 1 次昇華（2 點）", effect: "施加的穿刺轉為「靈體穿刺」，提取穿刺造成的混沌範圍傷會附加神經毒素。", reason: "整套穿刺＋劇毒流派的核心引擎，必先點出。" },
      { order: 2, name: "盛大劫案（瑪莉嘉羅的完美）", phase: "第 2 次昇華（4 點）", effect: "提供額外穿刺提取與強化收益，放大毒蛇打擊一刀爆發。", reason: "大幅拉高單體提取層數與打王傷害。" },
      { order: 3, name: "目標：卡迪根的熔爐", phase: "第 3 次昇華（6 點）", effect: "給「卡爾葛之痕」，胸甲每 5 點閃避/護甲 +1、每 5 點 ES +2 最大符文保護。", reason: "中後期生存質變，配合重鑄手套／鞋子堆出厚實符文保護。" },
      { order: 4, name: "偷取視覺 → 異圖洗「專業規劃」", phase: "第 4 次昇華（8 點）", effect: "拓荒期先點偷取視覺穩防禦；進異圖洗成「專業規劃（+1 冷卻次數、+30% 冷卻恢復）」。", reason: "讓暗影斗篷潛行與迴旋之刃刷圖循環完全不斷檔。" }
    ],
    roadmap: [
      {
        id: "wv-p1",
        phase: "前期",
        levelRange: "Lv 1～21",
        title: "雙匕首起手・匕首刺擊＋毒蛇打擊順推第一章",
        goal: "關掉自動裝備雙持匕首，用毒蛇打擊＋傳染＋虛空匕首穩衝 22 等。",
        checklist: [
          "設定關掉「自動裝備」，並在武器欄上方右鍵把武器指派給組 I 與組 II 共用。",
          "主動技先用「匕首刺擊＋毒蛇打擊＋傳染＋虛空匕首＋暗影斗篷（維持 Lv 1）」。",
          "第一顆 30 精魂開「裂碎刺刃」，防具先穿高護甲＋生命裝最穩。",
          "進城用商店正則「adds|nt sp|lee sk|ed phys|all ele|ax lif」快速篩高物傷匕首與跑速鞋。"
        ],
        gearFocus: "匕首：高物理點傷 > 攻速；防具：護甲＋生命＋抗性。"
      },
      {
        id: "wv-p2",
        phase: "中期",
        levelRange: "Lv 22～40",
        title: "Lv 22 解鎖「迴旋之刃」轉主力・Lv 33 換鮮血之捷",
        goal: "正式啟動潛行迴旋之刃刷圖，拿前 2 次昇華解鎖靈體穿刺與額外提取。",
        checklist: [
          "Lv 22 切出「迴旋之刃」連分岔＋彈射＋殘暴，成為清圖主力。",
          "Lv 26 補開「瘟疫之捷」擴散中毒；Lv 33 換黑曜石匕首後改開「鮮血之捷（連偷魔＋偷血）」。",
          "前 2 次昇華依序點：目標：瑪莉嘉羅工坊 → 盛大劫案（瑪莉嘉羅的完美）。"
        ],
        gearFocus: "Lv 33 換黑曜石匕首；開始留意高抗性與跑速防具。"
      },
      {
        id: "wv-p3",
        phase: "過渡",
        levelRange: "Lv 41～75",
        title: "護甲轉「閃避＋能量護盾」・開啟鬼魂之舞與雙武器組",
        goal: "完成防禦面轉型並備妥組 I 午夜短匕＋組 II 雙五指短劍。",
        checklist: [
          "Lv 41 起將防具改穿「閃避＋ES」基底，精魂開啟「鬼魂之舞（必開）」與「冷酷交易」。",
          "武器組 I 準備：午夜短匕（+20–30 最大穿刺＋偷襲流血）＋華麗獵刀（偷襲幸運傷＋腐化血）。",
          "武器組 II 準備：雙持「五指短劍（Cinquedea）」，插滿 25% 中毒幅度符文，並設定毒蛇打擊綁定組 II。",
          "平價過渡胸甲可直接買傳奇「科斯普里的意志」，省錢又好用。"
        ],
        gearFocus: "頭盔找高純 ES（350+）＋補抗；鞋子必帶 30% 跑速＋無法被冰凍。"
      },
      {
        id: "wv-p4",
        phase: "終局",
        levelRange: "Lv 75～100",
        title: "昇華洗「專業規劃」・符文保護重鑄與追夢過殺配裝",
        goal: "達成 150 精魂、75% 全抗、高符文保護與一刀毒爆秒殺巔峰頭目。",
        checklist: [
          "進高階異圖後把第 4 次昇華從「偷取視覺」洗點換成「專業規劃」。",
          "手套與鞋子做維里西姆重鑄補符文保護；胸甲找「5% 生命轉符文保護＋進潛行得順風＋閃避轉偏斜」。",
          "項鍊塗油「危險花朵（Dangerous Blossom）」（頂配過殺改塗「骨化 Ossification」）。",
          "想進一步秒王追夢可升級：低血版「膽小鬼的遺產（Coward's Legacy）」或頂配「貝爾蒙德之災＋魔血＋拉維安加之泉」。"
        ],
        gearFocus: "3 顆翠綠珠寶洗：穿刺幅度＋異常幅度＋異常傷害加速＋暴擊傷害。"
      }
    ],
    skills: [
      { name: "迴旋之刃", type: "主動清圖（組 I）", stage: "中期", spirit: 0, note: "Lv 22 主力清圖＋疊滿穿刺", supports: ["彈射 II", "分岔", "殘暴 II", "撤退 III", "內在怒火"] },
      { name: "毒蛇打擊", type: "打王秒殺（組 II）", stage: "前期", spirit: 0, note: "綁定武器組 II・優先衝品質", supports: ["致命劇毒 II", "切除", "遞增劇毒", "急速苦痛 II", "先祖怒嚎 II"] },
      { name: "暗影斗篷", type: "潛行位移（組 II）", stage: "前期", spirit: 0, note: "保持 Lv 1 省魔力", supports: ["隱藏", "迷惑幽影", "二次蓄力 III", "冷卻時間恢復 II", "效率 II"] },
      { name: "日蝕", type: "爆發增益", stage: "過渡", spirit: 0, note: "Tier XIII・打王前開", supports: ["榮耀屠戮", "緩刑", "效率 II", "疾速施法 II"] },
      { name: "虛空匕首", type: "遠程疊穿刺（組 I）", stage: "前期", spirit: 0, note: "打王遠程安全疊層（可選）", supports: ["殘暴 II", "遠射 II", "審慎", "重型投射物 II", "重量"] },
      { name: "刀鋒亂舞", type: "近身提取（組 I）", stage: "過渡", spirit: 0, note: "補刀殘血怪（技能槽不夠可略）", supports: ["切除", "打帶跑", "耐久 II", "殘暴 II", "氣勢"] },
      { name: "卡爾葛之痕", type: "精魂保留", stage: "過渡", spirit: 30, note: "第 3 次昇華賦予・符文保護核心", supports: ["豐沛痕跡 II", "和諧痕跡 II", "痕跡強度"] },
      { name: "鬼魂之舞", type: "精魂保留", stage: "過渡", spirit: 30, note: "必開保命・閃避轉回 ES", supports: ["冷卻時間恢復 II"] },
      { name: "鮮血之捷", type: "精魂保留", stage: "中期", spirit: 30, note: "Lv 33+ 刷圖連爆＋偷血偷魔", supports: ["增幅光環 II", "魔力偷取", "生命偷取 III", "物理專精", "癱瘓"] },
      { name: "冷酷交易", type: "精魂保留", stage: "終局", spirit: 60, note: "終局增傷（缺精魂改瀆神＋排斥）", supports: [] }
    ],
    gear: [
      {
        slot: "主手武器",
        item: "午夜短匕｜高物傷穿刺稀有匕首",
        rarity: "稀有",
        tierTag: "核心必備",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL0Jhc2V0eXBlcy9EYWdnZXIwNiIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/ae873db225/Dagger06.png",
        shortMods: ["+20–30 最大穿刺", "偷襲必流血", "+2 攻擊技能", "高物傷＋暴率"],
        early: "商店高物傷匕首",
        mid: "Lv 33 黑曜石匕首",
        end: "午夜短匕（頂配可試貝爾蒙德之災）"
      },
      {
        slot: "副手武器",
        item: "華麗獵刀｜偷襲幸運傷稀有匕首",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL0Jhc2V0eXBlcy9EYWdnZXIwNiIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/ae873db225/Dagger06.png",
        shortMods: ["偷襲傷害幸運", "偷襲附腐化之血", "+2 攻擊技能", "高物傷＋暴率"],
        early: "高物傷稀有匕首",
        mid: "高物傷＋攻速匕",
        end: "華麗獵刀（專家模式可改盾牌）"
      },
      {
        slot: "武器組 II",
        item: "五指短劍 (主手)｜額外提取穿刺",
        rarity: "稀有",
        tierTag: "核心必備",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvQmVsbXVuZHNCYW5lIiwidyI6MSwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/80d83e8296/BelmundsBane.png",
        shortMods: ["擊中額外提取 1 穿刺", "+31–45% 異常幅度", "+20–28% 攻速", "雙插 25% 中毒幅度符文"],
        early: "前期共用組 I",
        mid: "撿到五指短劍就留",
        end: "雙持五指短劍秒王專用"
      },
      {
        slot: "武器組 II 副手",
        item: "五指短劍 (副手)｜額外提取穿刺",
        rarity: "稀有",
        tierTag: "核心必備",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvQmVsbXVuZHNCYW5lIiwidyI6MSwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/80d83e8296/BelmundsBane.png",
        shortMods: ["擊中額外提取 1 穿刺", "+31–45% 異常幅度", "+20–28% 攻速", "雙插 25% 中毒幅度符文"],
        early: "前期共用組 I",
        mid: "湊齊雙五指短劍",
        end: "與主手五指成對爆發"
      },
      {
        slot: "頭盔",
        item: "翠玉頭冠｜高純 ES 補抗頭",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvRGV2b3Rpb25IZWxtIiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/1f3d5c05b7/DevotionHelm.png",
        shortMods: ["368–426 純 ES", "暴擊率", "最大生命", "後綴優先補滿三抗"],
        early: "護甲 + 生命 + 抗性",
        mid: "轉高 ES + 生命",
        end: "高 ES + 暴率 + 全抗"
      },
      {
        slot: "胸甲",
        item: "清算者外套｜EV/ES 符文保護順風甲",
        rarity: "稀有",
        budgetAlt: "平價傳奇首選：科斯普里的意志（Cospri's Will）",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9CYXNldHlwZXMvQm9keURleDAzIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/cc5ba22973/BodyDex03.png",
        shortMods: ["5% 生命轉符文保護", "進潛行得 1 層順風", "12–14% 閃避轉偏斜", "高 EV/ES 基底"],
        early: "高護甲 + 生命",
        mid: "科斯普里的意志過渡",
        end: "高 EV/ES 符文保護＋順風＋偏斜"
      },
      {
        slot: "手套",
        item: "牢固裹手｜異常幅度＋點傷攻速",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvQmFzZXR5cGVzL0dsb3Zlc0RleEludDA0IiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/f43ef07a0c/GlovesDexInt04.png",
        shortMods: ["基底 20% 異常幅度", "物理點傷", "攻速＋暴率＋生命", "維里西姆重鑄加符文保護"],
        early: "攻速 + 生命",
        mid: "物理點傷 + 抗性",
        end: "高異常幅度＋重鑄（頂配可換 Sine Aequo）"
      },
      {
        slot: "鞋子",
        item: "匕足輕鞋｜30% 跑速＋無法被冰凍",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9CYXNldHlwZXMvQm9vdHNEZXhJbnQwMyIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/f36ea8ace2/BootsDexInt03.png",
        shortMods: ["30% 移動速度", "無法被冰凍", "最大生命", "維里西姆重鑄加符文保護"],
        early: "15%+ 跑速鞋",
        mid: "25%+ 跑速 + 抗性",
        end: "30% 跑速免冰凍（頂配可換 Duskblight）"
      },
      {
        slot: "項鍊",
        item: "烈日護身符｜高精魂＋投射物等級",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9CYXNldHlwZXMvQW1iZXJBbXVsZXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b2698b19ad/AmberAmulet.png",
        shortMods: ["高 +精魂（湊 150）", "+2–3 投射物技能", "暴率／暴傷＋生命", "塗油：危險花朵"],
        early: "生命 + 抗性 + 屬性",
        mid: "+精魂 + 投射物等級",
        end: "雙精魂 +3 投射物（頂配塗油骨化）"
      },
      {
        slot: "戒指 1",
        item: "三相戒指｜物理點傷＋全抗＋攻速",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1J1YnlSaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4f0e6f99c1/RubyRing.png",
        shortMods: ["攻擊物理點傷", "最大生命", "全屬性＋攻速", "補齊三抗"],
        early: "生命 + 抗性",
        mid: "物點傷 + 補缺抗",
        end: "高物點傷 + 攻速 + 全抗"
      },
      {
        slot: "戒指 2",
        item: "紫晶戒指｜物理點傷＋混沌抗性",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1RvcGF6UmluZyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/83315d9397/TopazRing.png",
        shortMods: ["基底混沌抗性", "攻擊物理點傷", "最大生命＋全屬性", "補齊剩餘抗性"],
        early: "生命 + 抗性",
        mid: "混抗 + 物理點傷",
        end: "高混抗 + 雙攻擊詞"
      },
      {
        slot: "腰帶",
        item: "重革腰帶｜高生命＋力量＋多護符欄",
        rarity: "稀有",
        tierTag: "進階可換傳奇",
        budgetAlt: "全黃裝即可畢業；低血過殺換「膽小鬼的遺產」、頂配換「魔血」",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvVW5pcXVlcy9NYWdlYmxvb2QiLCJ3IjoyLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/79ac3ce7d3/Mageblood.png",
        shortMods: ["1–3 護符欄", "最大生命＋力量", "補齊三抗／混抗", "低血版換膽小鬼遺產"],
        early: "生命 + 抗性腰帶",
        mid: "生命 + 力量 + 2 護符欄",
        end: "高抗 3 護符欄（過殺版換低血／魔血）"
      },
      {
        slot: "生命藥劑",
        item: "巨型生命藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTGlmZTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/8ed5f669f0/FlaskLife09.png",
        shortMods: ["高即時／持續恢復", "降低充能消耗", "防猝死關鍵"],
        early: "隨時換最高階紅水",
        mid: "洗高恢復量／瞬回",
        end: "高階恢復生命藥劑"
      },
      {
        slot: "魔力藥劑",
        item: "拉維安加之泉（或巨型魔力藥劑）",
        rarity: "傳奇",
        tierTag: "高性價比推薦",
        budgetAlt: "一般高恢復量魔力藥劑（配鮮血之捷魔力偷取即可）",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvVW5pcXVlcy9MYXZpYW5nYXNTcGlyaXQiLCJ3IjoxLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIiwibGV2ZWwiOjF9XQ/ef79cd6b0d/LaviangasSpirit.png",
        shortMods: ["常駐自動回魔", "免手動按藍水", "解決高階技耗魔"],
        early: "一般最高階藍水",
        mid: "靠鮮血之捷偷魔",
        end: "有閒錢換拉維安加之泉"
      },
      {
        slot: "護符組合",
        item: "黃金護符 / 止血護符 / 堅石護符",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ2hhcm1zL1VuaXF1ZXMvVGhhd2luZ1VuaXF1ZUNoYXJtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/310b095659/ThawingUniqueCharm.png",
        shortMods: ["解流血＋防暈眩", "提升物品稀有度", "終局換傳奇護符"],
        early: "撿到止血／堅石就裝",
        mid: "三槽解異常＋稀有度",
        end: "過殺版換英雄之血／烏托邦／萌芽希望"
      },
      {
        slot: "核心珠寶（3 顆翠綠）",
        item: "稀有翠綠珠寶（穿刺＋異常幅度＋暴傷）",
        rarity: "稀有",
        tierTag: "進階強化",
        budgetAlt: "先買雙詞（穿刺幅度＋異常幅度）黃珠寶，頂配再補信念稜鏡（迴旋之刃等級）與蒼白君主",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvSmV3ZWxzL1VuaXF1ZXMvUHJpc21PZkJlbGllZiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2b712e8d07/PrismOfBelief.png",
        shortMods: ["8–12% 穿刺幅度", "8–12% 異常幅度", "異常傷害快 4–6%", "12–18% 暴擊傷害"],
        early: "前期免買",
        mid: "補雙詞翠綠珠寶",
        end: "3 顆四詞翠綠（頂配加信念稜鏡／蒼白君主）"
      }
    ],
    passiveHighlights: {
      keystones: ["無綁定關鍵天賦（走生命＋閃避＋ES＋高符文保護＋偏斜＋毒物免疫，非 CI）"],
      clusters: [
        "穿刺劇毒核心：潰爛傷口（每層穿刺 +1% 中毒幅度）、疊加毒素／構築毒素（+2 中毒上限）、低容忍（對未中毒 +60% 中毒幅度）、致殘毒素。",
        "投射物與偷襲：分裂射擊（+1 分岔投射物）、鋒銳風暴（20% 雙倍匕首投射物）、凋零之刃（偷襲上凋零）、殺手本能。",
        "生存與免疫：幽靈結界、欺詐面具、閃避轉偏斜大點、毒物耐受（免疫中毒）。"
      ],
      order: [
        { step: 1, level: "Lv 1～25", title: "暗影起點 (SIX) 出發：匕首與基礎毒素", nodes: "匕首基礎傷害、偷襲、前期中毒與穿刺節點", tip: "從右上暗影起點出發，先把揮刀手感與基礎毒傷拉起來。", focus: { x: -40, y: 25, scale: 2.0 } },
        { step: 2, level: "Lv 25～50", title: "穿刺上限與劇毒疊加核心圈", nodes: "潰爛傷口、疊加毒素、構築毒素、低容忍、嗜血毒素", tip: "配合第 1～2 次昇華「瑪莉嘉羅工坊」，讓毒蛇打擊爆發成型。", focus: { x: -160, y: 90, scale: 2.1 } },
        { step: 3, level: "Lv 50～75", title: "投射物分岔與閃避／ES／偏斜轉型", nodes: "分裂射擊、鋒銳風暴、幽靈結界、欺詐面具、偏斜大點", tip: "Lv 41+ 換穿閃避／ES 裝後補齊防禦與迴旋之刃投射物清圖。", focus: { x: -185, y: -45, scale: 2.1 } },
        { step: 4, level: "Lv 75～100", title: "毒物免疫與昇華洗「專業規劃」收尾", nodes: "毒物耐受、殺手本能、高暴傷大點；昇華第 4 點洗專業規劃", tip: "達成免疫中毒與穩定潛行冷卻循環，挑戰 T15 異圖與巔峰頭目。", focus: { x: -240, y: 130, scale: 2.1 } }
      ]
    }
  }
];
