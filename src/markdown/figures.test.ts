import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createSatteriMarkdownProcessor } from '@astrojs/markdown-satteri';
import { figures, tables } from './figures.ts';

const processor = await createSatteriMarkdownProcessor({
  hastPlugins: [figures, tables],
  syntaxHighlight: false,
});
const html = async (markdown: string) => (await processor.render(markdown)).code;

test('ảnh đứng riêng có tiêu đề thành figure kèm chú thích', async () => {
  const out = await html('![Sơ đồ](https://example.com/a.png "Luồng build")');
  assert.match(out, /<figure><img [^>]*alt="Sơ đồ"[^>]*><figcaption>Luồng build<\/figcaption><\/figure>/);
  assert.doesNotMatch(out, /<p>/);
  assert.doesNotMatch(out, /title=/);
});

test('ảnh không có tiêu đề, hoặc nằm giữa câu, giữ nguyên', async () => {
  assert.doesNotMatch(await html('![a](https://example.com/a.png)'), /<figure>/);
  assert.doesNotMatch(await html('Xem ![a](https://example.com/a.png "t") nhé'), /<figure>/);
});

test('bảng được bọc để cuộn ngang riêng', async () => {
  assert.match(await html('| a |\n| - |\n| 1 |'), /<div class="table-wrap"><table>/);
});
