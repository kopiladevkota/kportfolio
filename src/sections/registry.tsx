import type { ComponentType } from 'react';
import type { SectionConfig, SectionId } from '../site.config';
import { About } from './About';
import { Blog } from './Blog';
import { Certifications } from './Certifications';
import { Contact } from './Contact';
import { DataStories } from './DataStories';
import { Education } from './Education';
import { Experience } from './Experience';
import { Projects } from './Projects';
import { Research } from './Research';
import { Skills } from './Skills';

/**
 * Maps each section id in site.config.ts to the component that draws it.
 * To create a new kind of section: build a component in this folder, add its
 * id to `SectionId` in site.config.ts, and register it here.
 */
export const registry: Record<SectionId, ComponentType<{ config: SectionConfig }>> = {
  about: About,
  projects: Projects,
  dataStories: DataStories,
  skills: Skills,
  experience: Experience,
  education: Education,
  certifications: Certifications,
  blog: Blog,
  research: Research,
  contact: Contact,
};
