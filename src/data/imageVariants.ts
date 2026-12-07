/**
 * Manifest ảnh responsive — ĐƯỢC SINH TỰ ĐỘNG bởi `npm run images`.
 * Đừng sửa tay: thêm/xoá ảnh trong `public/` rồi chạy lại script.
 */

export interface ImageVariants {
  /** Ảnh WebP lớn nhất, dùng làm `src` mặc định */
  fallback: string;
  /** Danh sách `srcSet` cho ảnh WebP nhiều kích cỡ */
  srcSet: string;
}

export const imageVariants: Record<string, ImageVariants> = {
  "/doicongtacxahoi/BCN.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/BCN-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/BCN-480.webp 480w, /doicongtacxahoi/images/opt/BCN-960.webp 960w, /doicongtacxahoi/images/opt/BCN-1600.webp 1600w"
  },
  "/doicongtacxahoi/background.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/background-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/background-480.webp 480w, /doicongtacxahoi/images/opt/background-960.webp 960w, /doicongtacxahoi/images/opt/background-1600.webp 1600w"
  },
  "/doicongtacxahoi/background2.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/background2-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/background2-480.webp 480w, /doicongtacxahoi/images/opt/background2-960.webp 960w, /doicongtacxahoi/images/opt/background2-1600.webp 1600w"
  },
  "/doicongtacxahoi/background3.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/background3-480.webp",
    "srcSet": "/doicongtacxahoi/images/opt/background3-480.webp 480w"
  },
  "/doicongtacxahoi/doitruong.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/doitruong-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/doitruong-480.webp 480w, /doicongtacxahoi/images/opt/doitruong-960.webp 960w, /doicongtacxahoi/images/opt/doitruong-1600.webp 1600w"
  },
  "/doicongtacxahoi/haucan.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/haucan-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/haucan-480.webp 480w, /doicongtacxahoi/images/opt/haucan-960.webp 960w, /doicongtacxahoi/images/opt/haucan-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-chaodontandoivien.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-chaodontandoivien-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-chaodontandoivien-480.webp 480w, /doicongtacxahoi/images/opt/hdk-chaodontandoivien-960.webp 960w, /doicongtacxahoi/images/opt/hdk-chaodontandoivien-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-chiatayk22.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-chiatayk22-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-chiatayk22-480.webp 480w, /doicongtacxahoi/images/opt/hdk-chiatayk22-960.webp 960w, /doicongtacxahoi/images/opt/hdk-chiatayk22-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-hotrohienmau.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-hotrohienmau-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-hotrohienmau-480.webp 480w, /doicongtacxahoi/images/opt/hdk-hotrohienmau-960.webp 960w, /doicongtacxahoi/images/opt/hdk-hotrohienmau-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-hotronhaphoc.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-hotronhaphoc-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-hotronhaphoc-480.webp 480w, /doicongtacxahoi/images/opt/hdk-hotronhaphoc-960.webp 960w, /doicongtacxahoi/images/opt/hdk-hotronhaphoc-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-sinhhoatdoi.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-sinhhoatdoi-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-sinhhoatdoi-480.webp 480w, /doicongtacxahoi/images/opt/hdk-sinhhoatdoi-960.webp 960w, /doicongtacxahoi/images/opt/hdk-sinhhoatdoi-1600.webp 1600w"
  },
  "/doicongtacxahoi/hdk-trungthuchoem.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/hdk-trungthuchoem-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/hdk-trungthuchoem-480.webp 480w, /doicongtacxahoi/images/opt/hdk-trungthuchoem-960.webp 960w, /doicongtacxahoi/images/opt/hdk-trungthuchoem-1600.webp 1600w"
  },
  "/doicongtacxahoi/kynghe.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/kynghe-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/kynghe-480.webp 480w, /doicongtacxahoi/images/opt/kynghe-960.webp 960w, /doicongtacxahoi/images/opt/kynghe-1600.webp 1600w"
  },
  "/doicongtacxahoi/logodoi.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/logodoi-256.webp",
    "srcSet": "/doicongtacxahoi/images/opt/logodoi-128.webp 128w, /doicongtacxahoi/images/opt/logodoi-256.webp 256w"
  },
  "/doicongtacxahoi/phongtrao.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/phongtrao-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/phongtrao-480.webp 480w, /doicongtacxahoi/images/opt/phongtrao-960.webp 960w, /doicongtacxahoi/images/opt/phongtrao-1600.webp 1600w"
  },
  "/doicongtacxahoi/sukien.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/sukien-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/sukien-480.webp 480w, /doicongtacxahoi/images/opt/sukien-960.webp 960w, /doicongtacxahoi/images/opt/sukien-1600.webp 1600w"
  },
  "/doicongtacxahoi/tinhnguyen.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tinhnguyen-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tinhnguyen-480.webp 480w, /doicongtacxahoi/images/opt/tinhnguyen-960.webp 960w, /doicongtacxahoi/images/opt/tinhnguyen-1600.webp 1600w"
  },
  "/doicongtacxahoi/tn1.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tn1-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tn1-480.webp 480w, /doicongtacxahoi/images/opt/tn1-960.webp 960w, /doicongtacxahoi/images/opt/tn1-1600.webp 1600w"
  },
  "/doicongtacxahoi/tn2.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tn2-960.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tn2-480.webp 480w, /doicongtacxahoi/images/opt/tn2-960.webp 960w"
  },
  "/doicongtacxahoi/tn3.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tn3-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tn3-480.webp 480w, /doicongtacxahoi/images/opt/tn3-960.webp 960w, /doicongtacxahoi/images/opt/tn3-1600.webp 1600w"
  },
  "/doicongtacxahoi/tn4.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tn4-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tn4-480.webp 480w, /doicongtacxahoi/images/opt/tn4-960.webp 960w, /doicongtacxahoi/images/opt/tn4-1600.webp 1600w"
  },
  "/doicongtacxahoi/tn5.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/tn5-960.webp",
    "srcSet": "/doicongtacxahoi/images/opt/tn5-480.webp 480w, /doicongtacxahoi/images/opt/tn5-960.webp 960w"
  },
  "/doicongtacxahoi/truyenthong.jpg": {
    "fallback": "/doicongtacxahoi/images/opt/truyenthong-1600.webp",
    "srcSet": "/doicongtacxahoi/images/opt/truyenthong-480.webp 480w, /doicongtacxahoi/images/opt/truyenthong-960.webp 960w, /doicongtacxahoi/images/opt/truyenthong-1600.webp 1600w"
  }
};
