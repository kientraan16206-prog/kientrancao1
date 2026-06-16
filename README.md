# Portfolio – Nguyễn Hoàng Kiên

Website cá nhân dạng static, không cần backend, dễ deploy và bảo trì lâu dài.

## Cấu trúc file

```
portfolio/
├── index.html        # Trang chính
├── data.json         # ⭐ DỮ LIỆU TRUNG TÂM – chỉnh sửa file này để cập nhật nội dung
├── css/
│   └── style.css     # Toàn bộ style
├── js/
│   └── main.js       # Logic render từ data.json
├── assets/
│   └── images/
│       └── avatar.jpg  # Ảnh đại diện (thêm vào đây)
└── README.md
```

## Cách cập nhật nội dung

Mọi thay đổi nội dung đều thực hiện trong **`data.json`**:

- **Thêm thành tích mới** → thêm object vào mảng `achievements`
- **Thêm dự án** → thêm object vào mảng `projects`
- **Đổi thông tin liên hệ** → chỉnh `profile.social_links` hoặc `contact`
- **Thêm kỹ năng** → thêm vào `skills.technical` hoặc `skills.finance`

## Deploy

### Phương án 1 – GitHub Pages (Miễn phí, khuyến nghị)

1. Tạo repository trên GitHub (đặt tên `username.github.io`)
2. Upload toàn bộ thư mục lên repo
3. Vào `Settings → Pages → Branch: main / root`
4. Website sẽ live tại `https://username.github.io`

### Phương án 2 – Netlify (Miễn phí, có custom domain)

1. Đăng ký tại [netlify.com](https://netlify.com)
2. Kéo thả thư mục `portfolio/` vào Netlify Drop
3. Nhận link ngay lập tức, có thể kết nối domain riêng

### Phương án 3 – Vercel

```bash
npm install -g vercel
cd portfolio/
vercel --prod
```

### Phương án 4 – Hosting thủ công (FTP)

Upload toàn bộ file lên hosting, đảm bảo `index.html` ở thư mục gốc.

## Lưu ý khi deploy

- `data.json` phải nằm cùng cấp với `index.html`
- Nếu mở `index.html` trực tiếp từ máy tính (không qua server), trình duyệt sẽ chặn `fetch()` do CORS. Dùng VS Code Live Server hoặc `python -m http.server 8000` để test local.
- Ảnh đại diện: đặt tại `assets/images/avatar.jpg`, cập nhật `profile.avatar_url` trong `data.json`

## Cập nhật ticker tape (số liệu tài chính)

Ticker tape hiện dùng dữ liệu tĩnh minh họa trong `js/main.js` (hàm `initTicker`).
Để cập nhật số liệu, chỉnh mảng `items` trong hàm đó, hoặc sau này có thể tích hợp API tài chính.

## Tuỳ chỉnh nâng cao

| Mục tiêu | Chỉnh sửa |
|---|---|
| Đổi màu sắc | CSS variables trong `:root` của `style.css` |
| Đổi font chữ | `@import` Google Fonts + `--font-display/body` |
| Thêm section mới | Thêm HTML section + hàm render trong `main.js` + dữ liệu trong `data.json` |
| SEO | Cập nhật `<meta>` trong `<head>` của `index.html` |
