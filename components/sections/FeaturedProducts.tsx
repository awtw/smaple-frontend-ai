import Link from 'next/link'

export function FeaturedProducts() {
  const featuredProducts = [
    {
      id: 1,
      name: '經典白襯衫',
      price: 2990,
      description: '簡約優雅的經典設計',
    },
    {
      id: 2,
      name: '休閒牛仔褲',
      price: 3990,
      description: '舒適耐穿的日常必備',
    },
    {
      id: 3,
      name: '時尚外套',
      price: 5990,
      description: '展現個性的完美選擇',
    },
  ]

  return (
    <section className="container-custom py-16">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900">精選產品</h2>
        <p className="mt-2 text-gray-600">探索我們的熱門系列</p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProducts.map((product) => (
          <div
            key={product.id}
            className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="aspect-square bg-gray-100">
              <div className="flex h-full items-center justify-center text-gray-400">
                產品圖片
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900">{product.name}</h3>
              <p className="mt-2 text-sm text-gray-600">{product.description}</p>
              <p className="mt-4 text-lg font-medium text-gray-900">
                NT$ {product.price.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link href="/products" className="btn-secondary">
          查看全部產品
        </Link>
      </div>
    </section>
  )
}

