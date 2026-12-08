import type { ReactNode } from 'react';
import type { SectionConfig } from '../site.config';

/**
 * Shared wrapper for every content section: anchor id, heading in the left
 * rail on wide screens, optional intro line, and the content area.
 */
export function Section({ config, children, className }: { config: SectionConfig; children: ReactNode; className?: string }) {
  const headingId = `${config.id}-title`;
  return (
    <section id={config.id} className={`section section--${config.id}${className ? ` ${className}` : ''}`} aria-labelledby={headingId}>
      <div className="section__inner">
        <header className="section__head">
          <h2 id={headingId} className="section__title">
            {config.title}
          </h2>
          {config.intro && <p className="section__intro">{config.intro}</p>}
        </header>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}
