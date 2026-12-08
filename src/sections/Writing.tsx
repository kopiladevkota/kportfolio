import { Section } from '../components/Section';
import { articles, writingProfile } from '../content/writing';
import type { SectionConfig } from '../site.config';

export function Writing({ config }: { config: SectionConfig }) {
  const sorted = [...articles].sort((a, b) => b.isoDate.localeCompare(a.isoDate));
  return (
    <Section config={config}>
      <ol className="articles">
        {sorted.map((a) => (
          <li key={a.href} className="articles__item">
            <time className="articles__date" dateTime={a.isoDate}>
              {a.date}
            </time>
            <h3 className="articles__title">
              <a href={a.href} target="_blank" rel="noopener">
                {a.title}
              </a>
            </h3>
            <p className="articles__summary">{a.summary}</p>
          </li>
        ))}
      </ol>
      <p className="articles__more">
        <a href={writingProfile} target="_blank" rel="noopener">
          All articles on Medium
        </a>
      </p>
    </Section>
  );
}
