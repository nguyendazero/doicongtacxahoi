import { useEffect, useState } from 'react';
import { responsiveImage } from '../utils/image';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

/** ImageLightbox - Xem ảnh lớn với điều hướng bằng nút hoặc bàn phím */
export default function ImageLightbox({
  images,
  index,
  onClose,
  onChange,
}: ImageLightboxProps) {
  const active = images[index];
  const length = images.length;
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (!active) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChange((index - 1 + length) % length);
      if (e.key === 'ArrowRight') onChange((index + 1) % length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, index, length, onClose, onChange]);

  if (!active) return null;

  const shareImage = async () => {
    const url = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({ title: active.title, text: active.alt, url });
        return;
      } catch {
        /* Người dùng huỷ hộp thoại chia sẻ → thử sao chép liên kết */
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setShareStatus('copied');
    } catch {
      setShareStatus('failed');
    }

    window.setTimeout(() => setShareStatus('idle'), 2500);
  };

  const shareLabel =
    shareStatus === 'copied'
      ? 'Đã sao chép liên kết'
      : shareStatus === 'failed'
        ? 'Không sao chép được'
        : 'Chia sẻ';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`Xem ảnh: ${active.title}`}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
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
          onChange((index - 1 + length) % length);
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
          {...responsiveImage(active.src, '(min-width: 1024px) 1024px, 92vw')}
          alt={active.alt}
          className="max-h-[76vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <figcaption className="mt-4 text-center">
          <p className="text-white font-semibold">{active.title}</p>
          {active.subtitle && (
            <p className="text-gray-300 text-sm mt-0.5">{active.subtitle}</p>
          )}

          {/* Tải ảnh gốc + chia sẻ */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <a
              href={active.src}
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white border border-white/20 transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <DownloadIcon className="h-3.5 w-3.5" />
              Tải ảnh gốc
            </a>
            <button
              type="button"
              onClick={shareImage}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white border border-white/20 transition-colors hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <ShareIcon className="h-3.5 w-3.5" />
              {shareLabel}
            </button>
          </div>

          <p className="sr-only" aria-live="polite">
            {shareStatus === 'copied'
              ? 'Đã sao chép liên kết ảnh'
              : shareStatus === 'failed'
                ? 'Không sao chép được liên kết, bạn có thể sao chép từ thanh địa chỉ'
                : ''}
          </p>

          <p className="text-gray-500 text-xs mt-2">
            {index + 1} / {length}
          </p>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChange((index + 1) % length);
        }}
        className="absolute right-3 sm:right-6 z-10 flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        aria-label="Ảnh tiếp theo"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}

function DownloadIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0l-4-4m4 4l4-4M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
    </svg>
  );
}

function ShareIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path strokeLinecap="round" d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3" />
    </svg>
  );
}
