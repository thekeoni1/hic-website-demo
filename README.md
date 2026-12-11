# Hamilton Investment Club website (demo)

A static site built with Astro: the club's articles, weekly and monthly briefs and member profiles. This repository
is a temporary demo. Search engines are told not to index the hosted copy, and the join and mailing list
forms are mock-ups that send and store nothing.

## Install, build and preview

```
npm ci
npm run dev        # http://localhost:4321, reloads on change
npm run build      # writes the static site to dist/
npm run preview    # serves dist/ at http://localhost:4321
```

Posts are Markdown files in `src/content/posts/`, people in `src/content/authors/`, and the field
definitions for both in `src/content.config.ts`.

## Hosting settings

With no settings the site is built for the root of a server. Three environment variables, read in
`astro.config.mjs`, change that:

| Variable | Meaning |
| --- | --- |
| `HIC_SITE` | The site's origin, e.g. `https://<user>.github.io`. Used for absolute canonical addresses. |
| `HIC_BASE` | The path the site is served under, e.g. `/<repo>`. Every internal link, image, font and script gets it. |
| `HIC_HIDDEN` | `1` adds `<meta name="robots" content="noindex, nofollow">` to every page and writes a `robots.txt` that disallows everything. |

## GitHub Pages

`.github/workflows/deploy.yml` builds on every push to `main`, or by hand from the Actions tab, and
publishes to GitHub Pages. It takes `HIC_SITE` and `HIC_BASE` from `actions/configure-pages` and sets
`HIC_HIDDEN=1`. In the repository, set Settings > Pages > Source to "GitHub Actions".
