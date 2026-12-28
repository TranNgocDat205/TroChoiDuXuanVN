# Chạy bản online

Cần Node.js 22.13 trở lên.

    cd server
    npm install
    npm start

Mở http://localhost:3000. Máy khác cùng Wi-Fi mở http://<IP máy bạn>:3000.
Thử 4 người trên một máy: mở 4 cửa sổ với địa chỉ /?1, /?2, /?3, /?4.

Mức cược: người đứng đầu phòng (ghi "Chủ phòng") được chọn từ 1.000đ đến 1.000.000đ (chẵn nghìn) giữa các ván. Đổi mức cược thì mọi người phải bấm Sẵn sàng lại. Chủ phòng rời đi thì người kế tiếp lên thay.

Mic: bấm "Bật mic" trong phòng. Trình duyệt chỉ cho dùng mic ở `https://` hoặc `localhost`, nên máy khác mở `http://<IP>:3000` sẽ nghe được nhưng không nói được; muốn nói phải chạy qua HTTPS (host như Render, Railway đã có sẵn). Server chỉ chuyển tín hiệu, âm thanh đi thẳng giữa các máy (WebRTC, STUN của Google). Một số mạng di động hoặc mạng công ty chặn kết nối thẳng, khi đó cần máy chủ TURN, khai báo khi chạy server:

    TURN_URL=turn:ten-may-chu:3478 TURN_USER=ten TURN_PASS=matkhau npm start

Để trễ thấp, đặt server (và TURN) ở gần người chơi, ví dụ Singapore cho người chơi ở Việt Nam. Nên đeo tai nghe để tiếng không vọng lại.

Mic khi đi dạo: nút "Mic: tắt/bật" trên thanh trên cùng, dùng được ở mọi nơi trong game. Người đứng cùng khu vực nghe theo khoảng cách: trong khoảng 160 (chừng 2 thân người) nghe rõ hoàn toàn, xa hơn nhỏ dần và hết hẳn ở 480 (khoảng nửa màn hình). Vừa bật mic thì có vòng tròn quanh chân cho thấy tầm nghe. Chưa bật mic vẫn nghe được người khác. Đang ngồi bàn cafe hoặc trong phòng Tiến Lên thì chỉ người cùng bàn, cùng phòng nghe thấy. Muốn đổi tầm nghe: sửa `RO`, `XA` trong `online.js` và `NOI`, `GIU` trong `server/server.js` (`NOI` và `GIU` phải lớn hơn `XA`).

Nhạc nền: bấm nút nốt nhạc trên thanh trên cùng để chọn bản, chỉnh âm lượng, tắt, hoặc phát lần lượt. Mỗi người tự chọn trên máy mình. Nhạc nhỏ lại khi đang nối tiếng với người bật mic, và ngừng khi xem video ở sân khấu. Thêm nhạc riêng: chép file .mp3 vào thư mục `nhac/` rồi khai báo trong `nhac/danh-sach.js` (có hướng dẫn trong file). Chỉ dùng nhạc bạn có quyền sử dụng; đưa file lên GitHub công khai cũng là phát tán.

Quán cafe: vào "Cafe Quê" trong làng, lại gần một trong 6 bàn rồi bấm "Ngồi bàn". Ai trong quán cũng thấy bàn nào đang có ai ngồi. Bấm "Mời bạn" để mời người đang online vào bàn mình (tối đa 4 người một bàn). Ngồi vào bàn sẽ thấy quán theo góc nhìn thứ nhất, những người cùng bàn ngồi đối diện và hai bên. Menu nước hiện lên màn hình, tiền trừ vào ví online (trà đá 3.000đ, đắt nhất là sinh tố bơ 35.000đ). Không đủ tiền thì xin ly trà đá của người cùng bàn đã gọi nước; họ bấm "Cho luôn" là có, mỗi ly đã gọi cho được một lần. Gọi món xong khoảng 10 giây nhân viên bưng nước ra. Mic chỉ truyền giữa những người cùng bàn. Mỗi lúc chỉ ngồi bàn cafe hoặc phòng Tiến Lên.

Database là file `server/data.db` (tự tạo): bảng `players` (tên, ví online, số ván thắng) và `games` (lịch sử ván).

Đưa lên mạng: cần host chạy được Node và giữ được WebSocket (Render, Railway, VPS...). GitHub Pages không chạy được server.
Host không có ổ đĩa lưu lâu dài sẽ mất database khi khởi động lại; trỏ biến môi trường `DB` vào ổ đĩa bền.
