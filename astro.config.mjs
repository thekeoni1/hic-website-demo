import { existsSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Hosting settings come from the environment, so nothing here names a host or a repository.
// With none of them set the site builds for the root of any server, as it always has.
//   HIC_SITE    the site's origin, e.g. https://example.github.io
//   HIC_BASE    the path the site is served under, e.g. /hic-demo (empty or unset: the root)
//   HIC_HIDDEN  set to 1 to keep the site out of search engines: every page gets a noindex, nofollow
//               robots tag and robots.txt disallows everything. Used for the temporary hosted demo.
const site = process.env.HIC_SITE || undefined;
const base = (process.env.HIC_BASE || '').replace(/\/+$/, '') || undefined;
const hidden = process.env.HIC_HIDDEN === '1';

// The admin mock-up is kept out of the public repository. A hidden build must never include it.
if (hidden && existsSync(new URL('./src/pages/admin/', import.meta.url))) {
  throw new Error('HIC_HIDDEN=1 builds the public demo, but src/pages/admin/ is present. Build from a clean clone.');
}

/** Puts the base path in front of root-relative links and images in post bodies (raw HTML included). */
function postBodyBase(prefix) {
  const fix = (value) => (typeof value === 'string' && /^\/(?!\/)/.test(value) ? prefix + value : value);
  return {
    name: 'post-body-base',
    element: {
      filter: ['a', 'img', 'source'],
      visit(node, ctx) {
        for (const key of ['href', 'src']) {
          const value = node.properties?.[key];
          if (fix(value) !== value) ctx.setProperty(node, key, fix(value));
        }
      },
    },
    raw(node, ctx) {
      const value = node.value.replace(/\b(href|src)=(["'])\/(?!\/)/g, `$1=$2${prefix}/`);
      if (value !== node.value) ctx.setField(node, 'value', value);
    },
  };
}

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  vite: { define: { __HIC_HIDDEN__: JSON.stringify(hidden) } },
  markdown: {
    // Post text is published verbatim, so punctuation is never rewritten.
    processor: satteri({
      features: { smartPunctuation: false },
      hastPlugins: base ? [postBodyBase(base)] : [],
    }),
  },
  integrations: hidden
    ? [
        {
          name: 'hidden-robots',
          hooks: {
            'astro:build:done': ({ dir }) => writeFileSync(new URL('robots.txt', dir), 'User-agent: *\nDisallow: /\n'),
          },
        },
      ]
    : [],
});
