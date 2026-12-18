# Website công khai

Repo trang GitHub Pages của tài khoản, gồm 2 dự án:
- **Sổ Địa Bàn** – thư mục `sodiaban/` (mô tả bên dưới)
- **Poker for Vietnamese** – thư mục `poker/`: web app học poker GTO, chạy tại https://hungnguyenfin-art.github.io/poker/ – xem `poker/README.md`

## Sổ Địa Bàn

Trang tĩnh cho ứng dụng iOS **Sổ Địa Bàn**: Giới thiệu, Chính sách quyền riêng tư, Hỗ trợ & câu hỏi thường gặp, Điều khoản sử dụng, Xoá tài khoản.
App Store yêu cầu link **Privacy Policy** và **Support URL** công khai, nên các trang này phải luôn mở được.

Mã nguồn ứng dụng iOS nằm ở repo riêng tư `hungnguyenfin-art/sodiaban`; toàn bộ trang công khai và giao diện web đã chuyển sang repo này, không lưu khoá bí mật hay dữ liệu khách hàng (`app/config.js` chỉ chứa `anon` key công khai của Supabase, mọi bảng đều bảo vệ bằng RLS).

## Địa chỉ

| Trang | Link |
|---|---|
| Trang chủ | https://hungnguyenfin-art.github.io/sodiaban/ |
| Chính sách quyền riêng tư (Privacy Policy URL) | https://hungnguyenfin-art.github.io/sodiaban/chinh-sach-rieng-tu.html |
| Hỗ trợ (Support URL) | https://hungnguyenfin-art.github.io/sodiaban/ho-tro.html |
| Điều khoản sử dụng | https://hungnguyenfin-art.github.io/sodiaban/dieu-khoan.html |
| Xoá tài khoản | https://hungnguyenfin-art.github.io/sodiaban/xoa-tai-khoan.html |

Các link trên đã được ghi sẵn trong app (`AppConfig.swift` ở repo `sodiaban`) và bản web (`sodiaban/app/config.js`), nên **không được đổi tên thư mục `sodiaban/` hay tên các trang công khai**.

## Cấu trúc

```
index.html        chuyển hướng sang sodiaban/
.nojekyll         GitHub Pages phục vụ nguyên file, không qua Jekyll
poker/            web app Poker for Vietnamese (src/ + build.sh → index.html, privacy.html, support.html)
sodiaban/         website & ứng dụng web Sổ Địa Bàn
  index.html, chinh-sach-rieng-tu.html, ho-tro.html, dieu-khoan.html, xoa-tai-khoan.html
  style.css, site.js
  app/            bản web kết nối Supabase (chuyển từ www/ ở repo sodiaban)
    index.html, config.js, icon-180.png, icon-192.png, icon-512.png
  claude-artifact/
    index.html    bản chạy độc lập trên Claude
```

## Đăng lên GitHub Pages
Repo tên `hungnguyenfin-art.github.io` là *trang người dùng* của GitHub:
1. Repo để **Public**.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main`, thư mục `/ (root)` → Save.
3. Mỗi lần push lên `main`, GitHub tự đăng lại sau 1–2 phút.

## Sửa nội dung
- Email hỗ trợ: sửa `SUPPORT_EMAIL` trong `sodiaban/site.js` **và** các link `mailto:` trong các file `.html` (email được ghi thẳng vào HTML để vẫn hiện khi trình duyệt tắt JavaScript), kèm `sodiaban/app/config.js` và `AppConfig.swift` trong repo iOS.
- Khi sửa Chính sách hoặc Điều khoản: cập nhật dòng “Cập nhật lần cuối” ở đầu trang và báo nhóm app đổi `termsVersion`.

> Nội dung pháp lý là bản dự thảo – cần pháp chế ngân hàng rà soát trước khi dùng dữ liệu khách hàng thật.
