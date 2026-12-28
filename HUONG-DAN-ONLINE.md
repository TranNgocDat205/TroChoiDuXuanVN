# Chạy bản online

Cần Node.js 22.13 trở lên.

    cd server
    npm install
    npm start

Mở http://localhost:3000. Máy khác cùng Wi-Fi mở http://<IP máy bạn>:3000.
Thử 4 người trên một máy: mở 4 cửa sổ với địa chỉ /?1, /?2, /?3, /?4.

Database là file `server/data.db` (tự tạo): bảng `players` (tên, ví online, số ván thắng) và `games` (lịch sử ván).

Đưa lên mạng: cần host chạy được Node và giữ được WebSocket (Render, Railway, VPS...). GitHub Pages không chạy được server.
Host không có ổ đĩa lưu lâu dài sẽ mất database khi khởi động lại; trỏ biến môi trường `DB` vào ổ đĩa bền.
