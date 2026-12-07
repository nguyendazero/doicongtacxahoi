import { useState } from 'react';
import ImageLightbox from './ImageLightbox';
import { responsiveImage } from '../utils/image';

interface OtherActivity {
  src: string;
  title: string;
  tag: string;
  alt: string;
}

/** Các hoạt động khác (hdk-*) */
const activities: OtherActivity[] = [
  {
    src: '/doicongtacxahoi/hdk-chaodontandoivien.jpg',
    title: 'Chào đón tân đội viên',
    tag: 'Kết nạp',
    alt: 'Các thành viên chào đón tân đội viên trên sân trường',
  },
  {
    src: '/doicongtacxahoi/hdk-chiatayk22.jpg',
    title: 'Chia tay K22',
    tag: 'Tri ân',
    alt: 'Các thành viên chụp ảnh lưu niệm trong buổi chia tay K22',
  },
  {
    src: '/doicongtacxahoi/hdk-hotrohienmau.jpg',
    title: 'Hỗ trợ hiến máu',
    tag: 'Cộng đồng',
    alt: 'Các thành viên hỗ trợ chương trình hiến máu tại nhà thi đấu',
  },
  {
    src: '/doicongtacxahoi/hdk-hotronhaphoc.jpg',
    title: 'Hỗ trợ nhập học',
    tag: 'Đồng hành',
    alt: 'Các thành viên hỗ trợ tân sinh viên trong ngày nhập học',
  },
  {
    src: '/doicongtacxahoi/hdk-sinhhoatdoi.jpg',
    title: 'Sinh hoạt đội',
    tag: 'Gắn kết',
    alt: 'Các thành viên chụp ảnh tập thể trong buổi sinh hoạt đội',
  },
  {
    src: '/doicongtacxahoi/hdk-trungthuchoem.jpg',
    title: 'Trung thu cho em',
    tag: 'Thiện nguyện',
    alt: 'Các thành viên chuẩn bị quà Trung thu cho các em nhỏ',
  },
];

/** Góc nghiêng xen kẽ cho hiệu ứng "polaroid dán tường" */
const rotations = [-2.4, 1.8, -1.4, 2.1, -2, 1.5];

/**
 * OtherActivitiesSection - Các hoạt động khác
 * Bố cục polaroid wall: ảnh như những tấm polaroid dán lên tường,
 * hover thì nhấc lên và thẳng lại, click để xem ảnh lớn.
 */
export default function OtherActivitiesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="hoat-dong-khac"
      className="relative py-16 sm:py-24 lg:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-amber-50/60 to-white dark:from-gray-950 dark:via-amber-950/15 dark:to-gray-950 overflow-hidden"
      aria-labelledby="hoat-dong-khac-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 left-0 w-80 h-80 bg-amber-200/40 dark:bg-amber-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -right-24 w-80 h-80 bg-rose-200/40 dark:bg-rose-900/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-amber-500 to-orange-500 shadow-lg shadow-amber-500/20 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" aria-hidden="true" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-current" aria-hidden="true" />
            </span>
            Hoạt động khác
          </span>

          <h2
            id="hoat-dong-khac-title"
            className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            Các hoạt động khác
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Những khoảnh khắc gắn kết tập thể — từ ngày đầu gia nhập, những buổi
            chia tay, đến các hoạt động sẻ chia cùng cộng đồng.
          </p>

          <div className="mt-8 flex items-center justify-center gap-4" aria-hidden="true">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-amber-500" />
            <div className="w-3 h-3 rounded-full bg-gradient-to-r from-amber-400 to-rose-400 shadow-[0_0_12px_rgba(251,191,36,0.55)]" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-amber-500" />
          </div>
        </div>

        {/* Polaroid wall */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-x-8 sm:gap-y-12 lg:gap-x-10 lg:gap-y-14">
          {activities.map((item, index) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(index)}
              style={{ '--rot': `${rotations[index]}deg` } as React.CSSProperties}
              className="group relative block w-full rounded-md bg-white p-3 pb-1 text-left shadow-xl shadow-amber-900/10 ring-1 ring-black/5 transition-transform duration-500 ease-out hover:-translate-y-2 hover:rotate-0! focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/60 sm:rotate-[var(--rot)]"
              aria-label={`Xem ảnh: ${item.title}`}
            >
              {/* Băng dính giấy */}
              <span
                className="absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-3 bg-amber-200/80 ring-1 ring-amber-300/60 shadow-sm"
                aria-hidden="true"
              />

              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  {...responsiveImage(item.src, '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw')}
                  alt={item.alt}
                  className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-105"
                  loading={index < 3 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="absolute left-2 top-2 inline-flex items-center rounded-full bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                  {item.tag}
                </span>
              </div>

              {/* Caption kiểu polaroid */}
              <div className="px-1 pb-3 pt-4 text-center">
                <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
                <div className="mx-auto mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeIndex !== null && (
        <ImageLightbox
          images={activities}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onChange={(index) => setActiveIndex(index)}
        />
      )}
    </section>
  );
}
