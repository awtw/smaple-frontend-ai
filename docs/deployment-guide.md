# 部署指南

本指南說明如何將服飾品牌官網部署到不同的平台。

## 部署前準備

### 1. 建置專案

確保專案可以成功建置：

```bash
npm run build
```

如果建置成功，會看到類似以下的輸出：

```
✓ Compiled successfully
✓ Linting
✓ Collecting page data
✓ Generating static pages
```

### 2. 環境變數設定

建立 `.env.production` 檔案（不要提交到 Git）：

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

### 3. 檢查清單

部署前請確認：

- [ ] 所有頁面功能正常
- [ ] 圖片資源已正確放置
- [ ] 環境變數已設定
- [ ] SEO meta tags 已更新
- [ ] 聯絡表單功能正常（如有後端整合）

## 部署平台

### Vercel (推薦)

Vercel 是 Next.js 的官方平台，提供零配置部署。

#### 步驟 1: 準備專案

1. 將專案推送到 GitHub、GitLab 或 Bitbucket

#### 步驟 2: 部署到 Vercel

1. 訪問 [vercel.com](https://vercel.com)
2. 使用 GitHub 帳號登入
3. 點擊 "New Project"
4. 匯入您的專案
5. Vercel 會自動偵測 Next.js 專案
6. 點擊 "Deploy"

#### 步驟 3: 環境變數設定

在 Vercel 專案設定中：
1. 進入 Settings → Environment Variables
2. 新增所需的環境變數
3. 重新部署

#### 自訂網域

1. 在專案設定中選擇 "Domains"
2. 新增您的網域
3. 按照指示設定 DNS 記錄

### Netlify

Netlify 也提供簡單的 Next.js 部署。

#### 步驟 1: 準備建置設定

建立 `netlify.toml`：

```toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

#### 步驟 2: 部署

1. 訪問 [netlify.com](https://netlify.com)
2. 登入並選擇 "New site from Git"
3. 連接您的 Git 儲存庫
4. 設定建置指令：`npm run build`
5. 設定發布目錄：`.next`
6. 點擊 "Deploy site"

### 自架伺服器

#### 需求

- Node.js 18+ 已安裝
- PM2 或類似程序管理器（建議）
- Nginx 或類似反向代理（建議）

#### 步驟 1: 建置專案

```bash
npm run build
```

#### 步驟 2: 啟動生產伺服器

使用 Node.js：

```bash
npm start
```

使用 PM2（推薦）：

```bash
# 安裝 PM2
npm install -g pm2

# 啟動應用
pm2 start npm --name "fashion-brand" -- start

# 設定開機自動啟動
pm2 startup
pm2 save
```

#### 步驟 3: 設定 Nginx 反向代理

建立 Nginx 設定檔 `/etc/nginx/sites-available/fashion-brand`：

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

啟用設定：

```bash
sudo ln -s /etc/nginx/sites-available/fashion-brand /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

#### 步驟 4: 設定 SSL (Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## 部署後檢查

### 功能檢查

- [ ] 首頁正常載入
- [ ] 所有頁面路由正常
- [ ] 圖片正常顯示
- [ ] 響應式設計正常
- [ ] 導航功能正常

### 效能檢查

使用以下工具檢查：

1. **Google PageSpeed Insights**
   - 訪問 [pagespeed.web.dev](https://pagespeed.web.dev)
   - 輸入您的網址
   - 目標分數 > 90

2. **Lighthouse**
   - 在 Chrome DevTools 中執行
   - 檢查 Performance、Accessibility、Best Practices、SEO

### SEO 檢查

- [ ] Meta tags 正確設定
- [ ] Open Graph tags 設定
- [ ] 結構化資料（如需要）
- [ ] sitemap.xml 生成
- [ ] robots.txt 設定

## 持續部署 (CI/CD)

### GitHub Actions

建立 `.github/workflows/deploy.yml`：

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run lint
      # 加入您的部署步驟
```

## 監控與維護

### 錯誤監控

建議整合錯誤追蹤服務：

- **Sentry** - 錯誤追蹤
- **Vercel Analytics** - 效能監控（Vercel 平台）

### 定期更新

- 定期更新依賴套件：`npm update`
- 檢查安全漏洞：`npm audit`
- 更新 Next.js 版本（注意 breaking changes）

## 故障排除

### 建置失敗

1. 檢查 Node.js 版本（需 18+）
2. 清除 `.next` 目錄：`rm -rf .next`
3. 重新安裝依賴：`rm -rf node_modules && npm install`
4. 檢查 TypeScript 錯誤：`npm run type-check`

### 部署後頁面 404

1. 確認路由設定正確
2. 檢查 `next.config.js` 設定
3. 確認所有頁面檔案存在

### 圖片無法顯示

1. 確認圖片路徑正確
2. 檢查 `next.config.js` 的 `images` 設定
3. 確認圖片檔案已上傳

## 支援

如有部署問題，請參考：

- [Next.js 部署文件](https://nextjs.org/docs/deployment)
- [Vercel 文件](https://vercel.com/docs)
- 專案文件：`docs/architecture.md`

---

**文件版本：** v1.0  
**最後更新：** 2024

