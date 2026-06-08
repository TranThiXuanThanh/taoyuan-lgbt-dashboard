# Taoyuan LGBT Marriage Analytics Dashboard

Website phân tích dữ liệu hôn nhân đồng giới tại thành phố Đào Viên (桃園市), Đài Loan.

## Dữ liệu thật

Dữ liệu được lấy từ:
1. **File txt** trong thư mục `BigData/`: `3-63 桃園市15歲以上同性婚姻人口數按年齡分.txt` (nếu có nội dung)
2. **Dữ liệu mở Chính phủ Đài Loan** (MOI open data) — nguồn dự phòng

Chạy `npm run data` để tạo lại `public/data.json` từ dữ liệu.

## Chạy local (phát triển)

```bash
npm install
npm run data
npm run dev
```

## Tạo website tĩnh (không cần chạy code)

```bash
npm run deploy:copy
```

Thư mục `website/` sẽ chứa website hoàn chỉnh. Upload lên hosting để có địa chỉ web công khai.

### Cách đưa lên Internet (miễn phí)

**Netlify (dễ nhất):**
1. Vào https://app.netlify.com/drop
2. Kéo thả thư mục `website/` vào
3. Nhận link dạng `https://xxx.netlify.app`

**GitHub Pages:**
1. Push code lên GitHub
2. Settings → Pages → Source: GitHub Actions
3. Hoặc upload thư mục `website/` lên branch `gh-pages`

**Vercel:**
1. Vào https://vercel.com
2. Import project hoặc upload thư mục `website/`

## Tính năng

- Bản đồ khu vực 13 quận/huyện Đào Viên
- Bộ lọc: khu vực, tuổi, thu nhập, loại cặp đôi, năm
- Biểu đồ phân tích từ dữ liệu thật (3.474 hôn nhân đồng giới)
- Marketing Insights đa ngôn ngữ
- Ngôn ngữ: English (mặc định), Tiếng Việt, 繁體中文, 简体中文

## Cập nhật dữ liệu

1. Cập nhật file `.txt` trong `BigData/`
2. Chạy `npm run deploy:copy`
3. Upload lại thư mục `website/` lên hosting
