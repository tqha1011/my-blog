const WORDS_PER_MINUTE = 250;

/** Ước tính số phút đọc từ nội dung Markdown/MDX thô. */
export function readingMinutes(markdown: string): number {
  const text = markdown
    .replace(/^(import|export)\s.*$/gm, ' ')
    .replace(/<[^>]*>/g, ' ');
  // Chỉ đếm những cụm có chữ hoặc số, bỏ qua ký hiệu Markdown đứng riêng.
  const words = text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word));
  return Math.max(1, Math.ceil(words.length / WORDS_PER_MINUTE));
}
