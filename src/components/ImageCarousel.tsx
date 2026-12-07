import { useState, useEffect, useCallback, useRef } from 'react';
import { responsiveImage } from '../utils/image';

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
 * - Seamless infinite loop (cloned first/last slides)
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
  const slideCount = images.length;

  // Clone last + first so we can animate past the edges for a seamless loop.
  // Track layout: [clone of last, ...real images, clone of first]
  const trackImages = [images[slideCount - 1], ...images, images[0]];
  const trackLength = trackImages.length;

  // Display position on the track: 1..slideCount are the real slides,
  // 0 is the clone of the last slide, trackLength - 1 is the clone of the first.
  const [displayIndex, setDisplayIndex] = useState(1);
  // Index of the real slide currently shown (used for dots and counter).
  const [currentIndex, setCurrentIndex] = useState(0);
  // Disable the CSS transition while we silently jump between clones and real slides.
  const [withTransition, setWithTransition] = useState(true);
  // UI state only (disables the arrow buttons); the actual guard is a ref so
  // the auto-play interval never reads a stale value.
  const [isAnimating, setIsAnimating] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isHoveredRef = useRef(false);
  const isAnimatingRef = useRef(false);
  const touchStartXRef = useRef<number | null>(null);

  // translateX(%) is relative to the track's own width (trackLength times the
  // container width), not to the container. Each slide is 1/trackLength of the
  // track, so moving one slide means 100/trackLength percent.
  const translateX = -(displayIndex * 100) / trackLength;

  const goToNext = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setWithTransition(true);
    setDisplayIndex((prev) => prev + 1);
    setCurrentIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setIsAnimating(true);
    setWithTransition(true);
    setDisplayIndex((prev) => prev - 1);
    setCurrentIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimatingRef.current || index === currentIndex) return;
      isAnimatingRef.current = true;
      setIsAnimating(true);
      setWithTransition(true);
      setDisplayIndex(index + 1);
      setCurrentIndex(index);
    },
    [currentIndex]
  );

  // Re-enable the transition one frame after a silent clone jump.
  useEffect(() => {
    if (withTransition) return;
    const id = requestAnimationFrame(() => setWithTransition(true));
    return () => cancelAnimationFrame(id);
  }, [withTransition]);

  // When the slide animation ends on a cloned slide, jump to the matching real
  // slide without animating. The user never notices, and the loop is seamless.
  const handleTransitionEnd = useCallback(() => {
    isAnimatingRef.current = false;
    setIsAnimating(false);
    if (displayIndex === 0) {
      setWithTransition(false);
      setDisplayIndex(slideCount);
    } else if (displayIndex === trackLength - 1) {
      setWithTransition(false);
      setDisplayIndex(1);
    }
  }, [displayIndex, slideCount, trackLength]);

  // Auto-play interval
  const startAutoPlay = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      if (!isHoveredRef.current) {
        goToNext();
      }
    }, interval);
  }, [interval, goToNext]);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Start/stop auto-play on mount/unmount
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

  if (slideCount === 0) return null;

  return (
    <div
      className={`relative h-full overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700 ${className}`}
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
        className={`flex h-full ${
          withTransition ? 'transition-transform duration-700 ease-out' : ''
        }`}
        style={{
          transform: `translateX(${translateX}%)`,
          width: `${trackLength * 100}%`,
        }}
        onTransitionEnd={handleTransitionEnd}
        aria-live="polite"
        aria-atomic="true"
      >
        {trackImages.map((img, idx) => (
          <div
            key={idx}
            className="flex-shrink-0"
            style={{ width: `${100 / trackLength}%` }}
            aria-hidden={idx !== displayIndex}
          >
            <div className="relative" style={{ aspectRatio }}>
              <img
                {...responsiveImage(img)}
                alt={`${alt} ${
                  idx === 0
                    ? '(last)'
                    : idx === trackLength - 1
                      ? '(first)'
                      : `slide ${idx}`
                }`}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {showArrows && slideCount > 1 && (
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
      {showDots && slideCount > 1 && (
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
      {slideCount > 1 && (
        <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 px-3 py-1.5 bg-black/60 dark:bg-black/70 backdrop-blur-sm text-white text-xs font-medium rounded-full">
          {currentIndex + 1} / {slideCount}
        </div>
      )}
    </div>
  );
}
