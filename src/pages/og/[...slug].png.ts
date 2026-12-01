import type { APIContext, InferGetStaticPropsType } from 'astro';
import { getPosts } from '../../utils/content.ts';
import { renderOgImage } from '../../utils/ogImage.ts';
import { formatDate } from '../../utils/posts.ts';

export async function getStaticPaths() {
  const posts = await getPosts();
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export function GET({ props }: APIContext<Props>) {
  const { title, pubDate } = props.post.data;
  return renderOgImage(title, formatDate(pubDate));
}
