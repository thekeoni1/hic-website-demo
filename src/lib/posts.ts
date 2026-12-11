import { getCollection, getEntries, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { site } from './site';
import { url } from './url';

export type Post = CollectionEntry<'posts'>;
export type Author = CollectionEntry<'authors'>;
export type PostType = Post['data']['type'];

export const typeLabels: Record<PostType, string> = {
  'feature-article': 'Feature article',
  'monthly-brief': 'Monthly brief',
};

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.data.title.localeCompare(b.data.title));
}

/** Everyone in src/content/authors/, in Team page order. */
export async function getPeople(): Promise<Author[]> {
  const people = await getCollection('authors');
  return people.sort(
    (a, b) => (a.data.order ?? Infinity) - (b.data.order ?? Infinity) || a.data.name.localeCompare(b.data.name),
  );
}

export const postAuthors = (post: Post) => getEntries(post.data.author);
export const hasAuthor = (post: Post, id: string) => post.data.author.some((author) => author.id === id);

/** A post's cover image, or nothing when it has none or covers are switched off in src/lib/site.ts. */
export const postCover = (post: Post) =>
  site.showCovers && typeof post.data.cover === 'object' ? (post.data.cover as ImageMetadata) : undefined;

export const postUrl = (post: Post) => url(`/articles/${post.id}/`);
export const authorUrl = (id: string) => url(`/authors/${id}/`);

// Front matter dates are plain calendar dates, so they are formatted in UTC.
export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const formatMonth = (date: Date) =>
  date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', timeZone: 'UTC' });
/** The date as it appears in a row under a year heading, e.g. "Nov 15". */
export const formatShortDate = (date: Date) =>
  date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** The label shown above a post's title. Monthly briefs share one title, so theirs carries the month. */
export const postKicker = (post: Post) =>
  post.data.type === 'monthly-brief'
    ? `${typeLabels[post.data.type]}, ${formatMonth(post.data.date)}`
    : typeLabels[post.data.type];

/** The title for browser tabs and anywhere the kicker is not shown beside it. */
export const postFullTitle = (post: Post) =>
  post.data.type === 'monthly-brief' ? `${post.data.title}, ${formatMonth(post.data.date)}` : post.data.title;

const escapeHtml = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The first body paragraph of a post as HTML, skipping headings, figures and lists. Wording is untouched. */
export function firstParagraph(post: Post): string {
  const blocks = (post.body ?? '').split(/\r?\n\s*\r?\n/).map((part) => part.trim());
  for (const block of blocks) {
    const html = block.match(/^<p>(.*)<\/p>$/s)?.[1];
    if (html !== undefined) {
      if (/^<strong>[^<]*<\/strong>$/.test(html)) continue; // a bold line used as a heading
      return html;
    }
    if (block && !/^[#<\-*>|]/.test(block) && !/^\d+\.\s/.test(block)) {
      return escapeHtml(block)
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, text, href) => `<a href="${url(href)}">${text}</a>`)
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>');
    }
  }
  return '';
}
