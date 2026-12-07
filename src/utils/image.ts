import { imageVariants } from '../data/imageVariants';

export interface ResponsiveImageProps {
  src: string;
  srcSet?: string;
  sizes?: string;
}

/**
 * Trả về props `src`/`srcSet`/`sizes` cho thẻ `<img>`.
 * Ảnh không có trong manifest (vd. SVG placeholder) thì giữ nguyên `src`.
 *
 * @param src Đường dẫn ảnh gốc trong `public/` (kèm base path)
 * @param sizes Giá trị `sizes` theo bố cục thực tế của ảnh
 */
export function responsiveImage(src: string, sizes = '100vw'): ResponsiveImageProps {
  const variants = imageVariants[src];
  if (!variants) return { src };
  return { src: variants.fallback, srcSet: variants.srcSet, sizes };
}
