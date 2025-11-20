export const metadata = {
  title: '聯絡我們 | Fashion Brand',
  description: '與我們取得聯繫',
}

export default function ContactPage() {
  return (
    <div className="container-custom py-16">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-900">聯絡我們</h1>
        
        <div className="space-y-8">
          <div>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">聯絡資訊</h2>
            <div className="space-y-2 text-gray-700">
              <p>
                <strong>地址：</strong>台北市信義區信義路五段7號
              </p>
              <p>
                <strong>電話：</strong>02-1234-5678
              </p>
              <p>
                <strong>Email：</strong>contact@fashionbrand.com
              </p>
              <p>
                <strong>營業時間：</strong>週一至週五 10:00 - 22:00
              </p>
            </div>
          </div>

          <div>
            <h2 className="mb-4 text-2xl font-semibold text-gray-900">聯絡表單</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  姓名
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-black focus:outline-none focus:ring-black"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-black focus:outline-none focus:ring-black"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">
                  訊息
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-black focus:outline-none focus:ring-black"
                  required
                />
              </div>

              <button type="submit" className="btn-primary">
                送出訊息
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

