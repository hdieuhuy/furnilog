# Design System: Furnilog (Interior Warehouse System)

## 1. Triết Lý Thiết Kế
Furnilog tập trung vào sự tinh tế, hiện đại và tính ứng dụng cao. Giao diện được thiết kế để mang lại cảm giác "Premium" (cao cấp) nhưng vẫn giữ được sự rõ ràng của một hệ thống quản lý kho phức tạp.

## 2. Bảng Màu (Color Palette - HSL)
Sử dụng hệ màu HSL để dễ dàng tạo ra các biến thể (shades/tints) và hỗ trợ Light/Dark mode mượt mà. Lấy cảm hứng từ vật liệu nội thất (Gỗ Sồi, Kim loại, Vải Linen).

### Light Mode
- **Background (Nền chính)**: `hsl(40, 20%, 97%)` - Trắng kem nhẹ (Linen)
- **Foreground (Chữ chính)**: `hsl(20, 10%, 15%)` - Xám đen ấm
- **Primary (Thương hiệu)**: `hsl(28, 53%, 36%)` - Gỗ Sồi (Oak/Deep Brown)
- **Primary Foreground**: `hsl(0, 0%, 100%)` - Trắng
- **Secondary (Phụ trợ)**: `hsl(30, 20%, 90%)` - Xám beige
- **Secondary Foreground**: `hsl(20, 10%, 15%)`
- **Accent (Điểm nhấn)**: `hsl(45, 80%, 50%)` - Vàng đồng (Brass)
- **Muted (Vô hiệu)**: `hsl(30, 10%, 85%)`
- **Border/Card**: `hsl(0, 0%, 100%)` / `hsl(30, 20%, 90%)`

### Dark Mode
- **Background**: `hsl(20, 10%, 8%)` - Đen nhám
- **Foreground**: `hsl(40, 20%, 90%)` - Trắng ngà
- **Primary**: `hsl(28, 53%, 45%)` - Gỗ Sồi sáng hơn
- **Primary Foreground**: `hsl(0, 0%, 100%)`
- **Secondary**: `hsl(20, 10%, 15%)`
- **Secondary Foreground**: `hsl(40, 20%, 90%)`
- **Accent**: `hsl(45, 80%, 60%)`
- **Muted**: `hsl(20, 10%, 20%)`
- **Border/Card**: `hsl(20, 10%, 12%)` / `hsl(20, 10%, 20%)`

## 3. Typography
- **Font Face**: `Inter` hoặc `Outfit` (ưu tiên Outfit cho tiêu đề để tạo cảm giác hiện đại, Inter cho văn bản để dễ đọc).
- **Heading**: Bold, Tracking tight (-0.02em).
- **Body**: Regular, Line-height relax (1.6).

## 4. Bento Grid Layout
Bento Grid chia nội dung thành các "khối" (blocks) có kích thước khác nhau trên một lưới (grid), tạo ra một Dashboard tổng quan đẹp mắt và gọn gàng.
- **Grid System**: 12 cột.
- **Gap (Khoảng cách)**: `1rem` (16px) hoặc `1.5rem` (24px) giữa các card.
- **Border Radius (Góc bo)**: Sử dụng góc bo lớn để tạo sự mềm mại `rounded-2xl` (16px) hoặc `rounded-3xl` (24px) cho các thẻ chính.

## 5. Micro-Animations & Interactions (Framer Motion)
Hiệu ứng chuyển động phải nhanh, mượt và tự nhiên (như vật lý lò xo).
- **Hover on Card**: 
  - Scale up nhẹ: `scale: 1.02`
  - Nâng bóng (Shadow): Thêm soft shadow đổ xuống.
  - Transition: `type: "spring", stiffness: 400, damping: 25`
- **Drag (Kéo thả)**:
  - Khi đang kéo: `scale: 1.05`, bóng đậm hơn, opacity giảm xuống `0.9`.
  - Con trỏ chuột: `cursor: grab`, khi đang kéo: `cursor: grabbing`.
- **Page Transition**:
  - Fade in và trượt nhẹ từ dưới lên (Y: 20 -> 0).

## 6. Components (Dựa trên Shadcn UI)
Tất cả các components sẽ tuân thủ nguyên tắc bo góc và màu sắc ở trên. 
- **Buttons**: Không có viền cứng, hover mượt, focus ring sử dụng màu Primary với opacity 50%.
- **Cards**: Nền kính nhẹ (Glassmorphism) có thể được áp dụng ở một số thẻ nổi bật. Xóa border cứng, dùng soft shadow.
