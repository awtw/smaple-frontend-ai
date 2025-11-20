export const metadata = {
  title: '產品系列 | Fashion Brand',
  description: '瀏覽我們的完整產品系列',
}

export default function ProductsPage() {
  // 範例產品資料 - 實際應用中應從 API 或資料庫取得
  const products = [
    {
      id: 1,
      name: '經典白襯衫',
      price: 2990,
      image: '/images/product-1.jpg',
    },
    {
      id: 2,
      name: '休閒牛仔褲',
      price: 3990,
      image: '/images/product-2.jpg',
    },
    {
      id: 3,
      name: '時尚外套',
      price: 5990,
      image: '/images/product-3.jpg',
    },
  ]

  return (
    <div className="container-custom py-16">
      <h1 className="mb-12 text-4xl font-bold text-gray-900">產品系列</h1>
      
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-square bg-gray-100">
              {/* 實際應用中使用 Next.js Image 元件 */}
              <div className="flex h-full items-center justify-center text-gray-400">
                產品圖片
              </div>
            </div>
            <div className="p-6">
              <h3 className="mb-2 text-xl font-semibold text-gray-900">
                {product.name}
              </h3>
              <p className="text-lg font-medium text-gray-900">
                NT$ {product.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

