/** Danh mục ảnh trong thư viện */
export type GalleryCategory = 'volunteer' | 'other' | 'board' | 'moments';

export interface GalleryImage {
  /** Đường dẫn ảnh (kèm base path GitHub Pages) */
  src: string;
  /** Tiêu đề hiển thị khi hover / trong lightbox */
  title: string;
  /** Mô tả cho screen reader */
  alt: string;
  category: GalleryCategory;
  /** Ảnh khổ ngang 3:2 (còn lại mặc định vuông) */
  wide?: boolean;
}

export const galleryCategoryLabels: Record<GalleryCategory, string> = {
  volunteer: 'Tình nguyện',
  other: 'Hoạt động khác',
  board: 'Ban chủ nhiệm',
  moments: 'Khoảnh khắc đội',
};

/**
 * Toàn bộ ảnh trong `public/` (trừ logo, favicon, icons).
 * Thứ tự được xen kẽ giữa các nhóm để lưới ảnh sinh động hơn.
 */
export const galleryImages: GalleryImage[] = [
  {
    src: '/doicongtacxahoi/tn1.jpg',
    title: 'Mùa hè xanh 2026',
    alt: 'Đội Công tác Xã hội chụp ảnh lưu niệm tại chương trình tình nguyện Mùa hè xanh 2026',
    category: 'volunteer',
  },
  {
    src: '/doicongtacxahoi/BCN.jpg',
    title: 'Ban Chủ nhiệm nhiệm kỳ 2026–2027',
    alt: 'Tập thể Ban Chủ nhiệm Đội Công tác Xã hội nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-chaodontandoivien.jpg',
    title: 'Chào đón tân đội viên',
    alt: 'Các thành viên chào đón tân đội viên trên sân trường',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/background.jpg',
    title: 'Tập thể đội tại sân trường',
    alt: 'Tập thể Đội Công tác Xã hội chụp ảnh tại sân trường',
    category: 'moments',
    wide: true,
  },
  {
    src: '/doicongtacxahoi/tn2.jpg',
    title: 'Viếng nghĩa trang liệt sĩ',
    alt: 'Các thành viên dâng hương tại Nghĩa trang liệt sĩ',
    category: 'volunteer',
  },
  {
    src: '/doicongtacxahoi/doitruong.jpg',
    title: 'Đội trưởng',
    alt: 'Chân dung Đội trưởng Đội Công tác Xã hội nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-chiatayk22.jpg',
    title: 'Chia tay K22',
    alt: 'Các thành viên chụp ảnh lưu niệm trong buổi chia tay K22',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/background2.jpg',
    title: 'Đêm tổng kết và tri ân',
    alt: 'Các thành viên chụp ảnh tập thể trong đêm tổng kết và tri ân tại hội trường',
    category: 'moments',
    wide: true,
  },
  {
    src: '/doicongtacxahoi/tn3.jpg',
    title: 'Hành hương về nguồn',
    alt: 'Các thành viên chụp ảnh lưu niệm trong chương trình Hành hương về nguồn 2026',
    category: 'volunteer',
  },
  {
    src: '/doicongtacxahoi/haucan.jpg',
    title: 'Trưởng ban Hậu cần',
    alt: 'Chân dung Trưởng ban Hậu cần nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-hotrohienmau.jpg',
    title: 'Hỗ trợ hiến máu',
    alt: 'Các thành viên hỗ trợ chương trình hiến máu tại nhà thi đấu',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/background3.jpg',
    title: 'Chào tân sinh viên',
    alt: 'Các thành viên chụp ảnh trong ngày hội chào tân sinh viên',
    category: 'moments',
    wide: true,
  },
  {
    src: '/doicongtacxahoi/tn4.jpg',
    title: 'Chuẩn bị khởi hành',
    alt: 'Các thành viên chụp ảnh tập thể trước biểu tượng Đại học Đà Nẵng về đêm',
    category: 'volunteer',
  },
  {
    src: '/doicongtacxahoi/kynghe.jpg',
    title: 'Đội phó Đối ngoại – Trưởng ban Kỹ nghệ',
    alt: 'Chân dung Đội phó Đối ngoại kiêm Trưởng ban Kỹ nghệ nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-hotronhaphoc.jpg',
    title: 'Hỗ trợ nhập học',
    alt: 'Các thành viên hỗ trợ tân sinh viên trong ngày nhập học',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/phongtrao.jpg',
    title: 'Trưởng ban Phong trào',
    alt: 'Chân dung Trưởng ban Phong trào nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/tn5.jpg',
    title: 'Quốc ca, tưởng nhớ',
    alt: 'Các thành viên xếp hàng sinh hoạt tập thể giữa núi rừng Sơn Hà',
    category: 'volunteer',
  },
  {
    src: '/doicongtacxahoi/sukien.jpg',
    title: 'Đội phó Đối nội – Trưởng ban Sự kiện',
    alt: 'Chân dung Đội phó Đối nội kiêm Trưởng ban Sự kiện nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-sinhhoatdoi.jpg',
    title: 'Sinh hoạt đội',
    alt: 'Các thành viên chụp ảnh tập thể trong buổi sinh hoạt đội',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/tinhnguyen.jpg',
    title: 'Trưởng ban Tình nguyện',
    alt: 'Chân dung Trưởng ban Tình nguyện nhiệm kỳ 2026-2027',
    category: 'board',
  },
  {
    src: '/doicongtacxahoi/hdk-trungthuchoem.jpg',
    title: 'Trung thu cho em',
    alt: 'Các thành viên chuẩn bị quà Trung thu cho các em nhỏ',
    category: 'other',
  },
  {
    src: '/doicongtacxahoi/truyenthong.jpg',
    title: 'Trưởng ban Truyền thông',
    alt: 'Chân dung Trưởng ban Truyền thông nhiệm kỳ 2026-2027',
    category: 'board',
  },
];

export const galleryFilters: { key: 'all' | GalleryCategory; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'volunteer', label: galleryCategoryLabels.volunteer },
  { key: 'other', label: galleryCategoryLabels.other },
  { key: 'board', label: galleryCategoryLabels.board },
  { key: 'moments', label: galleryCategoryLabels.moments },
];
