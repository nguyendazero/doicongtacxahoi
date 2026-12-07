/**
 * Tạo biến thể WebP nhiều kích cỡ cho ảnh trong `public/` và sinh manifest
 * `src/data/imageVariants.ts` để các component dùng `srcSet`.
 *
 * Chạy: npm run images
 * - Ảnh thường: 480w / 960w / 1600w (bỏ width lớn hơn ảnh gốc)
 * - Logo: 128w / 256w
 * - Ảnh gốc (JPG) vẫn được giữ làm fallback nên không cần đổi đường dẫn cũ.
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_DIR = path.join(PUBLIC_DIR, 'images', 'opt');
const MANIFEST = path.join(ROOT, 'src', 'data', 'imageVariants.ts');

const BASE = '/doicongtacxahoi';
const PHOTO_WIDTHS = [480, 960, 1600];
const LOGO_WIDTHS = [128, 256];
const LOGO_FILES = new Set(['logodoi.jpg']);
const QUALITY = 72;

const files = (await readdir(PUBLIC_DIR))
  .filter((file) => /\.(jpe?g|png)$/i.test(file))
  .sort();

await mkdir(OUT_DIR, { recursive: true });

/** @type {Record<string, { fallback: string; srcSet: string }>} */
const manifest = {};

for (const file of files) {
  const input = path.join(PUBLIC_DIR, file);
  const name = path.basename(file, path.extname(file));
  const metadata = await sharp(input).metadata();
  const sourceWidth = metadata.width ?? 0;
  const widths = (LOGO_FILES.has(file) ? LOGO_WIDTHS : PHOTO_WIDTHS).filter(
    (width) => width < sourceWidth,
  );

  // Ảnh quá nhỏ (hoặc không đọc được width): giữ nguyên JPG, không tạo biến thể.
  if (!widths.length) {
    console.log(`- ${file}: giữ nguyên (${sourceWidth}px)`);
    continue;
  }

  const entries = [];
  for (const width of widths) {
    const outName = `${name}-${width}.webp`;
    await sharp(input)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 5 })
      .toFile(path.join(OUT_DIR, outName));
    entries.push({ width, url: `${BASE}/images/opt/${outName}` });
  }

  const fallback = entries[entries.length - 1];
  manifest[`${BASE}/${file}`] = {
    fallback: fallback.url,
    srcSet: entries.map((entry) => `${entry.url} ${entry.width}w`).join(', '),
  };

  console.log(`- ${file}: ${entries.map((entry) => entry.width).join(', ')}`);
}

const header = `/**
 * Manifest ảnh responsive — ĐƯỢC SINH TỰ ĐỘNG bởi \`npm run images\`.
 * Đừng sửa tay: thêm/xoá ảnh trong \`public/\` rồi chạy lại script.
 */

export interface ImageVariants {
  /** Ảnh WebP lớn nhất, dùng làm \`src\` mặc định */
  fallback: string;
  /** Danh sách \`srcSet\` cho ảnh WebP nhiều kích cỡ */
  srcSet: string;
}

export const imageVariants: Record<string, ImageVariants> = `;

await writeFile(
  MANIFEST,
  `${header}${JSON.stringify(manifest, null, 2)};\n`,
  'utf8',
);

console.log(`\nĐã ghi ${Object.keys(manifest).length} mục vào ${path.relative(ROOT, MANIFEST)}`);
