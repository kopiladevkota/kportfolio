/**
 * Shared shapes for every content file in src/content.
 * `npm run build` type-checks your edits against these, so a typo in a field
 * name fails loudly instead of silently breaking a section.
 */

export interface Link {
  label: string;
  href: string;
}

/**
 * A raster image exported at several widths, e.g. /images/projects/x-480.webp,
 * x-960.webp. `src` is the path without the "-480.webp" suffix.
 */
export interface Picture {
  src: string;
  width: number;
  height: number;
  /** The widths that exist on disk, smallest first. */
  widths: number[];
  alt: string;
  caption?: string;
}

/** One box in a flow diagram. `detail` is a short second line. */
export interface DiagramNode {
  label: string;
  detail?: string;
}

/** A step is a single node, or several nodes that run side by side (a branch). */
export type DiagramStep = DiagramNode | { branch: DiagramNode[]; note?: string };

export interface Diagram {
  steps: DiagramStep[];
  caption: string;
}

export type ProjectCategory = 'AI & LLMs' | 'Machine learning' | 'Data analytics' | 'Back end & APIs' | 'Web & tools';

/** Drawn cover art for projects without a screenshot. */
export type CoverArt = 'recommender' | 'api' | 'terminal' | 'notebook';

/** Interactive chart shown inside a project's case study. */
export type ProjectStory = 'automl' | 'olympics' | 'recommender';

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  /** Used for the page anchor (#work-<id>). Lowercase, no spaces. */
  id: string;
  title: string;
  /** One sentence shown on the card. */
  summary: string;
  category: ProjectCategory;
  /** Featured projects get a larger card and are listed first. */
  featured: boolean;
  period: string;
  role?: string;
  /** Card image: a screenshot (Picture) or a drawn illustration (CoverArt). */
  cover: Picture | CoverArt;
  /** Up to three headline numbers. Only documented, measured results. */
  metrics?: Metric[];
  problem?: string;
  approach?: string;
  highlights?: string[];
  applications?: string;
  stack: string[];
  repo: string;
  demo?: string;
  writeup?: Link;
  /** Extra screenshots shown in the case study. */
  gallery?: Picture[];
  diagram?: Diagram;
  story?: ProjectStory;
}

export interface ExperienceEntry {
  organisation: string;
  role: string;
  period: string;
  location?: string;
  kind: 'fellowship' | 'internship' | 'job';
  summary: string;
  points?: string[];
  link?: Link;
}

export interface EducationEntry {
  institution: string;
  qualification: string;
  period: string;
  detail?: string;
}

export type SkillIcon = 'brain' | 'chart' | 'sigma' | 'bot' | 'server' | 'layout' | 'database' | 'rocket' | 'code';

export interface SkillGroup {
  name: string;
  icon: SkillIcon;
  items: string[];
  /** Where this skill group can be seen in your work. */
  evidence?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  credential?: string;
}

export type ArticleTopic = 'AI agents' | 'AI engineering' | 'AI search (AEO/GEO)';

export interface Article {
  title: string;
  /** Display date, e.g. "Aug 2, 2026". */
  date: string;
  /** ISO date, used for sorting and the <time> element. */
  isoDate: string;
  summary: string;
  href: string;
  topic: ArticleTopic;
  tags: string[];
  cover?: Picture;
}

export interface Interest {
  title: string;
  body: string;
  evidence?: Link;
}
