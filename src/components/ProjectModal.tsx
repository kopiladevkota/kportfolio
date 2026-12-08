import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, X } from 'lucide-react';
import type { Picture as Pic, Project } from '../content/types';
import { CoverArt } from './CoverArt';
import { Diagram } from './Diagram';
import { Picture } from './Picture';
import { AutomlStory, OlympicsStory, RecommenderStory } from './Stories';

/** Full case study in a native <dialog>: focus is trapped and Escape closes it. */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      setSlide(0);
      d.showModal();
      document.documentElement.classList.add('modal-open');
    }
    if (!project && d.open) d.close();
  }, [project]);

  const images: Pic[] = project ? [...(typeof project.cover === 'string' ? [] : [project.cover]), ...(project.gallery ?? [])] : [];
  const current = images[slide];

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={() => {
        document.documentElement.classList.remove('modal-open');
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {project && (
        <div className="modal__panel">
          <button type="button" className="modal__close" onClick={() => ref.current?.close()} aria-label="Close case study">
            <X />
          </button>
          <header className="modal__head">
            <p className="kicker">
              {project.category} · {project.period}
            </p>
            <h2 id="modal-title">{project.title}</h2>
            <p className="modal__summary">{project.summary}</p>
            {project.role && <p className="modal__role">{project.role}</p>}
          </header>

          <div className="modal__gallery">
            {current ? (
              <figure>
                <div className="modal__frame">
                  <Picture pic={current} sizes="(min-width: 60rem) 56rem, 100vw" eager />
                </div>
                {current.caption && <figcaption>{current.caption}</figcaption>}
              </figure>
            ) : (
              typeof project.cover === 'string' && (
                <div className="modal__frame">
                  <CoverArt art={project.cover} title={project.title} />
                </div>
              )
            )}
            {images.length > 1 && (
              <div className="modal__thumbs">
                <button type="button" className="icon-btn" onClick={() => setSlide((slide - 1 + images.length) % images.length)} aria-label="Previous image">
                  <ChevronLeft />
                </button>
                <ul>
                  {images.map((im, k) => (
                    <li key={im.src}>
                      <button type="button" aria-pressed={k === slide} onClick={() => setSlide(k)} aria-label={`Image ${k + 1} of ${images.length}`}>
                        <img src={`${im.src}-${im.widths[0]}.webp`} alt="" width={96} height={Math.round((96 * im.height) / im.width)} />
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="icon-btn" onClick={() => setSlide((slide + 1) % images.length)} aria-label="Next image">
                  <ChevronRight />
                </button>
              </div>
            )}
          </div>

          {project.metrics && (
            <ul className="kpis kpis--modal">
              {project.metrics.map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="modal__grid">
            <div className="modal__text">
              {project.problem && (
                <>
                  <h3>The problem</h3>
                  <p>{project.problem}</p>
                </>
              )}
              {project.approach && (
                <>
                  <h3>What I built</h3>
                  <p>{project.approach}</p>
                </>
              )}
              {project.highlights && (
                <>
                  <h3>Technical highlights</h3>
                  <ul className="ticks">
                    {project.highlights.map((h, k) => (
                      <li key={k}>{h}</li>
                    ))}
                  </ul>
                </>
              )}
              {project.applications && (
                <>
                  <h3>Where it applies</h3>
                  <p>{project.applications}</p>
                </>
              )}
            </div>
            <aside className="modal__aside">
              <h3>Built with</h3>
              <ul className="tags">
                {project.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="modal__links">
                <a className="btn btn--line btn--sm" href={project.repo} target="_blank" rel="noopener">
                  <Github size={16} aria-hidden="true" /> View code
                </a>
                {project.demo && (
                  <a className="btn btn--gold btn--sm" href={project.demo} target="_blank" rel="noopener">
                    <ArrowUpRight size={16} aria-hidden="true" /> {project.demo.includes('pypi') ? 'Open on PyPI' : 'Open live demo'}
                  </a>
                )}
                {project.writeup && (
                  <a className="btn btn--line btn--sm" href={project.writeup.href} target="_blank" rel="noopener">
                    <ArrowUpRight size={16} aria-hidden="true" /> {project.writeup.label}
                  </a>
                )}
              </div>
            </aside>
          </div>

          {project.diagram && <Diagram diagram={project.diagram} />}
          {project.story === 'automl' && <AutomlStory />}
          {project.story === 'olympics' && <OlympicsStory />}
          {project.story === 'recommender' && <RecommenderStory />}
        </div>
      )}
    </dialog>
  );
}
