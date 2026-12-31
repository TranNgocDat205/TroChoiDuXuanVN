# Chạy bản online

Cần Node.js 22.13 trở lên.

    cd server
    npm install
    npm start

Mở http://localhost:3000. Máy khác cùng Wi-Fi mở `https://<IP máy bạn>:3443` (địa chỉ đầy đủ hiện trong cửa sổ chạy máy chủ). Lần đầu trình duyệt cảnh báo vì chứng chỉ tự tạo: bấm Nâng cao rồi Tiếp tục. Không dùng mic thì vào `http://<IP máy bạn>:3000` cũng được. Windows hỏi tường lửa thì bấm Cho phép.
Thử 4 người trên một máy: mở 4 cửa sổ với địa chỉ /?1, /?2, /?3, /?4.

Mức cược: người đứng đầu phòng (ghi "Chủ phòng") được chọn từ 1.000đ đến 1.000.000đ (chẵn nghìn) giữa các ván. Đổi mức cược thì mọi người phải bấm Sẵn sàng lại. Chủ phòng rời đi thì người kế tiếp lên thay.

Mic: bấm "Bật mic" trong phòng. Trình duyệt chỉ cho dùng mic ở `https://` hoặc `localhost`, nên máy khác mở `http://<IP>:3000` sẽ nghe được nhưng không nói được; muốn nói thì vào `https://<IP>:3443` (đổi cổng bằng `HTTPS_PORT`, đặt 0 để tắt). Host như Render, Railway đã có sẵn HTTPS. Server chỉ chuyển tín hiệu, âm thanh đi thẳng giữa các máy (WebRTC, STUN của Google). Một số mạng di động hoặc mạng công ty chặn kết nối thẳng, khi đó cần máy chủ TURN, khai báo khi chạy server:

    TURN_URL=turn:ten-may-chu:3478 TURN_USER=ten TURN_PASS=matkhau npm start

Để trễ thấp, đặt server (và TURN) ở gần người chơi, ví dụ Singapore cho người chơi ở Việt Nam. Nên đeo tai nghe để tiếng không vọng lại.

Mic trong trò chơi: trò nào cũng có nút Mic ở góc phải trên, cạnh nút rời. Nếu mạng chặn nối thẳng giữa hai máy (hay gặp ở 4G, wifi trường, công ty) thì sau khoảng 2 giây tiếng tự đi vòng qua máy chủ, không cần cài TURN; mỗi người nghe tốn khoảng 16 KB/giây băng thông máy chủ lúc có người nói. Cả nhóm phải chạy bản máy chủ mới.

Mic trên iPhone: vào `https://<IP máy bạn>:3443` bằng Safari, gặp cảnh báo thì bấm Hiện chi tiết rồi chọn truy cập trang web này. Safari không cho mở WebSocket tới máy chủ dùng chứng chỉ tự tạo, nên game tự chuyển sang kết nối bằng https thường (`kenh.js`, `server/kenh.js`). Đừng mở link ngay trong Zalo, Messenger, Facebook: các ứng dụng này thường không cho dùng mic, hãy chọn mở bằng Safari hoặc Chrome. Sau khi cập nhật phải tắt máy chủ rồi chạy lại `npm start`.

Mic khi đi dạo: nút "Mic: tắt/bật" trên thanh trên cùng, dùng được ở mọi nơi trong game. Người đứng cùng khu vực nghe theo khoảng cách: trong khoảng 160 (chừng 2 thân người) nghe rõ hoàn toàn, xa hơn nhỏ dần và hết hẳn ở 480 (khoảng nửa màn hình). Viền nút Mic sáng lên theo giọng nói là mic đang thu được tiếng. Vừa bật mic thì có vòng tròn quanh chân cho thấy tầm nghe. Chưa bật mic vẫn nghe được người khác. Đang ngồi bàn cafe hoặc trong phòng Tiến Lên thì chỉ người cùng bàn, cùng phòng nghe thấy. Muốn đổi tầm nghe: sửa `RO`, `XA` trong `online.js` và `NOI`, `GIU` trong `server/server.js` (`NOI` và `GIU` phải lớn hơn `XA`).

Người chơi khác đi mượt: mỗi máy gửi vị trí khoảng 10 lần/giây kèm giờ của máy mình, `web/js/mang/muot.js` vẽ lại đường đi trễ khoảng 0,13 đến 0,6 giây tùy mạng để bù lúc tin tới không đều. Tên, đồ, mic chỉ gửi khi thay đổi. Sau khi cập nhật máy chủ, mọi người tải lại trang để dùng bản mới; trang chưa tải lại vẫn chơi chung được.

Tài khoản: lần đầu chọn **Đăng ký**, đặt tên đăng nhập, mật khẩu 6 số và tên nhân vật (tên hiện trong game). Lần sau chọn **Đăng nhập**; ô tên nhân vật để trống thì giữ tên cũ. Mỗi tài khoản chỉ chơi trên một máy cùng lúc. Nếu máy chủ bị mất database, đăng nhập lại trên máy cũ thì game tự khôi phục tài khoản; đồ đã mua lưu trên máy người chơi vẫn còn, tiền online thì về mức ban đầu. Đăng nhập trên máy khác thì phải Đăng ký lại, nên hãy khai báo `DATABASE_URL` (mục Đưa lên mạng) để không mất gì.

Điện thoại luôn nằm ngang: trên Android, chạm vào game là vào toàn màn hình và khóa ngang; lỡ thoát ra thì chạm lần nữa sẽ khóa lại. iPhone không cho trang web khóa xoay, nên khi máy đang để dọc game tự xoay hình và dùng bàn phím riêng nằm ngang (gõ dấu kiểu Telex, bấm nút "Telex" để tắt). Muốn dùng bàn phím của iPhone thì tắt khóa xoay rồi cầm ngang máy.

Nhạc nền: bấm nút nốt nhạc trên thanh trên cùng để chọn bản, chỉnh âm lượng, tắt, hoặc phát lần lượt. Mỗi người tự chọn trên máy mình. Nhạc nhỏ lại khi đang nối tiếng với người bật mic, và ngừng khi xem video ở sân khấu. Thêm nhạc riêng: chép file .mp3 vào thư mục `web/nhac/` rồi khai báo trong `web/nhac/danh-sach.js` (có hướng dẫn trong file). Chỉ dùng nhạc bạn có quyền sử dụng; đưa file lên GitHub công khai cũng là phát tán.

Quán cafe: vào "Cafe Quê" trong làng, lại gần một trong 6 bàn rồi bấm "Ngồi bàn". Ai trong quán cũng thấy bàn nào đang có ai ngồi. Bấm "Mời bạn" để mời người đang online vào bàn mình (tối đa 4 người một bàn). Ngồi vào bàn sẽ thấy quán theo góc nhìn thứ nhất, những người cùng bàn ngồi đối diện và hai bên. Menu nước hiện lên màn hình, tiền trừ vào ví online (trà đá 3.000đ, đắt nhất là sinh tố bơ 35.000đ). Không đủ tiền thì xin ly trà đá của người cùng bàn đã gọi nước; họ bấm "Cho luôn" là có, mỗi ly đã gọi cho được một lần. Gọi món xong khoảng 10 giây nhân viên bưng nước ra. Mic chỉ truyền giữa những người cùng bàn. Mỗi lúc chỉ ngồi bàn cafe hoặc phòng Tiến Lên.

Database là file `server/data.db` (tự tạo): bảng `players` (tên, ví online, số ván thắng) và `games` (lịch sử ván).

Đưa lên mạng: cần host chạy được Node và giữ được WebSocket (Render, Railway, VPS...). GitHub Pages không chạy được server.
Host không có ổ đĩa lưu lâu dài (Render gói miễn phí) sẽ mất `data.db` mỗi lần khởi động lại hoặc deploy, người chơi phải đăng ký lại. Chọn một trong hai cách:

1. Khai báo biến môi trường `DATABASE_URL` trỏ tới một Postgres, ví dụ Neon (neon.tech, có gói miễn phí): tạo project, chép chuỗi kết nối dạng `postgresql://...?sslmode=require`, vào Render > Environment > thêm `DATABASE_URL` rồi deploy lại. Bảng `du_xuan_tai_khoan` tự tạo. Logs có dòng "Kho tài khoản: đã nối Postgres" là được. Tên, mật khẩu (đã băm), tiền online, số ván thắng và đồ trong nhà đều được giữ. Chuỗi kết nối là bí mật, đừng đưa lên GitHub.
2. Gắn ổ đĩa bền (gói trả phí) và trỏ biến môi trường `DB` vào đó.

## Chat văn bản giữa người chơi

Sau khi chọn nhân vật và đóng lời chào đầu game, bấm **Chat** trên thanh công cụ (hoặc phím Enter trên máy tính). Nhập nội dung rồi bấm **Gửi** hoặc Enter trong ô nhập tin. Bấm Đóng hoặc Esc để trở lại trò chơi.

- **Toàn server:** mọi người đang kết nối đều nhận được thông báo.
- **Cùng bản đồ:** chỉ người đang ở cùng cảnh với bạn nhận tin, kể cả Ngọ Môn, Chợ Bến Thành và từng căn nhà.
- **Phòng bài:** chỉ thành viên phòng Tiến Lên hiện tại nhận tin. Nút Chat cũng có ngay trong màn hình phòng.
- Tin mới hiện trong khung trò chuyện; nếu đang ở cùng map thì có bong bóng trên đầu nhân vật. Khi đóng khung, nút Chat hiển thị số tin chưa đọc.
- Giới hạn 200 ký tự/tin, cách nhau ít nhất 1 giây. Tin được truyền trực tiếp qua WebSocket, lưu tối đa 100 tin trong bộ nhớ mỗi trình duyệt và không lưu vào SQLite. Không cần mở mic.
- Nếu chỉ mở index.html hoặc dùng GitHub Pages, vẫn chơi được offline, mua và trang bị đồ, đi hai map mới, nhưng không có chat online.

Để thử nhiều cửa sổ trên cùng máy: mở http://localhost:3000/?1 và http://localhost:3000/?2, chọn tên khác nhau, bấm Chat và gửi tin. Để kiểm tra kênh cùng bản đồ, đưa một nhân vật vào Ngọ Môn, để nhân vật còn lại ngoài phố, rồi gửi tin riêng trong kênh Cùng bản đồ.

Kiểm thử tự động chat (đã cài npm install trong server):

    npm test

## Khám phá hai bản đồ mới

- **Ngọ Môn – Huế:** đi đến chính giữa phía trước cổng Ngọ Môn, sau khi mua vé đi Huế và rời bến xe, bấm E hoặc nút tương tác. Tham quan sảnh cung đình, khu trưng bày và trò chuyện với hướng dẫn viên, người giữ di tích, cô gái áo dài.
- **Chợ Bến Thành – Sài Gòn:** đi đến chính giữa trước cổng chợ, theo bảng tên công trình, bấm E hoặc nút tương tác. Bên trong có sáu quầy: bánh mứt, trái cây, vải áo dài, quà lưu niệm, hoa Tết và ẩm thực. Đứng phía trước quầy và bấm E để mở cửa hàng.
- Cả hai bản đồ dùng phím WASD/phím mũi tên hoặc joystick. Đi xuống cuối bản đồ tới biển “LỐI RA”, bấm E hoặc nút tương tác để quay lại ngay trước cửa tương ứng của thành phố.
- Bản đồ là thiết kế minh họa trò chơi, không tái hiện chính xác sơ đồ thực tế. Các quầy có cửa hàng để mua bằng lì xì trong game; vật phẩm có thể trang bị lên nhân vật.


## Bản nâng cấp giao diện và trang bị

- Thanh trên hiển thị khu đang đứng, ví lì xì, tiến độ 7 NPC, giờ trong game và trạng thái online.
- **Bản đồ (M)** vẽ như tranh giấy dó, có hai chế độ: Toàn cảnh (mọi khu) và từng khu. Mình là chấm đỏ có ngôi sao, mỗi người chơi khác là một chấm màu riêng kèm tên, ở khu nào cũng thấy. Bấm tên người chơi để tới khu họ đang đứng. Người trong nhà hiện ở cửa nhà. Cần chạy qua server mới thấy người khác.
- **Hội xuân** ở cuối đường ngang bên trái thành phố: đập niêu (nhớ chỗ rồi bịt mắt đi đập), ném còn (có đường gạch đứt để ngắm), nhảy sạp (gõ dãy mũi tên rồi bấm phím cách đúng nhịp), kéo co (bấm trúng hồng tâm khi vòng tròn khép lại), gói bánh chưng (lật thẻ trùng nhau). Mỗi trò thưởng đầy đủ 3 lượt trong 4 phút. Thắng đủ năm trò thì gặp Trùm hội nhận 50.000đ và Khăn đóng hội làng.
- **Túi đồ (I)** mở kho trang bị, xem trước nhân vật; các món đã mua có thể trang bị hoặc cất bất cứ lúc nào.
- **Chat (Enter)** gửi tin nhắn văn bản; nút **Mic** vẫn ở thanh trên, kể cả khi đang đi dạo. **Menu** tập hợp các chức năng cũ: hướng dẫn, đổi nhân vật, chơi chung, tua giờ, nhạc, nhà và cửa hàng, toàn màn hình.
- Trong Menu có hai chế độ hiệu ứng: **Đầy đủ** và **Nhẹ**. Chế độ Nhẹ giảm hiệu ứng trang trí, pháo hoa và hoạt ảnh giao diện. Cài đặt nhạc/hiệu ứng được lưu.
- Điện thoại dùng joystick và nút tương tác như trước. Menu, bản đồ, túi đồ và cửa hàng có bố cục thích ứng.

### Mua đồ ở chợ Bến Thành

Tiến đến trước quầy, bấm E (điện thoại bấm nút tương tác), chọn **Mua & trang bị**. Tiền lì xì sẽ bị trừ đúng giá, món đồ vào kho và tự trang bị. Mua một lần; đổi qua lại hoặc cất miễn phí. Có thể cầm một món, mặc một bộ áo dài và đội một mũ cùng lúc.

| Quầy | Vật phẩm | Giá lì xì |
|---|---|---|
| Bánh & mứt | Bánh chưng / Hộp mứt xuân | 8.000đ / 12.000đ |
| Trái cây | Giỏ quýt / Giỏ ngũ quả | 9.000đ / 18.000đ |
| Vải & áo dài | Áo dài son / Áo dài ngọc | 24.000đ / 24.000đ |
| Quà lưu niệm | Nón lá / Quạt gấm | 13.000đ / 11.000đ |
| Hoa Tết | Cành mai vàng / Cành đào hồng / Bó hoa xuân | 10.000đ / 10.000đ / 15.000đ |
| Ẩm thực | Bánh mì Sài Gòn / Ly trà xuân | 6.000đ / 5.000đ |

- Khi đang cầm vật nhiệm vụ (nước, củi, bánh), vật nhiệm vụ được hiển thị ưu tiên. Hoàn thành nhiệm vụ sẽ thấy lại món cầm tay đã trang bị.
- Kho cá nhân và ví lì xì tiếp tục dùng dữ liệu lưu tại trình duyệt như bản gốc. Bản nâng cấp tương thích dữ liệu lưu cũ ở URL chính. Các URL thử nghiệm /?1, /?2... giờ có dữ liệu cá nhân độc lập.
- Online: máy chủ kiểm tra mã trang bị/ô trang bị hợp lệ và chuyển ngoại hình tới người cùng cảnh. Dữ liệu sở hữu và ví lì xì cá nhân chưa được kiểm chứng/lưu trên server. Ví Tiến Lên online là ví riêng như bản trước; không dùng nó để mua đồ ở chợ.
- Mọi giá chỉ là tiền ảo trong game, vật phẩm mang tính trang trí (không tiêu hao khi cầm).

### Kiểm thử

Trong thư mục server:

    npm install
    npm test

Các bài kiểm thử gồm phân luồng chat, mã ngoại hình gửi qua WebSocket, mua đồ đủ/thiếu tiền, không mua trùng, trang bị ba ô, lọc dữ liệu không hợp lệ và khôi phục kho. Kiểm tra thêm trên trình duyệt: mua hàng, đổi/cất đồ, reload, chat, menu, vào quán cafe và mic.

## Đăng nhập và khu dân cư

- Đăng nhập bằng tên (tối đa 14 ký tự) và mật khẩu 6 số. Chưa có tài khoản thì bấm Đăng ký và nhập mật khẩu hai lần. Chơi qua máy chủ thì tên là duy nhất và mật khẩu được kiểm tra ở máy chủ.
- Tiền lì xì, nhiệm vụ và túi đồ lưu trên trình duyệt, riêng cho từng tài khoản. Đồ trong nhà được lưu thêm trên máy chủ để bạn bè nhìn thấy.
- Khu dân cư nằm cuối đường phía nam thành phố. Nhà chỉ hiện khi chủ nhà đang ở trong khu; chủ rời khu thì khách được đưa ra đường.
- Nhớ tắt máy chủ cũ và chạy lại `npm start` sau khi cập nhật.

## Đua xe máy

- Cổng đua nằm ở góc dưới bên phải Bến xe Miền Đông (Sài Gòn). Có mức dễ và mức khó, đua với máy hoặc với người chơi khác, tối đa 6 xe.
- Đua với người chơi: một người tạo phòng, những người khác vào từ danh sách phòng đang chờ (phải đứng ở bến xe). Chủ phòng chọn mức, bật tắt xe tự chạy rồi bấm Xuất phát. Nút Rủ mọi người gửi lời mời tới ai đang online.
- Đứng ở bến xe cạnh nhau thì vẫn nói chuyện bằng mic được trong lúc đua.
