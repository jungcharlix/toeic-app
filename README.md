# TOEIC Hero · 多益學習 App

> 為衝高分 800+ 的進階學生設計的多益學習 App 完整 UI 設計探索

[![CI](https://github.com/jungcharlix/toeic-app/actions/workflows/ci.yml/badge.svg)](https://github.com/jungcharlix/toeic-app/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/demo-live-brightgreen)](https://jungcharlix.github.io/toeic-app/)

<p align="center">
  <a href="https://jungcharlix.github.io/toeic-app/">
    <img src="og-image.png" alt="TOEIC Hero · 多益學習 App 設計" width="900"/>
  </a>
</p>

<p align="center">
  <a href="https://jungcharlix.github.io/toeic-app/"><b>🚀 線上預覽 Live Demo</b></a>
</p>

## ✨ 特色

### 9 個核心畫面 × 3 種視覺風格
- 首頁 / Dashboard · 單字練習 · 聽力測驗 · 閱讀測驗
- 模擬考結果 · 錯題複習 · 學習計畫 · 個人檔案 · 登入

### 完整模擬考系統
- **36 回完整模擬考** + 5,234 題分類庫
- Part 1-7 各種題型範例 (照片描述 / 應答問題 / 短對話 / 短講 / 句子填空 / 段落填空 / 閱讀理解)
- 看圖題、否定問句、訊息對話、廣告、告示等變化題型
- 200 題答題卡總覽

### 對症下藥檢討系統 🎯
- **全卷檢討總覽** — 各 Part 正確率 + AI 整體評語
- **逐字稿詳解** — 聽力題含可調速音檔 + 關鍵句高亮
- **原文行號標記** — 閱讀題對照答題關鍵
- **選項排除分析** — 每個選項都解釋為什麼錯
- **16 項能力細項診斷** — 從「同音異義」到「長文掃讀」精細到子技能
- **個人化 4 週處方箋** — AI 預測進步 +60 分,含具體每週任務
- **單題深度分析** — 作答時間、信心、社群正確率、典型陷阱模式

### 遊戲化元素
- 連續打卡 streak (47 天)、Lv. 等級、寶石/金幣
- 每日 4 個任務 + AI 對話練習
- 成就徽章 (RARE/EPIC 稀有度)
- 排行榜 (鑽石聯盟)

### App 內可切換
- 5 種主題色 (含 2 種 PRO)、淺/深/系統三模式
- 字體大小、動畫、音效、無障礙選項

## 🚀 線上預覽

**Live demo:** https://jungcharlix.github.io/toeic-app/

## 📦 本地執行

```bash
git clone https://github.com/jungcharlix/toeic-app.git
cd toeic-app

# 任選一種:
open index.html                  # macOS
npx serve .                      # 用 static server (推薦)
python3 -m http.server 8000      # Python 3
```

## 🛠 開發

```bash
npm install
npm run lint      # 檢查所有 JSX 檔語法
npm run serve     # 啟動 local server
```

## 📐 操作說明

| 動作 | 效果 |
|---|---|
| 滾輪 / pinch | 縮放畫布 |
| 拖曳背景 | 平移畫布 |
| 拖曳卡片上的 grip | 重新排序 |
| 點卡片標籤 / expand 按鈕 | 全螢幕專注模式 |
| ← / → | 同 section 切換 |
| ↑ / ↓ | 跨 section 切換 |
| Esc | 退出全螢幕 |
| 右下角 Tweaks 工具 | 即時切換只看單一風格 |

## 🏗 技術棧

- **無 build 依賴** — 純 HTML + UMD React,瀏覽器直接執行
- React 18.3.1 + Babel Standalone 7.29.0
- 字型: Outfit + Noto Sans TC (Google Fonts)
- 設備框架: iOS 26 (Liquid Glass) + Android Material 3
- 自訂 design canvas (pan / zoom / artboard / focus mode)

## 📁 檔案結構

```
.
├── index.html                # 入口,組合所有 sections
│
├── common.jsx                # 3 套色票 + icons + mock data
├── style-a.jsx               # Amber Warmth 9 screens
├── style-b.jsx               # Premium Dark 9 screens
├── style-c.jsx               # Candy Pop 9 screens
│
├── exam-screens.jsx          # 模擬考 · 基礎題型 (Part 1/2/5/6/7 + 解析)
├── exam-screens-2.jsx        # 模擬考 · 進階題型 (Part 3/4 + 看圖題 + 答題卡)
├── exam-screens-3.jsx        # 模擬考 · 變化題型 (Part 7 chat/notice + 題目分類庫)
├── exam-library.jsx          # 36 回題庫 + 考試歷史趨勢
│
├── review-screens.jsx        # 全卷檢討 + 逐字稿 + 選項排除
├── diagnostic-screens.jsx    # 16 項能力診斷 + 個人化處方箋
├── theme-settings.jsx        # App 內主題切換畫面
│
├── tweaks-panel.jsx          # 設計預覽用 Tweaks 工具
├── design-canvas.jsx         # 畫布系統 (pan/zoom/section/artboard)
├── ios-frame.jsx             # iOS 26 設備框架
└── android-frame.jsx         # Android Material 3 框架
```

## 🤝 Contributing

歡迎提 Issue / PR — 不論是新增題型、優化視覺、加入新主題色都歡迎。

## 📄 License

[MIT](LICENSE) © 2026
