import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { experience, otherInternships } from '../content/experience';
import type { SectionConfig } from '../site.config';

const kindIcon = { fellowship: 'award', internship: 'briefcase', job: 'briefcase' } as const;

export function Experience({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.organisation} className="timeline__item" data-reveal>
            <span className="timeline__icon">
              <Icon name={kindIcon[e.kind]} size={18} />
            </span>
            <div className="timeline__card spot">
              <p className="timeline__period">{e.period}</p>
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
              {e.link && (
                <a className="textlink" href={e.link.href} target="_blank" rel="noopener">
                  {e.link.label}
                </a>
              )}
            </div>
          </li>
        ))}
        {otherInternships.organisations.length > 0 && (
          <li className="timeline__item" data-reveal>
            <span className="timeline__icon">
              <Icon name="briefcase" size={18} />
            </span>
            <div className="timeline__card spot">
              <p className="timeline__period">Internships</p>
              <h3>{otherInternships.organisations.join(' · ')}</h3>
              <p>{otherInternships.note}</p>
            </div>
          </li>
        )}
      </ol>
    </Section>
  );
}
