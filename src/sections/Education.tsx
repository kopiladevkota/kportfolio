import { Section } from '../components/Section';
import { Timeline } from '../components/Timeline';
import { education } from '../content/education';
import type { SectionConfig } from '../site.config';

export function Education({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <Timeline
        items={education.map((e) => ({
          key: e.institution,
          period: e.period,
          title: e.qualification,
          subtitle: e.institution,
          body: e.detail ? (
            <div className="prose">
              <p>{e.detail}</p>
            </div>
          ) : undefined,
        }))}
      />
    </Section>
  );
}
