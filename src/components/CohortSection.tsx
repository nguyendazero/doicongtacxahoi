import type { Cohort } from '../data/groupData';
import MemberCard from './MemberCard';

interface CohortSectionProps {
  cohort: Cohort;
}

interface CohortPalette {
  /** Lớp nền gradient phía trên section (light + dark) */
  wash: string;
  /** Quầng sáng trang trí hai bên */
  glow: string;
  /** Badge tên khóa */
  badge: string;
  /** Chấm tròn ở divider */
  dot: string;
  /** Màu đuôi của đường kẻ divider */
  line: string;
}

/**
 * Các class phải là chuỗi tĩnh để Tailwind sinh CSS.
 * (Không ghép kiểu `dark:${...}` — Tailwind sẽ bỏ qua hoàn toàn.)
 */
const colorClasses: Record<string, CohortPalette> = {
  amber: {
    wash: 'from-amber-50 dark:from-amber-950/30',
    glow: 'bg-amber-400/15 dark:bg-amber-500/10',
    badge: 'from-amber-500 to-amber-600 shadow-amber-500/25',
    dot: 'from-amber-400 to-amber-600 shadow-[0_0_12px_rgba(245,158,11,0.5)]',
    line: 'to-amber-500',
  },
  emerald: {
    wash: 'from-emerald-50 dark:from-emerald-950/30',
    glow: 'bg-emerald-400/15 dark:bg-emerald-500/10',
    badge: 'from-emerald-500 to-emerald-600 shadow-emerald-500/25',
    dot: 'from-emerald-400 to-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.5)]',
    line: 'to-emerald-500',
  },
  blue: {
    wash: 'from-blue-50 dark:from-blue-950/30',
    glow: 'bg-blue-400/15 dark:bg-blue-500/10',
    badge: 'from-blue-500 to-blue-600 shadow-blue-500/25',
    dot: 'from-blue-400 to-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.5)]',
    line: 'to-blue-500',
  },
  violet: {
    wash: 'from-violet-50 dark:from-violet-950/30',
    glow: 'bg-violet-400/15 dark:bg-violet-500/10',
    badge: 'from-violet-500 to-violet-600 shadow-violet-500/25',
    dot: 'from-violet-400 to-violet-600 shadow-[0_0_12px_rgba(139,92,246,0.5)]',
    line: 'to-violet-500',
  },
  rose: {
    wash: 'from-rose-50 dark:from-rose-950/30',
    glow: 'bg-rose-400/15 dark:bg-rose-500/10',
    badge: 'from-rose-500 to-rose-600 shadow-rose-500/25',
    dot: 'from-rose-400 to-rose-600 shadow-[0_0_12px_rgba(244,63,94,0.5)]',
    line: 'to-rose-500',
  },
};

/** CohortSection - Section hiển thị một khóa với danh sách thành viên */
export default function CohortSection({ cohort }: CohortSectionProps) {
  const colors = colorClasses[cohort.color] || colorClasses.amber;

  return (
    <section
      id={cohort.id}
      className={`py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative ${cohort.id === 'khoa-1' ? 'pt-24' : ''}`}
      aria-labelledby={`${cohort.id}-title`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-to-b ${colors.wash} opacity-70`} />
        <div className={`absolute top-0 right-0 w-72 h-72 ${colors.glow} rounded-full blur-3xl`} />
        <div className={`absolute bottom-0 left-0 w-72 h-72 ${colors.glow} rounded-full blur-3xl`} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Cohort header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${colors.badge} text-white shadow-lg mb-4`}>
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-current" aria-hidden="true" />
            </span>
            {cohort.name}
          </span>

          <h2 id={`${cohort.id}-title`} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {cohort.year}
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {cohort.description}
          </p>

          {/* Divider */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <div className={`w-16 h-px bg-gradient-to-r from-transparent ${colors.line}`} aria-hidden="true" />
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors.dot}`} aria-hidden="true" />
            <div className={`w-16 h-px bg-gradient-to-l from-transparent ${colors.line}`} aria-hidden="true" />
          </div>
        </div>

        {/* Members grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          role="list"
          aria-label={`Danh sách thành viên ${cohort.name}`}
        >
          {cohort.members.map((member, index) => (
            <MemberCard
              key={member.id}
              member={member}
              cohortColor={cohort.color}
              index={index}
            />
          ))}
        </div>

        {/* Member count */}
        <div className="mt-10 text-center">
          <p className="text-gray-500 dark:text-gray-400">
            1 vài thành viên của khóa
          </p>
        </div>
      </div>
    </section>
  );
}
