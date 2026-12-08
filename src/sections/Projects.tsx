import { FigureBlock } from '../components/FigureBlock';
import { Section } from '../components/Section';
import { projects } from '../content/projects';
import type { Project } from '../content/types';
import type { SectionConfig } from '../site.config';

function ProjectEntry({ project }: { project: Project }) {
  const [lead, ...rest] = project.figures;
  return (
    <article id={`work-${project.id}`} className="project" aria-labelledby={`work-${project.id}-title`}>
      <header className="project__header">
        <h3 id={`work-${project.id}-title`} className="project__title">
          {project.title}
        </h3>
        <p className="project__summary">{project.summary}</p>
      </header>

      {lead && <FigureBlock figure={lead} />}

      <div className="split">
        <div className="split__main prose">
          <h4 className="runin">The problem</h4>
          <p>{project.problem}</p>
          <h4 className="runin">What I built</h4>
          <p>{project.approach}</p>
          <h4 className="runin">Technical highlights</h4>
          <ul className="prose__list">
            {project.highlights.map((h, i) => (
              <li key={i}>{h}</li>
            ))}
          </ul>
          {project.outcome && (
            <>
              <h4 className="runin">Results</h4>
              <p>{project.outcome}</p>
            </>
          )}
          {project.applications && (
            <>
              <h4 className="runin">Where it applies</h4>
              <p>{project.applications}</p>
            </>
          )}
        </div>

        <aside className="split__aside notes" aria-label={`${project.title} details`}>
          <dl className="notes__list">
            <div className="notes__item">
              <dt>Built</dt>
              <dd>{project.period}</dd>
            </div>
            {project.role && (
              <div className="notes__item">
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
            )}
            <div className="notes__item">
              <dt>Stack</dt>
              <dd>
                <ul className="stack">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className="notes__item">
              <dt>Links</dt>
              <dd>
                <ul className="notes__links">
                  <li>
                    <a href={project.repo} target="_blank" rel="noopener">
                      Code on GitHub
                    </a>
                  </li>
                  {project.demo && (
                    <li>
                      <a href={project.demo} target="_blank" rel="noopener">
                        Live demo
                      </a>
                    </li>
                  )}
                  {project.writeup && (
                    <li>
                      <a href={project.writeup.href} target="_blank" rel="noopener">
                        {project.writeup.label}
                      </a>
                    </li>
                  )}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      {rest.map((f, i) => (
        <FigureBlock key={i} figure={f} />
      ))}
    </article>
  );
}

export function Projects({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <div className="projects">
        {projects.map((p) => (
          <ProjectEntry key={p.id} project={p} />
        ))}
      </div>
    </Section>
  );
}
