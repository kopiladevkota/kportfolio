import { Section } from '../components/Section';
import { Icon } from '../components/Icon';
import { interests } from '../content/interests';
import type { SectionConfig } from '../site.config';

const icons = ['book', 'bot', 'chart', 'flask'];

export function Research({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <ul className="cards cards--2">
        {interests.map((it, i) => {
          const external = it.evidence?.href.startsWith('http');
          return (
            <li key={it.title} className="card spot" data-reveal>
              <span className="card__icon">
                <Icon name={icons[i % icons.length]} size={20} />
              </span>
              <h3>{it.title}</h3>
              <p className="card__detail">{it.body}</p>
              {it.evidence && (
                <a className="textlink" href={it.evidence.href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
                  See {it.evidence.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
