import rss from '@astrojs/rss';
import { publishedArticles } from '../lib/articles';
export async function GET() {
  return rss({
    title: 'Always in Beta',
    description:
      'Making sense of a world running on AI. Independent perspectives by Inder Chauhan.',
    site: 'https://indr.dev',
    items: (await publishedArticles())
      .filter((entry) => !entry.data.demo)
      .map((entry) => ({
        title: entry.data.title,
        description: entry.data.description,
        pubDate: entry.data.date,
        link: `/articles/${entry.id}/`,
        categories: entry.data.tags,
      })),
  });
}
