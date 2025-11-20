import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative bg-gray-900 text-white">
      <div className="container-custom py-24 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            展現您的獨特風格
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            探索我們的時尚系列，發現完美詮釋您個性的服飾。每一件都是精心設計，每一刻都值得展現。
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/products" className="btn-primary">
              瀏覽產品
            </Link>
            <Link href="/about" className="btn-secondary">
              了解更多
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

