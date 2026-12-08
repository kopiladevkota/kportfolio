import { Section } from '../components/Section';
import { moreProjects } from '../content/projects';
import type { SectionConfig } from '../site.config';

export function MoreProjects({ config }: { config: SectionConfig }) {
  return (
    <Section config={config}>
      <table className="ledger">
        <caption className="visually-hidden">{config.title}</caption>
        <thead>
          <tr>
            <th scope="col">Project</th>
            <th scope="col">What it does</th>
            <th scope="col">Built with</th>
            <th scope="col">
              <span className="visually-hidden">Links</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {moreProjects.map((p) => (
            <tr key={p.title}>
              <th scope="row" className="ledger__title">
                {p.title}
                <span className="ledger__year">{p.year}</span>
              </th>
              <td className="ledger__desc">{p.description}</td>
              <td className="ledger__stack">{p.stack}</td>
              <td className="ledger__links">
                <ul>
                  {p.links.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noopener">
                        {l.label}
                        <span className="visually-hidden"> for {p.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
