import { Section } from '../components/Section';
import { skills } from '../content/skills';
import type { SectionConfig } from '../site.config';

export function Skills({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <dl className="skills">
        {skills.map((g) => (
          <div key={g.name} className="skills__group">
            <dt className="skills__name">{g.name}</dt>
            <dd className="skills__items">
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {g.evidence && <p className="skills__evidence">Used in {g.evidence}</p>}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
