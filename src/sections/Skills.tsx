import { BarList } from '../charts/BarList';
import { ColumnChart } from '../charts/ColumnChart';
import { Donut } from '../charts/Donut';
import { Icon } from '../components/Icon';
import { Section } from '../components/Section';
import { skills } from '../content/skills';
import github from '../data/github_stats.json';
import type { SectionConfig } from '../site.config';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const langColors: Record<string, string> = {
  Python: 'var(--teal)',
  'Python (notebooks)': 'var(--teal-2)',
  TypeScript: 'var(--sky)',
  JavaScript: 'var(--gold)',
  HTML: 'var(--rose)',
  CSS: 'var(--violet)',
  'C/C++': 'var(--muted)',
  PHP: 'var(--indigo)',
  'XML/XSLT': 'var(--faint)',
};

export function Skills({ config }: { config: SectionConfig }) {
  const activity = github.activity.map((a) => {
    const [y, m] = a.month.split('-');
    return { key: `${MONTHS[Number(m) - 1]} ${y}`, label: `${MONTHS[Number(m) - 1]} ’${y.slice(2)}`, value: a.commits };
  });
  const loc = (github.loc as [string, number][]).filter(([, v]) => v > 500).map(([label, value]) => ({ label, value, color: langColors[label] ?? '#64748b' }));
  const tech = (github.tech as [string, number][]).slice(0, 12).map(([label, value]) => ({ label, value }));

  return (
    <Section config={config}>
      <ul className="skills">
        {skills.map((g) => (
          <li key={g.name} className="skill spot" data-reveal>
            <div className="skill__head">
              <span className="skill__icon">
                <Icon name={g.icon} size={20} />
              </span>
              <h3>{g.name}</h3>
            </div>
            <ul className="tags">
              {g.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            {g.evidence && <p className="skill__evidence">Used in {g.evidence}</p>}
          </li>
        ))}
      </ul>

      <div className="activity">
        <div className="panel activity__wide spot" data-reveal>
          <h3 className="story__title">Commits per month</h3>
          <p className="story__sub">
            {github.totalCommits} commits of mine across 37 public GitHub repositories, May 2024 to July 2026. Hover a column for the month.
          </p>
          <ColumnChart columns={activity} label={`Commits per month, ${github.totalCommits} in total`} unit="commits" />
        </div>
        <div className="panel spot" data-reveal>
          <h3 className="story__title">Most-used libraries</h3>
          <p className="story__sub">Number of my own repositories whose code or requirements use each library.</p>
          <BarList bars={tech} label="Libraries by number of repositories using them" format={(v) => `${v} repo${v === 1 ? '' : 's'}`} color="linear-gradient(90deg, var(--violet), var(--sky))" />
        </div>
        <div className="panel spot" data-reveal>
          <h3 className="story__title">Code by language</h3>
          <p className="story__sub">Non-blank lines of source in my own repositories, excluding dependencies and generated files.</p>
          <Donut slices={loc} unit="lines of code" label="Lines of code by language" />
        </div>
      </div>
    </Section>
  );
}
