# Vật tư sầu riêng – PWA

## Cài lên iPhone
1. Đưa toàn bộ nội dung thư mục này lên dịch vụ hosting HTTPS như GitHub Pages hoặc Vercel.
2. Trên iPhone, mở đường dẫn bằng Safari.
3. Nhấn Chia sẻ → Thêm vào Màn hình chính → bật/mặc định mở dưới dạng ứng dụng → Thêm.
4. Mở app từ biểu tượng mới tạo. Sau lần tải dữ liệu đầu tiên, app có thể tra cứu offline.

## Đưa lên GitHub Pages
1. Đăng nhập GitHub, tạo repository mới (ví dụ `vat-tu-sau-rieng`).
2. Giải nén ZIP trên Windows.
3. Upload toàn bộ file/thư mục bên trong `VatTuSauRieng_PWA` vào repository (để `index.html` ở thư mục gốc).
4. Vào Settings → Pages → Deploy from a branch → chọn `main` và `/ (root)` → Save.
5. Chờ GitHub cấp URL HTTPS, mở URL đó bằng Safari trên iPhone.

## Nội dung
- 21 nhóm bảng, 249 dòng dữ liệu lấy từ tài liệu DOCX.
- Tìm kiếm toàn văn, lọc danh mục, chi tiết từng dòng, yêu thích.
- Cache offline bằng service worker.
