import { Link } from 'react-router-dom';
import { executiveBoard } from '../data/groupData';

/** ExecutiveBoardPage - Trang riêng cho Ban Chủ Nhiệm */
export default function ExecutiveBoardPage() {
  // Tách 2 nhóm: hàng trên (3 người) và hàng dưới (4 người)
  const topRow = executiveBoard.slice(0, 3); // Đội trưởng + 2 Đội phó
  const bottomRow = executiveBoard.slice(3); // 4 Trưởng ban

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      {/* Header / Back navigation */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Quay lại trang chủ</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        {/* Background decoration */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-to-b from-amber-50 dark:from-amber-900/20 opacity-50" />
          <div className="absolute top-0 right-0 w-72 h-72 bg-amber-100/10 dark:amber-900/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-100/10 dark:emerald-900/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Page header */}
          <div className="text-center mb-10 lg:mb-14">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold amber-600 bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-current" aria-hidden="true" />
              </span>
              Ban Chủ Nhiệm
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Lãnh đạo & Điều hành
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Những người nắm giữ trách nhiệm điều hành, định hướng và dẫn dắt Đội Công tác Xã hội
              trong nhiệm kỳ kỷ niệm 25 năm thành lập.
            </p>

            {/* Divider */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <div className="w-16 h-px bg-gradient-to-r transparent amber-500 transparent" aria-hidden="true" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 shadow-[0_0_10px_theme(colors.amber.500)]" aria-hidden="true" />
              <div className="w-16 h-px bg-gradient-to-r transparent amber-500 transparent" aria-hidden="true" />
            </div>
          </div>

          {/* Top Row: 3 people - Team Leader in middle, 2 Vice Leaders on sides */}
          <section aria-labelledby="top-row-title" className="mb-16">
            <h2 id="top-row-title" className="sr-only">Đội trưởng và Đội phó</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
              {/* Left: Vice Leader 1 (Technical/External) */}
              <ExecutiveMemberCard
                member={topRow[1]}
                index={0}
                size="large"
                isViceLeader
              />
              {/* Center: Team Leader (larger) */}
              <ExecutiveMemberCard
                member={topRow[0]}
                index={1}
                size="xlarge"
                isTeamLeader
              />
              {/* Right: Vice Leader 2 (Events/Internal) */}
              <ExecutiveMemberCard
                member={topRow[2]}
                index={2}
                size="large"
                isViceLeader
              />
            </div>
          </section>

          {/* Divider between rows */}
          <div className="flex items-center justify-center gap-4 my-12">
            <div className="w-24 h-px bg-gradient-to-r transparent amber-500 transparent" aria-hidden="true" />
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600" aria-hidden="true" />
            <div className="w-24 h-px bg-gradient-to-r transparent amber-500 transparent" aria-hidden="true" />
          </div>

          {/* Bottom Row: 4 people - 4 Trưởng ban */}
          <section aria-labelledby="bottom-row-title">
            <h2 id="bottom-row-title" className="sr-only">Các Trưởng ban</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
              {bottomRow.map((member, index) => (
                <ExecutiveMemberCard
                  key={member.id}
                  member={member}
                  index={index}
                  size="normal"
                />
              ))}
            </div>
          </section>

          {/* Footer note */}
          <div className="mt-16 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Về trang chủ
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

interface ExecutiveMemberCardProps {
  member: import('../data/groupData').ExecutiveMember;
  index: number;
  size?: 'normal' | 'large' | 'xlarge';
  isTeamLeader?: boolean;
  isViceLeader?: boolean;
}

function ExecutiveMemberCard({ member, index, size = 'normal', isTeamLeader = false, isViceLeader = false }: ExecutiveMemberCardProps) {
  // Size configurations (avatar height only, width is always 100%)
  const sizeConfig = {
    normal: {
      avatarHeight: 'h-40 sm:h-48',
      name: 'text-base sm:text-lg',
      position: 'text-xs sm:text-sm',
      cohort: 'text-xs',
      card: 'max-w-xs',
    },
    large: {
      avatarHeight: 'h-48 sm:h-56',
      name: 'text-lg sm:text-xl',
      position: 'text-sm',
      cohort: 'text-xs sm:text-sm',
      card: 'max-w-sm',
    },
    xlarge: {
      avatarHeight: 'h-56 sm:h-64',
      name: 'text-xl sm:text-2xl',
      position: 'text-base',
      cohort: 'text-sm',
      card: 'max-w-md',
    },
  };

  const cfg = sizeConfig[size];

  return (
    <article
      className={`group relative ${cfg.card} mx-auto bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 animate-fade-in-up ${isTeamLeader ? 'scale-105 z-10' : ''} ${isViceLeader ? 'self-end' : ''}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Avatar - Full width */}
      <div className="relative overflow-hidden bg-gradient-to-br from-amber-100 to-emerald-100 dark:from-amber-900/20 dark:to-emerald-900/20">
        <div className={`w-full ${cfg.avatarHeight}`}>
          <img
            src={member.avatar}
            alt={`${member.name} - ${member.position}`}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback */}
          <div className="hidden absolute inset-0 flex items-center justify-center bg-gradient-to-br from-amber-500 to-amber-600 text-white font-bold" style={{ fontSize: size === 'xlarge' ? '3rem' : size === 'large' ? '2.5rem' : '2rem' }}>
            {member.avatarFallback || member.name.charAt(0)}
          </div>
        </div>

        {/* Position badge - overlay on image */}
        <div className="absolute bottom-0 left-0 right-0 mb-3 px-3 py-1.5 text-xs font-semibold text-white bg-amber-600/95 backdrop-blur-sm rounded-full shadow-lg whitespace-nowrap max-w-[90%] mx-auto text-center">
          {member.position}
        </div>

        {/* Team Leader indicator */}
        {isTeamLeader && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-amber-500/90 text-white text-xs font-semibold rounded-full shadow-lg animate-pulse">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" aria-hidden="true" />
            </span>
            ĐỘI TRƯỞNG
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-4 sm:p-5 text-center">
        <h3 className={`${cfg.name} font-bold text-gray-900 dark:text-white mb-1.5`}>
          {member.name}
        </h3>
        <p className={`${cfg.cohort} text-gray-600 dark:text-gray-400 leading-snug mb-2`}>
          {member.cohort}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          Ban Chủ Nhiệm
        </p>
      </div>
    </article>
  );
}