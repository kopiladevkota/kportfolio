import { ArrowDown, BarChart3, BookOpen, FolderGit2, Mail, Wrench } from 'lucide-react';
import { profile } from '../content/profile';
import { CountUp } from './CountUp';
import { Icon } from './Icon';
import { NetworkCanvas } from './NetworkCanvas';
import { Typewriter } from './Typewriter';

const quickLinks = [
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#dataStories', label: 'Data stories', icon: BarChart3 },
  { href: '#skills', label: 'Skills', icon: Wrench },
  { href: '#blog', label: 'Blog', icon: BookOpen },
  { href: '#contact', label: 'Contact', icon: Mail },
];

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <NetworkCanvas />
      <div className="hero__glow" aria-hidden="true" />
      <div className="wrap hero__inner">
        <div className="hero__text">
          <p className="kicker hero__kicker">{profile.kicker}</p>
          <h1 id="hero-name" className="hero__name">
            <span>{profile.firstName}</span> <em>{profile.lastName}</em>
          </h1>
          <Typewriter words={profile.roles} />
          <p className="hero__standfirst">{profile.standfirst}</p>
          {profile.now && (
            <p className="hero__now">
              <span className="hero__pulse" aria-hidden="true" />
              <span>
                Now: <strong>{profile.now.role}</strong> at {profile.now.organisation}
              </span>
            </p>
          )}
          <div className="hero__actions">
            <a className="btn btn--gold" href="#projects">
              Explore my work
              <ArrowDown aria-hidden="true" />
            </a>
            <a className="btn btn--line" href="#blog">
              Read my blog
            </a>
          </div>
          <ul className="hero__socials" aria-label="Profiles">
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="me noopener" aria-label={s.label} title={s.label}>
                  <Icon name={s.label} size={18} />
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
                <Icon name="Email" size={18} />
              </a>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="orbit" aria-hidden="true">
            <span className="orbit__ring" />
            <span className="orbit__ring orbit__ring--dashed" />
            <span className="orbit__dot orbit__dot--a" />
            <span className="orbit__dot orbit__dot--b" />
            <span className="orbit__dot orbit__dot--c" />
          </div>
          <div className="portrait">
            <picture>
              <source srcSet={`${profile.photo.src}.webp`} type="image/webp" />
              <img src={`${profile.photo.src}.jpg`} width={profile.photo.width} height={profile.photo.height} alt={profile.photo.alt} fetchPriority="high" />
            </picture>
          </div>
          <ul className="hero__badges">
            {profile.stats.map((s, i) => (
              <li key={s.label} className={`badge badge--${i}`}>
                <strong>
                  <CountUp value={s.value} suffix={s.suffix} />
                </strong>
                <span className="badge__label">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <nav className="wrap hero__quick" aria-label="Jump to">
        <ul>
          {quickLinks.map((q) => (
            <li key={q.href}>
              <a href={q.href}>
                <q.icon aria-hidden="true" strokeWidth={1.6} />
                <span>{q.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
