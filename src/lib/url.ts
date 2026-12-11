// The site may be served under a sub-path (see HIC_BASE in astro.config.mjs). Every internal address in
// the templates goes through `url()` so it carries that path. With no base set it returns the path as is.
const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/** A root-relative path such as /articles/ with the base path in front. Other addresses pass through. */
export const url = (path: string) => (/^\/(?!\/)/.test(path) ? base + path : path);

declare const __HIC_HIDDEN__: boolean;
/** True for the hosted demo build, which is kept out of search engines (HIC_HIDDEN=1). */
export const hidden = __HIC_HIDDEN__;

/** The robots value for redirect pages: noindex always, plus nofollow in the hidden build. */
export const redirectRobots = hidden ? 'noindex, nofollow' : 'noindex';
