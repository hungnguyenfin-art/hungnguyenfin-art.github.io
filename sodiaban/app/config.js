// Điền thông tin project Supabase của bạn (Supabase → Project Settings → API)
// "anon public key" được phép để trong app: dữ liệu được bảo vệ bằng RLS trong schema.sql.
window.SDB_CONFIG = {
  supabaseUrl: 'https://efwdxzgzmwujocqebaap.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVmd2R4emd6bXd1am9jcWViYWFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0NzAyMjQsImV4cCI6MjExMzA0NjIyNH0._UKBdsWhOzdMZ6x6Kof3LRjDaP9KCdXFOxacFZio4-c',
  // Tên miền ghép vào "email nội bộ" khi đăng nhập bằng tên đăng nhập. Để trống = dùng tên miền
  // của project Supabase (đã có DNS). Chỉ đổi nếu bạn có tên miền riêng; app iOS phải đặt GIỐNG.
  loginEmailDomain: '',
  // Website công khai: trang chủ và các trang pháp lý nằm ở thư mục cha (../).
  // Phải GIỐNG AppConfig.swift (iOS).
  privacyUrl: 'https://hungnguyenfin-art.github.io/sodiaban/chinh-sach-rieng-tu.html',
  termsUrl: 'https://hungnguyenfin-art.github.io/sodiaban/dieu-khoan.html',
  supportUrl: 'https://hungnguyenfin-art.github.io/sodiaban/ho-tro.html',
  deleteAccountUrl: 'https://hungnguyenfin-art.github.io/sodiaban/xoa-tai-khoan.html',
  // Phiên bản Điều khoản đang áp dụng – lưu kèm khi người dùng tích đồng ý lúc đăng ký (giống AppConfig.termsVersion)
  termsVersion: '2026-12-15',
  // Email hỗ trợ chính thức (đồng bộ AppConfig.swift và ../site.js)
  supportEmail: 'Hungnguyen.fin@gmail.com'
};
