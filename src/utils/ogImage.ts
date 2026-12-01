import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';
import { SITE } from '../consts.ts';
import { coverTiles } from './cover.ts';

// Font được chia theo bảng chữ; khai báo từng phần để satori tự chọn phần có đủ ký tự.
const SUBSETS = ['latin', 'vietnamese', 'latin-ext'];
const FACES = [
  { family: 'literata', weight: 600 },
  { family: 'be-vietnam-pro', weight: 400 },
] as const;
const stack = (family: string) => SUBSETS.map((subset) => `${family}-${subset}`).join(', ');

let fonts: Promise<Font[]> | undefined;
function loadFonts() {
  fonts ??= Promise.all(
    SUBSETS.flatMap((subset) =>
      FACES.map(async ({ family, weight }) => ({
        name: `${family}-${subset}`,
        weight,
        style: 'normal' as const,
        data: await readFile(
          resolve(`node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-normal.woff`),
        ),
      })),
    ),
  );
  return fonts;
}

type Node = { type: string; props: Record<string, unknown> };
const box = (style: Record<string, unknown>, children?: Node[] | string): Node => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

const WIDTH = 1200;
const HEIGHT = 630;

/** Cột gạch bông ở mép phải, cùng cách sinh với bìa trên trang. */
function tileColumn(seed: string): Node[] {
  const COLUMNS = 2;
  const SIZE = 126;
  const corners = ['0 0', '100% 0', '100% 100%', '0 100%'];
  return coverTiles(seed, COLUMNS * (HEIGHT / SIZE)).map((tile, index) => {
    const radius = corners.map((_, corner) => (corner === (tile.turn + 2) % 4 ? SIZE : 0));
    return box({
      position: 'absolute',
      left: WIDTH - COLUMNS * SIZE + (index % COLUMNS) * SIZE,
      top: Math.floor(index / COLUMNS) * SIZE,
      width: SIZE,
      height: SIZE,
      background: ['#0e0c09', '#382c10', '#eab838'][tile.tone],
      // Bo một góc bằng cả cạnh để thành một phần tư hình tròn.
      borderRadius: radius.map((value) => `${value}px`).join(' '),
    });
  });
}

/** Ảnh xem trước khi chia sẻ: nền đen và vàng kim như đầu trang. */
export async function renderOgImage(title: string, subtitle: string): Promise<Response> {
  const content = box(
    {
      // Đặt khung bằng vị trí: padding sẽ bị cộng thêm vào chiều cao và đẩy dòng cuối ra ngoài.
      position: 'absolute',
      top: 64,
      left: 80,
      width: WIDTH - 420,
      height: HEIGHT - 128,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    [
      box({ color: '#eab838', fontSize: 36 }, SITE.title),
      box(
        {
          display: 'block',
          lineClamp: 4,
          fontFamily: stack('literata'),
          fontSize: title.length > 55 ? 54 : 70,
          fontWeight: 600,
          lineHeight: 1.3,
        },
        title,
      ),
      box({ fontSize: 28, color: '#bcb39d' }, subtitle),
    ],
  );
  const tree = box(
    {
      position: 'relative',
      width: WIDTH,
      height: HEIGHT,
      background: '#0e0c09',
      color: '#f8f4e9',
      fontFamily: stack('be-vietnam-pro'),
    },
    [...tileColumn(title), content],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
