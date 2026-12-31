# Du xuân Việt Nam — bản thiết kế lại 4 thành phố

Nền dự án: GitHub `TranNgocDat205/TroChoiDuXuanVN`, nhánh main tại commit `b3e59bb9e5ccfdd74f7ead8a40db681c6e645bf0`, tiếp nối bản Bốn Thành Phố. Không ghi đè lên GitHub và không trộn các ZIP cũ khác vào nguồn.

## Chạy trên Windows (VS Code)

1. Giải nén ZIP đến thư mục riêng. Mở thư mục này bằng VS Code.
2. Cài Node.js 22.13 trở lên (khuyến nghị Node.js 24 LTS).
3. Mở Terminal PowerShell tại thư mục dự án:

```powershell
cd server
npm ci
npm test
npm start
```

Mở địa chỉ mà máy chủ in trong Terminal (mặc định http://localhost:3000; nếu máy chủ báo cổng khác, sử dụng cổng đó). Mở tab khác thêm `/?2` nếu cần thử hai người chơi. Dùng tài khoản khác nhau. Nếu npm gặp EPERM, tắt tiến trình server của dự án (Ctrl+C), đóng ứng dụng đang sử dụng node_modules rồi chạy lại npm ci.

## Bố cục và cách chơi

- Sài Gòn, Huế, Hội An, Hà Nội đều rộng 1600 × 1300. Công trình lớn có khuôn viên riêng, sân trước và vùng va chạm; dãy nhà ở và lối đi tách riêng.
- Sài Gòn: Chợ Bến Thành, Bưu điện Thành phố, Dinh Độc Lập, Nhà hát Thành phố. Hội xuân, khu dân cư, nhà chúc Tết, hoạt động cũ, làng quê và đua xe vẫn được giữ.
- Huế: Ngọ Môn, Điện Thái Hòa, Chùa Thiên Mụ; dãy nhà vườn, hồ sen.
- Hội An: Chùa Cầu, Nhà cổ Tấn Ký, Hội quán Phúc Kiến; phố nhà vàng, bến nước và đèn lồng.
- Hà Nội: Văn Miếu, Ô Quan Chưởng, Hồ Gươm – Đền Ngọc Sơn; phố nhà cao và hồ nước.
- Nhấn E gần cửa địa danh. Nội thất rộng 1200 × 900; có điểm hoạt động chính, điểm phụ và lối ra ở phía dưới. Hoạt động chính lưu kỷ niệm vào sổ J. Nhà hát có khán phòng, chương trình văn nghệ gốc sau 18h (video online cần YouTube hoạt động).
- Bấm M xem bản đồ, bấm J xem nhiệm vụ; nhận/trả nhiệm vụ từ hướng dẫn viên. 5 nhiệm vụ cũ được giữ nguyên tiến độ; thêm nhiệm vụ nhà hát. Các nhà ở tại ba vùng mới có chúc Tết nhận lì xì một lần.

## Bến xe và vé

Mỗi thành phố có một bến xe riêng. Tại Sài Gòn, cửa bến ở phía bắc; ở các thành phố khác cửa bến ở phía nam.
1. Đến cổng bến xe và bấm E.
2. Ra quầy vé, chọn thành phố và xác nhận thanh toán bằng lì xì trên HUD.
3. Ra đúng xe ghi tên điểm đến (mỗi tuyến có một bến đỗ riêng).
4. Khởi hành: vé bị sử dụng, người chơi chuyển sang bến xe của thành phố đến. Đi tới lối ra để vào thành phố.
5. Chưa dùng vé có thể hoàn tại quầy. Không thể lên xe sai tuyến hoặc mua trùng một vé đang giữ.
6. Xe đỏ về làng quê và cổng đua tại Bến xe Miền Đông vẫn hoạt động.

Giá hai chiều (tiền ảo): Sài Gòn – Huế 15.000đ; Sài Gòn – Hội An 12.000đ; Sài Gòn – Hà Nội 20.000đ; Huế – Hội An 8.000đ; Huế – Hà Nội 15.000đ; Hội An – Hà Nội 17.000đ.

## Dữ liệu và cấu trúc

- `web/js/canh/vung-data.js`: địa danh, tọa độ, tuyến xe, quy tắc vé và nhiệm vụ dùng chung.
- `web/js/canh/vungmien.js`: dựng ngoại cảnh, nhà, bến xe, va chạm, luồng vé và nhiệm vụ.
- `web/js/canh/diadanh.js`: bố cục và tương tác nội thất.
- `web/js/canh/bando.js`: bản đồ thế giới có bốn bến xe và từng địa danh.
- `web/js/chung/` (`game.js`, `polish.js`) và `web/js/canh/` (`canhve.js`, `noithat.js`, `chiduong.js`): nối với hệ thống gốc, không thay nhân vật gốc.
- Vé, tiền lì xì HUD, kỷ niệm và thành phố đến lưu theo tài khoản tại trình duyệt; không thay cơ chế ví riêng của các minigame online vốn có trên GitHub. Nhiệm vụ online lưu SQLite trên máy chủ. Chuyển vùng qua hiệu ứng chuyển cảnh, không mở cửa sổ đua/xe mới. Đây không phải cơ chế chống gian lận tuyệt đối; vị trí và túi tiền ngoại tuyến do trình duyệt giữ.
- Các công trình và nội thất được cách điệu theo trò chơi, không mô phỏng chính xác mặt bằng thực.

## GitHub

Nếu cần đưa lên một nhánh riêng, hãy sao lưu dữ liệu máy chủ, cập nhật main từ GitHub, tạo nhánh mới và chép **các tệp trong ZIP** vào bản clone. Kiểm tra git diff, npm ci, npm test, rồi push nhánh. Không tải lên node_modules, cơ sở dữ liệu SQLite, khóa/cert hoặc cấu hình riêng. Không tự động ghi đè main; nếu main thay đổi sau commit nền, cần kiểm tra và giải quyết xung đột trước khi gộp.
