import { Link } from 'react-router-dom';
import { groupInfo } from '../data/groupData';
import Countdown from './Countdown';

/** Header - Phần mở đầu trang với tên nhóm, slogan và CTA */
export default function Header() {
  return (
    <header className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-amber-50 via-white to-emerald-50 dark:from-amber-900/20 dark:via-gray-900 dark:to-emerald-900/20 px-4 sm:px-6 lg:px-8 pt-24">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-200/30 dark:bg-amber-800/20 rounded-full blur-3xl animate-pulse" aria-hidden="true" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-200/30 dark:bg-emerald-800/20 rounded-full blur-3xl animate-pulse delay-1000" aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-violet-200/20 dark:bg-violet-800/15 rounded-full blur-3xl" aria-hidden="true" />
      </div>

      <div className="relative z-10 max-w-4xl w-full text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-amber-200 dark:border-amber-800 mb-6 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" aria-hidden="true" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" aria-hidden="true" />
          </span>
          <span className="text-sm font-medium text-amber-700 dark:text-amber-300">
            Kỷ niệm {groupInfo.anniversaryYear} năm thành lập
          </span>
        </div>

        {/* Main title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight leading-tight">
          {groupInfo.name}
        </h1>

        {/* Tagline */}
        <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto leading-relaxed font-medium">
          {groupInfo.tagline}
        </p>

        {/* Years */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-8 flex-wrap">
          <div className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <span className="text-sm text-gray-500 dark:text-gray-400">Thành lập</span>
            <span className="block text-2xl font-bold text-amber-600 dark:text-amber-400">{groupInfo.foundedYear}</span>
          </div>
          <div className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
            <span className="text-sm text-gray-500 dark:text-gray-400">Kỷ niệm</span>
            <span className="block text-2xl font-bold text-emerald-600 dark:text-emerald-400">{groupInfo.anniversaryYear} năm</span>
          </div>
        </div>

        {/* Đếm ngược tới ngày kỷ niệm */}
        <Countdown target={groupInfo.anniversaryDate} dateLabel={groupInfo.anniversaryDateLabel} />

        {/* CTA */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <a
            href="#gioi-thieu"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-full bg-gradient-to-r from-amber-500 to-emerald-600 shadow-lg shadow-amber-500/30 hover:from-amber-600 hover:to-emerald-700 hover:shadow-xl transition-all"
          >
            Khám phá hành trình
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
          <Link
            to="/ban-chu-nhiem"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-200 rounded-full bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-amber-300 dark:hover:border-amber-700 hover:text-amber-700 dark:hover:text-amber-300 transition-all"
          >
            Ban Chủ Nhiệm
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-2 text-gray-400 dark:text-gray-500 animate-bounce">
          <span className="text-xs font-medium uppercase tracking-wider">Kéo xuống để khám phá</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </header>
  );
}