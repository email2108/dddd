export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="relative w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            GLXD Shop Chat
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Nền tảng chat real-time hiện đại, kết nối khách hàng và quản lý hiệu quả
          </p>
        </div>
        <div className="text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 max-w-md mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Bắt đầu ngay hôm nay
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Tham gia GLXD Shop Chat để trải nghiệm nền tảng chat tốt nhất
            </p>
            <div className="space-y-3">
              <a href="/login" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors text-center block">
                Đăng nhập
              </a>
              <a href="/register" className="w-full bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-3 px-4 rounded-lg transition-colors text-center block">
                Đăng ký tài khoản mới
              </a>
            </div>
          </div>
        </div>
        <div className="text-center mt-16 text-gray-500 dark:text-gray-400">
          <p>© 2024 GLXD Shop Chat. Powered by Next.js & Vercel</p>
        </div>
      </div>
    </div>
  )
}