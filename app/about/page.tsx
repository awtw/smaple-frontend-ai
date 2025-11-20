export const metadata = {
  title: '關於我們 | Fashion Brand',
  description: '了解我們的品牌故事與理念',
}

export default function AboutPage() {
  return (
    <div className="container-custom py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">關於我們</h1>
        
        <div className="space-y-6 text-lg text-gray-700">
          <p>
            歡迎來到我們的品牌。我們致力於創造高品質的時尚服飾，讓每個人都能展現獨特的個人風格。
          </p>
          
          <h2 className="mt-8 text-2xl font-semibold text-gray-900">我們的使命</h2>
          <p>
            我們的使命是透過精心設計的服飾，幫助人們表達自我，展現自信與風格。
          </p>
          
          <h2 className="mt-8 text-2xl font-semibold text-gray-900">品牌價值</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>品質至上：我們只使用最優質的材料</li>
            <li>永續發展：致力於環保與可持續發展</li>
            <li>創新設計：結合傳統工藝與現代美學</li>
            <li>顧客至上：提供卓越的購物體驗</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

