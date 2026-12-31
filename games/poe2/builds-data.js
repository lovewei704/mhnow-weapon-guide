/*
 * Path of Exile 2 (流亡黯道 2) — 多流派攻略資料庫（含官方圖示與互動連線說明）
 * ----------------------------------------------------------------------
 * 擴充方式：在 window.POE2_BUILDS 新增一筆物件即可。
 * 圖片與說明會自動從 window.POE2_ICONS / window.POE2_GEM_INFO 對應（也可個別指定 icon）。
 */
window.POE2_META = {
  version: "1.0 Conquerors of Wraeclast",
  updatedAt: "2026-12-31",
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
  "裂碎刺刃": "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvR2Vtcy9OZXcvU2hhZG93SmFnZ2VkRWRnZVNraWxsR2VtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/eb8b95543d/ShadowJaggedEdgeSkillGem.png",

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
  "穿刺": { role: "疊加穿刺", desc: "額外累積穿刺層數，放大潛影撤離的收割傷害。" }
};

window.POE2_BUILDS = [
  {
    id: "chronomancer-cold-staff",
    name: "時空幻術師｜冰系長杖 CI",
    shortName: "時空冰杖 CI",
    portrait: window.POE2_ICONS["時空幻術師"],
    treeImage: "./assets/tree-chronomancer.png",
    treeUrl: "https://poe.ninja/zh-tw/poe2/builds/conquerorsofwraeclast/character/DonutChrist-3551/%D0%93%D1%80%D1%8F%D0%B7%D0%BD%D1%83%D0%BB%D1%8C%D0%BA%D0%B0%D0%9F%D0%BB%D1%8E%D1%81%D0%92%D0%BE%D0%BD%D1%8E%D1%87%D0%BA%D0%B0/passive-tree",
    baseClass: "女術士 (Sorceress)",
    ascendancy: "時空幻術師 (Chronomancer)",
    weaponMode: "雙手法杖 (Staff)",
    damageType: "冰冷法術／觸發",
    difficulty: "入門友善（轉 CI 需中期裝）",
    accent: "sky",
    league: "Conquerors of Wraeclast",
    reference: {
      character: "ГрязнулькаПлюсВонючка",
      account: "DonutChrist#3551",
      level: 98,
      url: "https://poe.ninja/zh-tw/poe2/builds/conquerorsofwraeclast/character/DonutChrist-3551/%D0%93%D1%80%D1%8F%D0%B7%D0%BD%D1%83%D0%BB%D1%8C%D0%BA%D0%B0%D0%9F%D0%BB%D1%8E%D1%81%D0%92%D0%BE%D0%BD%D1%8E%D1%87%D0%BA%D0%B0#i=2&search=class%3DChronomancer%26traits%3D!Chaos%252CCold%26weaponmode%3DStaff%26max-life%3D1"
    },
    tags: ["冰冷", "法杖", "異靈之體 CI", "異常觸發", "彗星", "控場"],
    summary: "前期用「冰霜新星＋寒霜爆＋冰牆」輕鬆控場推圖；終局轉「異靈之體（1 血高護盾）＋異常自動砸彗星＋雙減速」。",
    warning: "前期千萬不要點「異靈之體（CI）」！護盾不夠厚點了會變 1 血紙片人。先用「生命＋能量護盾」過渡，進輿圖裝成型再洗點。",
    beginnerGemTip: {
      title: "新手切輔助石找不到攻略寫的「II 階輔助」？",
      points: [
        "尾數帶「II」的輔助寶石屬於較高階未切割輔助石，前期先拿低階版本（或建議項目裡的同類型輔助）過渡即可。",
        "如果「建議項目」分頁沒看到需要的寶石，記得點畫面右上角的「全部有效」或左下角「所有寶石」找。",
        "前期冰系法師優先拿：增加施法速度／範圍／冰傷／魔力回復的輔助即可順順推進。"
      ]
    },
    comboSteps: [
      { skill: "寒霜爆", label: "先丟降冰抗" },
      { skill: "冰牆", label: "卡怪擋投射物" },
      { skill: "冰霜新星", label: "清圖＋冰凍" },
      { skill: "彗星", label: "異常自動觸發轟炸" }
    ],
    bossComboSteps: [
      { skill: "寒霜爆", label: "王腳下先降冰抗" },
      { skill: "冰牆", label: "圍王引爆疊異常" },
      { skill: "迸裂", label: "收割冰凍產痕跡" },
      { skill: "彗星", label: "連續觸發單體爆發" }
    ],
    scorecard: {
      budget: "開荒 0E → 啟動 15E → 轉 CI 3D → 畢業 40D+",
      ratings: [
        { label: "清圖速度", score: 4 },
        { label: "打王爆發", score: 5 },
        { label: "生存硬度", score: 5 },
        { label: "新手友善", score: 4 }
      ],
      pros: [
        "冰凍＋時空減速雙控場，拓荒跟高階圖容錯率極高",
        "終局 CI 直接免疫混沌與流血，不怕毒地板秒殺",
        "異常觸發彗星視覺爽度高、單體與群怪通吃"
      ],
      cons: [
        "精魂需求高（終局 186），過渡期胸甲與項鍊要特別挑",
        "護盾未達標前絕不能硬點 CI，轉型有明確門檻",
        "法術迴響與觸發初期較吃魔力回復"
      ],
      breakpoints: [
        { label: "三元素抗性", target: "75% 滿抗", note: "第三章起必達，免得被秒" },
        { label: "精魂門檻", target: "150～186", note: "胸甲＋項鍊湊出異常觸發＋瀆神" },
        { label: "轉 CI 護盾線", target: "ES 3,000+", note: "未達標前維持生命＋ES 過渡" },
        { label: "武器優先", target: "+法術等級", note: "比純 % 法傷提升更有感" }
      ],
      weaponSwap: {
        set1: "主手極寒長杖（+法術等級、冰凍裂片、主力輸出）",
        set2: "無需副套武器（單長杖全自動循環，操作簡單）"
      },
      vendorRegex: [
        { label: "前期商店找「好長杖」", regex: "法術技能|冰冷|施法速度|法術傷害" },
        { label: "前期商店找「跑速鞋／防具」", regex: "移動速度|能量護盾|最大生命|抗性" }
      ],
      swapTrigger: {
        title: "什麼時候才能轉「異靈之體 (CI) ＋ 異常觸發彗星」？",
        conditions: [
          "全身純能量護盾（頭／衣／鞋）到位，脫離血量後總 ES 至少達 2,800～3,000+",
          "精魂上限達 150+（能同時開「元素異常狀態時施放」＋回魔或減速光環）",
          "魔力回復穩住（拿到「拉維安加之泉」或天賦＋魔力痕跡不會放兩招就乾）"
        ]
      },
      faq: [
        { q: "為什麼前期放幾招冰霜新星就沒魔？", a: "先開「魔力痕跡」（第一顆精魂寶石），冰霜新星連「秘能波動」，章節支線選「明晰之劇毒藥水（+25% 魔力回復）」，中期買到拉維安加之泉就徹底解放。" },
        { q: "為什麼我打王一直暴斃？", a: "先檢查 3 件事：① 火冰電三抗有沒有 75%？② 是不是護盾還沒 3,000 就偷點了「異靈之體 (CI)」？③ 第一、二次昇華務必先拿「巔峰時刻（減速 20%）」與「迷蹤形態（延遲結算防秒殺）」。" },
        { q: "買不起信仰棱鏡／蒼白君主／水井之心怎麼辦？", a: "這三顆都是終局追夢珠寶，完全不是啟動必需品！過渡期插 1～5E 的「+最大能量護盾＋範圍效果」稀有藍寶石就能順刷高階圖。" },
        { q: "絲克瑪試煉（榮譽值）好難過怎麼辦？", a: "冰牆直接放在通道口擋遠程怪＋巔峰時刻 20% 減速＋冰霜新星控場，幾乎不會掉榮譽值；打王前先貼寒霜爆再繞圈丟冰牆即可。" }
      ]
    },
    gemTiers: {
      skill: [
        { tier: "Tier I", gem: "寒霜爆", action: "必切（開局破冰抗）", desc: "打菁英與王先放一顆，大幅降低敵人冰冷抗性並補爆發；冰凍裂片靠冰系長杖自帶免費放。" },
        { tier: "Tier I～III", gem: "冰霜新星", action: "必切（主力清圖）", desc: "解鎖後立刻當主力清怪技能，搭配冰凍控場非常安全；Tier II 沒新技能就直接拿來升級它。" },
        { tier: "Tier III～V", gem: "冰牆", action: "必切（卡怪擋招）", desc: "擋遠程投射物、把王卡住，打破還會爆開補傷害，拓荒與試煉神技。" },
        { tier: "Tier V～VII", gem: "迸裂", action: "補切（收割＋產痕跡）", desc: "收尾受冰冷影響的目標並產生痕跡；其餘高階技能石持續升級冰霜新星／寒霜爆。" },
        { tier: "Tier XI～XIII", gem: "彗星", action: "終局核心（插觸發器）", desc: "拿到後先留著升級，等精魂達 150+ 再插進「元素異常狀態時施放」自動砸下。" }
      ],
      support: [
        { tier: "Tier I", gem: "秘能波動", target: "連「冰霜新星」", desc: "前期第一顆首選！同時給施法速度與魔力回復，解決法師缺魔痛點。" },
        { tier: "Tier I～II", gem: "短引線 II", target: "連「寒霜爆」", desc: "先切低階短引線，縮短寒霜爆引爆延遲，清圖不再乾等。" },
        { tier: "Tier II～III", gem: "細思施法", target: "連「冰霜新星／冰牆」", desc: "直接拉高法術傷害倍率；找不到記得點右上角「全部有效」。" },
        { tier: "Tier III", gem: "冷卻時間恢復 II", target: "連「寒霜爆／冰牆」", desc: "先拿低階冷卻恢復與「過剩 I」，大幅加快寒霜爆與冰牆循環。" },
        { tier: "Tier IV", gem: "增幅光環 II", target: "連「冰霜新星」", desc: "搭配「法術迴響」、「豐沛痕跡／和諧痕跡」，把清圖範圍跟回魔循環拉滿。" },
        { tier: "Tier V / 終局", gem: "冰冷專精", target: "連「冰霜新星／觸發器」", desc: "補「冰冷專精 (+1 等)」、「秘能爆發」、「無盡能量 II」、「效率 II」完成終局六連。" }
      ],
      spirit: [
        { tier: "第 1 顆 (30 精魂)", gem: "魔力痕跡", action: "必先開（續航）", desc: "前期最缺魔，先開這顆並按 G 右鍵啟用，撿場上痕跡穩定回魔。" },
        { tier: "第 2 顆 (60 精魂)", gem: "虹吸元素", action: "中期補開", desc: "搭配痕跡輔助強化元素循環。" },
        { tier: "第 3 顆 (90 精魂)", gem: "卡爾葛之痕", action: "中期補開", desc: "放大常駐痕跡效益。" },
        { tier: "過渡 (150 精魂)", gem: "瀆神", action: "連「時空鎖鏈」", desc: "占用 60 精魂，把時空鎖鏈變成全場減速光環，安全度直接封頂。" },
        { tier: "終局 (186 精魂)", gem: "元素異常狀態時施放", action: "連「彗星」", desc: "基礎保留 100 精魂（項鍊賦予或切寶石），搭配「爆炸轉化」完成終局自動轟炸。" }
      ]
    },
    stats: [
      { label: "生命", value: "1", note: "CI 異靈之體" },
      { label: "能量護盾", value: "4,380", note: "充能 547/秒" },
      { label: "符文保護", value: "845", note: "符鍛防具底" },
      { label: "魔力", value: "865", note: "回復 72/秒" },
      { label: "精魂", value: "186", note: "光環＋觸發" },
      { label: "火/冰/電/混抗", value: "75/77/76/100%", note: "混抗免疫" },
      { label: "力/敏/智", value: "22/58/157", note: "主撐智慧" },
      { label: "跑速 / 稀有度", value: "135% / 45%", note: "球 3/3/3" },
      { label: "有效生命池", value: "18k EHP", note: "混傷無限" }
    ],
    questRewards: [
      { name: "太陽部落聖物", effect: "+30% 護符持續時間、+1 護符欄" },
      { name: "明晰之劇毒藥水", effect: "+25% 魔力回復率" },
      { name: "萊基亞塔的教誨", effect: "護甲 15% 套元素、ES 充能加快 12%" },
      { name: "三抗刺青", effect: "火／冰／電抗性各 +5%" },
      { name: "正義女神", effect: "+30% 藥劑的魔力恢復" }
    ],
    ascendancyOrder: [
      { order: 1, name: "巔峰時刻", phase: "第 1 次昇華（2 點）", effect: "存在範圍內的敵人減緩 20%。", reason: "前期拓荒超安全，閃王招容錯率暴增。" },
      { order: 2, name: "迷蹤形態", phase: "第 2 次昇華（4 點）", effect: "承受 30% 更少傷害，4 秒後再承受剩餘 30%。", reason: "把重擊拆開結算，大幅防止被秒殺。" },
      { order: 3, name: "循環往復", phase: "第 3 次昇華（6 點）", effect: "法術 20% 機率迴響／重複施放。", reason: "中後期輸出與冰凍頻率直接起飛。" },
      { order: 4, name: "流沙沙漏", phase: "第 4 次昇華（8 點）", effect: "賦予技能「時間之沙」。", reason: "完整解鎖終局冷卻與爆發循環。" }
    ],
    roadmap: [
      {
        id: "cs-p1",
        phase: "前期",
        levelRange: "Lv 1～35",
        title: "冰系長杖開荒・先求控場與不斷魔",
        goal: "穩推第一～二章，用冰霜新星＋寒霜爆＋冰牆建立安全清圖節奏，別碰 CI。",
        checklist: [
          "裝備內建「冰凍裂片」的冰系長杖，前期遠程免費補刀。",
          "優先切齊：冰霜新星、寒霜爆、冰牆。",
          "輔助先連：增幅光環、秘能波動、細思施法、霜咬、冷卻時間恢復。",
          "拿到精魂寶石，第一顆先開「魔力痕跡」解決缺魔。",
          "天賦先走「法術／冰冷傷 → 能量護盾 → 魔力回復」。",
          "每次回城逛商店找「+法術等級長杖」與「跑速鞋」。",
          "高階通貨（C / E）全部先存起來不要亂砸。"
        ],
        gearFocus: "長杖：+法術等級 > 法傷 > 施速；防具：生命 > 抗性 > ES。"
      },
      {
        id: "cs-p2",
        phase: "中期",
        levelRange: "Lv 35～65",
        title: "昇華成型・三抗拉滿與痕跡循環",
        goal: "完成第 1～3 次昇華，火冰電抗性撐滿 75%。",
        checklist: [
          "昇華依序：巔峰時刻 → 迷蹤形態 → 循環往復。",
          "補上「迸裂」協助清場與產痕跡。",
          "精魂足夠時補開「虹吸元素」與「卡爾葛之痕」。",
          "天賦點出「無盡暴雪 (+1 冰冷技能)」、「毀壞」、「秘術痕跡」。",
          "支線永久獎勵拿滿（護符欄、回魔、三抗刺青）。"
        ],
        gearFocus: "頭／衣／鞋開始改挑高 ES 底；項鍊找「+精魂」。"
      },
      {
        id: "cs-p3",
        phase: "過渡",
        levelRange: "Lv 65～85",
        title: "初入輿圖・啟動「異常觸發彗星」與轉 CI",
        goal: "湊齊精魂（150～186）與高 ES 裝，正式切換成目標流派骨架。",
        checklist: [
          "開起「元素異常狀態時施放 + 彗星」與「瀆神 + 時空鎖鏈」。",
          "入手過渡暗金：「拉維安加之泉」＋「馬雷葛蘿的血染手套」。",
          "確認全身 ES 夠厚後，再洗點開啟「異靈之體 (CI)」。",
          "天賦補齊「堅忍屏障、強化屏障、純淨能量」與 ES 暈眩門檻。"
        ],
        gearFocus: "換高階極寒長杖；鞋子務必找「無法被冰凍」。"
      },
      {
        id: "cs-p4",
        phase: "終局",
        levelRange: "Lv 85～100",
        title: "完全體畢業・極限拉高技能等級",
        goal: "對標參考角色 Lv 98：技能 30+ 等、ES 4,300+、連環彗星轟炸。",
        checklist: [
          "長杖目標 +5 冰冷法術等級＋鑲嵌 +1 全部法術符文。",
          "虛無護身符：+44 精魂、+4 全部法術、自帶異常觸發、塗油「統御」。",
          "畢業珠寶：蒼白君主的號令、信仰棱鏡 (冰霜新星 +2)、水井之心。",
          "完成第 4 次昇華「流沙沙漏」。"
        ],
        gearFocus: "護符齊全（斧頭之隕＋貝伊拉的悲痛）、手套插「柯戈的邪眼」。"
      }
    ],
    skills: [
      { name: "冰霜新星", type: "主動法術", stage: "前期", spirit: 0, note: "Lv 35・主力清圖與冰凍", supports: ["秘能波動", "霜咬 II", "細思施法", "增幅光環 II", "冰冷專精"] },
      { name: "寒霜爆", type: "主動法術", stage: "前期", spirit: 0, note: "Lv 30・破冰抗＋爆發", supports: ["法術迴響", "過剩 I", "短引線 II", "冷卻時間恢復 II", "冰凍"] },
      { name: "冰牆", type: "主動法術", stage: "前期", spirit: 0, note: "Lv 32・卡怪擋招＋引爆", supports: ["細思施法", "秘能爆發", "法術迴響", "審慎", "冷卻時間恢復 II"] },
      { name: "冰凍裂片", type: "武器賦予", stage: "前期", spirit: 0, note: "極寒長杖自帶遠程補刀", supports: [] },
      { name: "魔力痕跡", type: "精魂保留", stage: "前期", spirit: 30, note: "前期不斷魔首選", supports: ["豐沛痕跡 II", "和諧痕跡 II", "痕跡強度"] },
      { name: "迸裂", type: "主動法術", stage: "中期", spirit: 0, note: "Lv 30・引爆並產痕跡", supports: ["和諧痕跡 II", "豐沛痕跡 II", "增幅光環 II", "細思施法"] },
      { name: "虹吸元素", type: "精魂保留", stage: "中期", spirit: 30, note: "強化元素痕跡循環", supports: ["豐沛痕跡 II", "冰冷專精", "和諧痕跡 II"] },
      { name: "卡爾葛之痕", type: "精魂保留", stage: "中期", spirit: 30, note: "放大痕跡增益", supports: ["和諧痕跡 II", "豐沛痕跡 II", "痕跡強度"] },
      { name: "爆炸轉化", type: "精魂觸發", stage: "過渡", spirit: 30, note: "自動觸發額外爆炸", supports: ["莫里根的洞察", "仲裁者的燃灼", "增幅光環 II", "秘能爆發"] },
      { name: "瀆神", type: "精魂光環", stage: "過渡", spirit: 60, note: "時空鎖鏈光環化", supports: ["時空鎖鏈", "儀式詛咒", "緩速強度", "增幅光環 II"] },
      { name: "元素異常狀態時施放", type: "項鍊觸發", stage: "終局", spirit: 100, note: "核心觸發連環彗星", supports: ["彗星", "無盡能量 II", "秘能爆發", "維里西姆強化", "效率 II"] },
      { name: "閃電淨化", type: "腰帶賦予", stage: "終局", spirit: 0, note: "補穩電抗", supports: [] }
    ],
    gear: [
      {
        slot: "武器（長杖）",
        item: "劇痛 禁域｜極寒長杖",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9Ud29IYW5kV2VhcG9ucy9TdGF2ZXMvQmFzZXR5cGVzL1N0YWZmMDIiLCJ3IjoxLCJoIjo0LCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/39b0c10007/Staff02.png",
        shortMods: ["+6 法術總等級", "73% 更多法傷", "額外 58% 電傷", "+44% 施速"],
        early: "商店撿 +法術等級",
        mid: "高法傷 + 施速長杖",
        end: "+5 冰冷 +1 全部符文"
      },
      {
        slot: "頭盔",
        item: "精魂 護冠｜符鍛瑪格思頭冠",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL0Jhc2V0eXBlcy9IZWxtZXRJbnQxMSIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/97fc173895/HelmetInt11.png",
        shortMods: ["ES 404", "保護 160", "+27% 暴擊率", "電抗37 / 冰抗40"],
        early: "生命 + 抗性",
        mid: "ES 200+ + 抗性",
        end: "高 ES + 保護 + 暴率"
      },
      {
        slot: "胸甲",
        item: "遺忘 護障｜符鍛惡毒長袍",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9CYXNldHlwZXMvQm9keUludDAzIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/72f888e8c2/BodyInt03.png",
        shortMods: ["ES 416", "保護 464", "+42 精魂", "火/電/冰抗"],
        early: "生命 + 三抗",
        mid: "ES + +精魂",
        end: "高 ES + 保護 + 42 精魂"
      },
      {
        slot: "手套",
        item: "馬雷葛蘿的血染手套",
        rarity: "傳奇",
        tierTag: "進階推薦",
        budgetAlt: "抗性＋生命＋ES 稀有手套",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvVW5pcXVlcy9NYWxpZ2Fyb3NWaXJ0dW9zaXR5IiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/08f6808733/MaligarosVirtuosity.png",
        shortMods: ["暴傷固定 250%", "冰穿 12%", "+30% 暴擊率", "柯戈的邪眼"],
        early: "抗性 + 生命 ES 手",
        mid: "補暴率或直接買",
        end: "傳奇本體 + 邪眼"
      },
      {
        slot: "鞋子",
        item: "毀滅 風喚｜符鍛絲克瑪便鞋",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9CYXNldHlwZXMvQm9vdHNJbnQwNiIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/0fe23f857a/BootsInt06.png",
        shortMods: ["+40% 跑速", "ES 218 / 保護 221", "無法被冰凍", "火32 / 電26"],
        early: "15%+ 跑速鞋",
        mid: "25%+ 跑速 + 抗性",
        end: "40% 跑速 + 免冰凍"
      },
      {
        slot: "項鍊",
        item: "暴風 護鏈｜虛無護身符",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9CYXNldHlwZXMvQWJzZW50QW11bGV0IiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4f9543d85e/AbsentAmulet.png",
        shortMods: ["+4 全部法術", "+44 精魂", "+33% 暴率", "塗油：統御"],
        early: "生命 + 抗性 + 智",
        mid: "+精魂 + 法術等級",
        end: "自帶異常觸發虛無鍊"
      },
      {
        slot: "戒指 1",
        item: "巨獸 之旋｜裂痕戒指",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL0JyZWFjaFJpbmciLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/cffe574bd0/BreachRing.png",
        shortMods: ["+35% 法傷", "+23% 施速", "+32% 法術暴率", "+25 智慧"],
        early: "抗性 + 生命",
        mid: "施速 + 魔力 + 抗",
        end: "40% 品質裂痕戒"
      },
      {
        slot: "戒指 2",
        item: "命運 魂掌｜珍珠戒指",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1BlYXJsUmluZyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/5d008028ac/PearlRing.png",
        shortMods: ["+174 魔力", "+34% 法傷", "+15% 魔耗效用", "火26 / 冰24"],
        early: "抗性 + 魔力回復",
        mid: "魔力 + 施速 + 抗",
        end: "範圍 + 魔耗效用"
      },
      {
        slot: "腰帶",
        item: "冷酷 護腰環｜重革腰帶",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvQmFzZXR5cGVzL0JlbHQwOSIsInciOjIsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/3299e86495/Belt09.png",
        shortMods: ["閃電淨化光環", "2 護符欄", "+49% 藥劑法傷", "火17 / 冰39"],
        early: "生命 + 抗性",
        mid: "抗性 + 2 護符欄",
        end: "閃電淨化 + 冷卻恢復"
      },
      {
        slot: "生命藥劑",
        item: "終極生命藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTGlmZTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/8ed5f669f0/FlaskLife09.png",
        shortMods: ["3秒回 1,824", "+68% 恢復量", "+62% 充能"],
        early: "隨時換最高階紅水",
        mid: "洗高恢復量／瞬回",
        end: "終極生命藥劑"
      },
      {
        slot: "魔力藥劑",
        item: "拉維安加之泉",
        rarity: "傳奇",
        tierTag: "高性價比必買",
        budgetAlt: "高階回復魔力藥劑＋魔力痕跡",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvVW5pcXVlcy9MYXZpYW5nYXNTcGlyaXQiLCJ3IjoxLCJoIjoyLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIiwibGV2ZWwiOjF9XQ/ef79cd6b0d/LaviangasSpirit.png",
        shortMods: ["常駐回魔", "每2秒回51", "免手動喝"],
        early: "一般最高階藍水",
        mid: "有錢優先入手",
        end: "搭天界調劑天賦"
      },
      {
        slot: "生命藥劑",
        item: "終極生命藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTGlmZTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/8ed5f669f0/FlaskLife09.png",
        shortMods: ["3秒回 1,877", "+70% 恢復量", "-23% 充能消耗"],
        early: "隨時換最高階紅水",
        mid: "洗高恢復量／減消耗",
        end: "終極生命藥劑"
      },
      {
        slot: "魔力藥劑",
        item: "終極魔力藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTWFuYTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/ff9d3e75d9/FlaskMana09.png",
        shortMods: ["3秒回 618", "+66% 恢復量", "-28% 充能消耗"],
        early: "隨時換最高階藍水",
        mid: "洗高恢復量／減消耗",
        end: "終極魔力藥劑"
      },
      {
        slot: "護符組合",
        item: "斧頭之隕 / 黃金 / 貝伊拉的悲痛",
        rarity: "傳奇",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ2hhcm1zL1VuaXF1ZXMvU2lsdmVyVW5pcXVlQ2hhcm0iLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b1ede8589d/SilverUniqueCharm.png",
        shortMods: ["免緩速＋猛攻", "免點燃地面", "+15% 稀有度"],
        early: "撿到免異常就裝",
        mid: "補斧頭之隕",
        end: "三槽全傳奇護符"
      },
      {
        slot: "核心珠寶",
        item: "信仰棱鏡 / 蒼白君主 / 水井之心",
        rarity: "傳奇",
        tierTag: "終局追夢選配",
        budgetAlt: "1～5E 稀有藍寶石（+ES／範圍）",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvSmV3ZWxzL1VuaXF1ZXMvUHJpc21PZkJlbGllZiIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/2b712e8d07/PrismOfBelief.png",
        shortMods: ["冰霜新星 +2", "冰冷技能 +1", "無視敵冰抗", "+18% ES 藍寶"],
        early: "隨便放 ES/抗性",
        mid: "ES + 範圍藍寶石",
        end: "三顆傳奇畢業珠寶"
      }
    ],
    passiveHighlights: {
      keystones: ["異靈之體 (Chaos Inoculation)：最大生命 1、免疫混沌與流血（終局 ES 夠高再點！）"],
      clusters: [
        "護盾核心：堅忍屏障 (+50% ES)、強化屏障 (+25% ES)、純淨能量 (+30% ES)，合計 +286% 最大 ES。",
        "冰冷輸出：無盡暴雪 (+1 冰冷技能)、冰凍上限、強化灌注、毀壞 (+35% 範圍傷)、暴擊超載。",
        "觸發續航：活力 (+40% 觸發傷)、高效銘文 (+20% 保留效用)、秘術痕跡、時間專精 (+16% 冷卻恢復)。"
      ],
      order: [
        { step: 1, level: "Lv 1～25", title: "起點往正上方走：法術傷與回魔", nodes: "原始力量 → 魔力回復／消耗效用", tip: "前期先拿穩定輸出跟不斷魔，讓冰霜新星順放。", focus: { x: 0, y: 120, scale: 2.1 } },
        { step: 2, level: "Lv 25～50", title: "繼續往上與左分岐：冰冷與範圍", nodes: "無盡暴雪 (+1 冰冷技能)、毀壞 (+35% 範圍傷)", tip: "拉大冰霜新星與寒霜爆的清圖範圍與傷害。", focus: { x: 25, y: 210, scale: 2.2 } },
        { step: 3, level: "Lv 50～70", title: "右上延伸：冰凍灌注與暴擊", nodes: "冰凍上限、強化灌注、暴擊超載", tip: "準備進入異圖前把暴擊與異常頻率撐起來。", focus: { x: -130, y: 195, scale: 2.2 } },
        { step: 4, level: "Lv 70～85", title: "頂部與左側：能量護盾與保留", nodes: "堅忍屏障、強化屏障、純淨能量、高效銘文", tip: "全身高 ES 裝準備好之後，再點關鍵天賦「異靈之體 (CI)」。", focus: { x: 10, y: 255, scale: 2.1 } },
        { step: 5, level: "Lv 85～100", title: "中央昇華輪與觸發收尾", nodes: "巔峰時刻 → 迷蹤形態 → 循環往復 → 流沙沙漏／活力", tip: "搭配精魂觸發「彗星」，完成終局循環。", focus: { x: 0, y: -10, scale: 2.6 } }
      ]
    }
  },
  {
    id: "infiltrator-dual-dagger",
    name: "潛伏者｜雙持匕首 冰凍穿刺",
    shortName: "潛伏雙匕首",
    portrait: window.POE2_ICONS["潛伏者"],
    treeImage: "./assets/tree-infiltrator.png",
    treeUrl: "https://poe.ninja/zh-tw/poe2/builds/conquerorsofwraeclast/character/Kajean-2088/KajeanWeeb/passive-tree",
    baseClass: "暗影刺客 (Shadow)",
    ascendancy: "潛伏者 (Infiltrator)",
    weaponMode: "雙持匕首 (Dual Dagger)",
    damageType: "物理／冰冷／穿刺／偷襲",
    difficulty: "操作型（連招＋閃躲）",
    accent: "emerald",
    league: "Conquerors of Wraeclast",
    reference: {
      character: "KajeanWeeb",
      account: "Kajean#2088",
      level: 99,
      url: "https://poe.ninja/zh-tw/poe2/builds/conquerorsofwraeclast/character/Kajean-2088/KajeanWeeb#i=4&search=class%3DInfiltrator%26weaponmode%3DDual%2BDagger"
    },
    tags: ["雙持匕首", "偷襲", "穿刺", "冰凍", "高閃避", "偏斜"],
    summary: "暗影斗篷進潛行觸發偷襲爆發，主手「寒冬嚙蝕」必冰凍疊穿刺，再用潛影撤離收割與冰霜之捷連爆。",
    warning: "參考角色含「魔血 (Mageblood)」、「蒼白君主」等頂級裝備，請照階段過渡切勿硬湊。",
    beginnerGemTip: {
      title: "新手切輔助石找不到「疾速攻擊 II／近身戰 II」？",
      points: [
        "這兩顆分別要到高階（近身戰 I 為 Tier III、疾速攻擊 II 為 Tier IV、近身戰 II 為 Tier V）才會亮起來，剛開局只有 Tier I 看不到是正常的。",
        "Tier I 輔助石（匕首刺擊）建議先從「建議項目」切：弱點感知 或 穿刺利刃 I（也能先選野性殘暴 I 過渡）。",
        "如果「建議項目」沒看到攻略寫的寶石，記得點畫面右上角的「全部有效」或左下角「所有寶石」分頁搜尋。"
      ]
    },
    comboSteps: [
      { skill: "暗影斗篷", label: "進潛行" },
      { skill: "匕首刺擊", label: "偷襲必冰凍" },
      { skill: "夜刃", label: "自動觸發補傷" },
      { skill: "潛影撤離", label: "提取穿刺收割" }
    ],
    bossComboSteps: [
      { skill: "蝠翼薄霧", label: "切武器組 II 疊穿刺" },
      { skill: "暗影斗篷", label: "進潛行等爆發窗" },
      { skill: "匕首刺擊", label: "偷襲必冰凍 5 層穿刺" },
      { skill: "潛影撤離", label: "一次提取收割＋禁療" }
    ],
    scorecard: {
      budget: "開荒 0E → 核心匕首 20E → 進階 8D → 魔血畢業 80D+",
      ratings: [
        { label: "清圖速度", score: 5 },
        { label: "打王爆發", score: 5 },
        { label: "生存硬度", score: 4 },
        { label: "新手友善", score: 3 }
      ],
      pros: [
        "171% 高跑速＋暗影斗篷擊殺重置，刷圖節奏極快極帥",
        "閃避 64%＋偏斜 54%＋替死鬼 20% 分傷，機體意外地硬",
        "寒冬嚙蝕「偷襲必冰凍＋5 層穿刺」機制連動爆發力驚人"
      ],
      cons: [
        "近戰操作流，站著硬吃王招容易暴斃，需練翻滾與節奏",
        "進終局前需存錢買核心主手傳奇「寒冬嚙蝕」啟動質變",
        "參考角色含魔血 (Mageblood) 等天價追夢裝，過渡裝要分清"
      ],
      breakpoints: [
        { label: "四系抗性", target: "火冰電混 75%", note: "近戰貼臉必備，混抗中期開始補" },
        { label: "精魂門檻", target: "150 精魂", note: "開滿冰霜之捷＋鬼魂之舞＋風魔舞者" },
        { label: "核心啟動裝", target: "寒冬嚙蝕", note: "沒買到前先用高物傷雙匕首過渡" },
        { label: "胸甲關鍵詞", target: "閃避轉偏斜", note: "生存面從脆皮變硬漢的分水嶺" }
      ],
      weaponSwap: {
        set1: "主手「寒冬嚙蝕」＋副手高 DPS 稀有匕首（刷圖清怪＋偷襲冰凍）",
        set2: "「貝爾蒙德之災」（打王切換放蝠翼薄霧疊穿刺、提取回血並禁療）"
      },
      vendorRegex: [
        { label: "前期商店找「高傷匕首」", regex: "物理傷害|攻擊速度|暴擊|攻擊技能" },
        { label: "前期商店找「跑速鞋／閃避裝」", regex: "移動速度|閃避|最大生命|抗性" }
      ],
      swapTrigger: {
        title: "什麼時候才轉「寒冬嚙蝕冰凍穿刺」完全體？",
        conditions: [
          "已買到主手傳奇「寒冬嚙蝕（Winter's Bite）」，且副手有一把高物理 DPS 匕首",
          "已切出 Tier VII「潛影撤離」並開啟「冰霜之捷」",
          "完成第 2 次昇華拿到「完美犯罪（替死鬼分傷）」，三抗達 75%"
        ]
      },
      faq: [
        { q: "剛開局切輔助石，為什麼找不到攻略寫的「疾速攻擊 II / 近身戰 II」？", a: "因為你現在手上的是 Tier I 輔助石！近身戰 I 要 Tier III、疾速攻擊 II 要 Tier IV、近身戰 II 要 Tier V 才會亮。前期先點「建議項目」裡的『弱點感知』或『穿刺利刃 I』，或切右上角『全部有效』找其他輔助。" },
        { q: "買不起「魔血 (Mageblood)」跟「蒼白君主」能玩嗎？", a: "完全可以！魔血只是終局夢想裝，95% 的強度來自『寒冬嚙蝕＋高閃避偏斜胸甲＋昇華替死鬼』。腰帶用 5E 買一條「高生命＋雙抗＋2 護符欄」黃裝就非常夠打高階圖。" },
        { q: "近戰貼臉打王一直死怎麼辦？", a: "不要貪刀硬站！流程是：暗影斗篷進潛行 → 偷襲打一套 → 立刻翻滾拉開等冷卻，同時確認「鬼魂之舞」與「風魔舞者」有按 G 開起來。" },
        { q: "為什麼開局不能自動雙持兩把匕首？", a: "PoE 2 預設會開啟自動裝備單手。進設定 → 遊戲玩法，把「自動裝備（Auto-Equip）」關掉，撿到第二把匕首手動拉進副手格即可。" }
      ]
    },
    gemTiers: {
      skill: [
        { tier: "Tier I", gem: "暗影斗篷", action: "必切（核心潛行）", desc: "進潛行觸發偷襲爆發、殺小怪重置冷卻。多的 Tier I 可切「毒蛇打擊」過渡；「匕首刺擊」是武器自帶普攻免切。" },
        { tier: "Tier II", gem: "暗影斗篷", action: "直接升級既有技", desc: "2 級沒有新核心技！直接把「暗影斗篷」（或過渡的毒蛇打擊）升到 2 級最省事。" },
        { tier: "Tier III", gem: "夜刃", action: "必切（觸發補傷）", desc: "一掉 3 級未切割技能石立刻切這顆，補上潛行連招的範圍傷害。" },
        { tier: "Tier V", gem: "夜刃", action: "升級核心技能", desc: "5 級優先把暗影斗篷與夜刃等級往上拉，維持清圖與打王手感。" },
        { tier: "Tier VII", gem: "潛影撤離", action: "必切（穿刺收割）", desc: "一掉 7 級技能石立刻切！收割穿刺層數打出巨額單體爆發。" },
        { tier: "Tier XIII", gem: "日蝕", action: "必切（終局增益）", desc: "終局 13 級補齊「日蝕」，搭配武器組 II 的「蝠翼薄霧」完成完全體。" }
      ],
      support: [
        { tier: "Tier I", gem: "弱點感知", target: "連「匕首刺擊」", desc: "剛開局在「建議項目」亮著就直接選「弱點感知」或「穿刺利刃 I」（備選野性殘暴 I）；暗影斗篷切右上「全部有效」找「隱藏」。" },
        { tier: "Tier II", gem: "霜咬 II", target: "連「匕首刺擊／夜刃」", desc: "2 階先拿低階過渡輸出輔助，或切「全部有效」補續航／偷取類過渡。" },
        { tier: "Tier III", gem: "近身戰 II", target: "連「匕首刺擊／潛影撤離」", desc: "3 階解鎖「近身戰 I」立刻裝上，貼臉近戰大幅增傷；暗影斗篷補「頑強幽影」。" },
        { tier: "Tier IV", gem: "疾速攻擊 II", target: "連「匕首刺擊／暗影斗篷」", desc: "4 階解鎖「疾速攻擊 II」與「先祖怒嚎 I」，攻速與打擊手感明顯質變！" },
        { tier: "Tier V / 終局", gem: "深度冰凍", target: "連「匕首刺擊」", desc: "5 階換上「近身戰 II」、「深度冰凍」（配寒冬嚙蝕），以及終局宗族輔助（裂痕領主／烏爾尼多／瑞佛）。" }
      ],
      spirit: [
        { tier: "第 1 顆 (30 精魂)", gem: "冰霜之捷", action: "必先開（清圖爆破）", desc: "第一顆精魂石先開冰霜之捷（按 G 右鍵啟用），擊殺冰凍怪連爆清圖快一倍。" },
        { tier: "第 2 顆 (60 精魂)", gem: "風魔舞者", action: "前期防禦反擊", desc: "搭「奇襲（致盲）＋穿刺」，被打自動反擊還幫上致盲，配合昇華超穩。" },
        { tier: "第 3 顆 (90 精魂)", gem: "鬼魂之舞", action: "中期必開（回 ES）", desc: "高閃避流派保命神技，被擊中時直接把閃避值轉成能量護盾瞬間補血。" },
        { tier: "第 4 顆 (120 精魂)", gem: "魔力痕跡", action: "中期續航", desc: "解決中後期技能等級拉高後的耗魔問題。" },
        { tier: "終局 (150 精魂)", gem: "裂碎刺刃", action: "終局補滿", desc: "加上第 2、第 4 次昇華自帶的「替死鬼」與「卡爾葛之痕」，塞滿全部精魂光環。" }
      ]
    },
    stats: [
      { label: "生命", value: "2,538", note: "替死鬼分傷 20%" },
      { label: "ES / 符文保護", value: "600 / 174", note: "鬼魂之舞回充" },
      { label: "魔力", value: "634", note: "回復 36/秒" },
      { label: "精魂", value: "150", note: "光環＋觸發" },
      { label: "閃避 / 偏斜", value: "17.1k / 9.8k", note: "64% / 54%" },
      { label: "火/冰/電/混抗", value: "75/77/75/75%", note: "四抗全滿" },
      { label: "力/敏/智", value: "55/124/89", note: "主敏捷＋智" },
      { label: "跑速 / 稀有度", value: "171% / 15%", note: "球 3/3/3" },
      { label: "有效生命池", value: "27k EHP", note: "生存極紮實" }
    ],
    questRewards: [
      { name: "太陽部落聖物", effect: "+30% 護符持續時間、+1 護符欄" },
      { name: "明晰之劇毒藥水", effect: "+25% 魔力回復率" },
      { name: "岡姆的教誨", effect: "+30% 護甲／閃避／能量護盾" },
      { name: "三屬性刺青", effect: "力／敏／智各 +5" },
      { name: "正義女神", effect: "+30% 藥劑的生命恢復" }
    ],
    ascendancyOrder: [
      { order: 1, name: "專業規劃", phase: "第 1 次昇華（2 點）", effect: "冷卻技能 +1 次使用次數、+30% 冷卻恢復率。", reason: "大幅改善暗影斗篷潛行循環。" },
      { order: 2, name: "完美犯罪", phase: "第 2 次昇華（4 點）", effect: "給「替死鬼」，20% 擊中傷害由幽影先扛。", reason: "中期打王容錯率暴增。" },
      { order: 3, name: "偷取視覺", phase: "第 3 次昇華（6 點）", effect: "致盲敵人暴率降低 30%，範圍內有致盲敵獲得增益。", reason: "防禦與增傷同步質變。" },
      { order: 4, name: "目標：卡迪根的熔爐", phase: "第 4 次昇華（8 點）", effect: "給「卡爾葛之痕」、強化符文保護與保留。", reason: "終局精魂光環完整塞滿。" }
    ],
    roadmap: [
      {
        id: "id-p1",
        phase: "前期",
        levelRange: "Lv 1～35",
        title: "雙持匕首開局・建立潛行偷襲節奏",
        goal: "關掉自動裝備手動雙持，用暗影斗篷＋匕首刺擊打順連招。",
        checklist: [
          "設定關掉「自動裝備」，手動把匕首裝到雙手。",
          "快捷鍵放「暗影斗篷」＋「匕首刺擊」。",
          "Tier I 輔助石先切「建議項目」裡的：弱點感知（偷襲增傷）或 穿刺利刃 I；想找其他輔助記得點右上角「全部有效」。",
          "拿到 Tier III～V 輔助石後，再依序補切：近身戰 I（III）、疾速攻擊 II（IV）、近身戰 II（V）。",
          "精魂寶石第一顆優先開「冰霜之捷」或「風魔舞者」。",
          "高階通貨（C / E）先存著別亂砸。"
        ],
        gearFocus: "匕首：物理點傷 > 攻速 > 暴擊；防具：生命 > 抗性 > 閃避。"
      },
      {
        id: "id-p2",
        phase: "中期",
        levelRange: "Lv 35～65",
        title: "補齊夜刃與潛影撤離・昇華循環成形",
        goal: "Tier III 切夜刃、Tier VII 切潛影撤離，拿齊前 3 次昇華。",
        checklist: [
          "昇華依序：專業規劃 → 完美犯罪 → 偷取視覺。",
          "精魂光環補齊：冰霜之捷、鬼魂之舞、風魔舞者、魔力痕跡。",
          "確保火／冰／電三抗接近 75%。"
        ],
        gearFocus: "持續汰換高物理 DPS 匕首與 20%+ 跑速鞋。"
      },
      {
        id: "id-p3",
        phase: "過渡",
        levelRange: "Lv 65～85",
        title: "買入「寒冬嚙蝕」啟動冰凍穿刺核心",
        goal: "主手換上傳奇匕首，正式啟動必冰凍疊穿刺機制。",
        checklist: [
          "第一件必買：寒冬嚙蝕（偷襲必冰凍＋穿刺 5 次）。",
          "副手找高物理＋冰傷＋暴擊、+2 攻擊技能匕首。",
          "衣服找高閃避＋閃避轉偏斜值＋高生命。"
        ],
        gearFocus: "項鍊補 +精魂 (目標 150) 與塗油「掠奪」。"
      },
      {
        id: "id-p4",
        phase: "終局",
        levelRange: "Lv 85～100",
        title: "完成第 4 次昇華與終局神裝拼圖",
        goal: "對標參考角色 Lv 99：閃避 17k、偏斜 9.8k、四抗 75%+。",
        checklist: [
          "完成第 4 次昇華「目標：卡迪根的熔爐」。",
          "頭盔換「光榮死者」，武器組 II 備「貝爾蒙德之災」。",
          "最後再碰高價裝（魔血、蒼白君主、水井之心、嗓音）。"
        ],
        gearFocus: "護符三槽：斧頭之隕、儀式通道、萌芽希望。"
      }
    ],
    skills: [
      { name: "匕首刺擊", type: "主動攻擊", stage: "前期", spirit: 0, note: "武器自帶普攻・Lv 26", supports: ["疾速攻擊 II", "近身戰 II", "深度冰凍", "霜咬 II", "裂痕領主的裂隙"] },
      { name: "暗影斗篷", type: "主動攻擊", stage: "前期", spirit: 0, note: "Tier I 核心潛行・Lv 23", supports: ["隱藏", "頑強幽影 II", "疾速攻擊 II", "烏特雷的儀式", "噬亡者"] },
      { name: "冰霜之捷", type: "精魂保留", stage: "前期", spirit: 30, note: "清圖冰爆核心", supports: ["增幅光環 II", "元素武裝 II", "元素專注", "混沌同調", "托沃的寧靜"] },
      { name: "風魔舞者", type: "精魂觸發", stage: "前期", spirit: 30, note: "閃避反擊＋致盲穿刺", supports: ["奇襲", "癱瘓", "穿刺"] },
      { name: "夜刃", type: "觸發攻擊", stage: "中期", spirit: 0, note: "Tier III・Lv 27", supports: ["增幅光環 II", "近身戰 II", "霜咬 II", "氣勢", "先祖怒嚎 II"] },
      { name: "潛影撤離", type: "主動攻擊", stage: "中期", spirit: 0, note: "Tier VII 提取爆發・Lv 25", supports: ["近身戰 II", "烏爾尼多的擁抱", "瑞佛的狂暴", "沃拉娜的圍攻", "先祖怒嚎 II"] },
      { name: "鬼魂之舞", type: "精魂保留", stage: "中期", spirit: 30, note: "高閃避瞬間回 ES", supports: ["冷卻時間恢復 II", "食人 II", "達拉的渴望"] },
      { name: "魔力痕跡", type: "精魂保留", stage: "中期", spirit: 30, note: "維持魔力循環", supports: ["豐沛痕跡 II", "和諧痕跡 II", "痕跡強度"] },
      { name: "日蝕", type: "主動增益", stage: "過渡", spirit: 0, note: "Tier XIII・Lv 20", supports: ["榮耀屠戮", "疾速施法 II", "機動性", "效率 II"] },
      { name: "蝠翼薄霧", type: "武器組 II", stage: "過渡", spirit: 0, note: "貝爾蒙德之災自帶", supports: ["燃焰暴擊", "疾速攻擊 II", "增幅光環 II", "延長持續時間 II", "弱點感知"] },
      { name: "裂碎刺刃", type: "精魂保留", stage: "過渡", spirit: 30, note: "Lv 23・額外物理增益", supports: ["延長持續時間 II", "烏特雷的徵兆"] },
      { name: "替死鬼", type: "昇華賦予", stage: "終局", spirit: 0, note: "完美犯罪賦予", supports: ["冷卻時間恢復 II", "頑強幽影 II"] }
    ],
    gear: [
      {
        slot: "主手武器",
        item: "寒冬嚙蝕｜符鍛玻璃利片",
        rarity: "傳奇",
        tierTag: "核心必買",
        budgetAlt: "未買到前用高物理 DPS 稀有匕首",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvTmV2ZXJtZWx0IiwidyI6MSwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/a5a4d70a8e/Nevermelt.png",
        shortMods: ["偷襲必冰凍", "穿刺 5 次", "冰傷算穿刺", "+8% 技速符文"],
        early: "高物傷稀有匕首",
        mid: "高物傷＋攻速匕",
        end: "寒冬嚙蝕（必買）"
      },
      {
        slot: "副手武器",
        item: "苦痛 利牙｜華麗獵刀",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL0Jhc2V0eXBlcy9EYWdnZXIwNiIsInciOjEsImgiOjMsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/ae873db225/Dagger06.png",
        shortMods: ["439 DPS", "+2 攻擊技能", "偷襲幸運傷", "腐化之血"],
        early: "高物傷稀有匕首",
        mid: "物傷 + 冰傷 + 暴",
        end: "高 DPS +2 攻擊匕"
      },
      {
        slot: "武器組 II",
        item: "貝爾蒙德之災｜羽翼匕首",
        rarity: "傳奇",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvV2VhcG9ucy9PbmVIYW5kV2VhcG9ucy9EYWdnZXJzL1VuaXF1ZXMvQmVsbXVuZHNCYW5lIiwidyI6MSwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/80d83e8296/BelmundsBane.png",
        shortMods: ["賦予蝠翼薄霧", "對王 +50% 傷", "提取回血禁療"],
        early: "前期不用準備",
        mid: "可跳過",
        end: "打王切換神器"
      },
      {
        slot: "頭盔",
        item: "光榮死者｜緊閉之盔",
        rarity: "傳奇",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9IZWxtZXRzL1VuaXF1ZXMvRGV2b3Rpb25IZWxtIiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/1f3d5c05b7/DevotionHelm.png",
        shortMods: ["+10% 跑速", "+145 生命", "+15% 混抗", "暴擊破甲 737"],
        early: "生命 + 抗性頭",
        mid: "閃避 + 生命 + 抗",
        end: "光榮死者"
      },
      {
        slot: "胸甲",
        item: "災變 神袍｜迅疾潛獵者外套",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb2R5QXJtb3Vycy9CYXNldHlwZXMvQm9keURleDAzIiwidyI6MiwiaCI6Mywic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/cc5ba22973/BodyDex03.png",
        shortMods: ["閃避 2,253", "+248 生命", "23% 轉偏斜", "火43 / 冰43"],
        early: "生命 + 抗性",
        mid: "高閃避 + 生命",
        end: "2000+ 閃避轉偏斜"
      },
      {
        slot: "手套",
        item: "精魂 溫存｜符鍛牢固裹手",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9HbG92ZXMvQmFzZXR5cGVzL0dsb3Zlc0RleEludDA0IiwidyI6MiwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/f43ef07a0c/GlovesDexInt04.png",
        shortMods: ["+151 生命", "冰/電點傷", "+32% 暴率", "冰32 / 電42"],
        early: "攻速 + 生命",
        mid: "點傷 + 抗性",
        end: "高血 + 暴率 + 雙抗"
      },
      {
        slot: "鞋子",
        item: "惡行 盟誓｜速行輕鞋",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQXJtb3Vycy9Cb290cy9CYXNldHlwZXMvQm9vdHNEZXhJbnQwMyIsInciOjIsImgiOjIsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/f36ea8ace2/BootsDexInt03.png",
        shortMods: ["+40% 跑速", "+147 生命", "21% 轉偏斜", "火/冰雙抗"],
        early: "15%+ 跑速鞋",
        mid: "25%+ 跑速 + 抗",
        end: "40% 跑速轉偏斜"
      },
      {
        slot: "項鍊",
        item: "幽懼 頸飾｜琥珀護身符",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQW11bGV0cy9CYXNldHlwZXMvQW1iZXJBbXVsZXQiLCJ3IjoxLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/b2698b19ad/AmberAmulet.png",
        shortMods: ["+4 近戰技能", "+50 精魂", "+155 生命", "塗油：掠奪"],
        early: "生命 + 抗性",
        mid: "+精魂 + 技能等級",
        end: "50 精魂 +4 近戰"
      },
      {
        slot: "戒指 1",
        item: "魔像 之輪｜紅玉戒指",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1J1YnlSaW5nIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/4f0e6f99c1/RubyRing.png",
        shortMods: ["+123 生命", "冰/電點傷", "+33 智慧", "+39% 混抗"],
        early: "生命 + 抗性",
        mid: "點傷 + 抗性",
        end: "高混抗 + 點傷"
      },
      {
        slot: "戒指 2",
        item: "日象 之旋｜黃玉戒指",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvUmluZ3MvQmFzZXR5cGVzL1RvcGF6UmluZyIsInciOjEsImgiOjEsInNjYWxlIjoxLCJyZWFsbSI6InBvZTIifV0/83315d9397/TopazRing.png",
        shortMods: ["+114 生命", "物/電點傷", "+76% 電抗", "+26% 混抗"],
        early: "生命 + 抗性",
        mid: "點傷 + 補缺抗",
        end: "雙點傷 + 高混抗"
      },
      {
        slot: "腰帶",
        item: "魔血｜實用腰帶",
        rarity: "傳奇",
        tierTag: "終局追夢選配",
        budgetAlt: "高生命＋雙抗＋2 護符欄稀有腰帶",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQmVsdHMvVW5pcXVlcy9NYWdlYmxvb2QiLCJ3IjoyLCJoIjoxLCJzY2FsZSI6MSwicmVhbG0iOiJwb2UyIn1d/79ac3ce7d3/Mageblood.png",
        shortMods: ["2 護符欄", "20% 藥劑瞬回", "四遺物放大"],
        early: "生命 + 抗性腰帶",
        mid: "抗性 + 2 護符欄",
        end: "終局夢想神裝"
      },
      {
        slot: "生命藥劑",
        item: "終極生命藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTGlmZTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/8ed5f669f0/FlaskLife09.png",
        shortMods: ["3秒回 1,877", "+70% 恢復量", "-23% 充能消耗"],
        early: "隨時換最高階紅水",
        mid: "洗高恢復量／減消耗",
        end: "終極生命藥劑"
      },
      {
        slot: "魔力藥劑",
        item: "終極魔力藥劑（高恢復量）",
        rarity: "稀有",
        icon: "https://web.poecdn.com/gen/image/WzksMTQseyJmIjoiMkRJdGVtcy9GbGFza3MvQmFzZXR5cGVzL0ZsYXNrTWFuYTA5IiwidyI6MSwiaCI6Miwic2NhbGUiOjEsInJlYWxtIjoicG9lMiIsImxldmVsIjoxfV0/ff9d3e75d9/FlaskMana09.png",
        shortMods: ["3秒回 618", "+66% 恢復量", "-28% 充能消耗"],
        early: "隨時換最高階藍水",
        mid: "洗高恢復量／減消耗",
        end: "終極魔力藥劑"
      },
      {
        slot: "護符組合",
        item: "斧頭之隕 / 儀式通道 / 萌芽希望",
        rarity: "傳奇",
        icon: "https://web.poecdn.com/gen/image/WzI1LDE0LHsiZiI6IjJESXRlbXMvQ2hhcm1zL1VuaXF1ZXMvVGhhd2luZ1VuaXF1ZUNoYXJtIiwidyI6MSwiaCI6MSwic2NhbGUiOjEsInJlYWxtIjoicG9lMiJ9XQ/310b095659/ThawingUniqueCharm.png",
        shortMods: ["免緩速＋猛攻", "解凍啟動 ES", "貓靈＋掉寶"],
        early: "解緩速/解凍先裝",
        mid: "補斧頭之隕",
        end: "三槽全傳奇護符"
      }
    ],
    passiveHighlights: {
      keystones: ["無配置關鍵天賦（依靠雙閃避＋偏斜＋ES＋替死鬼穩定生存）"],
      clusters: [
        "輸出核心：+148% 偷襲傷害、+125% 暴傷加成、+110% 攻擊傷、對稀有／傳奇 +50% 傷。",
        "閃避防禦：+87% 閃避、+72% ES、胸甲閃避轉 ES、閃避 8% 轉偏斜、敵擊中 25% 不幸。",
        "循環控制：+53% 冷卻恢復率、幽影上限 +2、+115% 致盲效果。"
      ],
      order: [
        { step: 1, level: "Lv 1～25", title: "中右起點往右上主幹：匕首與攻速", nodes: "匕首／雙持攻擊傷害、攻擊速度、偷襲增傷", tip: "先衝基礎傷害與揮刀手感，讓暗影斗篷＋匕首刺擊順暢。", focus: { x: -40, y: 25, scale: 2.0 } },
        { step: 2, level: "Lv 25～50", title: "右上主軸延伸：偷襲暴傷與冷卻", nodes: "偷襲傷害／暴擊傷害加成、冷卻恢復率", tip: "縮短暗影斗篷冷卻，讓潛行爆發循環不斷檔。", focus: { x: -165, y: 85, scale: 2.1 } },
        { step: 3, level: "Lv 50～70", title: "下方分支：閃避與生存", nodes: "閃避值、最大能量護盾、閃避轉偏斜", tip: "補齊防禦面，降低中後期被秒殺的風險。", focus: { x: -185, y: -45, scale: 2.1 } },
        { step: 4, level: "Lv 70～100", title: "最右上外圈＋昇華輪收尾", nodes: "幽影上限、致盲效果、專業規劃 → 完美犯罪 → 偷取視覺 → 卡迪根熔爐", tip: "配合寒冬嚙蝕與替死鬼，達成終局 17k 閃避＋9.8k 偏斜。", focus: { x: -250, y: 140, scale: 2.1 } }
      ]
    }
  }
];
