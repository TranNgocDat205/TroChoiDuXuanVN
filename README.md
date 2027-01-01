# Du xuân Việt Nam

Trò chơi dạo phố Tết chạy trên trình duyệt: bốn thành phố, làng quê, hội xuân, khu dân cư, các trò chơi nhỏ, trò chuyện bằng chữ và mic. Bản đang chạy: <https://trochoiduxuanvietnam.onrender.com/>

## Cập nhật bản đồ và NPC

Xem [hướng dẫn cập nhật, kiểm thử và đưa lên nhánh riêng](tai-lieu/HUONG-DAN-CAP-NHAT-MAP.md).

## Chạy thử

```
cd server
npm install
npm start
```

Rồi mở <http://localhost:3000>. Cần Node.js 22.13 trở lên. Chi tiết về online, mic, cơ sở dữ liệu: [tai-lieu/HUONG-DAN-ONLINE.md](tai-lieu/HUONG-DAN-ONLINE.md).

## Cái gì nằm ở đâu

| Muốn sửa | Vào mục |
|---|---|
| Trang chính, thứ tự nạp file | `web/index.html` |
| Kiểu dáng giao diện | `web/css/` |
| Vòng chạy chính, menu, đăng nhập, nhạc, bàn phím | `web/js/chung/` |
| Nhân vật, trang phục, túi đồ, hàng chợ | `web/js/nhan-vat/` |
| Chó, gà, vịt, lân | `web/js/con-vat/` |
| Bản đồ, nhà cửa, nội thất, biển chỉ đường | `web/js/canh/` |
| Đua xe, tiến lên, bầu cua, trò hội xuân, quốc lộ | `web/js/tro-choi/` |
| Chơi online, mic, làm mượt chuyển động | `web/js/mang/` |
| Nhạc mp3 thêm vào | `web/nhac/` (khai báo trong `danh-sach.js`) |
| Ảnh cảnh đã dựng sẵn | `web/hinh/<khu>/` – không sửa tay, xem mục dưới |
| Máy chủ, tài khoản, phòng chơi | `server/`, bài thử ở `server/tests/` |
| Công cụ dựng ảnh cảnh | `cong-cu/dung-canh/` |
| Hướng dẫn | `tai-lieu/` |

Quy ước:

- Chỉ thư mục `web/` được gửi ra ngoài. Đừng để mật khẩu hay dữ liệu vào đó.
- Các file trong `web/js` dùng chung biến toàn cục và nạp theo thứ tự trong `index.html`. Thêm file mới thì thêm một dòng ở đó, đừng đặt trùng tên biến hay hàm.
- Không đưa lên repo: `node_modules`, `server/data.db`, chứng chỉ, chuỗi kết nối cơ sở dữ liệu.

## Cảnh được làm như thế nào

Nhà cửa, cây cối, đường sá được dựng bằng khối 3D một lần trên máy làm game rồi lưu thành ảnh WebP. Máy người chơi chỉ dán ảnh nên không phải chạy 3D. Nhân vật vẫn vẽ bằng Canvas như cũ.

- `web/js/canh/bo-cuc.js`: vị trí nhà, cây, đường của từng khu ngoài trời. Game dùng file này để đặt hình và chặn lối đi, công cụ cũng đọc chính file này để dựng ảnh, nên hình và chỗ chặn luôn khớp.
- `web/js/canh/anhdung.js`: tải ảnh và dán ảnh. Ảnh chưa tải được thì game tự vẽ lại hình 2D cũ.
- `web/js/canh/hinh-dung.js`: danh sách ảnh, do công cụ sinh ra.

Trong `cong-cu/dung-canh/`:

| File | Chứa |
|---|---|
| `mau-nha.js` | các kiểu nhà |
| `mau-dia-danh.js` | chợ Bến Thành, Ngọ Môn, Chùa Cầu, Văn Miếu… |
| `mau-do.js`, `mau-them.js` | cây, đèn, xe khách, quầy hàng, biển, cổng |
| `mau-phong.js` | nội thất, quán cà phê, sân khấu, quốc lộ |
| `danh-sach.js` | các vật dùng chung nhiều khu và cảnh đường đua |
| `khu.js` | mặt đất, ánh sáng, xuất ảnh |
| `ma-hinh/` | vị trí từng hình trong tấm ảnh, do công cụ sinh ra |

Dựng lại sau khi sửa (cần Google Chrome):

```
cd cong-cu/dung-canh
npm install
node chay.mjs hue            # một khu
node chay.mjs hue,hoi-an 12  # nhiều khu, xem nhanh ở chất lượng thấp
node chay.mjs tat-ca         # tất cả
```

Số ở cuối là số lượt rọi nắng: càng nhiều bóng càng mềm, mặc định 48. Dựng xong thì tải lại trang là thấy.

Kiểu chữ: Lobster cho lời chúc và tiêu đề, Alegreya cho biển hiệu, Alegreya Sans cho nút và lời thoại, tải từ Google Fonts. Quy tắc chọn nằm ở `phong9` trong `web/js/chung/game.js`. Chữ trên biển đã khắc vào ảnh, muốn đổi thì sửa mẫu rồi dựng lại; lúc dựng cần có mạng để lấy phông.

Thêm một cái cây hay một ngôi nhà: thêm vị trí vào `bo-cuc.js`, dựng lại khu đó.

## Đua ghe ở Huế
Đến bến đua ghe cạnh hồ ở Huế, chơi với máy hoặc tạo phòng online tối đa sáu ghe. Nút Nhiệm vụ ở ngay trên thanh công cụ, trước Menu. Khu dân cư thu gọn còn hai dãy nhà; có danh sách cư dân để vào nhà ngoài mười lô. Xem [hướng dẫn đua ghe và cập nhật](tai-lieu/HUONG-DAN-DUA-GHE.md).
