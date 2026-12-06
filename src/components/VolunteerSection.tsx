import { useState, useEffect, useCallback } from 'react';

interface Activity {
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  layout: string;
}

/** 5 khoảnh khắc hoạt động tình nguyện (tn1 → tn5) */
const activities: Activity[] = [
  {
    src: '/doicongtacxahoi/tn1.jpg',
    title: 'Mùa hè xanh 2026',
    subtitle: 'Sơn Hà gọi tên',
    alt: 'Đội Công tác Xã hội chụp ảnh lưu niệm tại chương trình tình nguyện Mùa hè xanh 2026 - Sơn Hà gọi tên',
    layout: 'sm:col-span-2 lg:col-span-7 lg:row-span-2',
  },
  {
    src: '/doicongtacxahoi/tn2.jpg',
    title: 'Viếng Nghĩa trang liệt sĩ',
    subtitle: 'Xã Sơn Hà',
    alt: 'Các thành viên dâng hương tại Nghĩa trang liệt sĩ xã Sơn Hà',
    layout: 'lg:col-span-5',
  },
  {
    src: '/doicongtacxahoi/tn3.jpg',
    title: 'Hành hương về nguồn',
    subtitle: 'Nhớ ơn các thế hệ đi trước',
    alt: 'Các thành viên chụp ảnh lưu niệm trong chương trình Hành hương về nguồn 2026',
    layout: 'lg:col-span-5',
  },
  {
    src: '/doicongtacxahoi/tn4.jpg',
    title: 'Giao lưu cùng Đại học Đà Nẵng',
    subtitle: 'Kết nối - Lan tỏa',
    alt: 'Các thành viên chụp ảnh tập thể trước biểu tượng Đại học Đà Nẵng về đêm',
    layout: 'lg:col-span-4',
  },
  {
    src: '/doicongtacxahoi/tn5.jpg',
    title: 'Sinh hoạt tập thể',
    subtitle: 'Giữa núi rừng Sơn Hà',
    alt: 'Các thành viên xếp hàng sinh hoạt tập thể giữa núi rừng Sơn Hà',
    layout: 'lg:col-span-4',
  },
];

/**
 * VolunteerSection - Hoạt động tình nguyện
 * Bố cục bento collage 5 ảnh + lightbox xem ảnh lớn.
 */
export default function VolunteerSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const stepLightbox = useCallback((delta: number) => {
    setActiveIndex((prev) => {
      if (prev === null) return prev;
      return (prev + delta + activities.length) % activities.length;
    });
  }, []);

  // Khoá scroll + điều khiển bàn phím khi mở lightbox
  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeIndex, closeLightbox, stepLightbox]);

  const active = activeIndex === null ? null : activities[activeIndex];

  return (
    <section
      id="hoat-dong-tinh-nguyen"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-emerald-50/60 to-white dark:from-gray-950 dark:via-emerald-950/20 dark:to-gray-950 overflow-hidden"
      aria-labelledby="hoat-dong-tinh-nguyen-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 right-0 w-80 h-80 bg-emerald-200/40 dark:bg-emerald-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-24 w-80 h-80 bg-amber-200/40 dark:bg-amber-900/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 shadow-lg shadow-emerald-500/20 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-current" aria-hidden="true" />
            </span>
            Hoạt động
          </span>

          <h2
            id="hoat-dong-tinh-nguyen-title"
            className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Hoạt động tình nguyện
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Những chuyến đi mang yêu thương đến với cộng đồng — từ Mùa hè xanh
            đến Hành hương về nguồn.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4" aria-hidden="true">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-emerald-500" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 shadow-[0_0_12px_rgba(16,185,129,0.55)]" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-emerald-500" />
          </div>
        </div>

        {/* Bento collage */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:auto-rows-[230px]">
          {activities.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group relative min-h-[240px] sm:min-h-[260px] lg:min-h-0 ${item.layout} rounded-3xl overflow-hidden text-left shadow-sm hover:shadow-2xl transition-all duration-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/60`}
              aria-label={`Xem ảnh: ${item.title} - ${item.subtitle}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />

              {/* Readability gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Index badge */}
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white text-[11px] font-semibold tracking-wider">
                {String(index + 1).padStart(2, '0')} / {String(activities.length).padStart(2, '0')}
              </span>

              {/* Zoom hint */}
              <span className="absolute top-4 right-4 flex items-center justify-center w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
              </span>

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
                <div className="h-0.5 w-8 mb-3 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
                <h3 className="text-white font-bold text-base sm:text-lg leading-snug drop-shadow">
                  {item.title}
                </h3>
                <p className="text-emerald-100/90 text-xs sm:text-sm mt-0.5">
                  {item.subtitle}
                </p>
              </div>
            </button>
          ))}

          {/* Quote / accent tile */}
          <div className="relative min-h-[240px] lg:min-h-0 lg:col-span-4 rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-700 to-amber-600 p-6 sm:p-7 text-white shadow-lg">
            <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -left-8 -bottom-12 w-40 h-40 rounded-full bg-amber-300/20 blur-2xl" aria-hidden="true" />

            <svg className="relative w-8 h-8 text-white/50 mb-3" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9.5 5C6.46 5 4 7.46 4 10.5S6.46 16 9.5 16h.5v3H7a2 2 0 01-2-2v-1.27A6.98 6.98 0 014 10.5C4 6.25 7.25 3 11.5 3v2h-2zm10 0C16.46 5 14 7.46 14 10.5S16.46 16 19.5 16h.5v3h-3a2 2 0 01-2-2v-1.27A6.98 6.98 0 0114 10.5C14 6.25 17.25 3 21.5 3v2h-2z" />
            </svg>

            <p className="relative text-xl sm:text-2xl font-semibold leading-snug">
              Trao đi yêu thương, nhận lại niềm vui.
            </p>
            <p className="relative mt-3 text-sm text-emerald-50/90 leading-relaxed">
              Mỗi chuyến đi là một mảnh ghép của hành trình 25 năm kết nối và sẻ chia.
            </p>

            <div className="relative mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-100/80">
              <span className="w-6 h-px bg-emerald-100/60" />
              5 khoảnh khắc
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {active && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh: ${active.title}`}
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Đóng"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(-1);
            }}
            className="absolute left-3 sm:left-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Ảnh trước"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <figure
            className="relative max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[76vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center">
              <p className="text-white font-semibold">{active.title}</p>
              <p className="text-gray-300 text-sm mt-0.5">{active.subtitle}</p>
              <p className="text-gray-500 text-xs mt-2">
                {activeIndex + 1} / {activities.length}
              </p>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(1);
            }}
            className="absolute right-3 sm:right-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            aria-label="Ảnh tiếp theo"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
