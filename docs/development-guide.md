# 開發指南

## 快速開始

### 前置需求

- Node.js 18.0 或更高版本
- npm 或 yarn 套件管理器
- Git 版本控制

### 安裝步驟

1. **複製專案**
   ```bash
   git clone <repository-url>
   cd fashion-brand-website
   ```

2. **安裝依賴**
   ```bash
   npm install
   # 或
   yarn install
   ```

3. **啟動開發伺服器**
   ```bash
   npm run dev
   # 或
   yarn dev
   ```

4. **開啟瀏覽器**
   訪問 [http://localhost:3000](http://localhost:3000)

## 專案結構說明

### 目錄結構

```
fashion-brand-website/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # 根佈局
│   ├── page.tsx             # 首頁
│   ├── globals.css          # 全域樣式
│   ├── about/               # 關於頁面
│   ├── products/            # 產品頁面
│   └── contact/             # 聯絡頁面
│
├── components/              # React 元件
│   ├── ui/                 # 基礎 UI 元件
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── Input.tsx
│   ├── layout/             # 佈局元件
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   └── sections/            # 頁面區塊
│       ├── HeroSection.tsx
│       └── ProductGrid.tsx
│
├── lib/                     # 工具函數
│   ├── utils.ts            # 通用工具
│   └── constants.ts        # 常數定義
│
├── types/                   # TypeScript 類型
│   ├── index.ts
│   └── product.ts
│
├── public/                  # 靜態資源
│   ├── images/
│   └── icons/
│
└── docs/                    # 專案文件
```

## 開發規範

### 命名規範

#### 檔案與資料夾
- **元件檔案：** PascalCase (例如：`Button.tsx`, `ProductCard.tsx`)
- **工具檔案：** camelCase (例如：`utils.ts`, `formatDate.ts`)
- **資料夾：** kebab-case 或 camelCase (例如：`product-card/` 或 `productCard/`)

#### 變數與函數
- **變數：** camelCase (例如：`userName`, `productList`)
- **常數：** UPPER_SNAKE_CASE (例如：`MAX_ITEMS`, `API_BASE_URL`)
- **函數：** camelCase (例如：`getUserData`, `formatPrice`)
- **元件：** PascalCase (例如：`ProductCard`, `NavigationMenu`)

#### CSS 類別
- 使用 Tailwind CSS utility classes
- 自訂類別使用 kebab-case

### 程式碼風格

#### TypeScript
```typescript
// ✅ 好的範例
interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
}

const getProductPrice = (product: Product): string => {
  return `$${product.price.toFixed(2)}`;
};

// ❌ 避免
const getPrice = (p: any) => p.price;
```

#### React 元件
```typescript
// ✅ 好的範例
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
}) => {
  return (
    <button
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
};
```

### 元件開發指南

#### 1. 建立新元件

```typescript
// components/ui/NewComponent.tsx
import React from 'react';

interface NewComponentProps {
  // 定義 props
}

export const NewComponent: React.FC<NewComponentProps> = (props) => {
  return (
    <div>
      {/* 元件內容 */}
    </div>
  );
};
```

#### 2. 使用元件

```typescript
// app/page.tsx
import { NewComponent } from '@/components/ui/NewComponent';

export default function HomePage() {
  return (
    <div>
      <NewComponent />
    </div>
  );
}
```

### 樣式開發

#### Tailwind CSS 使用

```typescript
// ✅ 使用 Tailwind utility classes
<div className="flex items-center justify-between p-4 bg-white rounded-lg shadow-md">
  <h2 className="text-2xl font-bold text-gray-800">標題</h2>
</div>

// ✅ 響應式設計
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {/* 內容 */}
</div>
```

#### 自訂樣式

在 `app/globals.css` 中定義：

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700;
  }
}
```

## 常用指令

### 開發指令

```bash
# 啟動開發伺服器
npm run dev

# 建置生產版本
npm run build

# 啟動生產伺服器
npm start

# 執行 ESLint
npm run lint

# 自動修復 ESLint 錯誤
npm run lint:fix

# 格式化程式碼
npm run format

# TypeScript 類型檢查
npm run type-check
```

### Git 工作流程

```bash
# 建立新分支
git checkout -b feature/new-feature

# 提交變更
git add .
git commit -m "feat: 新增功能描述"

# 推送到遠端
git push origin feature/new-feature
```

## 除錯技巧

### 開發工具

1. **React DevTools**
   - 安裝瀏覽器擴充功能
   - 檢查元件狀態與 props

2. **Next.js 開發模式**
   - 自動重新載入
   - 詳細錯誤訊息
   - 熱模組替換 (HMR)

### 常見問題

#### 1. 模組解析錯誤
```typescript
// 確保 tsconfig.json 中有正確的 path alias
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

#### 2. 樣式未生效
- 檢查 Tailwind 設定檔
- 確認 CSS 檔案已正確匯入
- 檢查類別名稱拼寫

#### 3. 圖片載入問題
```typescript
// 使用 Next.js Image 元件
import Image from 'next/image';

<Image
  src="/images/product.jpg"
  alt="產品圖片"
  width={500}
  height={500}
/>
```

## 測試

### 執行測試

```bash
# 執行所有測試
npm test

# 監視模式
npm test -- --watch

# 覆蓋率報告
npm test -- --coverage
```

## 效能優化

### 圖片優化

```typescript
import Image from 'next/image';

// ✅ 好的做法
<Image
  src="/images/hero.jpg"
  alt="Hero image"
  width={1200}
  height={600}
  priority // 首屏圖片使用 priority
/>

// ✅ 響應式圖片
<Image
  src="/images/product.jpg"
  alt="Product"
  width={500}
  height={500}
  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
/>
```

### 程式碼分割

```typescript
// 動態載入元件
import dynamic from 'next/dynamic';

const HeavyComponent = dynamic(() => import('@/components/HeavyComponent'), {
  loading: () => <p>載入中...</p>,
});
```

## 部署前檢查清單

- [ ] 執行 `npm run build` 無錯誤
- [ ] 執行 `npm run lint` 無錯誤
- [ ] 執行 `npm run type-check` 無錯誤
- [ ] 測試所有頁面功能正常
- [ ] 檢查響應式設計
- [ ] 優化圖片大小與格式
- [ ] 檢查 SEO meta tags
- [ ] 測試載入效能
- [ ] 檢查環境變數設定

---

**文件版本：** v1.0  
**最後更新：** 2024

