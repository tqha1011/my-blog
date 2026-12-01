/** Dưới tỉ lệ này logo gần như chìm vào nền. */
const MIN_CONTRAST = 1.5;

function luminance(hex: string): number {
  const [r, g, b] = [0, 2, 4].map((at) => {
    const channel = parseInt(hex.replace('#', '').slice(at, at + 2), 16) / 255;
    return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Màu để tô logo trên nền cho trước: màu thương hiệu, hoặc màu chữ nếu quá chìm. */
export function readableLogoColor(brandHex: string, background: string): string {
  const [low, high] = [luminance(brandHex), luminance(background)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05) >= MIN_CONTRAST ? `#${brandHex}` : 'currentColor';
}
