# Báo cáo QA cuối — Phase 11

Ngày kiểm thử: 2026-08-11  
Dự án: `our-two-years`  
Phạm vi: bản production cục bộ, dữ liệu thật đã tích hợp trong Phase 10  
Triển khai: website đã có deployment trên Vercel; bản cleanup đang chờ push tại thời điểm cập nhật báo cáo

## Kết luận

Bốn route `/`, `/story`, `/gallery` và `/finale` tải thành công trong bản production cục bộ. Không phát hiện lỗi console, ảnh hỏng, ảnh bị kéo méo, tràn ngang ở viewport mặc định, audio trùng lặp hoặc lỗi phối hợp giữa nhạc nền và video.

Không có lỗi chức năng nào trong Phase 11 cần sửa mã nguồn. Các mục chưa thể xác nhận trực tiếp được giữ nguyên trạng thái chưa hoàn thành trong checklist thay vì đánh dấu đạt thiếu bằng chứng.

## Môi trường

- Next.js `16.3.0`, React `19.2.8`, TypeScript `5.9.3`.
- Windows, máy chủ production cục bộ tại `http://127.0.0.1:3001`.
- Codex in-app Chromium, viewport thực tế `1280 × 720` (`1265px` document client width).
- Dữ liệu thật: 15 mốc, 25 ảnh WebP, 4 câu hỏi, 4 bài playlist, thư cuối và video 15 giây.

## Kết quả chức năng

| Khu vực | Kết quả | Bằng chứng |
| --- | --- | --- |
| Các route chính | Đạt | Cả bốn route render; không có console error. |
| Trang mở đầu | Đạt | Tiêu đề, mô tả, tên `Cá & Hói`, ngày `19.08.2024` và `noindex, nofollow` đúng dữ liệu. |
| Nhạc nền | Đạt | Fresh load im lặng; click `Open our story` phát nhạc; chỉ có một `<audio>`; toggle pause/resume hoạt động. |
| Nhạc qua điều hướng | Đạt | Thời gian audio tiếp tục tăng từ `/story` sang `/gallery`; instance vẫn là một. |
| Mở trực tiếp `/story` | Đạt | Không phát nhạc tự động; không có lỗi autoplay chưa xử lý. |
| Timeline | Đạt | 15 mốc, 24 ảnh dùng trong timeline và 4 cụm câu hỏi render từ dữ liệu thật. |
| Câu hỏi | Đạt một phần | Click cập nhật `aria-pressed` và phản hồi; điều khiển là native button. Công cụ browser không phát được Tab/Space ổn định nên mục keyboard riêng vẫn để mở. |
| Gallery | Đạt | 25 ảnh tải đủ, không ảnh hỏng hoặc bị kéo méo. |
| Lightbox | Đạt | Arrow Right chuyển `01 / 25` sang `02 / 25`; Escape đóng và trả focus về thẻ nguồn. |
| Playlist | Đạt | Mở được, Escape đóng và trả focus về nút mở. |
| Finale | Đạt | Video local sẵn sàng, 1080 × 1920, thời lượng 15 giây, poster đúng và không có media error. |
| Video và nhạc | Đạt | Khi video chạy, audio dừng và nút nhạc chuyển sang trạng thái vô hiệu hóa; khi pause video, audio tiếp tục từ trạng thái trước đó. |
| Tài nguyên ảnh | Đạt | Full-page pass tải đủ 24 ảnh timeline và 25 ảnh gallery; không có ảnh incomplete/broken. |

## Responsive và reduced motion

- Layout desktop `1280 × 720` không tràn ngang trên cả bốn route; ảnh giữ đúng tỷ lệ và `object-fit` phù hợp.
- Mã giao diện có breakpoint riêng cho opening, story, gallery, finale và music dock; có `clamp()` cho typography và khoảng cách, đồng thời giữ `min-width: 320px` ở lớp toàn cục.
- CSS và logic đều có nhánh `prefers-reduced-motion: reduce`; automated test bảo vệ các nhánh này.
- Capability đặt viewport của trình duyệt trong app đã chấp nhận lệnh nhưng vẫn trả viewport `1280 × 720`; Chrome ngoài không kết nối được. Vì vậy kiểm thử trực tiếp mới ở `375/390`, `768`, `1024` và `1440` không được đánh dấu đạt trong checklist Phase 11. Báo cáo Phase 8 trước đó đã xác nhận `390 × 844` trên cùng hệ thống layout, nhưng Phase 11 không dùng kết quả cũ để thay cho kiểm thử lại dữ liệu thật.

### Cập nhật Phase J — 13/08/2026

Khả năng viewport đã hoạt động đúng trong lần kiểm tra cleanup. Opening được kiểm tra trực tiếp ở `375 × 812`, `390 × 844`, `768 × 1024`, `1024 × 768` và `1440 × 900`. Cả năm kích thước đều trả đúng viewport yêu cầu, không tràn ngang, tên `Cá & Hói` nằm trọn trong khung, CTA hiển thị và không có ảnh vỡ. Ngày 13/08/2026, người dùng xác nhận đã duyệt thêm story, gallery và finale ở các nhóm viewport mục tiêu; checklist responsive được đánh dấu đạt.

Người dùng cũng xác nhận đã hoàn tất lượt keyboard-only cho các câu hỏi timeline và lượt quan sát toàn bộ hành trình với reduced motion bật ở cấp hệ điều hành/trình duyệt. Hai hạng mục này được đánh dấu đạt ngày 13/08/2026.

Các kiểm tra production khác sau cleanup cũng đạt: một audio instance xuyên route, double-click không tạo audio trùng, direct `/story` không autoplay, gallery đủ 25 ảnh, lightbox đóng bằng Escape, finale dùng đúng media đã rename, video pause/resume phối hợp đúng với nhạc và console không có warning/error.

## Các mục còn mở trước quyết định triển khai

- Kiểm tra fallback video hỏng/mất file bằng môi trường có network/media failure emulation.

Privacy/content sign-off đã được người dùng xác nhận ngày 13/08/2026: GitHub repository đang public, website đã deploy trên Vercel, và người dùng đồng ý tiếp tục công khai media cũng như commit/push bản cleanup lên `main`.

## Lệnh xác thực

Kết quả cuối được ghi sau khi chạy lại:

```text
npm ci             PASS — 360 packages
npm run lint       PASS
npm run typecheck  PASS
npm test           PASS — 9/9
npm run build      PASS — 4 route chính được prerender tĩnh
```

## Ghi chú phạm vi

- Không cài dependency mới.
- Không khởi tạo Git cục bộ, không liên kết remote GitHub, không commit, không push.
- Không triển khai và không bắt đầu Phase 12.
