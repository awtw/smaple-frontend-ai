import Link from 'next/link'

export function AboutPreview() {
  return (
    <section className="bg-gray-50">
      <div className="container-custom py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">關於我們的品牌</h2>
          <p className="mt-4 text-lg text-gray-600">
            我們致力於創造高品質的時尚服飾，讓每個人都能展現獨特的個人風格。
            從設計到製作，每一個細節都經過精心考量，只為呈現最好的品質。
          </p>
          <div className="mt-8">
            <Link href="/about" className="btn-primary">
              了解更多
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

