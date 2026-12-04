import { getCollection } from 'astro:content';
export async function publishedArticles() {
  return (
    await getCollection(
      'articles',
      ({ data }) => !data.draft && data.date <= new Date(),
    )
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('en-NZ', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
export const readingTime = (body = '') =>
  Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220));
