import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, test } from 'node:test';
import { createPost } from './newPost.ts';

let dir: string;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), 'bai-moi-'));
});
afterEach(() => rmSync(dir, { recursive: true, force: true }));

// Dựng theo giờ máy để kết quả không đổi theo múi giờ.
const date = new Date(2026, 0, 5, 23, 30);

test('đặt tên file không dấu theo tiêu đề tiếng Việt', () => {
  const post = createPost('Đổi giao diện: C# & Git!', dir, date);
  assert.equal(post.slug, 'doi-giao-dien-c-sharp-git');
  assert.equal(post.path, join(dir, 'doi-giao-dien-c-sharp-git.md'));
  assert.deepEqual(readdirSync(dir), ['doi-giao-dien-c-sharp-git.md']);
});

test('điền sẵn đủ phần đầu bài, ngày tính theo giờ máy', () => {
  const text = readFileSync(createPost('Học Git', dir, date).path, 'utf8');
  assert.match(text, /^---\ntitle: "Học Git"\ndescription: .+\npubDate: 2026-01-05\ntags: \[\]\n---\n/);
});

test('tiêu đề có dấu nháy và hai chấm vẫn được giữ nguyên', () => {
  const title = 'Nói về "closure": phần 1';
  const text = readFileSync(createPost(title, dir, date).path, 'utf8');
  // Chuỗi JSON cũng là chuỗi YAML hợp lệ.
  assert.equal(JSON.parse(text.match(/^title: (.+)$/m)![1]), title);
});

test('bỏ khoảng trắng và xuống dòng thừa trong tiêu đề', () => {
  const post = createPost('  Học   Git\n cơ bản ', dir, date);
  assert.match(readFileSync(post.path, 'utf8'), /^title: "Học Git cơ bản"$/m);
});

test('không ghi đè bài đã có, dù là .md hay .mdx', () => {
  for (const extension of ['md', 'mdx']) {
    const existing = join(dir, `bai-${extension}.${extension}`);
    writeFileSync(existing, 'nội dung cũ');
    assert.throws(() => createPost(`Bài ${extension}`, dir, date), /Đã có bài/);
    assert.equal(readFileSync(existing, 'utf8'), 'nội dung cũ');
  }
  assert.deepEqual(readdirSync(dir).sort(), ['bai-md.md', 'bai-mdx.mdx']);
});

test('tiêu đề không có chữ hay số thì báo lỗi, không tạo file', () => {
  for (const title of ['', '   ', '!!! ???']) {
    assert.throws(() => createPost(title, dir, date), /ít nhất một chữ/);
  }
  assert.deepEqual(readdirSync(dir), []);
});
