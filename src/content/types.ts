/**
 * Shared shapes for every content file in src/content.
 * TypeScript checks your edits against these when you run `npm run build`,
 * so a typo in a field name fails loudly instead of silently breaking a section.
 */

export interface Link {
  label: string;
  href: string;
}

/** A screenshot or other raster image shown as a numbered, captioned figure. */
export interface ImageFigure {
  kind: 'image';
  /** Path under /public, without the size suffix. Export -640.webp, -1000.webp and -1400.webp versions. */
  src: string;
  /** Intrinsic width and height of the original image (keeps layout stable). */
  width: number;
  height: number;
  alt: string;
  caption: string;
}

/** One box in a flow diagram. `detail` is a short second line. */
export interface DiagramNode {
  label: string;
  detail?: string;
}

/** A step is a single node, or several nodes that run side by side (a branch). */
export type DiagramStep = DiagramNode | { branch: DiagramNode[]; note?: string };

/** An architecture or data-flow diagram drawn by the site from plain data. */
export interface DiagramFigure {
  kind: 'diagram';
  steps: DiagramStep[];
  caption: string;
}

export type Figure = ImageFigure | DiagramFigure;

export interface Project {
  /** Used for the page anchor (#work-<id>). Keep it short, lowercase, no spaces. */
  id: string;
  title: string;
  /** One sentence shown under the title. */
  summary: string;
  /** When and in what context it was built, e.g. "Jun – Jul 2026, Code Like Her Fellowship". */
  period: string;
  role?: string;
  problem: string;
  approach: string;
  highlights: string[];
  applications?: string;
  /** Only documented, verifiable outcomes. Leave out rather than guess. */
  outcome?: string;
  stack: string[];
  repo: string;
  demo?: string;
  writeup?: Link;
  figures: Figure[];
}

export interface MinorProject {
  title: string;
  description: string;
  stack: string;
  year: string;
  links: Link[];
}

export interface ExperienceEntry {
  organisation: string;
  role: string;
  period: string;
  location?: string;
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

export interface SkillGroup {
  name: string;
  items: string[];
  /** Optional: where this skill group is evidenced (shown as a small note). */
  evidence?: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date?: string;
  credential?: string;
}

export interface Highlight {
  year: string;
  title: string;
  detail: string;
  link?: Link;
}

export interface Article {
  title: string;
  date: string;
  /** ISO date, used for sorting and the <time> element. */
  isoDate: string;
  summary: string;
  href: string;
}

export interface Interest {
  title: string;
  body: string;
  evidence?: Link;
}
