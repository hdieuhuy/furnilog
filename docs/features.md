# Tính Năng Dự Án: Furnilog

## 1. Tổng Quan & Mục Tiêu
Furnilog là hệ thống quản lý kho chuyên biệt dành cho ngành nội thất. Nội thất có đặc thù là kích thước lớn, cồng kềnh, phân loại phức tạp (theo phòng, theo bộ, chất liệu) và yêu cầu bảo quản khắt khe. 
Mục tiêu là cung cấp một công cụ trực quan, giúp các quản lý kho và chủ doanh nghiệp nội thất nắm bắt được tình trạng hàng hóa theo thời gian thực với trải nghiệm người dùng cao cấp (Premium UX).

## 2. Đối Tượng Người Dùng (Target Audience)
- **Thủ Kho (Warehouse Manager)**: Quản lý vị trí lưu trữ, xuất/nhập hàng, kiểm kê.
- **Nhân viên Điều Phối (Dispatcher)**: Xếp lịch vận chuyển, theo dõi đơn xuất kho.
- **Quản lý/Chủ Doanh Nghiệp (Owner)**: Xem báo cáo, theo dõi giá trị tồn kho tổng quan.

## 3. Luồng Người Dùng (User Flow) cơ bản
1. **Đăng nhập**: Người dùng truy cập hệ thống qua Next-Auth.
2. **Dashboard**: Xem ngay được các số liệu tổng quan (Tổng số lượng, Sắp hết hàng, Hoạt động gần đây) qua giao diện Bento Grid.
3. **Quản lý Sản phẩm**: Vào danh sách sản phẩm -> Thêm/Sửa/Xóa sản phẩm nội thất -> Gán vị trí kho.
4. **Quản lý Kho (Vị trí)**: Quản lý sơ đồ kho (Khu vực, Dãy, Kệ).

## 4. Các Tính Năng Chính (Giai đoạn 1)

### 4.1. Hệ Thống Xác Thực (Authentication)
- Đăng nhập / Đăng xuất an toàn bằng **Next-Auth (Auth.js)**.
- Bảo vệ các API (POST, PUT, DELETE) khỏi truy cập trái phép.

### 4.2. Dashboard (Bento Grid)
- Hiển thị tổng quan các thẻ (widgets):
  - Số lượng hàng hóa trong kho.
  - Tỉ lệ chiếm dụng không gian kho.
  - Cảnh báo hàng tồn kho thấp.
  - Biểu đồ biến động nhập/xuất gần đây (Line/Bar chart).
- Các widgets có thể di chuột (hover) và có thể mở rộng.

### 4.3. Quản Lý Sản Phẩm Nội Thất (Inventory Management)
- **Danh sách sản phẩm**: Hiển thị dạng bảng (Table) có hỗ trợ phân trang, tìm kiếm và lọc.
- **Thông tin chi tiết**: 
  - Tên sản phẩm, SKU.
  - Phân loại (Sofa, Giường, Tủ, v.v.).
  - Kích thước (Dài x Rộng x Cao) & Trọng lượng.
  - Chất liệu (Gỗ, Da, Kim loại...).
  - Hình ảnh sản phẩm (Thumbnail).
- **Thao tác**: Thêm mới (Create), Sửa (Update), Xóa (Delete).

### 4.4. Quản Lý Không Gian Kho (Storage Management)
- Định nghĩa vị trí: **Khu vực (Zone) -> Dãy (Aisle) -> Kệ (Shelf)**.
- Khi thêm một sản phẩm, thủ kho có thể gán nó vào một vị trí cụ thể trong kho để dễ dàng tìm kiếm.

### 4.5. API Backend (In-memory)
- Hệ thống RESTful API được xây dựng trên **Next.js Route Handlers**.
- Dữ liệu tạm thời lưu trữ in-memory, sẵn sàng để cắm vào cơ sở dữ liệu thực (MongoDB) thông qua Repository Pattern ở giai đoạn sau.

## 5. Chi tiết các Module chức năng

### 5.1. Module Quản lý Danh mục & Biến thể Sản phẩm (Product & SKU Management)
Do đặc thù ngành nội thất có tính tùy biến cao về chất liệu, màu sắc và kích thước, module này cần xử lý các cấu trúc dữ liệu phức tạp.

* **Quản lý SKU thông minh theo thuộc tính:**
    * Hỗ trợ tạo mã SKU tự động hoặc thủ công dựa trên cấu trúc: `[Loại sản phẩm]-[Bộ sưu tập]-[Chất liệu]-[Màu sắc]-[Kích thước]`.
    * Ví dụ: `SF-SCANDI-NI-XANH-180` (Sofa - BST Scandi - Vải Nỉ - Màu Xanh - Dài 1m8).
* **Quản lý Cấu trúc Sản phẩm (BOM - Bill of Materials / Cấu trúc lắp ráp):**
    * Định nghĩa sản phẩm dạng **Combo/Bộ** (Ví dụ: Bộ bàn ăn gồm 1 bàn và 4 ghế). Hệ thống phải cho phép quản lý tồn kho tách rời từng cấu phần nhưng xuất kho theo bộ.
    * Quản lý hàng tháo rời (CKD - Completely Knocked Down): Sản phẩm lưu kho dưới dạng các tấm ván, phụ kiện, ốc vít đóng hộp riêng lẻ, chỉ lắp ráp hoàn chỉnh tại công trình.
* **Thông số lưu kho đặc thù:**
    * Tích hợp trường dữ liệu về: Trọng lượng, Thể tích ($m^3$), Yêu cầu bảo quản (Ví dụ: Tránh ẩm cao đối với gỗ công nghiệp, bọc màng PE chống xước đối với gỗ sơn high-gloss).

### 3.2. Module Quản lý Tồn kho theo Dự án (Project-based Inventory)
Đây là tính năng cốt lõi phân biệt WMS nội thất với WMS thông thường. Hàng hóa nhập về thường đã được chỉ định cho một công trình cụ thể.

* **Định danh và Khóa tồn kho theo Dự án (Inventory Hard-Allocation):**
    * Khi hàng nhập kho phục vụ cho Căn hộ A - Chung cư X, hệ thống sẽ tự động gắn thẻ (Tag) mã Dự án và trạng thái "Đã giữ chỗ" (Reserved).
    * Hệ thống khóa không cho phép xuất số hàng này cho dự án khác, trừ khi có lệnh điều chuyển đặc biệt từ Giám đốc dự án.
* **Theo dõi trạng thái cấu phần dự án:**
    * Hiển thị tiến độ gom hàng cho một công trình (Ví dụ: Dự án căn hộ 901 đã về kho 8/10 hạng mục, còn thiếu 1 giường ngủ và 1 tab đầu giường).
* **Quản lý hàng tồn dự phòng (Buffer Stock):**
    * Quản lý riêng biệt lượng vật tư phụ hao hụt (Nẹp chỉ, keo, ốc vít, tay nắm cửa) phục vụ cho đội thi công tại công trình.

### 3.3. Module Quản lý Nhập kho (Inbound Management)
Quản lý luồng hàng hóa đổ về từ xưởng sản xuất của công ty hoặc từ nhà cung ứng bên thứ ba.

* **Lập kế hoạch Nhập kho (ASN - Advanced Shipping Notice):**
    * Tiếp nhận thông tin dự kiến cập kho từ xưởng sản xuất hoặc bộ phận thu mua (Số lượng, loại xe tải vận chuyển, thời gian dự kiến).
* **Quy trình Thực nhập & In Nhãn (Receiving & Labeling):**
    * Quét mã Barcode/QR Code có sẵn từ xưởng hoặc hệ thống tự động in nhãn dán kho (nhãn chịu lực, khó bong tróc) chứa thông tin: Tên hàng, Mã dự án, Ngày nhập, Vị trí chỉ định.
* **Xử lý hàng lỗi khi nhập kho (Discrepancy & Damage Handling):**
    * Nếu phát hiện hàng móp méo, trầy xước sơn, sai màu vải nỉ so với thiết kế, hệ thống cho phép đổi trạng thái sang "Chờ xử lý/Báo lỗi" và tự động gửi thông báo (Notification) kèm hình ảnh về cho bộ phận Sản xuất/Thu mua.

### 3.4. Module Quản lý Lưu trữ & Định vị Kho (Storage & Bin Location)
Tối ưu hóa không gian kho nội thất vốn tốn diện tích và dễ va quẹt.

* **Sơ đồ kho trực quan (Warehouse Layout/Digital Twin Topology):**
    * Thiết lập bản đồ kho theo Khu vực (Zone) $\rightarrow$ Dãy (Aisle) $\rightarrow$ Kệ (Rack) $\rightarrow$ Tầng (Shelf) $\rightarrow$ Ô (Bin).
* **Phân khu lưu trữ thông minh (Zoning):**
    * *Khu vực hàng cồng kềnh:* Dành cho Sofa, tủ quần áo lớn, mặt bàn đá (Lưu trữ ở tầng trệt của kệ, lối đi rộng cho xe nâng).
    * *Khu vực hàng dễ vỡ:* Dành cho gương, đèn pha lê, đồ décor thủy tinh (Khu vực có giảm chấn, ít lưu thông xe nâng tốc độ cao).
    * *Khu vực linh kiện nhỏ:* Bản lề, ray trượt, ốc vít (Lưu kho theo khay nhựa, tủ đựng catalog nhỏ).
* **Gợi ý vị trí lưu kho (Put-away Strategy):**
    * Hệ thống tự động tính toán thể tích và trọng lượng của sản phẩm để gợi ý ô kho còn trống phù hợp, tránh việc đặt hàng quá tải trọng lên kệ cao.

### 3.5. Module Quản lý Xuất kho & Gom hàng (Outbound & Picking Strategy)
Đảm bảo việc xuất hàng đúng tiến độ thi công và không bị thất lạc cấu phần.

* **Gom hàng theo Đợt thi công (Wave Picking by Project Phase):**
    * Một căn biệt thự có thể chia làm nhiều đợt lắp đặt: Đợt 1 (Hệ khung tủ âm tường, trần gỗ), Đợt 2 (Đồ rời: Sofa, bàn ăn, giường), Đợt 3 (Đồ décor, rèm, tranh). Hệ thống hỗ trợ tạo lệnh picking chính xác theo từng đợt yêu cầu từ công trình.
* **Chiến lược tối ưu đường đi picking:**
    * Hệ thống tự động sắp xếp danh sách hàng cần lấy theo lộ trình di chuyển ngắn nhất trong kho cho nhân viên thủ kho.
* **Xác nhận Đóng gói & Bọc màng bảo vệ (Packing & Protection Verification):**
    * Yêu cầu quét mã barcode kiểm tra một lần nữa tại khu vực đóng gói (Packing Station). Xác nhận trạng thái đã bọc xốp nổ, góc nhựa bảo vệ đối với các góc cạnh tủ gỗ trước khi xếp lên xe tải.

### 3.6. Module Kiểm định Chất lượng (Quality Control - QC)
Đặc thù hàng nội thất cao cấp đòi hỏi độ hoàn thiện bề mặt tuyệt đối.

* **QC Checklist điện tử:**
    * Cung cấp giao diện mobile app cho nhân viên QC kiểm tra theo checklist định sẵn: Độ lệch màu (Color tolerance), Độ nhẵn bề mặt sơn, Khớp nối kết cấu, Đầy đủ bộ phụ kiện đi kèm.
* **Lịch sử và Nhật ký bằng hình ảnh:**
    * Cho phép chụp ảnh trực tiếp qua ứng dụng và lưu vào lịch sử của SKU/Serial hàng hóa đó, làm bằng chứng đối chiếu nếu phát hiện hư hỏng sau quá trình vận chuyển.

### 3.7. Module Quản lý Giao hàng & Lắp đặt (Delivery & Installation Integration)
Kết nối dữ liệu kho với đội ngũ thực địa tại công trình.

* **Điều phối lệnh bàn giao (Dispatching):**
    * Gắn biên bản bàn giao kho cho tài xế xe tải. Cập nhật trạng thái "Đang vận chuyển".
* **Biên bản Nghiệm thu điện tử (e-POD - Electronic Proof of Delivery):**
    * Đội thợ lắp đặt tại công trình sử dụng app để kiểm tra danh mục hàng nhận được từ kho, tiến hành lắp ráp, chụp ảnh nghiệm thu hoàn thiện tại nhà khách hàng và lấy chữ ký số của chủ nhà. Dữ liệu lập tức đồng bộ về WMS để chuyển trạng thái đơn hàng thành "Hoàn tất".

### 3.8. Module Dashboard, Báo cáo & Cảnh báo (Analytics & Alerts)
Giao diện quản trị hiện đại, trực quan, hỗ trợ ra quyết định.

* **Báo cáo tỷ lệ lấp đầy (Warehouse Utilization Rate):**
    * Biểu đồ nhiệt (Heatmap) thể hiện không gian kho đang sử dụng, khu vực nào đang quá tải, khu vực nào còn trống nhiều $m^3$.
* **Cảnh báo tồn kho an toàn (Safety Stock Alerts):**
    * Cảnh báo tự động khi các mã vật tư tiêu hao, phụ kiện cơ bản (ray trượt, bản lề giảm chấn) xuống dưới mức tối thiểu.
* **Báo cáo hàng tồn lâu ngày / Hàng dự án bị hoãn (Aging Inventory):**
    * Thống kê các sản phẩm thuộc các dự án đang bị chậm tiến độ thi công, lưu kho quá 60 ngày để có phương án giải phóng mặt bằng kho.