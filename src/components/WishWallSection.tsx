import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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

/**
 * Bộ chủ đề trang trí cho từng ô lời chúc — xoay vòng để các ô xen kẽ
 * màu sắc, icon cute khác nhau, sinh động và không bị đơn điệu.
 */
interface WishCardTheme {
  border: string;
  bg: string;
  accentBg: string;
  rotate: string;
  icon: string;
}

const wishCardThemes: WishCardTheme[] = [
  { border: 'border-sky-200 dark:border-sky-800/70', bg: 'bg-gradient-to-br from-white to-sky-50/70 dark:from-gray-900 dark:to-sky-950/30', accentBg: 'from-sky-400 to-blue-500', rotate: '-rotate-6', icon: 'star' },
  { border: 'border-rose-200 dark:border-rose-800/70', bg: 'bg-gradient-to-br from-white to-rose-50/70 dark:from-gray-900 dark:to-rose-950/30', accentBg: 'from-rose-400 to-pink-500', rotate: 'rotate-6', icon: 'heart' },
  { border: 'border-emerald-200 dark:border-emerald-800/70', bg: 'bg-gradient-to-br from-white to-emerald-50/70 dark:from-gray-900 dark:to-emerald-950/30', accentBg: 'from-emerald-400 to-teal-500', rotate: '-rotate-3', icon: 'flower' },
  { border: 'border-amber-200 dark:border-amber-800/70', bg: 'bg-gradient-to-br from-white to-amber-50/70 dark:from-gray-900 dark:to-amber-950/30', accentBg: 'from-amber-400 to-orange-500', rotate: 'rotate-3', icon: 'sun' },
  { border: 'border-violet-200 dark:border-violet-800/70', bg: 'bg-gradient-to-br from-white to-violet-50/70 dark:from-gray-900 dark:to-violet-950/30', accentBg: 'from-violet-400 to-purple-500', rotate: '-rotate-6', icon: 'sparkle' },
  { border: 'border-cyan-200 dark:border-cyan-800/70', bg: 'bg-gradient-to-br from-white to-cyan-50/70 dark:from-gray-900 dark:to-cyan-950/30', accentBg: 'from-cyan-400 to-sky-500', rotate: 'rotate-6', icon: 'ribbon' },
  { border: 'border-fuchsia-200 dark:border-fuchsia-800/70', bg: 'bg-gradient-to-br from-white to-fuchsia-50/70 dark:from-gray-900 dark:to-fuchsia-950/30', accentBg: 'from-fuchsia-400 to-pink-500', rotate: '-rotate-3', icon: 'smile' },
  { border: 'border-lime-200 dark:border-lime-800/70', bg: 'bg-gradient-to-br from-white to-lime-50/70 dark:from-gray-900 dark:to-lime-950/30', accentBg: 'from-lime-400 to-emerald-500', rotate: 'rotate-3', icon: 'cloud' },
];

/** Các bộ sticker emoji nổi quanh viền ô lời chúc, xoay vòng theo vị trí */
const stickerSets: string[][] = [
  ['✨', '💖', '🌸', '⭐'],
  ['🎉', '💫', '🌈', '💌'],
  ['💕', '🌺', '🍀', '🎊'],
  ['🌟', '💝', '🌷', '✨'],
  ['💖', '🌸', '⭐', '🎉'],
];

/** Vị trí các sticker quanh viền (tránh góc trên phải đã có huy hiệu) */
const stickerPositions = [
  'left-2 top-2',
  'left-1/2 top-1 -translate-x-1/2',
  'right-12 top-2',
  'left-2 bottom-2',
  'right-2 bottom-2',
];

/** Animation nhẹ cho từng sticker */
const stickerAnimations = [
  'animate-pulse',
  'animate-bounce',
  'animate-pulse',
  'animate-bounce',
  'animate-pulse',
];

const hasSheet = Boolean(wishWallConfig.csvUrl);
const PAGE_SIZE = wishWallConfig.pageSize;

/**
 * WishWallSection - Tường lời chúc 25 năm.
 * Lời chúc gửi qua Google Form, trang chỉ đọc file CSV công khai của Sheet
 * (không backend). Xem hướng dẫn cấu hình ở src/data/wishWall.ts.
 */
export default function WishWallSection() {
  const location = useLocation();
  const navigate = useNavigate();
  const sectionRef = useRef<HTMLElement | null>(null);

  // Chưa cấu hình Sheet: xem trước bằng dữ liệu mẫu khi chạy dev, production để trống
  const [status, setStatus] = useState<Status>(hasSheet ? 'loading' : 'ready');
  const [wishes, setWishes] = useState<Wish[]>(
    hasSheet || !import.meta.env.DEV ? [] : sampleWishes
  );
  const [openWish, setOpenWish] = useState<Wish | null>(null);

  /** Đóng hộp thoại bằng phím Esc */
  useEffect(() => {
    if (!openWish) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenWish(null);
    };
    document.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openWish]);

  /** Bộ lọc khóa và số trang đọc thẳng từ URL (?khoa=3&trang=2) để chia sẻ được */
  const { cohortFilter, requestedPage } = useMemo(() => {
    const query = new URLSearchParams(location.search);
    const khoaRaw = query.get('khoa');
    const khoa = Number(khoaRaw);
    const trangRaw = query.get('trang');
    const trang = Number(trangRaw);
    return {
      cohortFilter: (khoaRaw && Number.isInteger(khoa) && khoa > 0 ? khoa : 'all') as
        | number
        | 'all',
      requestedPage: trangRaw && Number.isInteger(trang) && trang > 0 ? trang : 1,
    };
  }, [location.search]);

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

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const pageStart = (page - 1) * PAGE_SIZE;
  const shown = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  /** Ghi ?khoa / ?trang vào URL, giữ nguyên hash (#loi-chuc) và các query khác */
  const updateQuery = (mutate: (query: URLSearchParams) => void, replace = false) => {
    const query = new URLSearchParams(location.search);
    mutate(query);
    const search = query.toString();
    navigate({ search: search ? `?${search}` : '', hash: location.hash }, { replace });
  };

  /** Cuộn về đầu mục lời chúc khi đổi trang / bộ lọc (tôn trọng reduced motion) */
  const scrollToSectionTop = () => {
    const section = sectionRef.current;
    if (!section) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const goToPage = (next: number) => {
    const target = Math.min(Math.max(next, 1), totalPages);
    if (target === page) return;
    updateQuery((query) => {
      if (target <= 1) query.delete('trang');
      else query.set('trang', String(target));
    });
    scrollToSectionTop();
  };

  const selectCohort = (value: number | 'all') => {
    updateQuery((query) => {
      if (value === 'all') query.delete('khoa');
      else query.set('khoa', String(value));
      query.delete('trang'); // đổi bộ lọc thì quay về trang 1
    });
    scrollToSectionTop();
  };

  // URL trỏ tới trang vượt quá số trang hiện có (vd. ?trang=99) → sửa lại URL cho khớp
  useEffect(() => {
    if (status !== 'ready' || requestedPage === page) return;
    const query = new URLSearchParams(location.search);
    if (page <= 1) query.delete('trang');
    else query.set('trang', String(page));
    const search = query.toString();
    navigate({ search: search ? `?${search}` : '', hash: location.hash }, { replace: true });
  }, [status, requestedPage, page, location.search, location.hash, navigate]);

  return (
    <section
      id="loi-chuc"
      ref={sectionRef}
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
          {status === 'ready'
            ? `Trang ${page} trên ${totalPages}, ${filtered.length} lời chúc`
            : 'Đang tải lời chúc'}
        </p>

        {/* Nội dung */}
        {status === 'loading' && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="h-40 animate-pulse rounded-2xl border border-gray-200 bg-white/70 dark:border-gray-800 dark:bg-gray-900/70"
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
              {cohortFilter !== 'all'
                ? `${cohortLabel(cohortFilter)} chưa có lời chúc nào.`
                : wishWallConfig.formUrl
                  ? 'Chưa có lời chúc nào. Hãy là người đầu tiên gửi đôi lời tới Đội!'
                  : 'Tường lời chúc sẽ mở ngay khi form gửi lời chúc được công bố.'}
            </p>
            {cohortFilter !== 'all' && (
              <button
                type="button"
                onClick={() => selectCohort('all')}
                className="mt-4 rounded-full border border-gray-200 bg-white px-5 py-2 text-xs font-semibold text-gray-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-emerald-700 dark:hover:text-emerald-300"
              >
                Xem tất cả lời chúc
              </button>
            )}
          </div>
        )}

        {status === 'ready' && shown.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((wish, index) => {
              const isLong = wish.message.length > 200;
              const theme = wishCardThemes[index % wishCardThemes.length]!;
              const stickers = stickerSets[index % stickerSets.length]!;

              return (
                <article
                  key={wish.id}
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl border-2 p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${theme.border} ${theme.bg}`}
                >
                  {/* Hoa văn chấm bi nền */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.18]"
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle, currentColor 1.2px, transparent 1.4px)',
                      backgroundSize: '18px 18px',
                      color: 'rgba(120, 120, 120, 0.55)',
                    }}
                  />

                  {/* Sticker emoji nổi xung quanh viền */}
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    {stickers.map((emoji, stickerIndex) => (
                      <span
                        key={stickerIndex}
                        className={`absolute select-none text-base opacity-70 ${stickerPositions[stickerIndex]} ${stickerAnimations[stickerIndex]}`}
                        style={{ animationDelay: `${stickerIndex * 0.35}s` }}
                      >
                        {emoji}
                      </span>
                    ))}
                  </div>

                  {/* Huy hiệu cute ở góc trên phải */}
                  <span
                    className={`pointer-events-none absolute -right-2 -top-2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br text-white shadow-md ${theme.accentBg} ${theme.rotate}`}
                    aria-hidden="true"
                  >
                    {(() => {
                      const Icon =
                        theme.icon === 'star'
                          ? StarIcon
                          : theme.icon === 'heart'
                            ? HeartIcon
                            : theme.icon === 'flower'
                              ? FlowerIcon
                              : theme.icon === 'sun'
                                ? SunIcon
                                : theme.icon === 'sparkle'
                                  ? SparkleIcon
                                  : theme.icon === 'ribbon'
                                    ? RibbonIcon
                                    : theme.icon === 'smile'
                                      ? SmileIcon
                                      : CloudIcon;
                      return <Icon className="h-5 w-5" />;
                    })()}
                  </span>

                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-sm ${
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
                      isLong ? 'line-clamp-5' : ''
                    }`}
                  >
                    {wish.message}
                  </p>

                  {isLong && (
                    <button
                      type="button"
                      onClick={() => setOpenWish(wish)}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 transition-colors hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800 dark:hover:bg-emerald-900/60"
                    >
                      Đọc đầy đủ
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {status === 'ready' && totalPages > 1 && (
          <nav
            aria-label="Phân trang lời chúc"
            className="mt-10 flex flex-col items-center gap-4"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:ring-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Trang {page} / {totalPages}
              <span className="text-emerald-500/70">·</span>
              {filtered.length} lời chúc
            </span>

            <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full bg-white/70 p-1.5 shadow-sm ring-1 ring-emerald-100 backdrop-blur dark:bg-gray-900/70 dark:ring-emerald-900/40">
              <button
                type="button"
                onClick={() => goToPage(page - 1)}
                disabled={page === 1}
                aria-label="Trang trước"
                className="flex h-10 w-10 items-center justify-center rounded-full text-emerald-700 transition-all hover:bg-emerald-100 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
              >
                <ChevronIcon direction="left" />
              </button>

              {paginationItems(page, totalPages).map((item, index) =>
                item === 'gap' ? (
                  <span
                    key={`gap-${index}`}
                    className="px-1 text-sm font-semibold text-emerald-400 dark:text-emerald-600"
                    aria-hidden="true"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => goToPage(item)}
                    aria-label={`Trang ${item}`}
                    aria-current={item === page ? 'page' : undefined}
                    className={`flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition-all ${
                      item === page
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-500/30 scale-105'
                        : 'text-emerald-700 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-900/40'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}

              <button
                type="button"
                onClick={() => goToPage(page + 1)}
                disabled={page === totalPages}
                aria-label="Trang sau"
                className="flex h-10 w-10 items-center justify-center rounded-full text-emerald-700 transition-all hover:bg-emerald-100 hover:text-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:text-emerald-300 dark:hover:bg-emerald-900/50"
              >
                <ChevronIcon direction="right" />
              </button>
            </div>
          </nav>
        )}
        {openWish && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="wish-dialog-title"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpenWish(null)}
              aria-label="Đóng hộp thoại"
            />
            <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-emerald-100 dark:bg-gray-900 dark:ring-emerald-900/40">
              <div className="flex items-center gap-3 border-b border-emerald-100 bg-gradient-to-r from-emerald-50 to-teal-50 px-5 py-4 dark:border-emerald-900/40 dark:from-emerald-950/40 dark:to-teal-950/40">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-sm ${
                    openWish.cohort ? cohortGradient(openWish.cohort) : NO_COHORT_GRADIENT
                  }`}
                  aria-hidden="true"
                >
                  {openWish.initial}
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    id="wish-dialog-title"
                    className="truncate text-sm font-bold text-gray-900 dark:text-white"
                  >
                    {openWish.name}
                  </h3>
                  <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-gray-500 dark:text-gray-400">
                    <span>{openWish.cohort ? cohortLabel(openWish.cohort) : 'Cựu thành viên'}</span>
                    {openWish.date && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-gray-300 dark:bg-gray-600" aria-hidden="true" />
                        <span>{openWish.date}</span>
                      </>
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenWish(null)}
                  aria-label="Đóng"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition-colors hover:bg-emerald-50 hover:text-emerald-700 dark:text-gray-400 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-300"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto px-5 py-5">
                <p className="whitespace-pre-line text-sm leading-relaxed text-gray-700 dark:text-gray-200">
                  {openWish.message}
                </p>
              </div>
            </div>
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
          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-sm'
          : 'border border-gray-200 bg-white text-gray-600 hover:border-emerald-300 hover:text-emerald-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-emerald-700 dark:hover:text-emerald-300'
      }`}
    >
      {label}
    </button>
  );
}


/** Danh sách nút số trang: 1 … n-1 n n+1 … cuối (chèn 'gap' cho dấu …) */
function paginationItems(current: number, total: number): (number | 'gap')[] {
  if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);

  const pages = new Set<number>([1, total, current]);
  if (current <= 3) {
    [2, 3, 4].forEach((page) => pages.add(page));
  } else if (current >= total - 2) {
    [total - 1, total - 2, total - 3].forEach((page) => pages.add(page));
  } else {
    pages.add(current - 1);
    pages.add(current + 1);
  }

  const sorted = [...pages].filter((page) => page >= 1 && page <= total).sort((a, b) => a - b);
  const items: (number | 'gap')[] = [];
  sorted.forEach((page, index) => {
    const previous = sorted[index - 1];
    if (previous !== undefined && page - previous > 1) items.push('gap');
    items.push(page);
  });
  return items;
}

/* ---------- Icons ---------- */

function ChevronIcon({
  direction,
  className = 'h-4 w-4',
}: {
  direction: 'left' | 'right';
  className?: string;
}) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d={direction === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'}
      />
    </svg>
  );
}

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

/* ---------- Cute icons cho ô lời chúc ---------- */

function StarIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.9 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.5l7.1-.6L12 2z" />
    </svg>
  );
}

function HeartIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.5-9.4C1.1 8.4 3 5 6.4 5c2.1 0 3.6 1.2 4.6 2.8.9-1.6 2.5-2.8 4.6-2.8 3.4 0 5.3 3.4 3.9 6.6C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

function FlowerIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 10a2 2 0 100 4 2 2 0 000-4zm0-8a3 3 0 013 3 3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 013-3zm0 14a3 3 0 013 3 3 3 0 01-3 3 3 3 0 01-3-3 3 3 0 013-3zM4 12a3 3 0 013-3 3 3 0 013 3 3 3 0 01-3 3 3 3 0 01-3-3zm10 0a3 3 0 013-3 3 3 0 013 3 3 3 0 01-3 3 3 3 0 01-3-3z" />
    </svg>
  );
}

function SunIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function SparkleIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5L12 0z" />
    </svg>
  );
}

function RibbonIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l3 6 6 1-4.5 4.5 1 6.5L12 17l-5.5 3 1-6.5L3 9l6-1 3-6z" />
    </svg>
  );
}

function SmileIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" d="M8.5 10h.01M15.5 10h.01M8 14.5c1.2 1.8 3 2.5 4 2.5s2.8-.7 4-2.5" />
    </svg>
  );
}

function CloudIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 19a4 4 0 01-.8-7.9A6 6 0 0118 12a4 4 0 01-1 7.9H6z" />
    </svg>
  );
}
