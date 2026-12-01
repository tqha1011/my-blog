// Dùng: pnpm bai-moi "Tiêu đề bài"
import { fileURLToPath } from 'node:url';
import { relative } from 'node:path';
import { createPost } from '../src/utils/newPost.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const dir = fileURLToPath(new URL('../src/content/blog', import.meta.url));
// Ghép lại để quên dấu nháy quanh tiêu đề vẫn chạy đúng.
const title = process.argv.slice(2).join(' ');

try {
  const { slug, path } = createPost(title, dir, new Date());
  console.log(`Đã tạo ${relative(root, path)}

  1. Mở file, sửa description và tags rồi viết bài.
  2. Ảnh để trong src/content/blog/anh/${slug}/
  3. Chạy pnpm dev và mở http://localhost:4321/blog/${slug}/`);
} catch (error) {
  console.error(`${(error as Error).message}\nCách dùng: pnpm bai-moi "Tiêu đề bài"`);
  process.exitCode = 1;
}
