import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectModal } from '../components/ProjectModal';
import { Section } from '../components/Section';
import { projects } from '../content/projects';
import type { Project, ProjectCategory } from '../content/types';
import type { SectionConfig } from '../site.config';

const categories: ('All' | ProjectCategory)[] = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

export function Projects({ config }: { config: SectionConfig }) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [open, setOpen] = useState<Project | null>(null);
  const shown = projects.filter((p) => filter === 'All' || p.category === filter).sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <Section config={config}>
      <div className="filters" role="group" aria-label="Filter projects by area" data-reveal>
        {categories.map((c) => {
          const count = c === 'All' ? projects.length : projects.filter((p) => p.category === c).length;
          return (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c} <span className="filters__count">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="visually-hidden" aria-live="polite">
        Showing {shown.length} projects
      </p>
      <div className="pgrid">
        {shown.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={setOpen} />
        ))}
      </div>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
