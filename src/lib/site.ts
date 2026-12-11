// Site-wide facts. Contact details, mission and approach are the ones on the club's previous site, word for word.
export const site = {
  name: 'Hamilton Investment Club',
  place: 'Clinton, New York',
  email: 'Invest@hamilton.edu',
  address: ['198 College Hill Road', 'Clinton, NY 13323'],
  instagram: 'https://www.instagram.com/hamiltoncollegeinvestmentclub/',
  // The group in src/content/authors/ that is listed first, in larger cards, on the About page.
  board: 'Executive Board',
  // The group listed second, in medium cards that carry each person's `section` under the name.
  leaders: 'Section Leaders',
  // The one switch for post cover images. While false, post pages open without an image and no cover file
  // is built. Set to true to bring the covers back on post pages. The Articles lists never show covers.
  showCovers: false,
};

export const mission = [
  'At the Hamilton College Investment Club, our mission is to educate and empower students to engage with today’s financial markets while building the foundation for long-term financial success. This year, our main initiative is to publish weekly blog posts featuring concise, insightful articles on emerging and relevant market sectors, alongside perspectives from Hamilton’s extensive alumni network.',
  'We’re a rapidly growing community dedicated to sharing our research and insights with the broader student body. Beyond market education, we aim to give members tangible work they can proudly discuss in interviews and professional settings. We’re excited for a promising academic year ahead—and we hope you’ll join us as we learn and grow together.',
];

/** The first sentence of the mission, shown on the home page. */
export const missionLead = mission[0].slice(0, mission[0].indexOf('. ') + 1);

export const approach =
  'Our approach is to create a weekly blog that keeps our followers informed and with the latest updates across various markets. Each post will provide valuable insights, trends, and analyses, ensuring that our readers stay ahead of the curve. By consistently delivering relevant content, we aim to foster informed individuals who can navigate the ever-changing landscape of different markets. Stay tuned for our updates!';

// The mailing list, as described on the home page and on /subscribe/. The copy promises no schedule.
export const letter = {
  title: 'Mailing List',
  text: 'Market outlooks and feature articles from the club’s members.',
  note: 'Unsubscribe at any time.',
};

export const nav = [
  { label: 'Articles', href: '/articles/' },
  { label: 'About', href: '/about/' },
];

// The admin mock-up is not in the public repository. Its footer link appears only when its pages are present.
const hasAdmin = Object.keys(import.meta.glob('../pages/admin/index.astro')).length > 0;

export const demoLinks = [
  ...(hasAdmin ? [{ label: 'Publishing', href: '/admin/' }] : []),
  { label: 'Newsletter email', href: '/demo/newsletter/' },
];
