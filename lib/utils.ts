/**
 * 格式化價格
 */
export function formatPrice(price: number): string {
  return `NT$ ${price.toLocaleString('zh-TW')}`
}

/**
 * 格式化日期
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * 合併 CSS 類別
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

