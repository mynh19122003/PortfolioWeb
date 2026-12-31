# Phạm Ngô Minh Đạt · Portfolio

[Website](https://portfolio-mynh.vercel.app/) · [Tải CV](https://portfolio-mynh.vercel.app/cv-pham-ngo-minh-dat.pdf)

Dự án Nuxt 4, Vue 3 và Three.js. Dùng Node.js 22 và npm.

## Chạy trên máy

```sh
npm ci
npm run dev
```

Chạy `npm run build` rồi `npm start` để kiểm tra bản dựng cục bộ.

## Cập nhật

- Nội dung cá nhân, liên hệ, dự án và kinh nghiệm nằm trong `portfolio.config.ts`.
- Thay tệp `public/cv-pham-ngo-minh-dat.pdf` để cập nhật CV. Giữ tên này để các liên kết cũ tiếp tục hoạt động.
- Kiểm tra nút **Tải CV** trên trang chủ và trang giới thiệu. Tên tệp tải xuống được đặt trong `vercel.json`.
- Đưa thay đổi lên GitHub trước khi triển khai và kiểm tra bản xem trước trên Vercel. Sau khi phát hành, so sánh tệp tải từ trang chủ với bản trong kho.

## Khôi phục

Nhánh `backup/pre-nuxt-2026-12-31` lưu phiên bản Next.js trước khi đồng bộ. Muốn khôi phục phiên bản Nuxt, chọn commit tương ứng trong lịch sử Git, tạo nhánh từ commit đó và kiểm tra bản xem trước trước khi hợp nhất.
