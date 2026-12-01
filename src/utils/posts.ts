/** Phần tối thiểu của một bài viết mà các hàm dưới đây cần. */
export interface PostLike {
  data: { pubDate: Date; tags: string[] };
}

export interface TagGroup<T> {
  slug: string;
  label: string;
  posts: T[];
}

export function slugifyTag(tag: string): string {
  return (
    tag
      .toLowerCase()
      // "đ" không tách được bằng NFD nên phải thay riêng.
      .replace(/đ/g, 'd')
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/\+/g, ' plus ')
      .replace(/#/g, ' sharp ')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
  );
}

const dateFormat = new Intl.DateTimeFormat('vi-VN', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  // Ngày trong frontmatter được đọc là 00:00 UTC.
  timeZone: 'UTC',
});

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

const shortDateFormat = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

/** Dạng 05/03/2026, dùng cho các cột ngày trong danh sách. */
export function formatShortDate(date: Date): string {
  return shortDateFormat.format(date);
}

export function sortByDateDesc<T extends PostLike>(posts: T[]): T[] {
  return [...posts].sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function groupByYear<T extends PostLike>(posts: T[]): [number, T[]][] {
  const groups = new Map<number, T[]>();
  for (const post of sortByDateDesc(posts)) {
    const year = post.data.pubDate.getUTCFullYear();
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups];
}

export function collectTags<T extends PostLike>(posts: T[]): TagGroup<T>[] {
  const groups = new Map<string, TagGroup<T>>();
  for (const post of posts) {
    for (const label of post.data.tags) {
      const slug = slugifyTag(label);
      const group = groups.get(slug) ?? { slug, label, posts: [] };
      if (!group.posts.includes(post)) group.posts.push(post);
      groups.set(slug, group);
    }
  }
  return [...groups.values()].sort(
    (a, b) => b.posts.length - a.posts.length || a.label.localeCompare(b.label, 'vi'),
  );
}

/** Hai bài liền kề trong danh sách đã xếp mới nhất trước. */
export function adjacentPosts<T extends { id: string }>(posts: T[], id: string) {
  const at = posts.findIndex((post) => post.id === id);
  return {
    newer: at > 0 ? posts[at - 1] : undefined,
    older: at >= 0 ? posts[at + 1] : undefined,
  };
}
