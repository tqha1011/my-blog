import assert from 'node:assert/strict';
import { test } from 'node:test';
import { notchedPath, stampFrame, stampTransitionName } from './stamp.ts';

test('đường viền tem khép kín và có đủ răng ở bốn cạnh', () => {
  const path = notchedPath(220, 280, 6, 20);
  assert.ok(path.startsWith('M0 0'));
  assert.ok(path.endsWith('Z'));
  // 11 răng ngang mỗi cạnh, 14 răng dọc mỗi cạnh.
  assert.equal(path.match(/A/g)?.length, 2 * 11 + 2 * 14);
});

test('răng cưa không vượt ra ngoài khung tem', () => {
  const path = notchedPath(220, 280, 6, 20);
  const numbers = path.match(/-?\d+(\.\d+)?/g)!.map(Number);
  assert.ok(Math.min(...numbers) >= 0);
  assert.ok(Math.max(...numbers) <= 280);
});

test('màu khung tem cố định theo tên bài', () => {
  assert.equal(stampFrame('record-trong-java'), stampFrame('record-trong-java'));
  assert.ok(['blue', 'red', 'ink'].includes(stampFrame('bat-dau-viet-blog')));
});

test('tên chuyển trang chỉ gồm ký tự hợp lệ', () => {
  assert.equal(stampTransitionName('Record-Trong-Java'), 'stamp-record-trong-java');
  assert.equal(stampTransitionName('nhom/bai viet.1'), 'stamp-nhom-bai-viet-1');
});
