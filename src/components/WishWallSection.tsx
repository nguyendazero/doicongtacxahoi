import { useEffect, useMemo, useState } from 'react';
import { sampleWishes, wishWallConfig, type Wish } from '../data/wishWall';
import { parseWishes } from '../utils/wishCsv';

type Status = 'loading' | 'ready' | 'error';

/** Bảng màu avatar — xoay vòng theo khóa, chuỗi tĩnh để Tailwind sinh CSS */
const cohortGradients = [
  'from-amber-400 to-amber-600',
  'from-emerald-400 to-emerald-600',
  'from-blue-400 to-blue-600',
  'from-violet-400 to-violet-600',
  'from-rose-400 to-rose-600',
];

const NO_COHORT_GRADIENT = 'from-gray-400 to-gray-600';

/** Khóa bất kỳ (1–26…) → màu ổn định */
const cohortGradient = (cohort: number) =>
  cohortGradients[(cohort - 1) % cohortGradients.length] ?? NO_COHORT_GRADIENT;

const cohortLabel = (cohort: number) => `Khóa ${cohort}`;

const hasSheet = Boolean(wishWallConfig.csvUrl);

/**
 * WishWallSection - Tường lời chúc 25 năm.
 * Lời chúc gửi qua Google Form, trang chỉ đọc file CSV công khai của Sheet
 * (không backend). Xem hướng dẫn cấu hình ở src/data/wishWall.ts.
 */
export default function WishWallSection() {
  // Chưa cấu hình Sheet: xem trước bằng dữ liệu mẫu khi chạy dev, production để trống
  const [status, setStatus] = useState<Status>(hasSheet ? 'loading' : 'ready');
  const [wishes, setWishes] = useState<Wish[]>(
    hasSheet || !import.meta.env.DEV ? [] : sampleWishes
  );
  const [cohortFilter, setCohortFilter] = useState<number | 'all'>('all');
  const [visibleCount, setVisibleCount] = useState<number>(wishWallConfig.initialCount);
  const [expanded, setExpanded] = useState<string[]>([]);

  useEffect(() => {
    if (!hasSheet) return;

    const controller = new AbortController();

    fetch(wishWallConfig.csvUrl, { signal: controller.signal, cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.text();
      })
      .then((text) => {
        setWishes(parseWishes(text));
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  /** Chỉ hiện bộ lọc cho những khóa thực sự có lời chúc */
  const availableCohorts = useMemo(() => {
    const present = new Set<number>();
    wishes.forEach((wish) => {
      if (wish.cohort) present.add(wish.cohort);
    });
    return [...present].sort((a, b) => a - b);
  }, [wishes]);

  const filtered = useMemo(
    () =>
      cohortFilter === 'all'
        ? wishes
        : wishes.filter((wish) => wish.cohort === cohortFilter),
    [wishes, cohortFilter]
  );

  const shown = filtered.slice(0, visibleCount);
  const hasMore = filtered.length > shown.length;

  const selectCohort = (value: number | 'all') => {
    setCohortFilter(value);
    setVisibleCount(wishWallConfig.initialCount);
  };

  const toggleExpanded = (id: string) => {
    setExpanded((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  };

  return (
    <section
      id="loi-chuc"
      aria-labelledby="loi-chuc-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white px-4 py-16 dark:from-gray-950 dark:via-emerald-950/10 dark:to-gray-950 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
    >
      {/* Trang trí nền */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/20" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-900/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Tiêu đề */}
        <div className="mb-10 text-center lg:mb-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/25">
            <QuoteIcon className="h-4 w-4" />
            Tường lời chúc
          </span>

          <h2
            id="loi-chuc-title"
            className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
          >
            Gửi trọn yêu thương về Đội
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Dù đang ở đâu, mỗi cựu thành viên đều có một câu chuyện để kể. Hãy để lại đôi lời
            cho Đội nhân 25 năm — tường lời chúc sẽ được cập nhật trong suốt mùa kỷ niệm.
          </p>

          {wishWallConfig.formUrl && (
            <div className="mt-8">
              <a
                href={wishWallConfig.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/30 transition-all hover:from-amber-600 hover:to-emerald-700 hover:shadow-xl"
              >
                <PenIcon className="h-4 w-4" />
                Gửi lời chúc của bạn
              </a>
              <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                Lời chúc được kiểm duyệt trước khi hiển thị.
              </p>
            </div>
          )}
        </div>

        {/* Bộ lọc theo khóa */}
        {status === 'ready' && filtered.length > 0 && availableCohorts.length > 0 && (
          <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
            <FilterButton
              active={cohortFilter === 'all'}
              onClick={() => selectCohort('all')}
              label={`Tất cả (${wishes.length})`}
            />
            {availableCohorts.map((cohort) => (
              <FilterButton
                key={cohort}
                active={cohortFilter === cohort}
                onClick={() => selectCohort(cohort)}
                label={`${cohortLabel(cohort)} (${
                  wishes.filter((wish) => wish.cohort === cohort).length
                })`}
              />
            ))}
          </div>
        )}

        <p className="sr-only" aria-live="polite">
          {status === 'ready' ? `${filtered.length} lời chúc` : 'Đang tải lời chúc'}
        </p>

        {/* Nội dung */}
        {status === 'loading' && (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3" aria-hidden="true">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="mb-4 h-40 break-inside-avoid animate-pulse rounded-2xl border border-gray-200 bg-white/70 dark:border-gray-800 dark:bg-gray-900/70"
              />
            ))}
          </div>
        )}

        {status === 'error' && (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-gray-300 bg-white/70 p-6 text-center dark:border-gray-700 dark:bg-gray-900/60">
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              Chưa tải được tường lời chúc. Vui lòng thử tải lại trang sau ít phút.
            </p>
          </div>
        )}

        {status === 'ready' && filtered.length === 0 && (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-amber-200 bg-white/70 p-8 text-center dark:border-amber-900/60 dark:bg-gray-900/60">
            <span className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-50 text-amber-500 dark:bg-amber-900/30 dark:text-amber-300">
              <QuoteIcon className="h-6 w-6" />
            </span>
            <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {wishWallConfig.formUrl
                ? 'Chưa có lời chúc nào. Hãy là người đầu tiên gửi đôi lời tới Đội!'
                : 'Tường lời chúc sẽ mở ngay khi form gửi lời chúc được công bố.'}
            </p>
          </div>
        )}

        {status === 'ready' && shown.length > 0 && (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {shown.map((wish) => {
              const isLong = wish.message.length > 260;
              const isExpanded = expanded.includes(wish.id);

              return (
                <article
                  key={wish.id}
                  className="mb-4 break-inside-avoid rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white ${
                        wish.cohort ? cohortGradient(wish.cohort) : NO_COHORT_GRADIENT
                      }`}
                      aria-hidden="true"
                    >
                      {wish.initial}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-gray-900 dark:text-white">
                        {wish.name}
                      </p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-gray-500 dark:text-gray-400">
                        <span>{wish.cohort ? cohortLabel(wish.cohort) : 'Cựu thành viên'}</span>
                        {wish.date && (
                          <>
                            <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-600" aria-hidden="true" />
                            <span>{wish.date}</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600 dark:text-gray-300 ${
                      isLong && !isExpanded ? 'line-clamp-6' : ''
                    }`}
                  >
                    {wish.message}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => toggleExpanded(wish.id)}
                      aria-expanded={isExpanded}
                      className="mt-2 text-xs font-semibold text-amber-700 transition-colors hover:text-amber-800 dark:text-amber-300 dark:hover:text-amber-200"
                    >
                      {isExpanded ? 'Thu gọn' : 'Đọc tiếp'}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {status === 'ready' && hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setVisibleCount((count) => count + wishWallConfig.pageSize)}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-amber-700 dark:hover:text-amber-300"
            >
              Xem thêm lời chúc
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

interface FilterButtonProps {
  active: boolean;
  label: string;
  onClick: () => void;
}

function FilterButton({ active, label, onClick }: FilterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
        active
          ? 'bg-amber-600 text-white shadow-sm'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-amber-700 dark:hover:text-amber-300'
      }`}
    >
      {label}
    </button>
  );
}

/* ---------- Icons ---------- */

function QuoteIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9.5 5C6.5 6.4 4.5 9.2 4.5 12.6V19h6.4v-6.4H7.3c0-2 1-3.5 2.9-4.4L9.5 5zm9.2 0c-3 1.4-5 4.2-5 7.6V19h6.4v-6.4h-3.6c0-2 1-3.5 2.9-4.4L18.7 5z" />
    </svg>
  );
}

function PenIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 20h4l10-10a2.8 2.8 0 10-4-4L4 16v4z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6.5l4 4" />
    </svg>
  );
}
