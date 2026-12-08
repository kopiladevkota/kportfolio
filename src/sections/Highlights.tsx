import { Section } from '../components/Section';
import { highlights } from '../content/highlights';
import type { SectionConfig } from '../site.config';

export function Highlights({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="highlights">
        {highlights.map((h) => (
          <li key={h.title} className="highlights__item">
            <span className="highlights__year">{h.year}</span>
            <div>
              <h3 className="highlights__title">{h.title}</h3>
              <p className="highlights__detail">
                {h.detail}{' '}
                {h.link && (
                  <a href={h.link.href} target="_blank" rel="noopener">
                    {h.link.label}
                  </a>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
