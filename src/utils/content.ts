import { getCollection } from 'astro:content';
import { sortByDateDesc } from './posts.ts';

/** Tất cả bài viết, mới nhất trước. */
export async function getPosts() {
  return sortByDateDesc(await getCollection('blog'));
}
