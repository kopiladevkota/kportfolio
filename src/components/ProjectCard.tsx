import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import type { Project } from '../content/types';
import { CoverArt } from './CoverArt';
import { Picture } from './Picture';

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <article className={`pcard spot${project.featured ? ' pcard--featured' : ''}`} data-reveal>
      <button type="button" className="pcard__media" onClick={() => onOpen(project)} aria-label={`Open the ${project.title} case study`}>
        {typeof project.cover === 'string' ? (
          <CoverArt art={project.cover} title={project.title} />
        ) : (
          <Picture pic={project.cover} sizes={project.featured ? '(min-width: 64rem) 36rem, 100vw' : '(min-width: 64rem) 24rem, 100vw'} />
        )}
        <span className="pcard__open" aria-hidden="true">
          <Maximize2 size={16} /> Case study
        </span>
      </button>
      <div className="pcard__body">
        <p className="pcard__meta">
          <span className="chip chip--cat">{project.category}</span>
          <span>{project.period}</span>
        </p>
        <h3 className="pcard__title">
          <button type="button" onClick={() => onOpen(project)}>
            {project.title}
          </button>
        </h3>
        <p className="pcard__summary">{project.summary}</p>
        {project.metrics && (
          <ul className="pcard__metrics">
            {project.metrics.slice(0, project.featured ? 3 : 2).map((m) => (
              <li key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        )}
        <ul className="tags" aria-label="Built with">
          {project.stack.slice(0, project.featured ? 7 : 5).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="pcard__links">
          <a href={project.repo} target="_blank" rel="noopener">
            <Github size={16} aria-hidden="true" /> Code<span className="visually-hidden"> for {project.title}</span>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener">
              <ArrowUpRight size={16} aria-hidden="true" /> {project.demo.includes('pypi') ? 'PyPI' : 'Live'}
              <span className="visually-hidden"> {project.title}</span>
            </a>
          )}
          {project.writeup && (
            <a href={project.writeup.href} target="_blank" rel="noopener">
              <ArrowUpRight size={16} aria-hidden="true" /> Write-up<span className="visually-hidden"> on {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
