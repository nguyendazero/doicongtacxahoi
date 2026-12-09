/**
 * Danh sách 26 khóa của Đội Công tác Xã hội (MOCK DATA).
 *
 * Mỗi khóa có 4 thành viên mẫu để xem trước giao diện.
 * Thay bằng dữ liệu thật khi có danh sách chính thức.
 * Dữ liệu 5 giai đoạn của "Hành trình 25 năm" vẫn nằm trong `groupData.ts`.
 */
import type { Cohort, Member } from './groupData';

export const KHOA_COUNT = 26;

const surnames = [
  'Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Vũ', 'Đặng', 'Bùi',
  'Đỗ', 'Ngô', 'Dương', 'Lý', 'Trịnh', 'Phan', 'Huỳnh', 'Đinh',
  'Võ', 'Trương', 'Cao', 'Mai', 'Tạ', 'Lâm', 'Hồ', 'Tô',
];

const middles = [
  'Văn', 'Thị', 'Minh', 'Ngọc', 'Thanh', 'Quốc',
  'Gia', 'Hữu', 'Kim', 'Bảo', 'Xuân', 'Thu',
];

const givens = [
  'An', 'Bình', 'Cường', 'Dung', 'Em', 'Phượng', 'Giang', 'Hạnh',
  'Khánh', 'Lan', 'Minh', 'Nga', 'Quý', 'Sang', 'Thu', 'Út',
  'Vinh', 'Xuyên', 'Yến', 'Anh', 'Dũng', 'Hà', 'Hùng', 'Linh',
  'Mai', 'Nam', 'Oanh', 'Phúc', 'Quỳnh', 'Sơn', 'Thảo', 'Trang',
  'Tú', 'Vy', 'Hương', 'Khang', 'Thắng', 'Nhung', 'Tâm', 'Duyên',
];

const roles = [
  'Phó đội trưởng',
  'Bí thư chi đoàn',
  'Tổ trưởng Truyền thông',
  'Tổ trưởng Sự kiện',
  'Tổ trưởng Hậu cần',
  'Thành viên tích cực',
  'Thành viên',
];

const bios = [
  'Người giữ ngọn lửa tình nguyện',
  'Luôn có mặt khi cộng đồng cần',
  'Kết nối những trái tim đồng điệu',
  'Lặng lẽ làm điều tốt mỗi ngày',
  'Mang nụ cười đến mọi chuyến đi',
  'Truyền cảm hứng cho thế hệ sau',
  'Chắc chắn và trách nhiệm',
  'Sáng tạo trong từng hoạt động',
  'Đi nhiều, học nhiều, yêu nhiều',
  'Một mảnh ghép không thể thiếu',
];

const themes = [
  'Khởi đầu', 'Vươn xa', 'Đổi mới', 'Mở rộng',
  'Thương nối', 'Kết nối', 'Lan tỏa', 'Bứt phá',
];

const descriptions = [
  'Những bước chân đầu tiên trên hành trình yêu thương.',
  'Một thế hệ mới tiếp nối ngọn lửa tình nguyện.',
  'Học hỏi, trưởng thành và chia sẻ nhiều hơn.',
  'Mở rộng vòng tay đến những nơi còn khó khăn.',
  'Giữ truyền thống, thêm hơi thở mới.',
  'Kết nối các thế hệ trong một mái nhà chung.',
  'Lan tỏa tinh thần tình nguyện ra cộng đồng.',
  'Dám nghĩ, dám làm, dám cống hiến.',
];

const palette = ['amber', 'emerald', 'blue', 'violet', 'rose'];

/** Lấy 2 chữ cái đầu của họ và tên để làm avatar dự phòng. */
function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts[parts.length - 1]?.[0] ?? '';
  return `${first}${last}`.toUpperCase();
}

/** Số thành viên mẫu hiển thị cho mỗi khóa. */
export const MEMBERS_PER_KHOA = 4;

/** Tạo 4 thành viên mẫu cho một khóa. */
function makeMembers(khoa: number): Member[] {
  return Array.from({ length: MEMBERS_PER_KHOA }, (_, index) => {
    // Dùng chỉ số khác nhau cho từng phần để tên không trùng nhau trong một khóa.
    const seed = khoa * MEMBERS_PER_KHOA + index;
    const name = [
      surnames[(seed * 3) % surnames.length],
      middles[(seed * 5) % middles.length],
      givens[(seed * 7) % givens.length],
    ].join(' ');

    return {
      id: `k${khoa}-m${index + 1}`,
      name,
      role: index === 0 ? `Đội trưởng khóa ${khoa}` : roles[index - 1],
      bio: bios[(khoa + index) % bios.length],
      avatar: '/doicongtacxahoi/images/placeholder-avatar.svg',
      avatarFallback: initialsOf(name),
    };
  });
}

export const khoaList: Cohort[] = Array.from({ length: KHOA_COUNT }, (_, index) => {
  const khoa = index + 1;
  const startYear = 2000 + khoa;

  return {
    id: `khoa-${khoa}`,
    name: `Khóa ${khoa}`,
    // Năm đầu là năm nhập học, năm sau là năm tốt nghiệp (4 năm).
    period: `${startYear} - ${startYear + 4}`,
    theme: themes[index % themes.length],
    description: descriptions[index % descriptions.length],
    color: palette[index % palette.length],
    members: makeMembers(khoa),
  };
});
