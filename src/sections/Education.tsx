import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { education } from '../content/education';
import type { SectionConfig } from '../site.config';

export function Education({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="cards cards--2">
        {education.map((e) => (
          <li key={e.institution} className="card spot" data-reveal>
            <span className="card__icon">
              <Icon name="graduation" size={22} />
            </span>
            <p className="card__period">{e.period}</p>
            <h3>{e.qualification}</h3>
            <p className="card__org">{e.institution}</p>
            {e.detail && <p className="card__detail">{e.detail}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
