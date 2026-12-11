// Site-wide facts. Contact details are the ones on the club's previous site, word for word; the mission was rewritten for this site.
export const site = {
  name: 'Hamilton Investment Club',
  place: 'Clinton, New York',
  email: 'Invest@hamilton.edu',
  address: ['198 College Hill Road', 'Clinton, NY 13323'],
  instagram: 'https://www.instagram.com/hamiltoncollegeinvestmentclub/',
  linkedin: 'https://www.linkedin.com/company/hamilton-investment-club/home/',
  // The group in src/content/authors/ that is listed first, in larger cards, on the About page.
  board: 'Executive Board',
  // The group listed second, in medium cards that carry each person's `section` under the name.
  leaders: 'Section Leaders',
  // The one switch for post cover images. While false, post pages open without an image and no cover file
  // is built. Set to true to bring the covers back on post pages. The Articles lists never show covers.
  showCovers: false,
};

export const mission = [
  'The Hamilton College Investment Club (HIC) is a student-led organization built to educate and empower students interested in understanding financial markets and investing. HIC places a strong emphasis on active learning and mentorship, and analysts learn to analyze market trends, value companies, write research reports, and pitch stocks for the club’s portfolio. We seek to help members develop the skills and build the confidence necessary for success in roles across the financial services industry.',
];

/** The first sentence of the mission. */
export const missionLead = mission[0].slice(0, mission[0].indexOf('. ') + 1);

// Where a profile's LinkedIn link goes when the person's file has no `linkedin` URL: LinkedIn's home page,
// a stand-in for the demo. Set it to undefined to show the link only for people with their own URL.
export const linkedinFallback: string | undefined = 'https://www.linkedin.com/';

// The team that writes the weekly briefs. Its name stands in the post header in place of the five writers,
// whose names are on their sections; the short form is used in the archive rows.
export const briefTeam = { name: 'Macro, Rates & Cross-Asset Team', short: 'Macro Team' };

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

// The site-wide disclaimer, in the monthly outlook's wording. Used in the footer and the sample newsletter.
export const disclaimer = 'Prepared for educational purposes. Not investment advice.';
