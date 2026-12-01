import assert from 'node:assert/strict';
import { test } from 'node:test';
import { coverTiles } from './cover.ts';

test('cùng một bài thì luôn ra cùng một bìa', () => {
  assert.deepEqual(coverTiles('hoc-git', 40), coverTiles('hoc-git', 40));
});

test('hai bài khác tên thì bìa khác nhau', () => {
  assert.notDeepEqual(coverTiles('hoc-git', 40), coverTiles('hoc-css', 40));
});

test('trả về đúng số ô, mỗi ô có hướng xoay và sắc độ hợp lệ', () => {
  const tiles = coverTiles('Bài có dấu: Đổi giao diện', 40);
  assert.equal(tiles.length, 40);
  for (const { turn, tone } of tiles) {
    assert.ok([0, 1, 2, 3].includes(turn), `turn ${turn}`);
    assert.ok([0, 1, 2].includes(tone), `tone ${tone}`);
  }
});

test('một bìa dùng đủ ba sắc độ, sắc sáng nhất chiếm ít', () => {
  const tones = coverTiles('hoc-git', 400).map((tile) => tile.tone);
  const count = (tone: number) => tones.filter((t) => t === tone).length;
  assert.ok(count(0) > 0 && count(1) > 0 && count(2) > 0);
  assert.ok(count(2) < count(0) && count(2) < count(1));
});
