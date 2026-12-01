---
title: Đổi giao diện sáng và tối bằng hàm light-dark() của CSS
description: Khai báo mỗi màu đúng một lần, rồi để thuộc tính color-scheme quyết định dùng giá trị nào.
pubDate: 2026-11-20
tags: [CSS, Giao diện]
---

Đây là **bài mẫu**. Nội dung mô tả đúng cách blog này xử lý chế độ tối.

## Vấn đề với cách làm cũ

Cách quen thuộc là khai báo biến màu hai lần: một lần cho chế độ sáng, một lần nữa bên trong `@media (prefers-color-scheme: dark)`. Nếu có thêm nút chuyển giao diện, danh sách đó còn bị lặp lần thứ ba.

## Khai báo một lần

Hàm `light-dark()` nhận hai giá trị và chọn theo `color-scheme` của phần tử.

```css title="global.css"
:root {
  color-scheme: light; /* mặc định của trang */
  --paper: light-dark(#ffffff, #0c0b09);
  --ink: light-dark(#12100b, #eeeae0);
}

:root[data-theme='light'] { color-scheme: light; }
:root[data-theme='dark'] { color-scheme: dark; }
```

### Nhớ lựa chọn của người đọc

Một đoạn script ngắn trong `<head>` đọc `localStorage` trước khi trang được vẽ, nhờ vậy không bị nháy màu.

```js
const saved = localStorage.getItem('theme');
if (saved) document.documentElement.dataset.theme = saved;
```

## Khi nào chưa nên dùng

`light-dark()` chỉ dùng được cho màu và cần trình duyệt từ năm 2024 trở đi. Nếu bạn phải hỗ trợ trình duyệt cũ hơn, hãy giữ cách khai báo hai lần.
