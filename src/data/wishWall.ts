/**
 * Cấu hình "Tường lời chúc" — KHÔNG cần backend.
 *
 * Cách hoạt động:
 * 1. Tạo Google Form (Họ và tên / Khóa / Lời chúc / Đã duyệt) — câu trả lời đổ vào Google Sheet.
 * 2. Chia sẻ Sheet ở dạng "Bất kỳ ai có liên kết – Người xem".
 * 3. Dán link CSV vào `csvUrl`:
 *    https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/gviz/tq?tqx=out:csv&sheet=<TÊN_TAB>
 *    (endpoint gviz trả về CORS cho trang khác; link "xuất bản lên web" dạng /pub?output=csv thì không)
 * 4. Dán link form vào `formUrl` để hiện nút "Gửi lời chúc".
 *
 * Chỉ những dòng có cột "Đã duyệt" được đánh dấu (x / có / yes / 1) mới hiển thị.
 * Nếu Sheet chưa có cột "Đã duyệt" thì mọi dòng đều hiển thị.
 */

export interface Wish {
  id: string;
  name: string;
  /** Khóa 1–5, null nếu không xác định */
  cohort: number | null;
  message: string;
  /** dd/mm/yyyy, rỗng nếu không đọc được */
  date: string;
  /** Chữ cái đầu để làm avatar khi không có ảnh */
  initial: string;
}

export const wishWallConfig = {
  /** Link Google Form gửi lời chúc. Để trống thì ẩn nút gửi. */
  formUrl: 'https://forms.gle/ekfNxCPM2nAN9eoa9',
  /**
   * Link CSV của Sheet (xem hướng dẫn ở đầu file).
   * Dùng `gid` (id của tab) thay vì tên tab để đổi tên tab không làm hỏng link.
   */
  csvUrl:
    'https://docs.google.com/spreadsheets/d/18VdVgkT18Z0kRgRNrkoBG2Mho9Iao8_QdQloefVATxU/gviz/tq?tqx=out:csv&gid=817882143',
  /** Tên cột trong Sheet (không phân biệt hoa/thường, khớp chính xác sau khi trim) */
  columns: {
    time: ['dấu thời gian', 'thời gian', 'timestamp'],
    name: ['họ và tên', 'họ tên', 'tên', 'họ tên của bạn'],
    cohort: ['khóa', 'khoá', 'bạn thuộc khóa', 'bạn thuộc khoá'],
    message: ['lời chúc', 'lời nhắn', 'cảm nhận', 'lời chúc gửi đội'],
    approved: ['đã duyệt', 'duyệt', 'hiển thị'],
  },
  /** Giá trị được coi là "đã duyệt" */
  approvedValues: ['x', 'có', 'yes', 'true', '1', 'đã duyệt', 'duyệt', '✓'],
  /** Số lời chúc hiển thị lúc đầu và mỗi lần bấm "Xem thêm" */
  initialCount: 9,
  pageSize: 9,
} as const;

/**
 * Dữ liệu mẫu — CHỈ dùng khi chạy `npm run dev` và `csvUrl` còn trống,
 * để xem trước bố cục. Bản production luôn đọc dữ liệu thật từ Sheet.
 */
export const sampleWishes: Wish[] = [
  {
    id: 'sample-1',
    name: 'Nguyễn Thị Hồng',
    cohort: 1,
    message:
      'Ngày đầu tiên bước vào Đội, mình chỉ là cô sinh viên năm nhất rụt rè. 25 năm nhìn lại, những chuyến đi mùa hè xanh vẫn là ký ức trong trẻo nhất. Chúc Đội luôn giữ được ngọn lửa này.',
    date: '22/02/2026',
    initial: 'NH',
  },
  {
    id: 'sample-2',
    name: 'Trần Quốc Bảo',
    cohort: 2,
    message: 'Cảm ơn Đội đã dạy mình rằng cho đi không cần đền đáp. Chúc mừng 25 năm!',
    date: '21/02/2026',
    initial: 'TB',
  },
  {
    id: 'sample-3',
    name: 'Lê Minh Anh',
    cohort: 3,
    message:
      'Nhớ mãi đêm sinh hoạt đội ở sân C3, nhớ cả những lần cả đội thức trắng chuẩn bị chương trình. Mong các em khóa sau tiếp tục viết tiếp trang đẹp của Đội.',
    date: '20/02/2026',
    initial: 'LA',
  },
  {
    id: 'sample-4',
    name: 'Phạm Thu Trang',
    cohort: 4,
    message: '25 năm — một chặng đường dài, nhưng trái tim thì vẫn trẻ như ngày nào. Hẹn gặp cả nhà ở lễ kỷ niệm!',
    date: '19/02/2026',
    initial: 'PT',
  },
  {
    id: 'sample-5',
    name: 'Võ Nhật Nam',
    cohort: 5,
    message: 'Thế hệ chúng em may mắn được thừa hưởng những gì các anh chị đã gây dựng. Xin hứa sẽ giữ Đội luôn ấm áp.',
    date: '18/02/2026',
    initial: 'VN',
  },
  {
    id: 'sample-6',
    name: 'Đặng Kim Chi',
    cohort: null,
    message: 'Một người bạn của Đội, đã nhiều lần được Đội giúp đỡ. Chúc Đội thật nhiều sức khỏe và luôn được yêu thương.',
    date: '17/02/2026',
    initial: 'ĐC',
  },
];
