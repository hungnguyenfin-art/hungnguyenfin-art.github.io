# Website công khai Sổ Địa Bàn

Trang tĩnh cho ứng dụng iOS **Sổ Địa Bàn**: Giới thiệu, Chính sách quyền riêng tư, Hỗ trợ & câu hỏi thường gặp, Điều khoản sử dụng, Xoá tài khoản.
App Store yêu cầu link **Privacy Policy** và **Support URL** công khai, nên các trang này phải luôn mở được.

Mã nguồn ứng dụng nằm ở repo riêng tư `hungnguyenfin-art/sodiaban`; repo này **chỉ chứa website**, không có khoá, mật khẩu hay dữ liệu khách hàng.

## Địa chỉ

| Trang | Link |
|---|---|
| Trang chủ | https://hungnguyenfin-art.github.io/sodiaban/ |
| Chính sách quyền riêng tư (Privacy Policy URL) | https://hungnguyenfin-art.github.io/sodiaban/chinh-sach-rieng-tu.html |
| Hỗ trợ (Support URL) | https://hungnguyenfin-art.github.io/sodiaban/ho-tro.html |
| Điều khoản sử dụng | https://hungnguyenfin-art.github.io/sodiaban/dieu-khoan.html |
| Xoá tài khoản | https://hungnguyenfin-art.github.io/sodiaban/xoa-tai-khoan.html |

Các link trên đã được ghi sẵn trong app (`AppConfig.swift`) và bản web (`www/config.js`), nên **không được đổi tên thư mục `sodiaban/` hay tên file**.

## Cấu trúc

```
index.html        chuyển hướng sang sodiaban/
.nojekyll         GitHub Pages phục vụ nguyên file, không qua Jekyll
sodiaban/         toàn bộ website
  index.html, chinh-sach-rieng-tu.html, ho-tro.html, dieu-khoan.html, xoa-tai-khoan.html
  style.css, site.js
```

## Đăng lên GitHub Pages
Repo tên `hungnguyenfin-art.github.io` là *trang người dùng* của GitHub:
1. Repo để **Public**.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, Branch: `main`, thư mục `/ (root)` → Save.
3. Mỗi lần push lên `main`, GitHub tự đăng lại sau 1–2 phút.

## Sửa nội dung
- Email hỗ trợ: sửa `SUPPORT_EMAIL` trong `sodiaban/site.js` **và** các link `mailto:` trong các file `.html` (email được ghi thẳng vào HTML để vẫn hiện khi trình duyệt tắt JavaScript). Đổi email thì cũng đổi ở app (`AppConfig.swift`, `www/config.js` trong repo ứng dụng).
- Khi sửa Chính sách hoặc Điều khoản: cập nhật dòng “Cập nhật lần cuối” ở đầu trang và báo nhóm app đổi `termsVersion`.

> Nội dung pháp lý là bản dự thảo – cần pháp chế ngân hàng rà soát trước khi dùng dữ liệu khách hàng thật.
