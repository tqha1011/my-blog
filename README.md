# ~/blog

Blog kỹ thuật cá nhân dựng bằng [Astro](https://astro.build): site tĩnh, bài viết bằng Markdown/MDX.

## Chạy trên máy

Cần Node 22.23.4 trở lên (file `.node-version` chọn bản dùng khi deploy) và pnpm.

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm bai-moi "Tiêu đề"  # tạo file bài viết mới
pnpm test      # kiểm thử phần tiện ích
pnpm check     # kiểm tra kiểu
pnpm build     # dựng vào dist/
pnpm preview   # xem bản đã build
```

Tìm kiếm cần chỉ mục được tạo lúc build. Khi chạy `pnpm dev`, hãy `pnpm build` một lần trước;
chỉ mục không tự cập nhật theo bài mới cho đến lần build tiếp theo.

Sau khi đổi cấu hình khối mã trong `astro.config.mjs`, hãy chạy `pnpm dev --force` để Astro dựng
lại các bài đã lưu trong cache. Lệnh `pnpm build` đã luôn làm việc này.

## Cách dùng trên trang

- `Ctrl+K` hoặc `/` mở ô tìm bài.
- Bấm vào ảnh trong bài để phóng to.
- Bài không có ảnh bìa sẽ tự có bìa gạch bông, cố định theo tên file.
- Mỗi bài là một con tem: nhãn là chủ đề đầu tiên trong `tags`, ngày là ngày đăng, mệnh giá là số phút đọc.

## Sửa thông tin của bạn

| Việc cần làm                                  | File                         |
| --------------------------------------------- | ---------------------------- |
| Tên blog, mô tả, tên tác giả, địa chỉ trang  | `src/consts.ts`              |
| Liên kết mạng xã hội ở chân trang             | `src/consts.ts` (`SOCIAL`)   |
| Trang giới thiệu                              | `src/pages/about.astro`      |
| Danh sách dự án                               | `src/content/projects/*.md`  |
| Màu sắc, font                                 | `src/styles/global.css`      |
| Logo công nghệ ở trang chủ và giới thiệu      | `src/components/TechGrid.astro` |

Màu của ảnh xem trước nằm riêng trong `src/utils/ogImage.ts`; favicon ở `public/favicon.svg`;
màu đánh dấu dòng trong khối mã ở `astro.config.mjs`.

Giao diện sáng là mặc định; người đọc bấm nút mặt trăng ở đầu trang để chuyển sang tối.

### Giao diện tem thư

- Màu và phông chữ khai báo ở đầu `src/styles/global.css`. Con tem và nhãn bưu kiện giữ giấy kem ở cả
  hai giao diện (biến `--stamp-*`).
- Con tem vẽ bằng `src/components/Stamp.astro`; hình răng cưa sinh trong `src/utils/stamp.ts`.
  Cú đêm ở `Owl.astro`, dấu bưu điện ở `Postmark.astro`.
- Chuyển động nằm rải theo từng component, đều tự tắt khi người đọc bật "giảm chuyển động" của hệ điều
  hành. Hiệu ứng chuyển trang là khối `@view-transition` trong `global.css`; xoá khối đó nếu muốn bỏ.
- Khối mã luôn nền xanh mực, cấu hình ở `astro.config.mjs`.

## Viết bài mới

```bash
pnpm bai-moi "Học Git cơ bản"
```

Lệnh này tạo `src/content/blog/hoc-git-co-ban.md`, điền sẵn tiêu đề và ngày hôm nay, và không bao giờ
ghi đè bài đã có. Mở file, sửa `description`, `tags` rồi viết.

Cũng có thể tự tạo file. Tên file là đường dẫn: `hoc-git.md` → `/blog/hoc-git/`.
Nên đặt tên không dấu, dùng gạch nối. Hai bài đang có trong thư mục là bài mẫu, xoá được.

```md
---
title: Tiêu đề bài
description: Một câu tóm tắt, hiện ở danh sách bài và khi chia sẻ.
pubDate: 2026-12-01
tags: [Git, Công cụ]       # không bắt buộc
# Các dòng dưới không bắt buộc, bỏ dấu # khi cần dùng.
# updatedDate: 2026-12-05
# cover: ./anh-bia.png     # file ảnh phải có thật, đặt cạnh file bài viết
# coverAlt: Mô tả ảnh bìa
---
```

### Thêm hình

Để ảnh trong `src/content/blog/anh/<ten-bai>/` rồi viết:

```md
![Mô tả ảnh](./anh/ten-bai/so-do.png "Chú thích dưới ảnh")
```

- Ảnh đứng riêng một đoạn và có phần trong ngoặc kép sẽ hiện chú thích.
- Ảnh được tự tạo nhiều cỡ khi build, người đọc bấm vào để phóng to.
- `cover` trong phần đầu bài hiện ở đầu bài, trên trang chủ và trong các danh sách. Nên dùng ảnh
  ngang tỉ lệ 16:10.

Mọi file trong thư mục này đều được xuất bản (không có chế độ bài nháp). Bài chưa muốn đăng thì
giữ ở nhánh git khác.

Khối mã dùng [Expressive Code](https://expressive-code.com): `title="..."`, `{2}` để đánh dấu dòng,
`ins={3}` và `del={2}` để hiện thay đổi.

## Đưa lên mạng

### 1. GitHub

Tạo repo **public** rồi đẩy code lên.

### 2. Cloudflare

Trong Cloudflare dashboard: **Workers & Pages** → tạo ứng dụng từ repo GitHub.

- Build command: `pnpm build`
- Deploy command: `npx wrangler deploy`

`wrangler.jsonc` bảo Cloudflare chỉ phục vụ file tĩnh trong `dist/`. Đừng xoá file này: thiếu nó,
`wrangler` tự cài adapter `@astrojs/cloudflare` và build sẽ lỗi.

`.node-version` chọn bản Node để build. Bản vừa phát hành có thể chưa có trên Cloudflare, nên đừng
nâng ngay.

Sau lần deploy đầu, sửa `SITE.url` trong `src/consts.ts` thành địa chỉ thật rồi push lại.
Giá trị này được dùng cho canonical, RSS, sitemap và ảnh xem trước.

### 3. Bình luận (Giscus)

1. Trong repo GitHub: **Settings** → **Features** → bật **Discussions**.
2. Cài app [giscus](https://github.com/apps/giscus) cho repo.
3. Mở <https://giscus.app>, nhập tên repo, chọn category (nên chọn *Announcements*).
4. Chép `data-repo`, `data-repo-id`, `data-category`, `data-category-id` vào `GISCUS` trong `src/consts.ts`.

Khi `repoId` hoặc `categoryId` còn trống, phần bình luận được ẩn.

### 4. Thống kê (Cloudflare Web Analytics)

Tạo site trong **Web Analytics**, lấy token và đặt biến `PUBLIC_CF_BEACON_TOKEN` trong phần
biến lúc **build** của dự án, rồi deploy lại. Dùng cách này thì đừng bật thêm tuỳ chọn để Cloudflare
tự chèn beacon, kẻo lượt xem bị đếm hai lần.
