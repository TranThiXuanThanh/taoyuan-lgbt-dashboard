# Hướng dẫn đăng website lên Internet

Website đã được build sẵn trong thư mục **`website/`**.

Bạn **không cần chạy code** — chỉ cần upload thư mục này lên hosting.

## Cách nhanh nhất: Netlify Drop (miễn phí)

1. Mở trình duyệt: https://app.netlify.com/drop
2. Kéo thả toàn bộ thư mục `website` vào trang
3. Đợi vài giây → nhận link dạng `https://ten-ngau-nhien.netlify.app`
4. Copy link đó và chia sẻ — ai cũng truy cập được

## Cập nhật dữ liệu từ file .txt

1. Điền dữ liệu vào file:
   `3-63 桃園市15歲以上同性婚姻人口數按年齡分.txt`
2. Mở terminal trong `lgbt-marriage-dashboard`:
   ```bash
   npm run deploy:copy
   ```
3. Upload lại thư mục `website/` lên Netlify

> **Lưu ý:** File .txt hiện đang trống. Hệ thống tự dùng dữ liệu mở Chính phủ Đài Loan (3.474 hôn nhân đồng giới tại Đào Viên).

## Các nền tảng khác

| Nền tảng | Cách làm |
|----------|----------|
| **Vercel** | https://vercel.com → Import → chọn thư mục `website` |
| **GitHub Pages** | Upload `website/` lên repo → Settings → Pages |
| **Cloudflare Pages** | https://pages.cloudflare.com → Upload folder |

## Dữ liệu thật đang dùng

- Nguồn: Bộ Nội vụ Đài Loan (內政部開放資料)
- Tổng: **3.474** hôn nhân đồng giới tại 13 quận/huyện Đào Viên
- Nhóm tuổi chủ lực: **30–44** (2.395 người, ~69%)
- Xu hướng: tăng trưởng liên tục từ 2020–2025
