import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { experience } from '../content/experience';
import { site, type SectionConfig } from '../site.config';

const kindIcon = { volunteer: 'heart', internship: 'laptop', training: 'award', job: 'briefcase' } as const;

export function Experience({ config }: { config: SectionConfig }) {
  const entries = site.experienceOrder === 'newest-first' ? [...experience].reverse() : experience;
  return (
    <Section config={config}>
      <ol className="timeline">
        {entries.map((e) => (
          <li key={e.organisation} className={`timeline__item${e.current ? ' timeline__item--current' : ''}`} data-reveal>
            <span className="timeline__icon">
              <Icon name={kindIcon[e.kind]} size={18} />
            </span>
            <div className="timeline__card spot">
              <div className="timeline__meta">
                <p className="timeline__period">{e.period}</p>
                {e.current && <span className="tag tag--now">Current role</span>}
                {e.tags?.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <h3>{e.role}</h3>
              <p className="timeline__org">
                {e.organisation}
                {e.location ? `, ${e.location}` : ''}
              </p>
              <p>{e.summary}</p>
              {e.points && (
                <ul className="ticks">
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              )}
              {e.learned && (
                <ul className="timeline__learned" aria-label="Skills from this role">
                  {e.learned.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              )}
              {e.link &&
                (e.link.href.startsWith('#') ? (
                  <a className="textlink" href={e.link.href}>
                    {e.link.label}
                  </a>
                ) : (
                  <a className="textlink" href={e.link.href} target="_blank" rel="noopener">
                    {e.link.label}
                  </a>
                ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
