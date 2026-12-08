import { Section } from '../components/Section';
import { profile } from '../content/profile';
import type { SectionConfig } from '../site.config';

export function About({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <div className="split">
        <div className="split__main prose prose--lead">
          {profile.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="split__aside notes" aria-label="At a glance">
          <dl className="notes__list">
            {profile.facts.map((f) => (
              <div key={f.term} className="notes__item">
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </Section>
  );
}
