import type { Member } from '../data/groupData';

interface MemberCardProps {
  member: Member;
  cohortColor: string;
  index: number;
}

interface MemberPalette {
  /** Nền + viền thẻ (đã gồm cả dark mode) */
  card: string;
  /** Viền avatar */
  ring: string;
  /** Màu chữ nhấn */
  text: string;
  /** Badge chức vụ */
  badge: string;
}

/**
 * Class phải viết tĩnh để Tailwind sinh CSS.
 * Trước đây dùng `dark:${dark.bg}` nên dark mode không có tác dụng.
 */
const palettes: Record<string, MemberPalette> = {
  amber: {
    card: 'bg-amber-50 border-amber-200 dark:bg-amber-950/40 dark:border-amber-900/60',
    ring: 'ring-amber-300 dark:ring-amber-800',
    text: 'text-amber-700 dark:text-amber-300',
    badge: 'bg-amber-100/70 border-amber-200 text-amber-700 dark:bg-amber-950/60 dark:border-amber-900/60 dark:text-amber-300',
  },
  emerald: {
    card: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/40 dark:border-emerald-900/60',
    ring: 'ring-emerald-300 dark:ring-emerald-800',
    text: 'text-emerald-700 dark:text-emerald-300',
    badge: 'bg-emerald-100/70 border-emerald-200 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-900/60 dark:text-emerald-300',
  },
  blue: {
    card: 'bg-blue-50 border-blue-200 dark:bg-blue-950/40 dark:border-blue-900/60',
    ring: 'ring-blue-300 dark:ring-blue-800',
    text: 'text-blue-700 dark:text-blue-300',
    badge: 'bg-blue-100/70 border-blue-200 text-blue-700 dark:bg-blue-950/60 dark:border-blue-900/60 dark:text-blue-300',
  },
  violet: {
    card: 'bg-violet-50 border-violet-200 dark:bg-violet-950/40 dark:border-violet-900/60',
    ring: 'ring-violet-300 dark:ring-violet-800',
    text: 'text-violet-700 dark:text-violet-300',
    badge: 'bg-violet-100/70 border-violet-200 text-violet-700 dark:bg-violet-950/60 dark:border-violet-900/60 dark:text-violet-300',
  },
  rose: {
    card: 'bg-rose-50 border-rose-200 dark:bg-rose-950/40 dark:border-rose-900/60',
    ring: 'ring-rose-300 dark:ring-rose-800',
    text: 'text-rose-700 dark:text-rose-300',
    badge: 'bg-rose-100/70 border-rose-200 text-rose-700 dark:bg-rose-950/60 dark:border-rose-900/60 dark:text-rose-300',
  },
};

/** MemberCard - Thẻ hiển thị thông tin một thành viên */
export default function MemberCard({ member, cohortColor, index }: MemberCardProps) {
  const palette = palettes[cohortColor] || palettes.amber;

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
      className={`group relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${palette.card}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Avatar */}
      <div className="relative mb-4">
        <div
          className={`relative w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full overflow-hidden ring-4 transition-all duration-300 ${palette.ring}`}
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
            className={`hidden absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl font-bold ${palette.text}`}
            aria-hidden="true"
          >
            {initials}
          </div>
        </div>

        {/* Role badge */}
        {member.role && (
          <div className={`mt-2 px-3 py-1 text-xs font-medium rounded-full border ${palette.badge}`}>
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
