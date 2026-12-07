import { cohorts, groupInfo } from './groupData';

export interface TimelineMilestone {
  id: string;
  /** Nhãn hiển thị trên trục thời gian: năm thành lập / kỷ niệm / tên khóa */
  label: string;
  title: string;
  description: string;
}

/**
 * Các mốc của dòng thời gian 25 năm.
 *
 * Dữ liệu lấy từ những gì đã có thật trên site: ngày thành lập (22-02-2002),
 * tên + mô tả 5 khóa trong `groupData.ts`, và mốc kỷ niệm 25 năm.
 * Khi có thêm mốc lịch sử thật (các chương trình lớn, ngày kỷ niệm chính thức),
 * chỉ cần thêm phần tử vào mảng này.
 */
export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'thanh-lap',
    label: String(groupInfo.foundedYear),
    title: 'Ngày thành lập Đội',
    description:
      'Ngày 22-02-2002, Đội Công tác Xã hội chính thức ra đời với những thành viên đầu tiên và tinh thần tình nguyện vì cộng đồng.',
  },
  ...cohorts.map((cohort, index) => ({
    id: cohort.id,
    label: `Khóa ${index + 1}`,
    title: cohort.name.split(' - ').slice(1).join(' - ') || cohort.name,
    description: cohort.description,
  })),
  {
    id: 'ky-niem-25-nam',
    label: String(groupInfo.foundedYear + groupInfo.anniversaryYear),
    title: `${groupInfo.anniversaryYear} năm kết nối`,
    description:
      'Hai mươi lăm năm nhìn lại một chặng đường đã qua — và cùng nhau viết tiếp những chặng đường mới.',
  },
];
