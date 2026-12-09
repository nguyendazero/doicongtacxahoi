import { useSearchParams } from 'react-router-dom';
import { KHOA_COUNT, khoaList } from '../data/cohortData';
import MemberCard from './MemberCard';

interface Accent {
  /** Gradient của badge khóa đang chọn */
  badge: string;
  /** Số khóa mờ trang trí phía sau */
  watermark: string;
  /** Quầng sáng trang trí */
  glow: string;
  /** Chip niên khóa */
  chip: string;
}

/** Class phải là chuỗi tĩnh để Tailwind sinh CSS. */
const accents: Record<string, Accent> = {
  amber: {
    badge: 'from-amber-500 to-amber-600 shadow-amber-500/25',
    watermark: 'text-amber-900/[0.05] dark:text-amber-200/[0.06]',
    glow: 'bg-amber-300/25 dark:bg-amber-500/10',
    chip: 'bg-amber-50 text-amber-700 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:ring-amber-900/60',
  },
  emerald: {
    badge: 'from-emerald-500 to-emerald-600 shadow-emerald-500/25',
    watermark: 'text-emerald-900/[0.05] dark:text-emerald-200/[0.06]',
    glow: 'bg-emerald-300/25 dark:bg-emerald-500/10',
    chip: 'bg-emerald-50 text-emerald-700 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-900/60',
  },
  blue: {
    badge: 'from-blue-500 to-blue-600 shadow-blue-500/25',
    watermark: 'text-blue-900/[0.05] dark:text-blue-200/[0.06]',
    glow: 'bg-blue-300/25 dark:bg-blue-500/10',
    chip: 'bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:ring-blue-900/60',
  },
  violet: {
    badge: 'from-violet-500 to-violet-600 shadow-violet-500/25',
    watermark: 'text-violet-900/[0.05] dark:text-violet-200/[0.06]',
    glow: 'bg-violet-300/25 dark:bg-violet-500/10',
    chip: 'bg-violet-50 text-violet-700 ring-violet-200 dark:bg-violet-950/40 dark:text-violet-300 dark:ring-violet-900/60',
  },
  rose: {
    badge: 'from-rose-500 to-rose-600 shadow-rose-500/25',
    watermark: 'text-rose-900/[0.05] dark:text-rose-200/[0.06]',
    glow: 'bg-rose-300/25 dark:bg-rose-500/10',
    chip: 'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:ring-rose-900/60',
  },
};

/**
 * CohortSection - "Bảng vàng 26 khóa".
 *
 * Thay vì cuộn qua tất cả các khóa, người xem chọn một khóa trong dãy nút
 * (Khóa 1 → Khóa 26). Chỉ khóa đang chọn hiển thị danh sách thành viên.
 * Lựa chọn được lưu trên URL: `?khoa=N`, nên có thể chia sẻ đường dẫn.
 */
export default function CohortSection() {
  const [searchParams, setSearchParams] = useSearchParams();
  const raw = Number(searchParams.get('khoa'));
  const activeNumber =
    Number.isInteger(raw) && raw >= 1 && raw <= KHOA_COUNT ? raw : 1;

  const active = khoaList[activeNumber - 1];
  const accent = accents[active.color] ?? accents.amber;

  const selectKhoa = (khoa: number) => {
    setSearchParams({ khoa: String(khoa) }, { replace: true });
  };

  return (
    <section
      id="cac-khoa"
      className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white px-4 py-16 dark:from-gray-950 dark:via-emerald-950/10 dark:to-gray-950 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      aria-labelledby="cac-khoa-title"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/20" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-900/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-10 text-center lg:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            </span>
            Bảng vàng 26 khóa
          </span>

          <h2
            id="cac-khoa-title"
            className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
          >
            Các khóa
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            26 khóa, 26 câu chuyện. Chọn một khóa để xem những gương mặt đã cùng Đội viết nên
            hành trình yêu thương, chia sẻ và kết nối.
          </p>
        </div>

        {/* Bộ chọn khóa */}
        <div
          className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2"
          role="group"
          aria-label="Chọn khóa"
        >
          {khoaList.map((khoa, index) => {
            const number = index + 1;
            const isActive = number === activeNumber;

            return (
              <button
                key={khoa.id}
                type="button"
                onClick={() => selectKhoa(number)}
                aria-pressed={isActive}
                aria-label={`${khoa.name} · niên khóa ${khoa.period}`}
                title={`${khoa.name} · ${khoa.period}`}
                className={`group flex h-12 w-12 flex-col items-center justify-center rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-950 ${
                  isActive
                    ? 'scale-110 bg-gradient-to-br from-amber-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/30'
                    : 'border border-gray-200 bg-white text-gray-500 hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-700 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-emerald-700 dark:hover:text-emerald-300'
                }`}
              >
                <span className="text-[8px] font-bold uppercase tracking-[0.12em] opacity-80">
                  Khóa
                </span>
                <span className="text-base font-black leading-none">{number}</span>
              </button>
            );
          })}
        </div>

        {/* Khóa đang chọn */}
        <div
          key={active.id}
          className="animate-khoa-in relative mt-10 overflow-hidden rounded-3xl border border-amber-100 bg-white shadow-xl shadow-emerald-900/5 dark:border-gray-800 dark:bg-gray-900 dark:shadow-black/30"
        >
          {/* Quầng sáng + số khóa mờ */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className={`absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl ${accent.glow}`} />
            <span
              className={`absolute -right-4 -top-12 select-none text-[11rem] font-black leading-none ${accent.watermark}`}
            >
              {String(activeNumber).padStart(2, '0')}
            </span>
          </div>

          <div className="relative z-10 p-6 sm:p-10">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <span
                  className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r ${accent.badge} px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-white shadow-md`}
                >
                  {active.name}
                </span>

                <h3 className="mt-3 text-2xl font-black text-gray-900 dark:text-white sm:text-3xl">
                  Niên khóa {active.period}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1 ${accent.chip}`}>
                    {active.theme}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    Một vài thành viên của khóa
                  </span>
                </div>

                <p className="mt-4 max-w-xl leading-relaxed text-gray-600 dark:text-gray-300">
                  {active.description}
                </p>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <span className="block text-4xl font-black leading-none text-gray-900 dark:text-white">
                  {activeNumber}
                </span>
                <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-500">
                  / {KHOA_COUNT} khóa
                </span>
              </div>
            </div>

            {/* Danh sách thành viên */}
            <div
              className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              role="list"
              aria-label={`Một vài thành viên của ${active.name}`}
            >
              {active.members.map((member, index) => (
                <MemberCard
                  key={member.id}
                  member={member}
                  cohortColor={active.color}
                  index={index}
                />
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl rounded-2xl border border-dashed border-amber-300 bg-amber-50/70 px-5 py-3 text-center text-sm leading-relaxed text-amber-800 dark:border-amber-800/60 dark:bg-amber-950/25 dark:text-amber-200">
              Danh sách thành viên đầy đủ của các khóa sẽ được cập nhật trong thời gian tới.
            </p>

            {/* Chuyển khóa trước / sau */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-dashed border-gray-200 pt-6 dark:border-gray-800">
              <button
                type="button"
                onClick={() => selectKhoa(activeNumber - 1)}
                disabled={activeNumber === 1}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition-colors hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:text-emerald-300"
              >
                <span aria-hidden="true">←</span>
                Khóa trước
              </button>

              <span className="hidden text-[11px] font-bold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-500 sm:block">
                Khóa {activeNumber} / {KHOA_COUNT}
              </span>

              <button
                type="button"
                onClick={() => selectKhoa(activeNumber + 1)}
                disabled={activeNumber === KHOA_COUNT}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600 transition-colors hover:border-emerald-300 hover:text-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-700 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:text-emerald-300"
              >
                Khóa sau
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
