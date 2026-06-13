# Lịch Sử Cập Nhật (Changelog) - Furnilog

Tất cả các thay đổi đáng chú ý đối với dự án này sẽ được ghi lại trong file này.

## [Phase 1: Foundation & UI Prototype] - Trong quá trình thực hiện

### Thêm Mới (Added)
- **Tài liệu Dự Án**: Khởi tạo cấu trúc `docs/` bao gồm `design.md`, `features.md`, và `changelog.md`.
- Kế hoạch sử dụng **Next-Auth** ngay từ đầu để bảo vệ hệ thống.
- Định hình kiến trúc theo **Next.js App Router**, **Tailwind CSS**, **Shadcn UI**, **Framer Motion**.
- Chuẩn bị API In-memory cho `/api/products` và `/api/categories`.

### Thay Đổi (Changed)
- (Sẽ cập nhật khi có thay đổi)

### Sửa Lỗi (Fixed)
- (Sẽ cập nhật khi có bug được sửa)

---

## Các Giai Đoạn Dự Kiến Trong Tương Lai

### Phase 2: Core Development
- Tích hợp thực tế các Component UI (Shadcn + Framer Motion).
- Hoàn thiện Bento Grid Dashboard.
- Xây dựng hệ thống Routing và các trang (Pages).
- Hoàn thiện chức năng CRUD cho Sản phẩm nội thất (In-memory).

### Phase 3: Database & Production Ready
- Chuyển đổi dữ liệu từ In-memory sang **MongoDB** (sử dụng Mongoose).
- Viết các Unit/Integration Tests.
- Tối ưu hóa hiệu suất ứng dụng (Performance, Image Optimization).
