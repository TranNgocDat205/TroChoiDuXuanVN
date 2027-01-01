# Đua ghe đầm phá — Huế

Bản cập nhật dựa trực tiếp trên GitHub main commit `0af998594c151d11fbaf3d922bb9ec448ffd58de`. Giữ bản đồ, nhân vật, NPC, tài sản dựng sẵn và nhiệm vụ hiện hành. Không dùng các ZIP cũ làm nền.

## Chơi

- Từ Sài Gòn, mua vé và lên xe đi Huế. Mở Bản đồ và tìm **Đua ghe đầm phá** gần hồ phía đông. Tới bảng tên bến, bấm E (chạm nút tương tác trên điện thoại).
- Chọn Đầm êm hoặc Triều lên. Ghe tự chèo; dùng W/S hoặc phím lên/xuống để lái theo chiều ngang luồng nước. Giữ A hoặc trái để giảm tốc. Space hoặc E dùng một lượt bứt tốc. Đi qua phao vàng để nạp thêm tối đa ba lượt. Tránh đá, bèo và dòng xiết.
- Chơi với máy: sáu ghe với năm đối thủ máy. Chơi online: tạo phòng, mời bạn bè, bật/tắt đối thủ máy; thành viên bấm Sẵn sàng, chủ phòng bấm Xuất phát. Phòng tối đa sáu ghe. Mỗi trận thông thường kéo dài khoảng 30–45 giây.
- Kết quả tổng kết khi tất cả về đích hoặc hết thời gian (58/76 giây). Lì xì hạng nhất/nhì/ba lần lượt 8.000/4.000/2.000đ (Đầm êm) và 15.000/8.000/4.000đ (Triều lên). Không tiền cược. Sau ba lượt có thưởng đầy đủ trong bốn phút, thưởng giảm; các trò khác không bị thay đổi.
- Chơi qua HTTP cần kết nối máy chủ. Mở file HTML trực tiếp là chế độ địa phương, dùng bộ luật và cơ chế thưởng ngoại tuyến hiện có. Khi chơi online, máy chủ mô phỏng, xác định hạng và cộng thưởng vào số dư online; trình duyệt cộng cùng số tiền vào ví đang hiển thị trong thế giới. Các ví cũ khác của game không được thiết kế lại ở bản này.
- Nút **Nhiệm vụ** đứng trước Menu; giữ các bộ lọc Đã nhận, Hoàn thành, Tất cả và phím J.
- Quay từ Hội xuân về Sài Gòn xuất hiện tại (100,740), ngay trên trục đường ngang, dừng hướng di chuyển cũ.

## Chạy / test (Windows PowerShell)

Cần Node.js >=22.13.

```powershell
cd D:\TroChoiDuXuanVN-main\server
npm ci
npm test
npm start
```

Mở URL localhost do server in ra. Muốn thử hai người, mở một cửa sổ ẩn danh hoặc URL thêm `?2` và đăng nhập tài khoản khác. Không dùng cùng tài khoản ở hai cửa sổ.

## Đưa lên nhánh riêng

Đảm bảo thư mục làm việc có bản main mới và không có thay đổi chưa commit. Nếu đang merge từ trước, hoàn tất hoặc hủy merge sau khi kiểm tra trước. Tạo nhánh từ origin/main mới nhất rồi chép đúng các file bản cập nhật vào dự án. Tránh chép node_modules hoặc data.db.

```powershell
git fetch origin
git switch -c thainguyen-dua-ghe-hue origin/main
# Chép file từ ZIP vào đúng thư mục gốc dự án.
git status --short
git add -A
git diff --cached --check
git commit -m "Add Hue boat racing and fix festival exit and quest toolbar"
git push -u origin thainguyen-dua-ghe-hue
```

Mở Pull Request, base: main, compare: thainguyen-dua-ghe-hue. Nếu main lại thay đổi, fetch và kiểm tra merge trước khi hợp nhất. Không force push lên nhánh main.

## Khu dân cư

Khu dân cư thu gọn còn 1600 × 1080, đúng hai dãy năm nhà, đường lát đá trước mỗi dãy và hàng cây cuối khu; không kéo dài phần ô đất trống phía dưới. Khi có nhiều hơn 10 người ở khu, nhà ngoài mười lô vẫn giữ nguyên, mở được tại **Danh sách nhà** ở đầu đường (bấm E), không xóa nội thất hoặc dữ liệu của người chơi. Khi có lô trống, cư dân chờ được chuyển vào lô đó.
