import { Section } from '../components/Section';
import { certifications } from '../content/certifications';
import type { SectionConfig } from '../site.config';

export function Certifications({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="certs">
        {certifications.map((c) => (
          <li key={`${c.issuer}-${c.title}`} className="certs__item">
            <span className="certs__title">{c.title}</span>
            <span className="certs__issuer">
              {c.issuer}
              {c.date ? `, ${c.date}` : ''}
            </span>
            {c.credential && (
              <a className="certs__verify" href={c.credential} target="_blank" rel="noopener">
                Verify<span className="visually-hidden"> {c.title} certificate</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
