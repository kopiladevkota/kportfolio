import { BadgeCheck } from 'lucide-react';
import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { certifications } from '../content/certifications';
import type { SectionConfig } from '../site.config';

export function Certifications({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="cards cards--3">
        {certifications.map((c) => (
          <li key={`${c.issuer}-${c.title}`} className="card card--cert spot" data-reveal>
            <span className="card__icon card__icon--gold">
              <Icon name="award" size={20} />
            </span>
            <h3>{c.title}</h3>
            <p className="card__org">
              {c.issuer}
              {c.date ? `, ${c.date}` : ''}
            </p>
            {c.credential && (
              <a className="textlink" href={c.credential} target="_blank" rel="noopener">
                <BadgeCheck size={16} aria-hidden="true" /> Verify credential<span className="visually-hidden">: {c.title}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
