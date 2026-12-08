import type { ReactNode } from 'react';
import type { SectionConfig } from '../site.config';

/** Shared wrapper: anchor id, kicker, heading and intro, then the content. */
export function Section({ config, children, className }: { config: SectionConfig; children: ReactNode; className?: string }) {
  const headingId = `${config.id}-title`;
  return (
    <section id={config.id} className={`section section--${config.id}${className ? ` ${className}` : ''}`} aria-labelledby={headingId}>
      <div className="wrap">
        <header className="section__head" data-reveal>
          {config.kicker && <p className="kicker">{config.kicker}</p>}
          <h2 id={headingId} className="section__title">
            {config.title}
          </h2>
          {config.intro && <p className="section__intro">{config.intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
