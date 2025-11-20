// 應用程式常數

export const SITE_NAME = 'Fashion Brand'
export const SITE_DESCRIPTION = '現代服飾品牌官方網站'

export const NAVIGATION_ITEMS = [
  { label: '首頁', href: '/' },
  { label: '產品', href: '/products' },
  { label: '關於我們', href: '/about' },
  { label: '聯絡我們', href: '/contact' },
] as const

export const CONTACT_INFO = {
  address: '台北市信義區信義路五段7號',
  phone: '02-1234-5678',
  email: 'contact@fashionbrand.com',
  hours: '週一至週五 10:00 - 22:00',
} as const

