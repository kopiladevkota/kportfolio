/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION: the one file that controls the page.
 * ─────────────────────────────────────────────────────────────
 *
 *  • Reorder sections by moving lines in `sections`.
 *  • Hide a section by setting `enabled: false` (its content file stays untouched).
 *  • Rename a section with `title`, its small label with `kicker`,
 *    or its menu entry with `navLabel` (remove navLabel to keep it out of the menu).
 *  • Content lives in src/content/*.ts, one file per section.
 *
 *  See README.md ("Updating the site") for step-by-step examples.
 */

export type SectionId =
  | 'about'
  | 'projects'
  | 'dataStories'
  | 'skills'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'blog'
  | 'research'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  enabled: boolean;
  /** Small label above the heading. */
  kicker?: string;
  /** Heading shown on the page. */
  title: string;
  /** Short line under the heading. */
  intro?: string;
  /** Label in the top menu. Omit to keep the section out of the menu. */
  navLabel?: string;
}

export const site = {
  /** Public address of the deployed site, no trailing slash. Used for SEO tags, sitemap and social cards. */
  url: 'https://portfolio.kopiladevkota.workers.dev',
  name: 'Kopila Devkota',
  title: 'Kopila Devkota | Data Scientist, Statistical Programmer & AI/ML Engineer',
  description:
    'Kopila Devkota is a data scientist in Kathmandu, Nepal, programming clinical trial data in SAS and R at Nimble Clinical Research, with a background in machine-learning pipelines, agentic and retrieval-augmented AI, and interactive analytics.',
  locale: 'en',
  /** Source code of this site, linked in the footer. */
  sourceRepo: 'https://github.com/kopiladevkota/kportfolio',
  /** Medium profile; the blog section links here and the live feed reads it. */
  medium: 'https://medium.com/@kopiladevkota7',
  /** Show the phone number in the contact section. Off by default for privacy. */
  showPhone: false,
  /** Experience timeline order: 'oldest-first' (a journey) or 'newest-first' (CV style). */
  experienceOrder: 'oldest-first' as 'oldest-first' | 'newest-first',
};

export const sections: SectionConfig[] = [
  {
    id: 'about',
    enabled: true,
    kicker: 'About',
    title: 'Data in, decisions out',
    navLabel: 'About',
  },
  {
    id: 'projects',
    enabled: true,
    kicker: 'Portfolio',
    title: 'Projects',
    intro: 'Machine learning, retrieval-augmented AI, analytics and back-end work. Open any card for the full case study.',
    navLabel: 'Projects',
  },
  {
    id: 'dataStories',
    enabled: true,
    kicker: 'Interactive analysis',
    title: 'Data stories',
    intro: 'Live charts built from the data in my own projects. Hover, switch metrics and try the models.',
    navLabel: 'Data stories',
  },
  {
    id: 'skills',
    enabled: true,
    kicker: 'Toolkit',
    title: 'Skills and activity',
    intro: 'What I use, where it shows up in my code, and how often I ship.',
    navLabel: 'Skills',
  },
  {
    id: 'experience',
    enabled: true,
    kicker: 'Career',
    title: 'Experience',
    intro: 'From rural tech outreach to clinical data science: every role, in the order it happened.',
    navLabel: 'Experience',
  },
  {
    id: 'education',
    enabled: true,
    kicker: 'Learning',
    title: 'Education',
  },
  {
    id: 'certifications',
    enabled: true,
    kicker: 'Credentials',
    title: 'Certifications',
    intro: 'Grouped by area. Open a certificate to see it full size, or follow the link to verify it with the issuer.',
  },
  {
    id: 'blog',
    enabled: true,
    kicker: 'Writing',
    title: 'From my blog',
    intro: 'Articles on AI agents, AI engineering and search in the age of AI answers, published on Medium.',
    navLabel: 'Blog',
  },
  {
    id: 'research',
    enabled: true,
    kicker: 'Curiosity',
    title: 'Research interests',
  },
  {
    id: 'contact',
    enabled: true,
    kicker: 'Contact',
    title: 'Let’s work with data together',
    navLabel: 'Contact',
  },
];
