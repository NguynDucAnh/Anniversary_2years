# Kiểm kê repository và phương án lưu trữ media

Ngày kiểm kê: 12/08/2026
Phạm vi: Phase A đến Phase H, chỉ đọc ngoại trừ việc tạo báo cáo này.
Trạng thái: chưa thực hiện cleanup, tối ưu, đổi tên, di chuyển, xóa, commit, push hoặc deploy.

## 1. Tóm tắt điều hành

Repository hiện đã có cấu trúc Next.js App Router tương đối gọn, dùng npm, TypeScript, CSS Modules/Tailwind CSS 4 và một lớp nội dung JSON tập trung. Bốn route đang tồn tại là `/`, `/story`, `/gallery` và `/finale`. Dữ liệu thật được nạp duy nhất từ `src/data/content/`; `src/data/demo/` là bộ tham chiếu lưu trữ và không được import vào production.

Số đo thực tế:

- 25 ảnh timeline/gallery: **6.819.240 byte (6,50 MiB)**.
- 1 poster video: **88.060 byte (0,08 MiB)**.
- 1 MP3 nền: **3.541.121 byte (3,38 MiB)**.
- 1 video cuối: **23.937.446 byte (22,83 MiB)**.
- Toàn bộ `public`: **34.395.189 byte (32,80 MiB)**.
- Working tree triển khai được tại thời điểm đo trước khi tạo báo cáo, đã loại `.git`, `.next`, `node_modules`, cache và file TypeScript sinh ra: **34.906.067 byte (33,29 MiB)**.

Các số đo đều nằm trong mục tiêu của dự án. Không có media chính nào trùng nội dung theo SHA-256; không có file nào gần 50 MB hoặc chạm giới hạn 100 MB của GitHub. Video 22,83 MiB vẫn nằm trong ngưỡng chấp nhận local 15–25 MB. Vì website chỉ dành cho hai người và tổng dự án nhỏ, khuyến nghị rõ ràng là **Option 1: giữ toàn bộ media local trong `public`**. Chưa cần Vercel Blob, Git LFS hay dịch vụ media ngoài.

Rủi ro chính là quyền riêng tư: media trong `public` có URL trực tiếp; `noindex` không phải xác thực; và media đã nằm trong commit Git hiện tại. Nếu repository hoặc deployment công khai, người biết URL có thể tải nội dung.

## 2. Phạm vi và phương pháp

Đã kiểm tra:

- `AGENTS.md`, Git branch/status/remote và lịch sử Git.
- `package.json`, lockfile, Next.js, TypeScript, PostCSS/Tailwind, ESLint.
- `.gitignore`, sự tồn tại của `.vercelignore`, tên biến trong `.env.example`.
- `src/app`, `src/components`, `src/data`, `src/lib`, `src/types`, `tests`, `docs`, `public`.
- Tất cả ảnh, video và audio theo phần mở rộng được yêu cầu.
- Kích thước ảnh bằng `sharp.metadata()` có sẵn trong dependency tree; không cài package mới.
- Audio bằng header MP3 và thuộc tính Windows Shell; video bằng phân tích container MP4 tại chỗ.
- SHA-256 đầy đủ cho media và toàn bộ file trong `public`.
- Blob lớn trong toàn bộ lịch sử Git bằng `git rev-list` và `git cat-file`.
- Tham chiếu trong code, JSON, test và tài liệu bằng tìm kiếm tĩnh.

Không đọc hoặc ghi giá trị secret. Không ghi lại giá trị metadata cá nhân. Không truy cập hay thay đổi tài nguyên GitHub/Vercel bên ngoài.

## 3. Cấu trúc dự án hiện tại

```text
project/
├── docs/
├── public/
│   ├── media/
│   │   ├── audio/
│   │   ├── decorations/
│   │   ├── images/
│   │   ├── placeholders/
│   │   ├── posters/
│   │   └── video/
│   └── *.svg
├── src/
│   ├── app/
│   │   ├── finale/
│   │   ├── gallery/
│   │   ├── story/
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── data/
│   │   ├── content/
│   │   └── demo/
│   ├── lib/
│   ├── styles/
│   └── types/
├── tests/
├── .env.example
├── .gitignore
├── next.config.ts
├── package-lock.json
├── package.json
└── tsconfig.json
```

Nhận xét:

- Package manager: **npm**, xác định bởi `package-lock.json`.
- Next.js: **16.3.0 App Router**; React 19.2.8; TypeScript 5.9.3.
- Tailwind không có `tailwind.config.*`; Tailwind 4 được nạp từ `src/app/globals.css` qua PostCSS.
- `next.config.ts` chưa có cấu hình tùy chỉnh đáng kể.
- `.vercelignore` chưa tồn tại.
- Chỉ có `.env.example`; tên biến công khai duy nhất là `NEXT_PUBLIC_NOINDEX`.
- `.next`, `node_modules`, `next-env.d.ts` và `tsconfig.tsbuildinfo` tồn tại local nhưng được ignore đúng và không bị track.
- Không thấy generated folder hay cache vô tình được track.

## 4. Trạng thái Git working tree

Branch hiện tại: `main`, theo dõi `origin/main`. Lịch sử có 1 commit.

Trước khi tạo báo cáo, working tree đã có các thay đổi của người dùng:

```text
 D public/media/images/2025-08-27-birthday-first-together-01.webp
 M src/components/finale/FinaleExperience.module.css
 M src/components/finale/FinaleExperience.tsx
 M src/components/opening/OpeningExperience.module.css
 M src/components/opening/OpeningExperience.tsx
 M src/components/story/StoryTimeline.tsx
 M src/data/content/gallery.json
 M src/data/content/memories.json
 M src/data/content/site.json
 M src/data/demo/site.json
 M src/types/site.ts
?? public/media/images/2024-08-27-birthday-first-together-01.webp
```

File ảnh ngày 27/08 đang là một rename chưa stage: blob Git của file cũ và file mới giống hệt nhau. Audit không sửa hoặc loại bỏ bất kỳ thay đổi nào trong danh sách trên.

## 5. Kiến trúc nội dung và route

| Hạng mục | Kết quả |
| --- | --- |
| Route hiện có | `/`, `/story`, `/gallery`, `/finale` |
| Điểm nạp nội dung | `src/lib/content.ts` |
| Dữ liệu production | 6 JSON trong `src/data/content/` |
| Dữ liệu demo | 6 JSON trong `src/data/demo/`, không được production import |
| Media path production | Lưu trong `gallery.json`, `playlist.json`, `finale.json` |
| Import media trực tiếp trong component | Không |
| URL media từ xa trong dữ liệu/code active | Không |
| Placeholder active | Không |
| Music instance | Một `<audio>` duy nhất trong `MusicProvider` gắn ở root layout |
| Video | Một `<video>` trong finale, nguồn local |

`next/font/google` cần tải font ở thời điểm build, nhưng không có ảnh/audio/video runtime nào phụ thuộc URL từ xa. Tất cả ảnh active dùng `next/image`; media thiếu hoặc lỗi có fallback trong UI.

### 5.1 Kiểm tra tài nguyên không dùng

| Loại | Kết quả tĩnh |
| --- | --- |
| Component | `RoutePlaceholder.tsx`, `Modal.tsx`, `SectionHeading.tsx` không có importer; `ui/index.ts` là barrel không được import |
| Data | Cả 6 JSON `content` đều được nạp; 6 JSON `demo` chỉ là archive, không phải dữ liệu runtime |
| Style | Mọi file `*.module.css` đều có component import; không phát hiện class cấp cao mồ côi bằng đối chiếu `styles.<class>` |
| Lib/type | Các helper trong `src/lib` và type modules đều có đường sử dụng/export active |
| Dependency | Không có package nào đủ bằng chứng để loại bỏ; xem mục 13.9 |

## 6. Kiểm kê media chính

Quy ước cột:

- `G`: `src/data/content/gallery.json`; `M`: timeline qua media ID; `O`: opening; `A`: playlist/audio; `F`: finale.
- SHA trong bảng được rút gọn để dễ đọc; kiểm tra trùng dùng toàn bộ SHA-256.
- `Meta: sạch` nghĩa là `sharp` không thấy EXIF, ICC, IPTC hoặc XMP trong ảnh.
- Tất cả các hàng media chính đều có `Trùng: không`.

### 6.1 Ảnh timeline và gallery

| File hiện tại | Dung lượng | Kích thước | Ref | SHA-256 rút gọn | Tên file | Metadata | Trùng |
| --- | ---: | ---: | --- | --- | --- | --- | --- |
| `public/media/images/2024-mid-first-meeting-shancha-01.webp` | 92.274 B | 830×1800 | G, M | `18b205635f7d` | ASCII/kebab; ngày chưa đầy đủ | sạch | không |
| `public/media/images/2024-07-da-lat-first-trip-01.webp` | 470.084 B | 1350×1800 | G, M | `694969a1214c` | ASCII/kebab; chỉ có tháng | sạch | không |
| `public/media/images/2024-07-da-lat-first-trip-02.webp` | 458.992 B | 1350×1800 | G, M | `edd24298b86c` | ASCII/kebab; chỉ có tháng | sạch | không |
| `public/media/images/2024-07-da-lat-first-trip-03.webp` | 408.660 B | 1350×1800 | G, M | `2550b14dfd49` | ASCII/kebab; chỉ có tháng | sạch | không |
| `public/media/images/2024-08-27-birthday-first-together-01.webp` | 365.394 B | 1013×1800 | G, M | `4e47db852be5` | đạt quy ước đầy đủ | sạch | không |
| `public/media/images/2025-01-birthday-first-together-01.webp` | 249.510 B | 1013×1800 | G, M | `22da1365ad4f` | thiếu ngày 15 | sạch | không |
| `public/media/images/2025-02-tet-photos-01.webp` | 555.130 B | 1350×1800 | G, M | `0113f5e5e536` | chỉ có tháng | sạch | không |
| `public/media/images/2025-02-tet-photos-02.webp` | 497.850 B | 1350×1800 | G, M | `6961b09a5191` | chỉ có tháng | sạch | không |
| `public/media/images/2025-03-learning-to-listen-01.webp` | 243.406 B | 1013×1800 | G, M | `1d54847534e5` | chỉ có tháng | sạch | không |
| `public/media/images/2025-04-da-lat-spontaneous-01.webp` | 344.014 B | 1350×1800 | G, M | `6361821d1265` | chỉ có tháng | sạch | không |
| `public/media/images/2025-05-surprise-gift-01.webp` | 241.172 B | 1350×1800 | G, M | `86f5259c0e31` | thiếu ngày 29 | sạch | không |
| `public/media/images/2025-06-to-08-one-year-01.webp` | 263.116 B | 1800×1350 | G, M | `e85a8770e138` | tên theo khoảng; có ngày thật | sạch | không |
| `public/media/images/2025-06-to-08-one-year-02.webp` | 37.108 B | 830×1800 | G, M | `f7be41fcec65` | tên theo khoảng; có ngày thật | sạch | không |
| `public/media/images/2025-06-to-08-one-year-03.webp` | 95.400 B | 1350×1800 | G, M | `e81c84926134` | tên theo khoảng; có ngày thật | sạch | không |
| `public/media/images/2025-08-20-da-lat-after-anniversary-01.webp` | 264.494 B | 1013×1800 | G, M | `868692653746` | đạt quy ước đầy đủ | sạch | không |
| `public/media/images/2025-08-late-da-lat-rain-01.webp` | 211.184 B | 960×1280 | G, M | `7d627a7e6b66` | mốc cuối tháng, chưa có ngày | sạch | không |
| `public/media/images/2025-08-late-da-lat-rain-02.webp` | 80.936 B | 960×1280 | G, M | `0b244ffac539` | mốc cuối tháng, chưa có ngày | sạch | không |
| `public/media/images/2025-12-holiday-season-01.webp` | 230.446 B | 1350×1800 | G, M | `31aa8fd8bd46` | chỉ có tháng | sạch | không |
| `public/media/images/2025-12-holiday-season-02.webp` | 192.880 B | 1350×1800 | G, M, O | `b7b1947bb991` | cuối năm, chưa có ngày | sạch | không |
| `public/media/images/2025-12-holiday-season-03.webp` | 100.652 B | 1800×1200 | G, M | `065e266c7134` | cuối năm, chưa có ngày | sạch | không |
| `public/media/images/2026-01-birthday-second-together-01.webp` | 262.194 B | 1350×1800 | G, M | `97d8a51b9ee4` | thiếu ngày 15 | sạch | không |
| `public/media/images/2026-02-03-small-dates-01.webp` | 215.914 B | 1200×1800 | G, M | `db633f50f929` | dễ bị hiểu sai là 03/02 | sạch | không |
| `public/media/images/2026-02-03-small-dates-02.webp` | 235.366 B | 1350×1800 | G, M | `002f4286090a` | dễ bị hiểu sai là 03/02 | sạch | không |
| `public/media/images/2026-05-06-year-two-journeys-01.webp` | 270.316 B | 1350×1800 | G, M | `68df9cb0a18c` | dễ bị hiểu sai là 06/05 | sạch | không |
| `public/media/images/2026-05-06-year-two-journeys-02.webp` | 432.748 B | 1350×1800 | G, M | `3f556ac03d0e` | dễ bị hiểu sai là 06/05 | sạch | không |

Kết quả: cả 25 file đều tồn tại, kích thước thật khớp `gallery.json`, đều được gallery và một memory tham chiếu; `media-19` còn được opening dùng. Hai ảnh vượt mục tiêu mềm 200–600 KB không đáng kể: file lớn nhất 555.130 byte vẫn dưới 600 KB. Một số ảnh nhỏ hơn 200 KB, nhưng đây không phải lỗi nếu chất lượng hiển thị đã đạt.

### 6.2 Poster, audio và video

| File hiện tại | Loại/kỹ thuật | Dung lượng | Kích thước/thời lượng | Ref | SHA-256 rút gọn | Metadata | Trùng |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| `public/media/posters/final-video-poster.webp` | WebP | 88.060 B | 1920×1080 | F | `7f46307dbc30` | sạch | không |
| `public/media/audio/background-music.mp3` | MP3, 256 kb/s | 3.541.121 B | khoảng 110,65 giây | A | `b909edf23907` | Có ID3; xem mục audio | không |
| `public/media/video/final-video.mp4` | MP4, AVC/H.264 + AAC | 23.937.446 B | 1080×1920, 15,00 giây, khoảng 12,77 Mb/s toàn file | F | `abaf76c7ddc9` | Có timestamp container; xem mục video | không |

### 6.3 File tĩnh phụ ngoài kiểm kê media chính

| Nhóm | Trạng thái |
| --- | --- |
| `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` | Không có tham chiếu; asset starter Next.js |
| `public/media/placeholders/placeholder-hero.svg` | Không active; được demo và tài liệu tham chiếu |
| `placeholder-landscape-01.svg`, `placeholder-portrait-01.svg`, `placeholder-square-01.svg`, `placeholder-video-poster.svg` | Không active; được demo tham chiếu |
| `placeholder-missing-image.svg` | Không có tham chiếu trong code, demo hoặc tài liệu |
| `.gitkeep` trong `audio`, `images`, `posters`, `decorations` | Không có tham chiếu; bốn file giống hệt SHA-256; ba thư mục đã có file thật, `decorations` chưa dùng |

## 7. Dung lượng và 20 file lớn nhất

| Hạng mục | Số file | Byte | MiB |
| --- | ---: | ---: | ---: |
| Ảnh timeline/gallery | 25 | 6.819.240 | 6,50 |
| Poster | 1 | 88.060 | 0,08 |
| Toàn bộ raster image | 26 | 6.907.300 | 6,59 |
| Audio | 1 | 3.541.121 | 3,38 |
| Video | 1 | 23.937.446 | 22,83 |
| Toàn bộ `public` | 43 | 34.395.189 | 32,80 |
| Working tree loại cache, trước báo cáo | 124 | 34.906.067 | 33,29 |

| # | File | Byte |
| ---: | --- | ---: |
| 1 | `public/media/video/final-video.mp4` | 23.937.446 |
| 2 | `public/media/audio/background-music.mp3` | 3.541.121 |
| 3 | `public/media/images/2025-02-tet-photos-01.webp` | 555.130 |
| 4 | `public/media/images/2025-02-tet-photos-02.webp` | 497.850 |
| 5 | `public/media/images/2024-07-da-lat-first-trip-01.webp` | 470.084 |
| 6 | `public/media/images/2024-07-da-lat-first-trip-02.webp` | 458.992 |
| 7 | `public/media/images/2026-05-06-year-two-journeys-02.webp` | 432.748 |
| 8 | `public/media/images/2024-07-da-lat-first-trip-03.webp` | 408.660 |
| 9 | `public/media/images/2024-08-27-birthday-first-together-01.webp` | 365.394 |
| 10 | `public/media/images/2025-04-da-lat-spontaneous-01.webp` | 344.014 |
| 11 | `public/media/images/2026-05-06-year-two-journeys-01.webp` | 270.316 |
| 12 | `public/media/images/2025-08-20-da-lat-after-anniversary-01.webp` | 264.494 |
| 13 | `public/media/images/2025-06-to-08-one-year-01.webp` | 263.116 |
| 14 | `public/media/images/2026-01-birthday-second-together-01.webp` | 262.194 |
| 15 | `public/media/images/2025-01-birthday-first-together-01.webp` | 249.510 |
| 16 | `public/media/images/2025-03-learning-to-listen-01.webp` | 243.406 |
| 17 | `public/media/images/2025-05-surprise-gift-01.webp` | 241.172 |
| 18 | `package-lock.json` | 237.182 |
| 19 | `public/media/images/2026-02-03-small-dates-02.webp` | 235.366 |
| 20 | `public/media/images/2025-12-holiday-season-01.webp` | 230.446 |

Lịch sử Git có 1 commit. Blob lớn nhất trong toàn lịch sử là video 23.937.446 byte, tiếp theo là MP3 3.541.121 byte. Không có blob gần 50 MB. File ảnh đang rename vẫn là cùng một blob trong Git, không phải bản sao nội dung mới.

## 8. Phân tích ba phương án lưu trữ

### Option 1 — Toàn bộ media local

Ưu điểm:

- Đơn giản nhất: không có token, SDK, database, bucket hoặc quy trình upload riêng.
- JSON hiện đã tham chiếu đường dẫn `/media/...`; không cần đổi kiến trúc.
- Tổng `public` chỉ 32,80 MiB; toàn dự án khoảng 33,29 MiB tại thời điểm đo trước báo cáo.
- 25 ảnh đã tối ưu còn 6,50 MiB; MP3 3,38 MiB; video 22,83 MiB.
- Phù hợp lưu lượng chỉ hai người và dễ backup cùng một repository.

Nhược điểm/rủi ro:

- Mỗi thay đổi binary làm Git history tăng; Git không delta tốt cho media đã nén.
- Nếu repository công khai, người khác có thể tải media và audio từ Git history.
- File trong `public` có URL trực tiếp. Theo tài liệu Next.js 16.3.0 tại chỗ, asset `public` mặc định dùng `Cache-Control: public, max-age=0`; với hai người xem đây không phải trở ngại đáng kể.
- Video chiếm phần lớn dung lượng; nếu thay nhiều phiên bản, lịch sử Git sẽ tăng nhanh.

Đánh giá: **phù hợp nhất hiện tại**.

### Option 2 — Ảnh/audio local, video external

Ưu điểm:

- Repository giảm khoảng 22,83 MiB ở trạng thái hiện tại.
- Thay video không làm Git history tăng thêm blob lớn.
- Dịch vụ blob/CDN có thể tối ưu byte-range và cache video tốt hơn.

Chi phí/độ phức tạp:

- Cần tạo storage, token/env, quy trình upload, URL ổn định và xử lý quota/cost.
- Cần kiểm tra CORS, byte-range, quyền tải, fallback và môi trường Preview/Production.
- Một URL blob công khai vẫn không phải là quyền riêng tư.
- Video hiện chỉ 22,83 MiB, chưa đủ lớn để biện minh cho hạ tầng mới.

Đánh giá: **phương án dự phòng** nếu video tương lai tăng đáng kể trên 25 MB, thay đổi thường xuyên, hoặc Git history bắt đầu phình nhanh. Audit không tạo Vercel Blob.

### Option 3 — Toàn bộ media external

Lợi ích chính là repository rất nhỏ và media có CDN riêng, nhưng đổi lại phải quản lý nhiều object, URL, quyền truy cập, cache, lỗi mạng, CORS và quota. Với 25 ảnh, một MP3, một video và chỉ hai người xem, đây là độ phức tạp không cần thiết.

Đánh giá: **không khuyến nghị** theo số đo hiện tại.

### Khuyến nghị cuối

Chọn **Option 1**:

- Images: local trong `public/media/images/`.
- Audio: local trong `public/media/audio/`.
- Video: local trong `public/media/video/`.
- Poster: local trong `public/media/posters/`.
- Original files: giữ ở kho riêng ngoài repository; chỉ commit derivative đã tối ưu.

## 9. Quyết định audio

Nguồn hiện tại được phân loại là **local MP3**. Code dùng đúng một `<audio>` global trong `MusicProvider`, mount từ root layout, loop, preload metadata, volume 0,3 và chỉ phát sau tương tác. Không có URL Spotify/YouTube/SoundCloud/Epidemic hoặc webpage link được đưa vào `<audio>`.

Số đo 3,38 MiB, khoảng 110,65 giây, 256 kb/s nằm dưới mục tiêu 8–10 MB. Vì vậy nên **giữ local**; không cần Vercel storage và không dùng playlist link thay cho audio nền.

Giới hạn xác minh:

- Repository không có `docs/music-license-notes.md`.
- Audit không thể tự xác nhận giấy phép hoặc quyền phân phối công khai; README chỉ mô tả file là licensed.
- MP3 có ID3 frames loại `TENC`, `TXXX`, `TDRC`, `TSSE`. Báo cáo không ghi giá trị các field này. Chúng có thể không cần thiết khi phát web và nên được xem xét strip trên một bản sao sau khi người dùng duyệt; không sửa track trong audit.
- Không đưa hóa đơn, order ID, tài khoản hoặc chứng từ license vào repository công khai.

Nếu cần ghi chú license, chỉ tạo file text tối giản chứa tên bài, nghệ sĩ, nguồn, ngày tải, loại license và nơi lưu chứng từ riêng; không commit chứng từ thật.

## 10. Quyết định video

Video local là MP4 dọc 1080×1920, AVC/H.264 + AAC, dài khoảng 15 giây, 22,83 MiB. Đây là file lớn nhất nhưng vẫn dưới mục tiêu mềm 25 MB và dưới xa ngưỡng 50/100 MB. Với hai lượt xem, giữ local là hợp lý.

Container có timestamp kỹ thuật. Báo cáo không ghi giá trị timestamp. Nếu cần giảm metadata hoặc dung lượng, phải tạo bản sao re-encode, so sánh hình/âm và chỉ thay sau phê duyệt. Không cần nén trong Phase A–H.

Điều kiện chuyển sang Vercel Blob sau này:

- Video mới lớn đáng kể hơn 25 MB.
- Video bị thay thường xuyên làm Git history tăng nhanh.
- Kiểm thử thực tế cho thấy tải/seek qua Vercel static asset không đạt.

## 11. Rà soát quyền riêng tư

| Hạng mục | Kết quả |
| --- | --- |
| Visibility GitHub | Người dùng xác nhận repository đang public ngày 13/08/2026 |
| Vercel URL | Người dùng xác nhận website đã deploy; không có authentication trong repo nên URL vẫn truy cập được với người biết URL |
| `noindex` | Root metadata mặc định `noindex, nofollow`, trừ khi `NEXT_PUBLIC_NOINDEX` đúng bằng `false` lúc build |
| `robots.ts`/`robots.txt` | Không có |
| Sitemap | Không có |
| Authentication/middleware | Không có |
| Client-side content | Nội dung cá nhân, ngày và vị trí được render/serialize cho trình duyệt; không phải secret |
| Media trực tiếp | Mọi file trong `public` có thể truy cập bằng URL tương ứng |
| EXIF ảnh | Không thấy EXIF/ICC/IPTC/XMP trong 26 WebP |
| Audio/video metadata | Có ID3/timestamp kỹ thuật cần cân nhắc nếu muốn tối thiểu hóa metadata |
| Tên file | Một số tên chứa ngày, sự kiện và địa điểm khái quát; không có địa chỉ riêng cụ thể trong filename |

Cảnh báo quan trọng:

- “Chỉ hai người xem” không tự làm site riêng tư.
- `noindex` chỉ giảm khả năng xuất hiện trên công cụ tìm kiếm, không chặn truy cập.
- Password viết hoàn toàn ở client không phải access control mạnh.
- Nếu cần riêng tư nghiêm ngặt, phải đánh giá authentication phía server hoặc Vercel Deployment Protection riêng; không triển khai trong audit này.
- Media đã có trong commit Git đầu tiên. Xóa ở commit tương lai không xóa blob khỏi lịch sử. Audit không đề xuất rewrite history vì phạm vi cấm thao tác đó.
- Cần xác nhận visibility repository và quyền truy cập deployment trực tiếp trên GitHub/Vercel trước lần phát hành tiếp theo.

## 12. Cấu trúc đích đề xuất

Do cùng 25 ảnh được cả timeline và gallery tái sử dụng, không nên tách thành hai thư mục và tạo ownership giả hoặc bản sao. Cấu trúc phù hợp nhất là giữ một thư mục ảnh dùng chung:

```text
project/
├── docs/
│   ├── archive/
│   ├── content-import-guide.md
│   ├── content-completeness-checklist.md
│   ├── media-storage-audit.md
│   └── music-license-notes.md       # chỉ tạo khi có dữ liệu license tối giản
├── public/
│   └── media/
│       ├── images/                  # dùng chung cho timeline + gallery + opening
│       ├── placeholders/            # chỉ giữ cho demo lưu trữ; loại khỏi deploy
│       ├── posters/
│       │   └── final-recap-poster.webp
│       ├── audio/
│       │   └── background-music.mp3
│       └── video/
│           └── final-recap.mp4
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   │   ├── content/
│   │   └── demo/
│   ├── lib/
│   └── types/
├── tests/
├── .gitignore
├── .vercelignore
├── next.config.ts
├── package.json
└── README.md
```

Quy ước tên:

```text
YYYY-MM-DD-event-slug-01.webp
YYYY-MM-DD-event-slug-02.webp
YYYY-MM-DD-event-slug-cover.webp
YYYY-MM-DD-event-slug-poster.webp
background-music.mp3
final-recap.mp4
final-recap-poster.webp
```

Tất cả tên viết thường, ASCII, dùng hyphen, không khoảng trắng, không dấu tiếng Việt, sequence hai chữ số, không chứa địa chỉ riêng. Với mốc chỉ biết tháng/khoảng thời gian, không bịa ngày; giữ tên hiện tại cho đến khi có ngày được duyệt.

## 13. Đề xuất cleanup chính xác — chưa thực hiện

### 13.1 Bổ sung `.gitignore`

Các rule hiện tại đã đúng cho file đang có. Có thể bổ sung sau khi duyệt để phòng file raw/private bị đưa nhầm vào Git:

```gitignore
/.cache/
/.turbo/
*.log
/originals/
/raw-media/
/private-media/
/docs/private/
```

Rủi ro: file đặt trong các thư mục này sẽ bị Git ẩn khỏi `status`; cần có backup ngoài repository và không đặt derivative cần deploy vào đó.

### 13.2 Tạo `.vercelignore`

Đề xuất loại khỏi upload/deploy nhưng vẫn giữ trong Git:

```text
docs/
tests/
src/data/demo/
public/media/placeholders/
public/file.svg
public/globe.svg
public/next.svg
public/vercel.svg
public/window.svg
AGENTS.md
CLAUDE.md
```

Rủi ro: nếu production bắt đầu import demo/placeholder hoặc build script bắt đầu cần test/docs, deploy sẽ lỗi. Sau mỗi thay đổi phải build trong một bản sao/working tree sạch và quét reference trước khi áp dụng.

### 13.3 File có thể xóa sau phê duyệt

| Path chính xác | Lý do và bằng chứng | Khôi phục | Rủi ro |
| --- | --- | --- | --- |
| `public/file.svg` | Không có reference; starter asset | Có, từ Git | Thấp; kiểm tra lại link tĩnh ngoài code |
| `public/globe.svg` | Không có reference; starter asset | Có, từ Git | Thấp |
| `public/next.svg` | Không có reference; starter asset | Có, từ Git | Thấp |
| `public/vercel.svg` | Không có reference; starter asset | Có, từ Git | Thấp |
| `public/window.svg` | Không có reference; starter asset | Có, từ Git | Thấp |
| `public/media/placeholders/placeholder-missing-image.svg` | Không có reference trong active, demo hoặc docs | Có, từ Git | Thấp; fallback hiện được vẽ bằng component |
| `public/media/audio/.gitkeep` | Thư mục đã có MP3 thật; file 1 byte không cần thiết | Có, từ Git | Rất thấp |
| `public/media/images/.gitkeep` | Thư mục đã có 25 ảnh thật | Có, từ Git | Rất thấp |
| `public/media/posters/.gitkeep` | Thư mục đã có poster thật | Có, từ Git | Rất thấp |
| `public/media/decorations/.gitkeep` | Decorations chưa được dùng; không nên giữ thư mục rỗng | Có, từ Git | Thấp; cập nhật README nếu bỏ thư mục |
| `src/components/ui/RoutePlaceholder.tsx` | Không có importer | Có, từ Git | Thấp; chỉ xóa sau `rg` và build |
| `src/components/ui/Modal.tsx` | Không có importer; gallery dùng implementation riêng | Có, từ Git | Thấp; kiểm tra kế hoạch UI tương lai |
| `src/components/ui/SectionHeading.tsx` | Chỉ được re-export bởi barrel không dùng | Có, từ Git | Thấp |
| `src/components/ui/index.ts` | Không có importer; các component active import trực tiếp | Có, từ Git | Thấp; xóa cùng việc kiểm tra export public |

Không đề xuất xóa các SVG placeholder còn lại vì bộ demo lưu trữ vẫn tham chiếu chúng. Có thể giữ trong Git nhưng loại khỏi Vercel bằng `.vercelignore`.

### 13.4 File trùng chính xác có thể bỏ

Nhóm SHA-256 giống nhau duy nhất trong toàn `public` là bốn file 1 byte:

```text
public/media/audio/.gitkeep
public/media/decorations/.gitkeep
public/media/images/.gitkeep
public/media/posters/.gitkeep
```

Chúng đã có trong danh sách xóa. Không có ảnh, poster, audio hoặc video nào trùng exact content.

### 13.5 Rename đang chờ hoàn tất

Thay đổi này đã tồn tại trong working tree trước audit; không thực hiện lại:

```text
public/media/images/2025-08-27-birthday-first-together-01.webp
-> public/media/images/2024-08-27-birthday-first-together-01.webp
```

Blob giống hệt; `gallery.json` đã trỏ path mới. Khi người dùng duyệt, nên stage bằng cách để Git nhận diện rename, không copy thêm file.

### 13.6 Rename đề xuất để tên phản ánh ngày thật

Chỉ đề xuất full date khi JSON đã có ngày chính xác:

```text
public/media/images/2025-01-birthday-first-together-01.webp
-> public/media/images/2025-01-15-birthday-first-together-01.webp

public/media/images/2025-05-surprise-gift-01.webp
-> public/media/images/2025-05-29-surprise-gift-01.webp

public/media/images/2025-06-to-08-one-year-01.webp
-> public/media/images/2025-06-19-one-year-01.webp

public/media/images/2025-06-to-08-one-year-02.webp
-> public/media/images/2025-08-01-one-year-02.webp

public/media/images/2025-06-to-08-one-year-03.webp
-> public/media/images/2025-08-18-one-year-03.webp

public/media/images/2026-01-birthday-second-together-01.webp
-> public/media/images/2026-01-15-birthday-second-together-01.webp

public/media/images/2026-02-03-small-dates-01.webp
-> public/media/images/2026-02-10-small-dates-01.webp

public/media/images/2026-02-03-small-dates-02.webp
-> public/media/images/2026-03-18-small-dates-02.webp

public/media/images/2026-05-06-year-two-journeys-01.webp
-> public/media/images/2026-05-05-year-two-journeys-01.webp

public/media/images/2026-05-06-year-two-journeys-02.webp
-> public/media/images/2026-06-21-year-two-journeys-02.webp

public/media/posters/final-video-poster.webp
-> public/media/posters/final-recap-poster.webp

public/media/video/final-video.mp4
-> public/media/video/final-recap.mp4
```

Reference phải cập nhật:

- 10 ảnh ngày thật: `src/data/content/gallery.json`.
- Poster và video: `src/data/content/finale.json`.
- Test đọc path qua JSON nên không hardcode tên hiện tại, nhưng vẫn phải chạy lại toàn bộ test.

Rủi ro: URL cũ sẽ 404, cache cũ có thể giữ path trước, và một reference bị sót sẽ làm ảnh/video fallback. Thực hiện bằng `git mv`, cập nhật JSON trong cùng một thay đổi, quét path cũ và build trước commit.

Không rename các file chỉ biết tháng/giữa/cuối kỳ; không bịa ngày.

### 13.7 Di chuyển tài liệu lịch sử

Đề xuất archive thay vì xóa:

```text
docs/project-plan.md -> docs/archive/project-plan.md
docs/media-replacement-plan.md -> docs/archive/media-replacement-plan.md
docs/qa-report-demo.md -> docs/archive/qa-report-demo.md
docs/content-checklist.md -> docs/archive/content-checklist.md
```

Lý do: đây là tài liệu Phase cũ/demo, một số câu mô tả trạng thái trước khi UI và dữ liệu thật tồn tại. Giữ để truy vết quyết định nhưng tách khỏi tài liệu vận hành hiện tại.

Reference phải cập nhật:

- `docs/design-system.md` đang trỏ `docs/media-replacement-plan.md`.
- `docs/project-plan.md` đang trỏ `docs/qa-report-demo.md`; sau khi cùng archive, sửa link tương đối.

Rủi ro: link Markdown bị hỏng nếu chỉ move mà không sửa. Không tạo `docs/archive/` trước khi hạng mục được duyệt.

### 13.8 Tài liệu nên cập nhật tại chỗ

- `README.md`: bỏ mô tả Phase 12 trước push đã lỗi thời; giữ hướng dẫn setup và cảnh báo privacy; cập nhật cây media nếu bỏ `decorations`.
- `docs/content-import-guide.md`: phần đầu vẫn nói UI đang đọc demo và test demo; đổi thành hướng dẫn bảo trì dataset thật, đồng thời ghi rõ demo chỉ là archive.
- `docs/content-completeness-checklist.md`: giữ làm checklist hiện hành; cập nhật path nếu media được rename.
- `docs/qa-report-final.md`: giữ; bổ sung kết quả manual responsive/keyboard/reduced-motion khi có bằng chứng mới.

Rủi ro: tài liệu hướng dẫn có thể vô tình thay đổi ý nghĩa lịch sử; diff phải được review riêng.

### 13.9 Dependency cleanup

Không có dependency nào đủ bằng chứng để xóa:

- `next`, `react`, `react-dom`: runtime framework.
- `tailwindcss`, `@tailwindcss/postcss`: được `globals.css`/PostCSS sử dụng.
- `typescript`, `@types/*`: typecheck và Next TypeScript.
- `eslint`, `eslint-config-next`: lint.

Kết luận: **0 dependency đề xuất loại bỏ**.

### 13.10 Demo content

Khuyến nghị **giữ `src/data/demo/` làm archive tham chiếu**, vì đã tách rõ và không import production. Loại nó cùng `public/media/placeholders/` khỏi Vercel upload qua `.vercelignore`. Không xóa hoặc di chuyển demo trong đợt cleanup đầu tiên.

Rủi ro: demo có thể tiếp tục làm tài liệu nhầm lẫn nếu guide không ghi rõ trạng thái archive; giải quyết bằng cập nhật `content-import-guide.md`.

## 14. Rủi ro tổng hợp

| Rủi ro | Mức | Kiểm soát |
| --- | --- | --- |
| Public Git/Vercel làm lộ media | Cao | Xác minh visibility/access protection; hiểu `noindex` không phải auth |
| License MP3 không cho phép public redistribution | Cao nếu repo public | Xác minh license riêng; không commit chứng từ; cân nhắc repo private |
| Rename media làm URL cũ 404 | Trung bình | `git mv`, cập nhật JSON, quét path cũ, test/build |
| Video làm lịch sử Git tăng khi thay nhiều lần | Trung bình dài hạn | Giữ bản cuối; cân nhắc Blob khi file lớn/thay thường xuyên |
| `.vercelignore` loại nhầm input build | Trung bình | Build sạch và kiểm tra bốn route trước push |
| Xóa component tưởng không dùng nhưng có kế hoạch tương lai | Thấp | Duyệt từng path; Git khôi phục được |
| Strip metadata/re-encode làm thay chất lượng/hash | Trung bình | Chỉ xử lý bản sao sau phê duyệt và QA hình/âm |
| Tài liệu lịch sử gây hiểu nhầm | Thấp | Archive và cập nhật link |

## 15. Kế hoạch xác minh sau cleanup được duyệt

1. Ghi snapshot `git status --short` và dung lượng trước thay đổi.
2. Chỉ thực hiện hạng mục đã được duyệt; dùng `git mv` cho tracked file.
3. Quét toàn bộ path cũ và path `/media/` trong `src`, `tests`, `docs`.
4. Đối chiếu mọi `gallery.json.src`, audio, poster và video với file thật.
5. Chạy formatter nếu repository có script; hiện chưa có script format.
6. Chạy `npm run lint`.
7. Chạy `npm run typecheck`.
8. Chạy `npm test`.
9. Chạy `npm run build`.
10. Chạy production server và kiểm tra `/`, `/story`, `/gallery`, `/finale`.
11. Kiểm tra opt-in music, persistence qua route, toggle, lỗi audio không chặn navigation.
12. Kiểm tra gallery, timeline, poster, video play/pause/end và fallback khi thiếu media.
13. Kiểm tra mobile/laptop, keyboard-only và reduced motion thật.
14. So sánh dung lượng trước/sau và kiểm tra lại Git history blob lớn.
15. Review `git diff` và `git status`; không commit/push/deploy nếu chưa có yêu cầu riêng.

## 16. Checklist xin phê duyệt

Đã được người dùng duyệt toàn bộ ngày 13/08/2026:

1. [x] Giữ **Option 1: toàn bộ media local**.
2. [x] Giữ video hiện tại, chưa nén và chưa chuyển Blob.
3. [x] Giữ MP3 local, chưa sửa metadata/âm thanh.
4. [—] Chưa tạo `docs/music-license-notes.md` vì chưa có dữ liệu license tối giản; không tự bịa.
5. [x] Bổ sung các rule phòng raw/private vào `.gitignore`.
6. [x] Tạo `.vercelignore` theo mục 13.2.
7. [x] Xóa 5 starter SVG ở root `public`.
8. [x] Xóa `placeholder-missing-image.svg` không dùng.
9. [x] Xóa 4 `.gitkeep` trùng/không cần.
10. [x] Xóa 4 module UI không có importer.
11. [x] Hoàn tất rename ngày 27/08 đang có trong working tree.
12. [x] Thực hiện 10 rename ảnh có ngày thật ở mục 13.6.
13. [x] Rename `final-video*` thành `final-recap*`.
14. [x] Archive 4 tài liệu Phase cũ.
15. [x] Cập nhật README, content import guide và các link liên quan.
16. [x] Giữ demo JSON và placeholder demo trong Git, nhưng loại khỏi deploy.
17. [x] Chạy kế hoạch xác minh Phase J; các kiểm tra thủ công còn lại ghi ở mục 18.5.

## 17. Điểm dừng Phase H

Audit ban đầu dừng ở Phase H. Sau khi người dùng duyệt ngày 13/08/2026, các hạng mục Phase I và Phase J bên dưới được thực hiện. Tại checkpoint kiểm thử này chưa commit, push hoặc deploy bản cleanup.

## 18. Kết quả Phase I và Phase J

### 18.1 Thay đổi đã thực hiện

- Thêm rule an toàn cho cache/log/raw/private vào `.gitignore`.
- Tạo `.vercelignore` để không upload docs, tests, demo JSON, placeholder demo và file hướng dẫn nội bộ.
- Xóa 5 starter SVG, 1 placeholder không dùng, 4 `.gitkeep` và 4 module UI không có importer.
- Hoàn tất 11 rename ảnh: mốc 27/08 đã có trong working tree và 10 filename có ngày thật.
- Rename poster/video thành `final-recap-poster.webp` và `final-recap.mp4`.
- Archive 4 tài liệu Phase cũ vào `docs/archive/` và sửa link.
- Cập nhật `README.md`, `docs/content-import-guide.md`, `docs/design-system.md` và mọi JSON reference liên quan.
- Không xóa demo JSON hoặc placeholder demo còn được demo tham chiếu.
- Không thay đổi byte của 25 ảnh, MP3, poster hoặc video; chỉ đổi tên các file đã duyệt.
- Không loại dependency nào.

### 18.2 Dung lượng trước và sau

| Hạng mục | Trước | Sau | Chênh lệch |
| --- | ---: | ---: | ---: |
| `public` | 34.395.189 B | 34.391.088 B | −4.101 B |
| Working tree loại cache | 34.906.067 B | 34.939.450 B | +33.383 B |
| Số file working tree loại cache | 124 | 112 | −12 |
| Ảnh timeline/gallery | 6.819.240 B | 6.819.240 B | 0 |
| Audio | 3.541.121 B | 3.541.121 B | 0 |
| Video | 23.937.446 B | 23.937.446 B | 0 |

Working tree tăng nhẹ vì báo cáo audit và `.vercelignore` mới lớn hơn các file source đã xóa. Upload Vercel thực tế giảm thêm vì `.vercelignore` loại docs/tests/demo/placeholders khỏi gói nguồn.

### 18.3 Kiểm tra tự động

| Kiểm tra | Kết quả |
| --- | --- |
| Quét 28 media path active | PASS — tất cả tồn tại |
| Quét path cũ trong source/test/docs hiện hành | PASS — không còn match |
| SHA-256 duplicate scan cho media chính | PASS — không có duplicate |
| `git diff --check` và `git diff --cached --check` | PASS |
| `npm run lint` | PASS |
| `npm run typecheck` | PASS |
| `npm test` | PASS — 9/9 |
| `npm run build` | PASS — 4 route static |

Build lần đầu trong sandbox không tải được Google Fonts. Chạy lại với quyền mạng đã được phê duyệt và build thành công; đây không phải lỗi source.

### 18.4 Kiểm tra production runtime

- `/`: fresh load có 1 audio instance, paused, thời gian 0; không autoplay.
- Click và double-click `Open our story`: chuyển đến `/story`, nhạc phát, vẫn chỉ 1 audio instance.
- Toggle nhạc: pause và resume hoạt động.
- Mở trực tiếp `/story`: audio vẫn paused ở thời gian 0.
- `/story`: 15 memory headings, 4 nhóm câu hỏi và audio global duy nhất.
- `/gallery`: 25 ảnh, 0 ảnh vỡ; lightbox có dialog accessible và đóng bằng Escape.
- `/finale`: đúng `/media/posters/final-recap-poster.webp` và `/media/video/final-recap.mp4`.
- Khi video phát bằng Space, nhạc nền dừng; khi video pause, nhạc tiếp tục.
- Console: không có warning hoặc error chưa xử lý.
- Viewport 375×812, 390×844, 768×1024, 1024×768 và 1440×900: không tràn ngang, `Cá & Hói` vừa khung, CTA hiển thị, 0 ảnh vỡ trên opening.

### 18.5 Kiểm tra thủ công còn lại

- Keyboard-only cho câu hỏi, reduced motion thực tế và responsive của cả bốn route đã được người dùng kiểm tra và duyệt ngày 13/08/2026.
- Missing-media fallback được giữ trong component và test kiến trúc, nhưng chưa cưỡng bức lỗi file trên production runtime để tránh tạm thời di chuyển media thật.
- Cần xác minh GitHub repository visibility, Vercel deployment access và quyền phân phối MP3 trên dashboard tương ứng.

### 18.6 Trạng thái bàn giao

Tại thời điểm hoàn tất Phase J, chưa commit, push hoặc deploy bản cleanup. Một số rename được stage tự động bởi `git mv`; các thay đổi nội dung và cleanup còn lại vẫn chưa stage. Người dùng sau đó xác nhận repository GitHub public, website đã deploy trên Vercel, chấp nhận phạm vi công khai và cho phép commit/push lên `main` ngày 13/08/2026.
