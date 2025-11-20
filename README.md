# Fashion Brand Website

服飾品牌官方網站 - 使用 Next.js 建立的現代化形象網站框架。

## 專案簡介

這是一個基於 Next.js 14+ (App Router) 建立的服飾品牌官網框架，提供完整的專案結構、基礎頁面與元件，以及詳細的技術文件。

## 技術堆疊

- **框架：** Next.js 14+ (App Router)
- **語言：** TypeScript
- **樣式：** Tailwind CSS
- **程式碼品質：** ESLint, Prettier

## 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- npm 或 yarn 套件管理器

### 安裝步驟

1. **安裝依賴**
   ```bash
   npm install
   ```

2. **啟動開發伺服器**
   ```bash
   npm run dev
   ```

3. **開啟瀏覽器**
   訪問 [http://localhost:3000](http://localhost:3000)

## 專案結構

```
fashion-brand-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # 根佈局
│   ├── page.tsx           # 首頁
│   ├── about/             # 關於頁面
│   ├── products/          # 產品頁面
│   └── contact/           # 聯絡頁面
├── components/            # React 元件
│   ├── layout/           # 佈局元件
│   └── sections/         # 頁面區塊
├── lib/                  # 工具函數
├── types/                # TypeScript 類型
├── public/               # 靜態資源
└── docs/                 # 專案文件
```

## 可用指令

```bash
# 開發
npm run dev          # 啟動開發伺服器

# 建置
npm run build        # 建置生產版本
npm start            # 啟動生產伺服器

# 程式碼品質
npm run lint         # 執行 ESLint
npm run lint:fix     # 自動修復 ESLint 錯誤
npm run format       # 格式化程式碼
npm run type-check   # TypeScript 類型檢查
```

## 文件

詳細的文件請參考 `docs/` 目錄：

- [專案簡介](./docs/project-brief.md) - 專案概述與目標
- [架構文件](./docs/architecture.md) - 技術架構說明
- [開發指南](./docs/development-guide.md) - 開發規範與指南

## 功能特色

- ✅ 響應式設計（支援手機、平板、桌面）
- ✅ 現代化的 UI/UX 設計
- ✅ TypeScript 完整支援
- ✅ SEO 優化
- ✅ 效能優化
- ✅ 程式碼品質工具整合

## 頁面說明

- **首頁** (`/`) - 品牌形象展示與精選產品
- **產品頁** (`/products`) - 產品列表展示
- **關於我們** (`/about`) - 品牌故事與理念
- **聯絡我們** (`/contact`) - 聯絡資訊與表單

## 開發規範

請參考 [開發指南](./docs/development-guide.md) 了解詳細的開發規範，包括：

- 命名規範
- 程式碼風格
- 元件開發指南
- Git 工作流程

## 部署

### Vercel (推薦)

1. 將專案推送到 GitHub
2. 在 Vercel 匯入專案
3. 自動部署完成

### 其他平台

請參考 [架構文件](./docs/architecture.md) 中的部署章節。

## 授權

此專案為開源專案，可自由使用與修改。

## 聯絡資訊

如有任何問題或建議，請透過以下方式聯絡：

- Email: contact@fashionbrand.com
- 電話: 02-1234-5678

---

**版本：** 1.0.0  
**最後更新：** 2024

