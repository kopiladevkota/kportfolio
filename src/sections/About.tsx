import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { profile } from '../content/profile';
import type { SectionConfig } from '../site.config';

export function About({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <div className="about">
        <div className="about__text" data-reveal>
          {profile.about.map((p, i) => (
            <p key={i} className={i === 0 ? 'lead' : undefined}>
              {p}
            </p>
          ))}
          <dl className="about__facts">
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            {profile.now && (
              <div>
                <dt>Works at</dt>
                <dd>{profile.now.organisation}</dd>
              </div>
            )}
            <div>
              <dt>Graduated</dt>
              <dd>BSc CSIT, 84.45%</dd>
            </div>
            <div>
              <dt>Programs in</dt>
              <dd>Python, SAS, R, SQL</dd>
            </div>
          </dl>
        </div>
        <ul className="roles" aria-label="What I do">
          {profile.disciplines.map((d) => (
            <li key={d.title} className="role spot" data-reveal>
              <span className="role__icon">
                <Icon name={d.icon} size={22} />
              </span>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              <p className="role__proof">Seen in {d.proof}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
