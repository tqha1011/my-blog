/**
 * Đường viền răng cưa của con tem: hình chữ nhật có các nửa hình tròn khoét vào dọc bốn cạnh.
 * Số răng mỗi cạnh làm tròn theo `pitch`, nên các răng luôn cách đều và đối xứng.
 */
export function notchedPath(width: number, height: number, radius: number, pitch: number): string {
  const across = Math.round(width / pitch);
  const down = Math.round(height / pitch);
  const stepX = width / across;
  const stepY = height / down;
  const arc = (x: number, y: number) => `A${radius} ${radius} 0 0 0 ${x} ${y}`;

  let d = 'M0 0';
  for (let i = 0; i < across; i++) {
    const c = stepX * i + stepX / 2;
    d += `H${c - radius}${arc(c + radius, 0)}`;
  }
  d += `H${width}`;
  for (let i = 0; i < down; i++) {
    const c = stepY * i + stepY / 2;
    d += `V${c - radius}${arc(width, c + radius)}`;
  }
  d += `V${height}`;
  for (let i = across - 1; i >= 0; i--) {
    const c = stepX * i + stepX / 2;
    d += `H${c + radius}${arc(c - radius, height)}`;
  }
  d += 'H0';
  for (let i = down - 1; i >= 0; i--) {
    const c = stepY * i + stepY / 2;
    d += `V${c + radius}${arc(0, c - radius)}`;
  }
  return `${d}Z`;
}

export type StampFrame = 'blue' | 'red' | 'ink';

const FRAMES: StampFrame[] = ['blue', 'red', 'ink'];

/** Màu khung của con tem, cố định theo tên bài để lần nào cũng giống nhau. */
export function stampFrame(seed: string): StampFrame {
  let sum = 0;
  for (const char of seed) sum += char.codePointAt(0)!;
  return FRAMES[sum % FRAMES.length];
}

/** Tên chuyển trang hợp lệ cho một bài: chỉ chữ thường, số và gạch nối. */
export function stampTransitionName(id: string): string {
  return `stamp-${id.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')}`;
}
