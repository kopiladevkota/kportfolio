import { Section } from '../components/Section';
import { AutomlStory, MedalStory, OlympicsStory, RecommenderStory } from '../components/Stories';
import type { SectionConfig } from '../site.config';

export function DataStories({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <div className="stories">
        <div className="stories__wide panel spot" data-reveal>
          <OlympicsStory />
        </div>
        <div className="panel spot" data-reveal>
          <AutomlStory />
        </div>
        <div className="panel spot" data-reveal>
          <RecommenderStory />
        </div>
        <div className="stories__wide panel spot" data-reveal>
          <MedalStory />
        </div>
      </div>
    </Section>
  );
}
