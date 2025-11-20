/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
    formats: ['image/avif', 'image/webp'],
  },
  // 優化設定
  compress: true,
  poweredByHeader: false,
}

module.exports = nextConfig

