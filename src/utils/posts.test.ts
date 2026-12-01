import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adjacentPosts, collectTags, formatDate, formatShortDate, groupByYear, slugifyTag, sortByDateDesc } from './posts.ts';

const post = (id: string, date: string, tags: string[] = []) => ({
  id,
  data: { pubDate: new Date(date), tags },
});

test('slugifyTag bỏ dấu tiếng Việt, kể cả chữ đ', () => {
  assert.equal(slugifyTag('Lập trình'), 'lap-trinh');
  assert.equal(slugifyTag('Đồ án  Web!'), 'do-an-web');
});

test('slugifyTag phân biệt được C, C++ và C#', () => {
  assert.equal(slugifyTag('C'), 'c');
  assert.equal(slugifyTag('C++'), 'c-plus-plus');
  assert.equal(slugifyTag('C#'), 'c-sharp');
});

test('formatDate hiển thị theo tiếng Việt và không lệch ngày vì múi giờ', () => {
  assert.equal(formatDate(new Date('2026-12-01')), '1 tháng 12, 2026');
});

test('formatShortDate luôn đủ hai chữ số để cột ngày thẳng hàng', () => {
  assert.equal(formatShortDate(new Date('2026-03-05')), '05/03/2026');
});

test('sortByDateDesc đưa bài mới nhất lên đầu và không sửa mảng gốc', () => {
  const input = [post('cu', '2025-01-01'), post('moi', '2026-01-01')];
  assert.deepEqual(sortByDateDesc(input).map((p) => p.id), ['moi', 'cu']);
  assert.deepEqual(input.map((p) => p.id), ['cu', 'moi']);
});

test('groupByYear nhóm theo năm, năm mới nhất trước', () => {
  const groups = groupByYear([
    post('a', '2025-03-01'),
    post('b', '2026-01-01'),
    post('c', '2025-12-31'),
  ]);
  assert.deepEqual(
    groups.map(([year, posts]) => [year, posts.map((p) => p.id)]),
    [
      [2026, ['b']],
      [2025, ['c', 'a']],
    ],
  );
});

test('collectTags gộp tag trùng slug và xếp theo số bài', () => {
  const tags = collectTags([
    post('a', '2026-01-01', ['Astro', 'CSS']),
    post('b', '2026-01-02', ['css', 'CSS']),
  ]);
  assert.deepEqual(
    tags.map((t) => [t.slug, t.label, t.posts.map((p) => p.id)]),
    [
      ['css', 'CSS', ['a', 'b']],
      ['astro', 'Astro', ['a']],
    ],
  );
});

test('adjacentPosts trả về bài mới hơn và cũ hơn', () => {
  const posts = [post('c', '2026-03-01'), post('b', '2026-02-01'), post('a', '2026-01-01')];
  assert.equal(adjacentPosts(posts, 'b').newer?.id, 'c');
  assert.equal(adjacentPosts(posts, 'b').older?.id, 'a');
  assert.equal(adjacentPosts(posts, 'c').newer, undefined);
  assert.equal(adjacentPosts(posts, 'a').older, undefined);
  assert.deepEqual(adjacentPosts(posts, 'khong-co'), { newer: undefined, older: undefined });
});
