import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readingMinutes } from './readingTime.ts';

const words = (n: number) => Array.from({ length: n }, () => 'chữ').join(' ');

test('bài rất ngắn hoặc rỗng vẫn tính 1 phút', () => {
  assert.equal(readingMinutes(''), 1);
  assert.equal(readingMinutes('Xin chào'), 1);
});

test('làm tròn lên theo tốc độ 250 từ mỗi phút', () => {
  assert.equal(readingMinutes(words(250)), 1);
  assert.equal(readingMinutes(words(251)), 2);
});

test('không đếm cú pháp markdown, dòng import MDX và thẻ HTML', () => {
  const body = [
    "import Note from '../components/Note.astro';",
    '<div class="a b c">',
    '## - * > |',
    words(250),
    '</div>',
  ].join('\n');
  assert.equal(readingMinutes(body), 1);
});
