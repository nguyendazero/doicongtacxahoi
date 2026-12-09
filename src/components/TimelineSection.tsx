import { timelineMilestones } from '../data/timelineData';

/**
 * TimelineSection - Dòng thời gian 25 năm của Đội.
 * Trục dọc bên trái, mỗi mốc là một thẻ; mốc đầu/cuối dùng gam màu kỷ niệm.
 */
export default function TimelineSection() {
  const lastIndex = timelineMilestones.length - 1;

  return (
    <section
      id="dong-thoi-gian"
      className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/40 to-white px-4 py-16 dark:from-gray-950 dark:via-amber-950/10 dark:to-gray-950 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      aria-labelledby="dong-thoi-gian-title"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-900/20" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12 text-center lg:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/25">
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full bg-current opacity-75"
                aria-hidden="true"
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            </span>
            Dòng thời gian
          </span>

          <h2
            id="dong-thoi-gian-title"
            className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
          >
            Hành trình 25 năm
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Từ ngày thành lập 22-02-2002 đến chặng đường kỷ niệm 25 năm — mỗi giai đoạn là một mốc
            son trong hành trình yêu thương, chia sẻ và kết nối.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4" aria-hidden="true">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500" />
            <div className="h-3 w-3 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500" />
          </div>
        </div>

        {/* Timeline */}
        <ol className="relative ml-3 space-y-8 border-l-2 border-dashed border-amber-200 pl-6 dark:border-amber-900/60 sm:ml-6 sm:space-y-10 sm:pl-10">
          {timelineMilestones.map((milestone, index) => {
            const isEdge = index === 0 || index === lastIndex;

            return (
              <li key={milestone.id} className="relative">
                {/* Dot on the line */}
                <span
                  className={`absolute -left-[31px] top-3 flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-emerald-500 ring-4 ring-white dark:ring-gray-950 sm:-left-[47px] ${
                    isEdge ? 'shadow-[0_0_14px_rgba(245,158,11,0.6)]' : ''
                  }`}
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
                </span>

                <div
                  className={`rounded-2xl border p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-6 ${
                    isEdge
                      ? 'border-amber-200 bg-amber-50/80 dark:border-amber-800/60 dark:bg-amber-950/25'
                      : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900'
                  }`}
                >
                  <span className="inline-flex items-center rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-700 ring-1 ring-amber-200 dark:bg-gray-950 dark:text-amber-300 dark:ring-amber-800/70">
                    {milestone.label}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white sm:text-xl">
                    {milestone.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400 sm:text-base">
                    {milestone.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
