import { groupInfo } from '../data/groupData';

/** GroupIntroduction - Phần giới thiệu chung về nhóm */
export default function GroupIntroduction() {
  return (
    <section id="gioi-thieu" className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 rounded-full mb-4 tracking-wider uppercase">
            Giới thiệu
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Hành trình 25 năm Yêu thương - Chia sẻ - Kết nối
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-emerald-400 mx-auto rounded-full" aria-hidden="true" />
        </div>

        {/* Main image placeholder */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-12 bg-gradient-to-br from-amber-100 via-white to-emerald-100 dark:from-amber-900/20 dark:via-gray-800 dark:to-emerald-900/20 border border-gray-200 dark:border-gray-700">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8">
              <svg className="w-20 h-20 mx-auto text-amber-300 dark:text-amber-700 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <p className="text-gray-500 dark:text-gray-400 text-lg">Ảnh đại diện nhóm</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">(Thay bằng ảnh thực khi có)</p>
            </div>
          </div>
          {/* Placeholder badge */}
          <div className="absolute bottom-4 right-4 px-3 py-1 text-xs text-white bg-black/50 rounded-full backdrop-blur-sm">
            Placeholder
          </div>
        </div>

        {/* Description content */}
        <div className="prose prose-lg dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed space-y-6">
          <p className="text-xl font-medium text-gray-900 dark:text-white leading-relaxed">
            {groupInfo.description.split('\n')[0].trim()}
          </p>
          <p>{groupInfo.description.split('\n')[1]?.trim() || ''}</p>
          <p>{groupInfo.description.split('\n')[2]?.trim() || ''}</p>
        </div>

        {/* Key stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <StatCard number="25" label="Năm hoạt động" icon="calendar" color="amber" />
          <StatCard number="5" label="Khóa đã qua" icon="users" color="emerald" />
          <StatCard number="50+" label="Thành viên" icon="user-group" color="blue" />
          <StatCard number="100+" label="Hoạt động" icon="heart" color="rose" />
        </div>
      </div>
    </section>
  );
}

/** Stat card component */
function StatCard({ number, label, icon, color }: { number: string; label: string; icon: string; color: string }) {
  const icons: Record<string, React.ReactElement> = {
    calendar: <CalendarIcon />,
    users: <UsersIcon />,
    'user-group': <UserGroupIcon />,
    heart: <HeartIcon />,
  };

  const colorClasses: Record<string, string> = {
    amber: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30',
    emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30',
    blue: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30',
    rose: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-900/30',
  };

  return (
    <div className="text-center p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mx-auto mb-3 ${colorClasses[color]}`}>
        {icons[icon]}
      </div>
      <div className="text-3xl font-bold text-gray-900 dark:text-white">{number}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{label}</div>
    </div>
  );
}

// Icon components
function CalendarIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

function UserGroupIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A10.075 10.075 0 0112 21c-1.205 0-2.39-.128-3.502-.36a4.053 4.053 0 01-1.886-2.54 3 3 0 00-4.683 2.72 9.075 9.075 0 003.74.477m.94-3.197a5.075 5.075 0 01-1.886-2.54 2.975 2.975 0 011.556-2.167 9.292 9.292 0 015.772 0 2.975 2.975 0 011.557 2.167 5.076 5.076 0 01-1.886 2.54M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function HeartIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  );
}