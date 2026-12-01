import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { slugifyTag } from './posts.ts';

const pad = (value: number) => String(value).padStart(2, '0');
// Lấy ngày theo giờ máy: toISOString() tính theo UTC nên buổi sáng ở Việt Nam sẽ ra hôm qua.
const localDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** Tạo file bài viết mới từ tiêu đề, không bao giờ ghi đè bài đã có. */
export function createPost(title: string, dir: string, date: Date) {
  const clean = title.trim().replace(/\s+/g, ' ');
  const slug = slugifyTag(clean);
  if (!slug) throw new Error('Tiêu đề cần có ít nhất một chữ hoặc số.');

  // .md và .mdx cùng tên sẽ tranh nhau một đường dẫn.
  const taken = ['md', 'mdx'].map((ext) => join(dir, `${slug}.${ext}`)).find((p) => existsSync(p));
  if (taken) throw new Error(`Đã có bài: ${taken}`);

  const path = join(dir, `${slug}.md`);
  writeFileSync(
    path,
    `---
title: ${JSON.stringify(clean)}
description: Một câu tóm tắt bài viết.
pubDate: ${localDate(date)}
tags: []
---

Viết nội dung ở đây.
`,
    { flag: 'wx' },
  );
  return { slug, path };
}
