import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori, { type Font } from 'satori';
import { SITE } from '../consts.ts';

// Font được chia theo bảng chữ; khai báo từng phần để satori tự chọn phần có đủ ký tự.
const SUBSETS = ['latin', 'vietnamese', 'latin-ext'];
const FACES = [
  { family: 'alfa-slab-one', weight: 400 },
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

const PAPER = '#f4efe2';
const INK = '#1c2250';
const BLUE = '#2a4bb0';
const RED = '#d9432b';

const OWL =
  `data:image/svg+xml;utf8,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g stroke="#1c2250" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' +
      '<path d="M12 18L10 4l14 8Q32 10 40 12L54 4l-2 14Q58 30 54 42Q48 60 32 60Q16 60 10 42Q6 30 12 18Z" fill="#f2c230"/>' +
      '<circle cx="22" cy="28" r="9" fill="#fff"/><circle cx="42" cy="28" r="9" fill="#fff"/>' +
      '<circle cx="23" cy="29" r="3.5" fill="#1c2250" stroke="none"/><circle cx="41" cy="29" r="3.5" fill="#1c2250" stroke="none"/>' +
      '<path d="M28 36h8l-4 7Z" fill="#d9432b" stroke-width="2.5"/></g></svg>',
  )}`;

/** Dải viền thư hàng không: các khối đỏ và xanh xen kẽ. */
function airmail(top: number): Node[] {
  const BLOCK = 30;
  return Array.from({ length: WIDTH / BLOCK }, (_, index) =>
    box({
      position: 'absolute',
      left: index * BLOCK,
      top,
      width: BLOCK / 2,
      height: 14,
      background: index % 2 === 0 ? RED : BLUE,
    }),
  );
}

/** Con tem bên phải: giấy kem, răng cưa khoét bằng các chấm màu nền, cú đêm ở giữa. */
function stamp(): Node[] {
  const X = 790;
  const Y = 96;
  const W = 330;
  const H = 420;
  const PITCH = 30;
  const R = 8;
  const holes: Node[] = [];
  const hole = (left: number, top: number) =>
    holes.push(
      box({ position: 'absolute', left: left - R, top: top - R, width: R * 2, height: R * 2, borderRadius: R, background: PAPER }),
    );
  for (let at = PITCH / 2; at < W; at += PITCH) {
    hole(X + at, Y);
    hole(X + at, Y + H);
  }
  for (let at = PITCH / 2; at < H; at += PITCH) {
    hole(X, Y + at);
    hole(X + W, Y + at);
  }
  return [
    box({ position: 'absolute', left: X, top: Y, width: W, height: H, background: '#fffdf6', boxShadow: '0 8px 0 rgba(28,34,80,0.14)' }),
    box(
      {
        position: 'absolute',
        left: X + 26,
        top: Y + 26,
        width: W - 52,
        height: W - 52,
        background: '#c8d4f5',
        border: `5px solid ${BLUE}`,
        alignItems: 'center',
        justifyContent: 'center',
      },
      [{ type: 'img', props: { src: OWL, width: 190, height: 190 } }],
    ),
    box(
      {
        position: 'absolute',
        left: X + 26,
        top: Y + W - 12,
        width: W - 52,
        height: 88,
        alignItems: 'center',
        justifyContent: 'space-between',
        color: INK,
        fontFamily: stack('alfa-slab-one'),
        fontSize: 40,
      },
      [box({ color: BLUE }, SITE.title), box({ fontFamily: stack('be-vietnam-pro'), fontSize: 22, color: RED }, 'BLOG')],
    ),
    ...holes,
  ];
}

/** Ảnh xem trước khi chia sẻ: một lá thư có con tem, viền thư hàng không ở trên và dưới. */
export async function renderOgImage(title: string, subtitle: string): Promise<Response> {
  const content = box(
    {
      // Đặt khung bằng vị trí: padding sẽ bị cộng thêm vào chiều cao và đẩy dòng cuối ra ngoài.
      position: 'absolute',
      top: 64,
      left: 80,
      width: 640,
      height: HEIGHT - 128,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    [
      box({ color: BLUE, fontFamily: stack('alfa-slab-one'), fontSize: 34 }, SITE.title),
      box(
        {
          display: 'block',
          lineClamp: 4,
          color: BLUE,
          fontFamily: stack('alfa-slab-one'),
          fontSize: title.length > 55 ? 46 : 58,
          fontWeight: 400,
          lineHeight: 1.3,
          textShadow: '4px 4px 0 #f2c230',
        },
        title,
      ),
      box({ display: 'block', lineClamp: 2, fontSize: 26, color: '#4d5380', lineHeight: 1.5 }, subtitle),
    ],
  );
  const tree = box(
    {
      position: 'relative',
      width: WIDTH,
      height: HEIGHT,
      background: PAPER,
      color: INK,
      fontFamily: stack('be-vietnam-pro'),
    },
    [...airmail(0), ...airmail(HEIGHT - 14), ...stamp(), content],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: WIDTH,
    height: HEIGHT,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
}
