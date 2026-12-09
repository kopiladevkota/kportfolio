import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { education } from '../content/education';
import type { SectionConfig } from '../site.config';

export function Education({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="cards cards--3">
        {education.map((e, i) => (
          <li key={e.institution} className="card edu spot" data-reveal>
            <span className="card__icon">
              <Icon name={i === education.length - 1 ? 'school' : 'graduation'} size={22} />
            </span>
            <p className="card__period">{e.period}</p>
            <h3>{e.qualification}</h3>
            <p className="card__org">{e.institution}</p>
            {e.results && (
              <dl className="edu__results">
                {e.results.map((r) => (
                  <div key={r.label}>
                    <dt>{r.label}</dt>
                    <dd>{r.value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {e.detail && <p className="card__detail">{e.detail}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
