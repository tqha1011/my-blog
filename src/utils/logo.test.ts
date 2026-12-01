import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readableLogoColor } from './logo.ts';

const dark = '#0a0a0a';
const light = '#ffffff';

test('giữ màu thương hiệu khi đủ nổi trên nền', () => {
  assert.equal(readableLogoColor('3178C6', dark), '#3178C6');
  assert.equal(readableLogoColor('61DAFB', light), '#61DAFB');
  assert.equal(readableLogoColor('FCC624', light), '#FCC624');
});

test('logo chìm vào nền thì dùng màu chữ', () => {
  assert.equal(readableLogoColor('000000', dark), 'currentColor');
  assert.equal(readableLogoColor('092E20', dark), 'currentColor');
  assert.equal(readableLogoColor('FFFFFF', light), 'currentColor');
});
