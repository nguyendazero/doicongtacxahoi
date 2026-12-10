import { useMemo, useState } from 'react';
import ImageLightbox, { type LightboxImage } from './ImageLightbox';
import { responsiveImage } from '../utils/image';
import {
  galleryCategoryLabels,
  galleryFilters,
  galleryImages,
  type GalleryCategory,
} from '../data/galleryData';

type GalleryFilter = 'all' | GalleryCategory;

/**
 * GallerySection - Thư viện ảnh tổng hợp của Đội.
 * Lưới masonry (CSS columns), lọc theo nhóm, bấm ảnh để mở lightbox.
 */
export default function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const images = useMemo(
    () => (filter === 'all' ? galleryImages : galleryImages.filter((image) => image.category === filter)),
    [filter]
  );

  const lightboxImages: LightboxImage[] = useMemo(
    () =>
      images.map((image) => ({
        src: image.src,
        alt: image.alt,
        title: image.title,
        subtitle: galleryCategoryLabels[image.category],
      })),
    [images]
  );

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: galleryImages.length };
    for (const image of galleryImages) {
      result[image.category] = (result[image.category] || 0) + 1;
    }
    return result;
  }, []);

  return (
    <section
      id="thu-vien-anh"
      className="relative overflow-hidden bg-gradient-to-b from-white via-amber-50/50 to-white px-4 py-16 dark:from-gray-950 dark:via-amber-950/10 dark:to-gray-950 sm:px-6 sm:py-24 lg:px-8 lg:py-32"
      aria-labelledby="thu-vien-anh-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-amber-200/30 blur-3xl dark:bg-amber-900/20" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-900/20" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-10 text-center sm:mb-12">
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/25">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-current" aria-hidden="true" />
            </span>
            Thư viện ảnh
          </span>

          <h2
            id="thu-vien-anh-title"
            className="mb-4 mt-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl"
          >
            Khoảnh khắc của Đội
          </h2>

          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-300">
            Tổng hợp một vài bức ảnh qua các chặng đường: hoạt động tình nguyện, sinh hoạt đội,
            Ban Chủ nhiệm và những khoảnh khắc tập thể. Thư viện sẽ được cập nhật thêm khi có
            những sự kiện mới diễn ra.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4" aria-hidden="true">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-amber-500" />
            <div className="h-3 w-3 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-amber-500" />
          </div>
        </div>

        {/* Bộ lọc */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2" role="group" aria-label="Lọc ảnh theo nhóm">
          {galleryFilters.map((item) => {
            const isActive = filter === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => {
                  setFilter(item.key);
                  setActiveIndex(null);
                }}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-md shadow-amber-500/25'
                    : 'border-gray-200 bg-white text-gray-600 hover:border-amber-300 hover:text-amber-700 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-amber-700 dark:hover:text-amber-300'
                }`}
              >
                {item.label}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400'
                  }`}
                >
                  {counts[item.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lưới ảnh masonry */}
        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {images.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative mb-3 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 text-left shadow-sm transition-shadow duration-300 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/60 dark:border-gray-800 dark:bg-gray-900 sm:mb-4"
              aria-label={`Xem ảnh: ${image.title}`}
            >
              <div className={image.wide ? 'aspect-[3/2]' : 'aspect-square'}>
                <img
                  {...responsiveImage(
                    image.src,
                    '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw'
                  )}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              {/* Lớp phủ + tên ảnh */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />

              <span className="pointer-events-none absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true">
                <ZoomIcon className="h-4 w-4" />
              </span>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 p-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                  {galleryCategoryLabels[image.category]}
                </p>
                <p className="mt-0.5 text-sm font-semibold leading-snug text-white">{image.title}</p>
              </div>
            </button>
          ))}
        </div>

        {images.length === 0 && (
          <p className="py-16 text-center text-gray-500 dark:text-gray-400">
            Chưa có ảnh trong nhóm này.
          </p>
        )}
      </div>

      {/* Lightbox */}
      {activeIndex !== null && images[activeIndex] && (
        <ImageLightbox
          images={lightboxImages}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={(index) => setActiveIndex(index)}
        />
      )}
    </section>
  );
}

function ZoomIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
    </svg>
  );
}
