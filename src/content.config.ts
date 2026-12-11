import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { site } from './lib/site';

// One Markdown file per post in src/content/posts/. The file name is the URL slug.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      type: z.enum(['feature-article', 'monthly-brief']),
      // One author id, or a list of ids for a post with several authors. Always read as a list.
      author: z.preprocess((value) => (Array.isArray(value) ? value : [value]), z.array(reference('authors')).min(1)),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      // Path of a cover image relative to the post file, e.g. ./covers/my-post.jpg. Resized at build time.
      // With covers switched off in src/lib/site.ts it is kept as plain text, so no image is built or shipped.
      cover: site.showCovers ? image().optional() : z.string().optional(),
      // Site path of a PDF under public/, offered as a download on the post page.
      pdf: z.string().optional(),
      disclaimer: z.string().optional(),
    }),
});

// One Markdown file per person in src/content/authors/. The body is an optional bio.
// Everyone has a profile page at /authors/<id>/. Everyone appears on the About page too, unless `listed` is false.
const authors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    // Site path of a portrait under public/. Until one is set the person's frame is left empty on purpose.
    photo: z.string().optional(),
    // About page: "Executive Board" is listed first in larger cards, "Section Leaders" second in medium cards;
    // every other group follows as a grid of small cards.
    group: z.string().default('Members'),
    // The section a Section Leader leads, e.g. "Technology". Shown as a line under the name on their About card.
    section: z.string().optional(),
    // false keeps the person off the About page. Their profile page, articles and bylines are unaffected.
    listed: z.boolean().default(true),
    // Lower numbers come first within a group; people without one follow by name.
    order: z.number().optional(),
    // Profile fields, all optional. A field left out keeps its label on the profile with a blank line for the value;
    // the headline, LinkedIn and email are simply not shown until they are set.
    headline: z.string().optional(), // one line under the name, e.g. a current or upcoming role
    major: z.string().optional(),
    classYear: z.coerce.number().int().optional(), // e.g. 2027; also splits a group on About into class years
    hometown: z.string().optional(),
    position: z.string().optional(), // position in the club
    involvements: z.string().optional(), // campus involvements, as one line
    linkedin: z.string().url().optional(),
    email: z.string().email().optional(),
  }),
});

export const collections = { posts, authors };
