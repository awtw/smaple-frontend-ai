import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="mb-4 text-lg font-bold text-gray-900">Fashion Brand</h3>
            <p className="text-sm text-gray-600">
              展現您的獨特風格，探索時尚的無限可能。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-900">快速連結</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-600 hover:text-gray-900">
                  首頁
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-gray-600 hover:text-gray-900">
                  產品
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-gray-900">
                  關於我們
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-gray-900">
                  聯絡我們
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-900">客戶服務</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>常見問題</li>
              <li>退換貨政策</li>
              <li>運送資訊</li>
              <li>隱私政策</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-900">聯絡我們</h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>Email: contact@fashionbrand.com</li>
              <li>電話: 02-1234-5678</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-600">
          <p>&copy; {new Date().getFullYear()} Fashion Brand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

