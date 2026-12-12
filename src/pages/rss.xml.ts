import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getBlogPosts } from '../lib/blog';

export async function GET(context: APIContext) {
  const posts = await getBlogPosts({ includeDrafts: false });

  return rss({
    title: 'Blog técnico | Bruce Pacheco',
    description:
      'Artículos técnicos, guías prácticas y aprendizajes sobre infraestructura, servidores, virtualización, cloud y automatización.',
    site: context.site ?? 'https://brucepacheco.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/blog/${post.id}/`,
      categories: [post.data.category, ...post.data.tags],
    })),
    customData: '<language>es-MX</language>',
  });
}
