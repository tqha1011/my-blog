/** Một ô của bìa tự sinh: hình một phần tư tròn, xoay theo `turn`, tô theo `tone`. */
export interface CoverTile {
  turn: 0 | 1 | 2 | 3;
  /** 0: ô trơn, 1: sắc vừa, 2: sắc sáng (hiếm). */
  tone: 0 | 1 | 2;
}

/** Băm FNV-1a: biến tên bài thành hạt giống số. */
function hash(text: string): number {
  let value = 0x811c9dc5;
  for (const char of text) {
    value ^= char.codePointAt(0)!;
    value = Math.imul(value, 0x01000193);
  }
  return value >>> 0;
}

/** Bộ sinh số mulberry32: cùng hạt giống thì cùng dãy số. */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Các ô gạch bông cho bài không có ảnh bìa, cố định theo tên bài. */
export function coverTiles(seed: string, count: number): CoverTile[] {
  const next = random(hash(seed));
  return Array.from({ length: count }, () => {
    const turn = Math.floor(next() * 4) as CoverTile['turn'];
    const roll = next();
    return { turn, tone: roll < 0.42 ? 0 : roll < 0.86 ? 1 : 2 };
  });
}
