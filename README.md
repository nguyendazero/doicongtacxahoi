# Đội Công tác Xã hội — Kỷ niệm 25 năm

Website kỷ niệm 25 năm thành lập Đội Công tác Xã hội (Trường Đại học Sư phạm – Đại học Đà Nẵng).
Nội dung được khai báo trong source, build tĩnh và deploy lên GitHub Pages.

## URL

```
https://nguyendazero.github.io/doicongtacxahoi/
```

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (dark mode theo class `.dark`, có nút bật/tắt và nhớ lựa chọn)
- **react-router-dom 7** — `basename: /doicongtacxahoi`
- **GitHub Pages** + GitHub Actions (push `main` là deploy)

## Chạy local

```bash
npm install
npm run dev      # dev server
npm run build    # build production (tsc + vite)
npm run preview  # xem bản build
npm run lint     # oxlint
npm run images   # tạo lại biến thể WebP cho ảnh trong public/
```

## Cấu trúc

```
src/
  App.tsx                       # Router: / , /ban-chu-nhiem , /thu-vien-anh , catch-all → /
  components/
    NavBar.tsx                  # Nav cố định, dropdown (bàn phím), nút sáng/tối
    Header.tsx                  # Hero + đếm ngược tới ngày kỷ niệm
    GroupIntroduction.tsx       # #gioi-thieu (carousel + số liệu)
    VolunteerSection.tsx        # #hoat-dong-tinh-nguyen
    OtherActivitiesSection.tsx  # #hoat-dong-khac
    TimelineSection.tsx         # #dong-thoi-gian
    CohortSection.tsx           # #khoa-1 … #khoa-5 (mỗi khóa 4 thành viên tiêu biểu)
    MemberCard.tsx
    ImageCarousel.tsx
    ImageLightbox.tsx           # xem ảnh lớn + tải ảnh gốc + chia sẻ
    Footer.tsx                  # thông tin sinh hoạt, bản đồ, liên kết
  data/
    groupData.ts                # groupInfo, cohorts (mock), executiveBoard (thật)
    galleryData.ts              # 22 ảnh thư viện + nhóm lọc
    timelineData.ts             # các mốc dòng thời gian
    imageVariants.ts            # TỰ SINH bởi `npm run images` — đừng sửa tay
  pages/
    ExecutiveBoardPage.tsx      # /ban-chu-nhiem
    GalleryPage.tsx             # /thu-vien-anh
  utils/image.ts                # responsiveImage(): src + srcSet + sizes
scripts/optimize-images.mjs     # sinh WebP 480/960/1600w + manifest
public/                         # ảnh gốc (jpg), 404.html, favicon
```

## Ảnh

- Ảnh gốc (JPG) vẫn nằm ở `public/`; biến thể WebP nằm ở `public/images/opt/`.
- Thêm/đổi ảnh xong thì chạy `npm run images` để sinh lại `src/data/imageVariants.ts`, rồi commit cả hai.
- Component dùng `responsiveImage('/doicongtacxahoi/anh.jpg', sizes)`, truyền `sizes` theo bố cục thật của ảnh.

## Nội dung

- `groupData.ts`: thông tin đội, 5 khóa (hiện là **mock**, cần thay bằng dữ liệu thật),
  Ban Chủ Nhiệm (số liệu thật), ngày kỷ niệm dùng cho đếm ngược (`anniversaryDate`).
- `galleryData.ts`: ảnh thư viện theo nhóm `volunteer | other | board | moments`.
- `timelineData.ts`: các mốc 25 năm — hiện gồm ngày thành lập, 5 khóa và mốc kỷ niệm;
  thêm mốc lịch sử thật khi có.

## Deploy

```bash
npm run build
git add -A
git commit -m "[FEAT]: Mo ta ngan gon"
git push origin HEAD:main
```

GitHub Actions build và publish; khoảng 1 phút sau là live.

## Ghi chú kỹ thuật

- GitHub Pages không hỗ trợ SPA: `public/404.html` lưu path vào `sessionStorage`, `index.html`
  khôi phục URL trước khi React Router chạy. Route `*` đưa path lạ về trang chủ.
- Mọi đường dẫn ảnh phải có tiền tố `/doicongtacxahoi/`.
- Dark mode: `@custom-variant dark` + class `.dark` trên `<html>`; `index.html` đặt class theo
  `localStorage.theme` hoặc cài đặt hệ điều hành trước khi trang hiển thị (tránh nháy).
