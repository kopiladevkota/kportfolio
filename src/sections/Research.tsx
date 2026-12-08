import { Section } from '../components/Section';
import { interests } from '../content/interests';
import type { SectionConfig } from '../site.config';

export function Research({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <div className="interests">
        {interests.map((it) => {
          const external = it.evidence?.href.startsWith('http');
          return (
            <article key={it.title} className="interest">
              <h3 className="interest__title">{it.title}</h3>
              <p className="interest__body">{it.body}</p>
              {it.evidence && (
                <p className="interest__evidence">
                  See{' '}
                  <a href={it.evidence.href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                    {it.evidence.label}
                  </a>
                </p>
              )}
            </article>
          );
        })}
      </div>
    </Section>
  );
}
