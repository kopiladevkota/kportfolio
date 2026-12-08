/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION: the one file that controls the page.
 * ─────────────────────────────────────────────────────────────
 *
 *  • Reorder sections by moving lines in `sections`.
 *  • Hide a section by setting `enabled: false` (its content file stays untouched).
 *  • Rename a section or its menu label with `title` / `navLabel`.
 *  • Content lives in src/content/*.ts, one file per section.
 *
 *  See README.md ("Updating the site") for step-by-step examples.
 */

export type SectionId =
  | 'about'
  | 'projects'
  | 'moreProjects'
  | 'experience'
  | 'education'
  | 'skills'
  | 'research'
  | 'certifications'
  | 'highlights'
  | 'writing'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  enabled: boolean;
  /** Heading shown on the page. */
  title: string;
  /** Short line under the heading. Leave empty for none. */
  intro?: string;
  /** Label in the top menu. Omit to keep the section out of the menu. */
  navLabel?: string;
}

export const site = {
  /** Public address of the deployed site, no trailing slash. Used for SEO tags, sitemap and social cards. */
  url: 'https://kopiladevkota.pages.dev',
  name: 'Kopila Devkota',
  title: 'Kopila Devkota, AI/ML engineer',
  description:
    'Kopila Devkota is an AI/ML engineer in Kathmandu building retrieval-augmented assistants, agentic workflows and explainable AutoML pipelines.',
  locale: 'en',
  /** Source code of this site, linked in the footer. */
  sourceRepo: 'https://github.com/kopiladevkota/kportfolio',
  /** Show the phone number in the contact section. Off by default for privacy. */
  showPhone: false,
};

export const sections: SectionConfig[] = [
  {
    id: 'about',
    enabled: true,
    title: 'About',
    navLabel: 'About',
  },
  {
    id: 'projects',
    enabled: true,
    title: 'Selected work',
    intro: 'Six projects, each with the problem it addresses, how it is built, and the code.',
    navLabel: 'Work',
  },
  {
    id: 'moreProjects',
    enabled: true,
    title: 'Also built',
    intro: 'Smaller back-end, front-end and tooling projects.',
  },
  {
    id: 'experience',
    enabled: true,
    title: 'Experience',
    navLabel: 'Experience',
  },
  {
    id: 'education',
    enabled: true,
    title: 'Education',
  },
  {
    id: 'skills',
    enabled: true,
    title: 'Skills',
    intro: 'Tools I have used in shipped code. Each group points to where you can see it.',
    navLabel: 'Skills',
  },
  {
    id: 'research',
    enabled: true,
    title: 'Research interests',
    intro: 'Questions that keep coming up in my projects and writing.',
  },
  {
    id: 'certifications',
    enabled: true,
    title: 'Certifications',
  },
  {
    id: 'highlights',
    enabled: true,
    title: 'Highlights',
  },
  {
    id: 'writing',
    enabled: true,
    title: 'Writing',
    intro: 'Notes on building AI systems, published on Medium.',
    navLabel: 'Writing',
  },
  {
    id: 'contact',
    enabled: true,
    title: 'Contact',
    navLabel: 'Contact',
  },
];
