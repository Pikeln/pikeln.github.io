import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'blog'>;

export function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function withBase(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^\/+/, '');
  return `${normalizedBase}${normalizedPath}`;
}

export function getBlogIndexUrl(): string {
  return withBase('blog/');
}

export function getPostUrl(post: BlogPost): string {
  return withBase(`blog/${post.id}/`);
}

export function getCategoryUrl(category: string): string {
  return withBase(`blog/categoria/${slugify(category)}/`);
}

export async function getBlogPosts(options?: {
  includeDrafts?: boolean;
  excludeFuture?: boolean;
}): Promise<BlogPost[]> {
  const allowDrafts = options?.includeDrafts ?? import.meta.env.DEV;
  const excludeFuture = options?.excludeFuture ?? false;
  const now = Date.now();

  const posts = await getCollection('blog', ({ data }) => {
    if (!allowDrafts && data.draft) return false;
    if (excludeFuture && data.publishedAt.valueOf() > now) return false;
    return true;
  });

  return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export async function getRecentPublishedPosts(limit = 3): Promise<BlogPost[]> {
  const posts = await getBlogPosts({ includeDrafts: false, excludeFuture: true });
  return posts.slice(0, limit);
}

export function formatDateMX(date: Date): string {
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function estimateReadingTime(markdownBody?: string): number {
  if (!markdownBody) return 1;
  const cleanText = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!cleanText) return 1;
  const words = cleanText.split(' ').length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getCategories(posts: BlogPost[]): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    const slug = slugify(post.data.category);
    const existing = map.get(slug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(slug, { name: post.data.category, slug, count: 1 });
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'es-MX'));
}

export function getTags(posts: BlogPost[]): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      const slug = slugify(tag);
      const existing = map.get(slug);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(slug, { name: tag, slug, count: 1 });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'es-MX'));
}

export function getRelatedPosts(
  currentPost: BlogPost,
  allPosts: BlogPost[],
  limit = 3
): BlogPost[] {
  const currentTags = new Set(currentPost.data.tags.map(slugify));
  const currentCategory = slugify(currentPost.data.category);

  return allPosts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      let score = 0;
      if (slugify(post.data.category) === currentCategory) score += 2;
      for (const tag of post.data.tags) {
        if (currentTags.has(slugify(tag))) score += 1;
      }
      return { post, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.post.data.publishedAt.valueOf() - a.post.data.publishedAt.valueOf();
    })
    .slice(0, limit)
    .map((item) => item.post);
}
