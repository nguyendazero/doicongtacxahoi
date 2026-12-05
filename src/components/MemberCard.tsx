import type { Member } from '../data/groupData';

interface MemberCardProps {
  member: Member;
  cohortColor: string;
  index: number;
}

/** MemberCard - Thẻ hiển thị thông tin một thành viên */
export default function MemberCard({ member, cohortColor, index }: MemberCardProps) {
  const colorClasses: Record<string, { ring: string; bg: string; text: string; border: string }> = {
    amber: { ring: 'ring-amber-400', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    emerald: { ring: 'ring-emerald-400', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
    blue: { ring: 'ring-blue-400', bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    violet: { ring: 'ring-violet-400', bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
    rose: { ring: 'ring-rose-400', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  };

  const colors = colorClasses[cohortColor] || colorClasses.amber;
  const darkColors: Record<string, { ring: string; bg: string; text: string; border: string }> = {
    amber: { ring: 'ring-amber-500', bg: 'bg-amber-900/30', text: 'text-amber-300', border: 'border-amber-800' },
    emerald: { ring: 'ring-emerald-500', bg: 'bg-emerald-900/30', text: 'text-emerald-300', border: 'border-emerald-800' },
    blue: { ring: 'ring-blue-500', bg: 'bg-blue-900/30', text: 'text-blue-300', border: 'border-blue-800' },
    violet: { ring: 'ring-violet-500', bg: 'bg-violet-900/30', text: 'text-violet-300', border: 'border-violet-800' },
    rose: { ring: 'ring-rose-500', bg: 'bg-rose-900/30', text: 'text-rose-300', border: 'border-rose-800' },
  };
  const dark = darkColors[cohortColor] || darkColors.amber;

  // Generate initials for fallback avatar
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const initials = member.avatarFallback || getInitials(member.name);

  return (
    <article
      className={`group relative flex flex-col items-center text-center p-6 rounded-2xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1
        ${colors.bg} dark:${dark.bg}
        border ${colors.border} dark:${dark.border}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Avatar */}
      <div className="relative mb-4">
        <div
          className={`relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden ring-4 transition-all duration-300
            ${colors.ring} dark:${dark.ring}`}
        >
          <img
            src={member.avatar}
            alt={`${member.name} - ${member.role || 'Thành viên'}`}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback avatar */}
          <div
            className={`hidden absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl font-bold ${colors.text} dark:${dark.text}`}
            aria-hidden="true"
          >
            {initials}
          </div>
        </div>

        {/* Role badge */}
        {member.role && (
          <div className={`mt-2 px-3 py-1 text-xs font-medium rounded-full ${colors.bg} dark:${dark.bg} ${colors.text} dark:${dark.text} border ${colors.border} dark:${dark.border}`}>
            {member.role}
          </div>
        )}
      </div>

      {/* Name */}
      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-1">
        {member.name}
      </h3>

      {/* Bio/Slogan */}
      {member.bio && (
        <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed px-2">
          "{member.bio}"
        </p>
      )}
    </article>
  );
}