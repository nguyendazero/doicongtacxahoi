import type { Cohort } from '../data/groupData';
import MemberCard from './MemberCard';

interface CohortSectionProps {
  cohort: Cohort;
}

/** CohortSection - Section hiển thị một khóa với danh sách thành viên */
export default function CohortSection({ cohort }: CohortSectionProps) {
  const colorClasses: Record<string, { primary: string; light: string; dark: string; gradient: string }> = {
    amber: { primary: 'amber-600', light: 'amber-50', dark: 'amber-900/20', gradient: 'from-amber-500 to-amber-600' },
    emerald: { primary: 'emerald-600', light: 'emerald-50', dark: 'emerald-900/20', gradient: 'from-emerald-500 to-emerald-600' },
    blue: { primary: 'blue-600', light: 'blue-50', dark: 'blue-900/20', gradient: 'from-blue-500 to-blue-600' },
    violet: { primary: 'violet-600', light: 'violet-50', dark: 'violet-900/20', gradient: 'from-violet-500 to-violet-600' },
    rose: { primary: 'rose-600', light: 'rose-50', dark: 'rose-900/20', gradient: 'from-rose-500 to-rose-600' },
  };

  const colors = colorClasses[cohort.color] || colorClasses.amber;

  return (
    <section
      id={cohort.id}
      className={`py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 relative ${cohort.id === 'khoa-1' ? 'pt-24' : ''}`}
      aria-labelledby={`${cohort.id}-title`}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-full h-64 bg-gradient-to-b ${colors.light} dark:${colors.dark} opacity-50`} />
        <div className={`absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl ${colors.primary}/10 rounded-full blur-3xl`} />
        <div className={`absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr ${colors.primary}/10 rounded-full blur-3xl`} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Cohort header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${colors.primary} bg-gradient-to-r ${colors.gradient} text-white shadow-lg mb-4`}>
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
            <div className="w-16 h-px bg-gradient-to-r transparent ${colors.primary} transparent" aria-hidden="true" />
            <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${colors.gradient} shadow-[0_0_10px_theme(colors.${colors.primary})]`} aria-hidden="true" />
            <div className="w-16 h-px bg-gradient-to-r transparent ${colors.primary} transparent" aria-hidden="true" />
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
            Tổng cộng <span className="font-semibold text-gray-900 dark:text-white">{cohort.members.length}</span> thành viên
          </p>
        </div>
      </div>
    </section>
  );
}