import type { ComponentType } from 'react';
import type { SectionConfig, SectionId } from '../site.config';
import { About } from './About';
import { Certifications } from './Certifications';
import { Contact } from './Contact';
import { Education } from './Education';
import { Experience } from './Experience';
import { Highlights } from './Highlights';
import { MoreProjects } from './MoreProjects';
import { Projects } from './Projects';
import { Research } from './Research';
import { Skills } from './Skills';
import { Writing } from './Writing';

/**
 * Maps each section id in site.config.ts to the component that draws it.
 * To create a brand-new section type: build a component in this folder,
 * add its id to `SectionId` in site.config.ts, and register it here.
 */
export const registry: Record<SectionId, ComponentType<{ config: SectionConfig }>> = {
  about: About,
  projects: Projects,
  moreProjects: MoreProjects,
  experience: Experience,
  education: Education,
  skills: Skills,
  research: Research,
  certifications: Certifications,
  highlights: Highlights,
  writing: Writing,
  contact: Contact,
};
