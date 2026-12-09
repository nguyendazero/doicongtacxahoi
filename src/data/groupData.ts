/**
 * Dữ liệu nhóm Đội Công tác Xã hội - Sinh nhật 25 năm
 * THAY THẾ BẰNG NỘI DUNG THỰC KHI CÓ
 */

export interface Member {
  id: string;
  name: string;
  role?: string;           // Chức vụ / vai trò trong khóa
  bio?: string;            // Ghi chú ngắn / câu slogan
  avatar: string;          // Đường dẫn ảnh (placeholder hoặc thực)
  avatarFallback?: string; // Placeholder text nếu ảnh lỗi
}

export interface ExecutiveMember {
  id: string;
  name: string;
  position: string;        // Vị trí trong Ban Chủ Nhiệm (VD: "Chủ nhiệm", "Phó chủ nhiệm")
  cohort: string;          // Lớp / Khóa (VD: "Khóa 1", "Khóa 3")
  avatar: string;          // Đường dẫn ảnh
  avatarFallback?: string; // Placeholder text nếu ảnh lỗi
}

export interface Cohort {
  id: string;
  name: string;            // Tên giai đoạn (VD: "Giai đoạn 2002 - 2007")
  period: string;          // Khoảng năm (VD: "2002 - 2007")
  theme: string;           // Tên ngắn của giai đoạn (VD: "Khởi đầu")
  description: string;     // Mô tả ngắn về giai đoạn
  color: string;           // Màu theme cho giai đoạn (Tailwind color class)
  members: Member[];
}

export interface GroupInfo {
  name: string;
  tagline: string;
  description: string;
  foundedYear: number;
  anniversaryYear: number;
  /** Ngày diễn ra lễ kỷ niệm (ISO 8601), dùng cho đếm ngược */
  anniversaryDate: string;
  /** Nhãn hiển thị của ngày kỷ niệm */
  anniversaryDateLabel: string;
  mainImage: string;
  mainImageAlt: string;
}

/** Thông tin chung nhóm */
export const groupInfo: GroupInfo = {
  name: 'Đội Công tác Xã hội',
  tagline: '25 năm Hành trình Yêu thương - Chia sẻ - Kết nối',
  description: `Hai mươi lăm năm qua, Đội Công tác Xã hội đã không ngừng nỗ lực, cống hiến vì cộng đồng.
  Từ những bước chân đầu tiên đến hôm nay, mỗi thành viên đều là một mảnh ghép quý giá, cùng xây dựng nên một tập thể đoàn kết, nhân ái, trách nhiệm.

  Trang web này là lời tri ân, ghi nhớ những khoảnh khắc đẹp, những người bạn đồng hành
  qua 25 khóa đã và đang gắn bó với đội. Mời bạn cùng duyệt qua hành trình 25 năm đầy cảm xúc!`,
  foundedYear: 2002,
  anniversaryYear: 25,
  anniversaryDate: '2027-02-22T08:00:00+07:00',
  anniversaryDateLabel: '22-02-2027',
  mainImage: '/doicongtacxahoi/background.jpg',
  mainImageAlt: 'Đội Công tác Xã hội - 25 năm tuổi',
};

/** Dữ liệu 5 giai đoạn (MOCK DATA - THAY THẾ KHI CÓ DỮ LIỆU THỰC) */
export const cohorts: Cohort[] = [
  {
    id: 'giai-doan-1',
    name: 'Giai đoạn 2002 - 2007',
    period: '2002 - 2007',
    theme: 'Khởi đầu',
    description: 'Những người đặt nền móng, bắt đầu hành trình với lòng nhiệt huyết và ý chí sắt.',
    color: 'amber',
    members: [
      { id: 'k1-m1', name: 'Nguyễn Văn An', role: 'Đội trưởng giai đoạn 1', bio: 'Người gieo mầm yêu thương đầu tiên', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'NVA' },
      { id: 'k1-m2', name: 'Trần Thị Bình', role: 'Phó đội trưởng', bio: 'Luôn đi đầu trong mọi công tác', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TTB' },
      { id: 'k1-m3', name: 'Lê Văn Cường', role: 'Bí thư chi đoàn', bio: 'Cầu nối giữa các thế hệ', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'LVC' },
      { id: 'k1-m4', name: 'Phạm Thị Dung', role: 'Tổ trưởng tổ truyền thông', bio: 'Kể câu chuyện đội qua hình ảnh', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'PTD' },
      { id: 'k1-m5', name: 'Hoàng Văn Em', role: 'Thành viên tích cực', bio: 'Sẵn sàng hỗ trợ mọi lúc mọi nơi', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'HVE' },
      { id: 'k1-m6', name: 'Vũ Thị Phượng', role: 'Thành viên', bio: 'Nụ cười iluminates mọi hoạt động', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'VTP' },
    ],
  },
  {
    id: 'giai-doan-2',
    name: 'Giai đoạn 2007 - 2012',
    period: '2007 - 2012',
    theme: 'Vươn xa',
    description: 'Kế thừa và phát triển, mở rộng phạm vi hoạt động đến nhiều nơi hơn.',
    color: 'emerald',
    members: [
      { id: 'k2-m1', name: 'Đặng Văn Giang', role: 'Đội trưởng giai đoạn 2', bio: 'Dẫn dắt đội vươn tới tầm nhìn mới', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'DVG' },
      { id: 'k2-m2', name: 'Bùi Thị Hạnh', role: 'Phó đội trưởng', bio: 'Tâm huyết với công tác xã hội', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'BTH' },
      { id: 'k2-m3', name: 'Ngô Văn Khánh', role: 'Tổ trưởng tổ đối ngoại', bio: 'Xây dựng cầu nối hợp tác', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'NVK' },
      { id: 'k2-m4', name: 'Dương Thị Lan', role: 'Tổ trưởng tổ chương trình', bio: 'Sáng tạo những chương trình ý nghĩa', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'DTL' },
      { id: 'k2-m5', name: 'Phan Văn Minh', role: 'Thành viên', bio: 'Thầm lặng cống hiến', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'PVM' },
      { id: 'k2-m6', name: 'Lý Thị Nga', role: 'Thành viên', bio: 'Năng lượng tích cực lan tỏa', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'LTN' },
      { id: 'k2-m7', name: 'Trịnh Văn Quý', role: 'Thành viên', bio: 'Luôn sẵn sàng cho nhiệm vụ khó', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TVQ' },
    ],
  },
  {
    id: 'giai-doan-3',
    name: 'Giai đoạn 2012 - 2017',
    period: '2012 - 2017',
    theme: 'Đổi mới',
    description: 'Đổi mới tư duy, áp dụng công nghệ, lan tỏa giá trị nhân văn rộng hơn.',
    color: 'blue',
    members: [
      { id: 'k3-m1', name: 'Võ Văn Sang', role: 'Đội trưởng giai đoạn 3', bio: 'Đổi mới để phát triển bền vững', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'VVS' },
      { id: 'k3-m2', name: 'Đinh Thị Thu', role: 'Phó đội trưởng', bio: 'Cảm hứng cho thế hệ trẻ', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'DTT' },
      { id: 'k3-m3', name: 'Huỳnh Văn Út', role: 'Tổ trưởng tổ kỹ thuật', bio: 'Công nghệ phục vụ nhân văn', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'HVU' },
      { id: 'k3-m4', name: 'Trần Thị Vinh', role: 'Tổ trưởng tổ tài chính', bio: 'Minh bạch, hiệu quả từng đồng', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TTV' },
      { id: 'k3-m5', name: 'Ngô Văn Xuyên', role: 'Thành viên', bio: 'Hành trình bắt đầu từ bước nhỏ', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'NVX' },
      { id: 'k3-m6', name: 'Lê Thị Yến', role: 'Thành viên', bio: 'Yêu thương không có giới hạn', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'LTY' },
    ],
  },
  {
    id: 'giai-doan-4',
    name: 'Giai đoạn 2017 - 2022',
    period: '2017 - 2022',
    theme: 'Mở rộng',
    description: 'Mở rộng mạng lưới, kết nối nhiều cộng đồng, lan tỏa thiện nguyện xa hơn.',
    color: 'violet',
    members: [
      { id: 'k4-m1', name: 'Phạm Văn Anh', role: 'Đội trưởng giai đoạn 4', bio: 'Kết nối - Lan tỏa - Bền vững', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'PVA' },
      { id: 'k4-m2', name: 'Trương Thị Bình', role: 'Phó đội trưởng', bio: 'Mỗi hành động là một mầm mống', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TTB' },
      { id: 'k4-m3', name: 'Đỗ Văn Cường', role: 'Tổ trưởng tổ truyền thông', bio: 'Truyền cảm hứng qua mọi kênh', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'DVC' },
      { id: 'k4-m4', name: 'Vũ Thị Dung', role: 'Tổ trưởng tổ hoạt động', bio: 'Tổ chức sự kiện đậm chất nhân văn', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'VTD' },
      { id: 'k4-m5', name: 'Hoàng Văn Giang', role: 'Thành viên', bio: 'Đồng hành cùng cộng đồng', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'HVG' },
      { id: 'k4-m6', name: 'Ngô Thị Hương', role: 'Thành viên', bio: 'Tấm lòng lớn trong người nhỏ', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'NTH' },
      { id: 'k4-m7', name: 'Lý Văn Khang', role: 'Thành viên', bio: 'Kiên trì với niềm tin', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'LVK' },
      { id: 'k4-m8', name: 'Trần Thị Linh', role: 'Thành viên', bio: 'Lan tỏa niềm vui', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TTL' },
    ],
  },
  {
    id: 'giai-doan-5',
    name: 'Giai đoạn 2022 - 2027',
    period: '2022 - 2027',
    theme: 'Thương nối',
    description: 'Thế hệ trẻ tiếp nối, mang hơi thở mới, công nghệ mới, trái tim vẫn nóng như ngày nào.',
    color: 'rose',
    members: [
      { id: 'k5-m1', name: 'Nguyễn Văn Minh', role: 'Đội trưởng giai đoạn 5', bio: 'Tiếp nối ngọn lửa truyền thống', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'NVM' },
      { id: 'k5-m2', name: 'Trần Thị Nga', role: 'Phó đội trưởng', bio: 'Sáng tạo - Kết nối - Chia sẻ', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'TTN' },
      { id: 'k5-m3', name: 'Lê Văn Oanh', role: 'Tổ trưởng tổ đối ngoại', bio: 'Mở rộng vòng tay yêu thương', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'LVO' },
      { id: 'k5-m4', name: 'Phạm Thị Quỳnh', role: 'Tổ trưởng tổ chương trình', bio: 'Chương trình chạm đến trái tim', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'PTQ' },
      { id: 'k5-m5', name: 'Vũ Văn Sơn', role: 'Thành viên', bio: 'Thanh niên sẵn sàng cống hiến', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'VVS' },
      { id: 'k5-m6', name: 'Đặng Thị Thảo', role: 'Thành viên', bio: 'Nụ cười là liều thuốc tốt nhất', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'DTT' },
      { id: 'k5-m7', name: 'Bùi Văn Út', role: 'Thành viên', bio: 'Hành trình vẫn tiếp tục...', avatar: '/doicongtacxahoi/images/placeholder-avatar.svg', avatarFallback: 'BVU' },
    ],
  },
];

/** Màu Tailwind cho từng khóa (dùng cho UI accent) */
export const cohortColors: Record<string, { primary: string; light: string; dark: string }> = {
  amber: { primary: 'amber-600', light: 'amber-100', dark: 'amber-800' },
  emerald: { primary: 'emerald-600', light: 'emerald-100', dark: 'emerald-800' },
  blue: { primary: 'blue-600', light: 'blue-100', dark: 'blue-800' },
  violet: { primary: 'violet-600', light: 'violet-100', dark: 'violet-800' },
  rose: { primary: 'rose-600', light: 'rose-100', dark: 'rose-800' },
};

/** Dữ liệu Ban Chủ Nhiệm - Thực tế */
export const executiveBoard: ExecutiveMember[] = [
  // Hàng trên: 3 người (Đội trưởng giữa, 2 đội phó 2 bên)
  {
    id: 'ex-1',
    name: 'Hiên Dũng',
    position: 'Đội trưởng',
    cohort: 'Lớp 25SCD - Khoa Sử - Địa - Chính trị - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/doitruong.jpg',
    avatarFallback: 'HD'
  },
  {
    id: 'ex-2',
    name: 'Trần Nguyễn Thuý Ngân',
    position: 'Đội phó Đối Ngoại kiêm Trưởng ban Kỹ Nghệ',
    cohort: 'Lớp 25CBC2 - Khoa Ngữ văn - Truyền thông - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/kynghe.jpg',
    avatarFallback: 'TNTN'
  },
  {
    id: 'ex-3',
    name: 'Huỳnh Ngọc Hòa',
    position: 'Đội phó Đối Nội kiêm Trưởng ban Sự kiện',
    cohort: 'Lớp 25CVHH - Khoa Ngữ văn - Truyền thông - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/sukien.jpg',
    avatarFallback: 'HNH'
  },
  // Hàng dưới: 4 người (4 trưởng ban)
  {
    id: 'ex-4',
    name: 'Huỳnh Thị Kim Hằng',
    position: 'Trưởng ban Tình nguyện',
    cohort: 'Lớp 25CHD - Khoa Lý - Hóa - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/tinhnguyen.jpg',
    avatarFallback: 'HTKH'
  },
  {
    id: 'ex-5',
    name: 'Trần Việt Trinh',
    position: 'Trưởng ban Truyền Thông',
    cohort: 'Lớp 25SLS - Khoa Sử - Địa - Chính trị - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/truyenthong.jpg',
    avatarFallback: 'TVT'
  },
  {
    id: 'ex-6',
    name: 'Huỳnh Thị Thanh Trúc',
    position: 'Trưởng ban Hậu Cần',
    cohort: 'Lớp 25STH1 - Khoa Giáo dục Tiểu học - Mầm non - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/haucan.jpg',
    avatarFallback: 'HTTT'
  },
  {
    id: 'ex-7',
    name: 'Lê Đinh Tiên Hoàng',
    position: 'Trưởng ban Phong trào',
    cohort: 'Lớp 25SCD - Khoa Sử - Địa - Chính trị - ĐHSP - ĐHĐN',
    avatar: '/doicongtacxahoi/phongtrao.jpg',
    avatarFallback: 'LDTH'
  },
];