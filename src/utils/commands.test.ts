import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterCommands } from './commands.ts';

const commands = [
  { id: 'tags', label: 'Đi tới Chủ đề', keywords: 'tag' },
  { id: 'theme', label: 'Đổi giao diện sáng/tối' },
];
const ids = (query: string) => filterCommands(commands, query).map((c) => c.id);

test('không gõ gì thì hiện mọi lệnh', () => {
  assert.deepEqual(ids('  '), ['tags', 'theme']);
});

test('tìm được khi gõ không dấu và không đúng thứ tự', () => {
  assert.deepEqual(ids('de chu'), ['tags']);
  assert.deepEqual(ids('toi doi'), ['theme']);
});

test('tìm theo từ khoá phụ và loại lệnh không khớp', () => {
  assert.deepEqual(ids('tag'), ['tags']);
  assert.deepEqual(ids('khong co'), []);
});
