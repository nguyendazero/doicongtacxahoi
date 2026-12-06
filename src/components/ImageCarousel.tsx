import { useState, useEffect, useCallback, useRef } from 'react';

interface ImageCarouselProps {
  images: string[];
  alt?: string;
  interval?: number;
  className?: string;
  showDots?: boolean;
  showArrows?: boolean;
  pauseOnHover?: boolean;
  aspectRatio?: string; // e.g., "4/3", "16/9", "1/1"
}

/**
 * ImageCarousel - A horizontal sliding image carousel with auto-play
 * Features:
 * - Smooth horizontal slide transitions
 * - Auto-play with configurable interval
 * - Navigation dots and arrows
 * - Pause on hover
 * - Keyboard navigation (left/right arrows)
 * - Touch/swipe support on mobile
 */
export default function ImageCarousel({
  images,
  alt = 'Carousel image',
  interval = 5000,
  className = '',
  showDots = true,
  showArrows = true,
  pauseOnHover = true,
  aspectRatio = '4/3',
}: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isHoveredRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  // Clone first and last images for infinite loop effect
  const carouselImages = [
    images[images.length - 1],
    ...images,
    images[0],
  ];

  const translateX = -(currentIndex + 1) * 100;

  // Auto-play interval
  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      if (!isHoveredRef.current) {
        goToNext();
      }
    }, interval);
  }, [interval]);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const goToNext = useCallback(() => {
    if (isAnimating) return;
    setDirection('next');
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [isAnimating, images.length]);

  const goToPrev = useCallback(() => {
    if (isAnimating) return;
    setDirection('prev');
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [isAnimating, images.length]);

  const goToSlide = useCallback((index: number) => {
    if (isAnimating || index === currentIndex) return;
    setDirection(index > currentIndex ? 'next' : 'prev');
    setIsAnimating(true);
    setCurrentIndex(index);
  }, [isAnimating, currentIndex]);

  // Handle animation end
  const handleTransitionEnd = useCallback(() => {
    setIsAnimating(false);
    // Handle infinite loop - jump to actual first/last without animation
    if (currentIndex === images.length - 1 && direction === 'next') {
      // We're at the cloned last image, jump to real first
      // This is handled by the translateX calculation
    } else if (currentIndex === 0 && direction === 'prev') {
      // We're at the cloned first image, jump to real last
    }
  }, [currentIndex, direction, images.length]);

  // Start/stop auto-play on mount/unmount and hover
  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [startAutoPlay, stopAutoPlay]);

  // Pause on hover
  const handleMouseEnter = useCallback(() => {
    if (pauseOnHover) isHoveredRef.current = true;
  }, [pauseOnHover]);

  const handleMouseLeave = useCallback(() => {
    if (pauseOnHover) isHoveredRef.current = false;
  }, [pauseOnHover]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goToPrev();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrev]);

  // Touch/swipe support
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goToNext();
      else goToPrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="region"
      aria-label="Image carousel"
      aria-roledescription="carousel"
    >
      {/* Carousel track */}
      <div
        className="flex transition-transform duration-700 ease-out"
        style={{
          transform: `translateX(${translateX}%)`,
          width: `${carouselImages.length * 100}%`,
        }}
        onTransitionEnd={handleTransitionEnd}
        aria-live="polite"
        aria-atomic="true"
      >
        {carouselImages.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0"
            style={{ width: `${100 / carouselImages.length}%` }}
            aria-hidden={idx !== currentIndex + 1}
          >
            <div className="relative" style={{ aspectRatio }}>
              <img
                src={img}
                alt={`${alt} ${idx === 0 ? '(last)' : idx === carouselImages.length - 1 ? '(first)' : `slide ${idx}`}`}
                className="w-full h-full object-cover"
                loading={idx === currentIndex + 1 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {showArrows && images.length > 1 && (
        <>
          <button
            type="button"
            onClick={goToPrev}
            disabled={isAnimating}
            className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label="Ảnh trước"
            aria-disabled={isAnimating}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={goToNext}
            disabled={isAnimating}
            className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-lg text-gray-700 dark:text-gray-200 hover:bg-white dark:hover:bg-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            aria-label="Ảnh tiếp theo"
            aria-disabled={isAnimating}
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      {/* Navigation dots */}
      {showDots && images.length > 1 && (
        <div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2"
          role="tablist"
          aria-label="Chọn ảnh"
        >
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === currentIndex}
              aria-label={`Chuyển đến ảnh ${idx + 1}`}
              onClick={() => goToSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900 ${
                idx === currentIndex
                  ? 'bg-amber-500 w-6 dark:bg-amber-400'
                  : 'bg-white/70 dark:bg-gray-600/70 hover:bg-white dark:hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
      )}

      {/* Slide counter */}
      {images.length > 1 && (
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 px-3 py-1.5 bg-black/60 dark:bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded-full">
          {currentIndex + 1} / {images.length}
        </div>
      )}
    </div>
  );
}