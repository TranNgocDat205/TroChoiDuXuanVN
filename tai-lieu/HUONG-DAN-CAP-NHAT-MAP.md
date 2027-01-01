# Cập nhật bản đồ, NPC và sổ nhiệm vụ

Mã nguồn nền: nhánh `main` của `TranNgocDat205/TroChoiDuXuanVN`, commit `a99b9c7d4a8d395bc8dc29140b1410bf96bb77b2`. Không dùng lại bản ZIP trước đó.

## Thay đổi

- Cả bốn thành phố giữ kích thước 1600 × 1300 và phong cách dựng ảnh WebP 3D của GitHub. Trục đường, sân trước công trình, vỉa hè và bến xe được bố trí lại. Bến xe ở phía bắc; mua vé tới từng thành phố tại quầy, lên đúng xe. Hành trình xe khách dài 8 giây, có thể bỏ qua.
- Hồ Gươm: đền nằm trên đảo, cầu đỏ nối đảo với bờ; có vùng chặn nước, lối hợp lệ qua cầu. Nội thất là sân đền và gian thờ, có điểm tìm hiểu di tích và lời chúc đầu năm.
- Thử thách Dinh Độc Lập: tới ba hiện vật, trả lời từng câu hỏi, quay lại bàn chính nhận dấu khám phá. Dữ liệu dấu khám phá và kỷ niệm giữ theo tài khoản trên trình duyệt; nhiệm vụ liên vùng vẫn lưu qua máy chủ như bản GitHub.
- Bổ sung NPC bằng nhân vật cũ: trò chuyện, tương tác Tết, hoạt cảnh và đồ vật tại phố; thêm người trong các địa danh và nhà ga. Không tạo bộ nhân vật thay thế.
- Khu dân cư có 15 lô nhà hàng xóm; nhà online của người chơi thay thế nhà hàng xóm theo lô. Vẫn vào nhà và mời bạn như trước.
- Sửa điểm trở về từ Hội xuân và tương tác đốt pháo hoa ở Sài Gòn.
- Nút **Nhiệm vụ** trên thanh công cụ (phím J), danh sách Đã nhận/Hoàn thành/Tất cả, tiến độ, trạng thái chờ trả và gợi ý bước kế tiếp.

## Chạy trên Windows

Trong PowerShell tại thư mục dự án:

```powershell
cd server
npm ci
npm test
npm start
```

Mở http://localhost:3000. Dùng Node.js 22.13 trở lên. Nếu npm báo EPERM, dừng các cửa sổ đang chạy Node.js của dự án, đóng thư mục node_modules đang được dùng và chạy lại npm ci; không chép node_modules từ ZIP.

## Kiểm tra

`npm test`: các test cũ và test mới kiểm tra đường đi tới cửa bến xe, địa danh, NPC, cầu Hồ Gươm, vị trí pháo, vị trí Hội xuân trả về và các điểm tương tác bên trong nội thất.

Các thao tác trình duyệt đã được kiểm tra: đăng ký, nhận nhiệm vụ online, mở/lọc sổ, Hội xuân trở về, đốt pháo, mua vé Sài Gòn–Huế, đi xe, vào đền Ngọc Sơn và thử thách Dinh Độc Lập.

## Đẩy lên nhánh riêng

Để không ghi đè công việc đang làm, clone vào thư mục riêng hoặc commit phần công việc hiện tại trước. Tạo nhánh từ commit nền (không dùng `git reset --hard`). Giải nén ZIP vào một thư mục khác, sao chép nội dung dự án từ ZIP vào thư mục clone, giữ nguyên .git.

```powershell
git fetch origin
git switch -c thainguyen-map-npc-quest a99b9c7
# Sao chép nội dung ZIP vào thư mục này trước khi chạy các dòng sau:
git status --short
git add -A
git diff --cached --check
git commit -m "Improve city layouts, Tet NPCs, travel and quest journal"
git merge --no-ff --no-commit origin/main
# Nếu Git báo xung đột, dừng để xử lý; không dùng --ours/--theirs cho cả dự án.
# Nếu đang ở trạng thái MERGING, chạy npm test ở server rồi git commit.
git push -u origin thainguyen-map-npc-quest
```

Nếu Git báo "Already up to date", không cần commit merge. Tạo pull request để nhóm kiểm tra trước khi gộp main.

## Dựng ảnh lại khi chỉnh bố cục

Ảnh đã được dựng sẵn trong `web/hinh`, không cần dựng khi chỉ chạy game. Công cụ hỗ trợ `FAST=1` (một lượt bóng đổ 8-bit) và `DENSITY` (mật độ chi tiết nền) để xuất nhanh trên máy không có GPU. Chế độ mặc định vẫn giữ 48 lượt rọi nắng của Hậu; khi muốn ảnh bóng mịn hơn có thể dùng lệnh dựng mặc định trong README. Không đổi vị trí công trình mà bỏ qua cập nhật ảnh WebP.
