// 通用類型定義

export interface Product {
  id: number | string
  name: string
  price: number
  description?: string
  image?: string
  category?: string
}

export interface NavigationItem {
  label: string
  href: string
}

export interface ContactFormData {
  name: string
  email: string
  message: string
}

