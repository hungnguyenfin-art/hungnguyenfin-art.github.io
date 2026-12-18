# Poker for Vietnamese – Web

Web app học poker giải đấu (MTT) theo tư duy **GTO** bằng tiếng Việt: giáo trình Range Matrix (Beginner / Intermediate), Range Trainer, Range Quiz, Daily Challenge, công cụ pot odds / equity / EV, lịch giải & nhà vô địch các CLB poker Hà Nội, Thư viện sách.

Trang chạy app: **https://hungnguyenfin-art.github.io/poker/**

Toàn bộ app là **một file HTML chạy độc lập** (HTML + CSS + JavaScript thuần, không framework, không cần cài đặt), được ghép từ các file trong `src/`.

## Chạy thử
```bash
./build.sh            # tạo lại poker/index.html
open index.html
```

## Cấu trúc
| Đường dẫn | Nội dung |
|---|---|
| `src/head.html`, `src/body.html` | Khung trang, CSS (giao diện sáng/tối) |
| `src/engine.js`, `src/eqtable.js` | Engine poker: đánh giá bài, equity, bảng equity preflop |
| `src/data.js` | Range preflop 9-max / 8-max, stack 40 · 30 · 25 · 20 · 12bb |
| `src/lessons.js`, `src/quiz.js` | Giáo trình Range Matrix, câu hỏi Range Quiz |
| `src/app1.js` … `src/app4.js`, `src/app10.js` | Điều hướng, dashboard, GTO Academy, Range Matrix & phân tích, Trainer, Quiz, Daily, công cụ |
| `src/app15.js`, `src/app17.js` | Giải đấu Hà Nội (Grand Loyal, Quads, Center Poker, Grand Poker, Arena, Royal Poker) |
| `src/app16.js` | News – Nhà vô địch |
| `src/app18.js` | Thư viện sách (đọc theo chương, .docx / .epub / .txt / .md / .pdf) |
| `src/i18n.js`, `src/i18n_data.js` | Đa ngôn ngữ (vi, en, zh, ko, ru) |
| `build.sh` | Ghép `src/` thành `index.html` |

## Tính năng cần môi trường Claude
App được thiết kế để chạy như một artifact trên Claude. Khi mở trên GitHub Pages hoặc nơi khác, các phần sau tự chuyển sang chế độ ngoại tuyến:
- **Lịch giải tự cập nhật** → dùng lịch có sẵn trong mã nguồn.
- **Thư viện sách** (lưu sách trên database của artifact) → không tải được sách.
- **AI Coach** và **dịch tự động** sang ngôn ngữ khác ngoài tiếng Việt → không hoạt động.

Phần học, luyện tập, range, công cụ tính toán và tiến độ (lưu trong trình duyệt) chạy đầy đủ.

## Dữ liệu
Lịch giải và danh sách nhà vô địch chỉ lấy từ website chính thức của từng CLB (grandloyal.vn, quadspoker.vn, centerpoker.vn, grandpokerhanoi.com, arenapoker.vn, royal-poker.com). Range là dữ liệu huấn luyện minh hoạ dựng theo nguyên lý chung, không phải kết quả solver.

## Dự án liên quan
- iOS: [hungnguyenfin-art/poker-for-vietnamese](https://github.com/hungnguyenfin-art/poker-for-vietnamese) – bản Capacitor và bản SwiftUI native.

## Trang cho App Store
- Hỗ trợ (Support URL): https://hungnguyenfin-art.github.io/poker/support.html
- Chính sách quyền riêng tư (Privacy Policy URL): https://hungnguyenfin-art.github.io/poker/privacy.html

Nhớ thay `EMAIL_CUA_BAN` trong 2 trang trên bằng email liên hệ thật trước khi nộp app.
