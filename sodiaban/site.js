// Email hỗ trợ đặt ở MỘT chỗ – đổi tại đây (và AppConfig.swift ở repo sodiaban, app/config.js) khi cần.
const SUPPORT_EMAIL = 'Hungnguyen.fin@gmail.com';
document.querySelectorAll('[data-mail]').forEach(a => {
  a.href = 'mailto:' + SUPPORT_EMAIL + '?subject=' + encodeURIComponent(a.dataset.mail || 'Hỗ trợ Sổ Địa Bàn');
  if (!a.textContent.trim()) a.textContent = SUPPORT_EMAIL;
});
