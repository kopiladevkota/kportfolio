import { Section } from '../components/Section';
import { Timeline } from '../components/Timeline';
import { experience, otherInternships } from '../content/experience';
import type { SectionConfig } from '../site.config';

export function Experience({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <Timeline
        items={experience.map((e) => ({
          key: e.organisation,
          period: e.period,
          title: e.role,
          subtitle: (
            <>
              {e.organisation}
              {e.location ? `, ${e.location}` : ''}
            </>
          ),
          body: (
            <div className="prose">
              <p>{e.summary}</p>
              {e.points && (
                <ul className="prose__list">
                  {e.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              )}
              {e.link && (
                <p className="timeline__link">
                  <a href={e.link.href} target="_blank" rel="noopener">
                    {e.link.label}
                  </a>
                </p>
              )}
            </div>
          ),
        }))}
      />
      {otherInternships.organisations.length > 0 && (
        <p className="timeline__coda">
          Also interned at {otherInternships.organisations.join(' and ')}. {otherInternships.note}
        </p>
      )}
    </Section>
  );
}
