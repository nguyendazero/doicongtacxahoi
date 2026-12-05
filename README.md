# Đội Công tác Xã hội - Kỷ niệm 25 năm

Website tĩnh kỷ niệm 25 năm thành lập Đội Công tác Xã hội. Tất cả nội dung được hard-code trong source code, deploy lên GitHub Pages miễn phí.

## 🌐 URL Production

```
https://nguyendazero.github.io/doicongtacxahoi/sinhnhat25nam
```

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3
- **Deployment**: GitHub Pages + GitHub Actions
- **Routing**: Anchor links (single-page scroll)

## 📁 Cấu trúc dự án

```
src/
├── assets/
├── components/
│   ├── Header.tsx              # Hero section + navigation
│   ├── GroupIntroduction.tsx   # Giới thiệu chung + stats
│   ├── CohortSection.tsx       # Section cho từng khóa
│   ├── MemberCard.tsx          # Thẻ thành viên
│   └── Footer.tsx              # Chân trang
├── data/
│   └── groupData.ts            # Dữ liệu mock (5 khóa, ~40 thành viên)
├── App.tsx                     # Root component
├── main.tsx                    # Entry point
└── index.css                   # Tailwind directives

public/
├── images/
│   ├── placeholder-group.svg   # Placeholder ảnh nhóm
│   └── placeholder-avatar.svg  # Placeholder avatar
```

## 🚀 Khởi chạy local

```bash
# Cài đặt dependencies
npm install

# Chạy dev server
npm run dev

# Build production
npm run build

# Preview build
npm run preview
```

## 📝 Cập nhật nội dung thực

Khi có nội dung và ảnh thật, chỉ cần sửa file **`src/data/groupData.ts`**:

1. **Thông tin nhóm**: Cập nhật object `groupInfo`
2. **5 khóa**: Cập nhật mảng `cohorts` - mỗi khóa có:
   - `id`, `name`, `year`, `description`, `color`
   - `members[]`: `id`, `name`, `role`, `bio`, `avatar`, `avatarFallback`
3. **Ảnh**: Thay file trong `public/images/` hoặc cập nhật đường dẫn `avatar` trong data

### Màu khóa (color)
| Khóa | Color | Mô tả |
|------|-------|-------|
| 1 | `amber` | Khởi đầu - Vàng ấm |
| 2 | `emerald` | Vươn xa - Xanh lá |
| 3 | `blue` | Đổi mới - Xanh dương |
| 4 | `violet` | Mở rộng - Tím |
| 5 | `rose` | Thương nối - Hồng |

## 🔧 Deploy lên GitHub Pages

### 1. Tạo repository
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/nguyendazero/doicongtacxahoi.git
git push -u origin main
```

### 2. Enable GitHub Pages
1. Vào **Settings** > **Pages**
2. **Source**: Deploy from a branch
3. **Branch**: `gh-pages` (sẽ được tạo tự động bởi workflow)
4. **Folder**: `/ (root)`

### 3. Workflow tự động
File `.github/workflows/deploy.yml` sẽ:
- Trigger khi push vào `main`/`master`
- Build project với `base: '/doicongtacxahoi/'`
- Deploy lên `gh-pages` branch
- Cập nhật GitHub Pages tự động

### 4. Kiểm tra
Sau khi workflow chạy xong (~2-3 phút), truy cập:
```
https://nguyendazero.github.io/doicongtacxahoi/sinhnhat25nam
```

## 📱 Tạo QR Code

Sử dụng URL production trên để tạo QR code:
- https://www.qr-code-generator.com/
- https://qr.io/
- Hoặc bất kỳ công cụ QR miễn phí nào

## 🎨 Tùy chỉnh theme

File `tailwind.config.js` - extend theme colors nếu cần:
```js
theme: {
  extend: {
    colors: {
      brand: {
        primary: '#your-color',
      }
    }
  }
}
```

## 📋 Checklist trước khi deploy chính thức

- [ ] Cập nhật thông tin thật trong `src/data/groupData.ts`
- [ ] Thay ảnh placeholder bằng ảnh thật trong `public/images/`
- [ ] Kiểm tra tên, vai trò, bio của từng thành viên
- [ ] Xác nhận quyền sử dụng ảnh (có sự đồng ý của người trong ảnh)
- [ ] Test trên mobile (Chrome DevTools device toolbar)
- [ ] Test deep-link: truy cập trực tiếp `.../sinhnhat25nam#khoa-3`
- [ ] Chạy `npm run build` và `npm run preview` kiểm tra production build
- [ ] Push lên main, chờ workflow deploy xong
- [ ] Test URL production, quét QR code trên nhiều thiết bị

## 📄 License

Private project - Đội Công tác Xã hội