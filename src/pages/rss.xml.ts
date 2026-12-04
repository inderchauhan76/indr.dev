import rss from '@astrojs/rss';
import { publishedArticles } from '../lib/articles';
export async function GET() {
  return rss({ title: 'indr.dev — Technical notebook', description: 'Technical articles, practical notes, and ideas by Inder.', site: 'https://indr.dev', items: (await publishedArticles()).map(entry => ({ title: entry.data.title, description: entry.data.description, pubDate: entry.data.date, link: `/articles/${entry.id}/` })) });
}
