import { groupInfo } from '../data/groupData';

/** Footer - Phần chân trang */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A10.075 10.075 0 0112 21c-1.205 0-2.39-.128-3.502-.36a4.053 4.053 0 01-1.886-2.54 3 3 0 00-4.683 2.72 9.075 9.075 0 003.74.477m.94-3.197a5.075 5.075 0 01-1.886-2.54 2.975 2.975 0 011.556-2.167 9.292 9.292 0 015.772 0 2.975 2.975 0 011.557 2.167 5.076 5.076 0 01-1.886 2.54M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {groupInfo.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
              {groupInfo.tagline}
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              Thành lập năm {groupInfo.foundedYear} • Kỷ niệm {groupInfo.anniversaryYear} năm ({currentYear})
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Liên kết nhanh</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2 text-sm">
                <li><a href="#gioi-thieu" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Giới thiệu nhóm</a></li>
                <li><a href="#khoa-1" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Khóa 1 - Khởi đầu</a></li>
                <li><a href="#khoa-2" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Khóa 2 - Vươn xa</a></li>
                <li><a href="#khoa-3" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Khóa 3 - Đổi mới</a></li>
                <li><a href="#khoa-4" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Khóa 4 - Mở rộng</a></li>
                <li><a href="#khoa-5" className="text-gray-600 dark:text-gray-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Khóa 5 - Thương nối</a></li>
              </ul>
            </nav>
          </div>

          {/* Contact / QR info */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>
              Chia sẻ & Liên hệ
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
              Quét mã QR để chia sẻ trang kỷ niệm này với bạn bè, người thân và các thành viên khác.
            </p>
            <div className="flex items-center gap-4">
              <button
                className="px-4 py-2 bg-amber-600 text-white text-sm font-medium rounded-lg hover:bg-amber-700 transition-colors flex items-center gap-2"
                onClick={() => navigator.clipboard.writeText(window.location.href)}
                aria-label="Copy link trang web"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy link
              </button>
              <button
                className="px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors flex items-center gap-2"
                onClick={() => window.print()}
                aria-label="In trang web"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                In trang
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-800 mb-8" aria-hidden="true" />

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500 dark:text-gray-400">
          <p>
            © {currentYear} {groupInfo.name}. Mọi quyền được bảo lưu.
          </p>
          <p className="text-xs">
            Website tĩnh được xây dựng với ❤️ bằng React + Vite + Tailwind CSS • Deploy trên GitHub Pages
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/nguyendazero/doicongtacxahoi" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-amber-500 transition-colors" aria-label="GitHub repository">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}