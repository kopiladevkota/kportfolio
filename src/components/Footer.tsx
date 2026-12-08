import { profile } from '../content/profile';
import { site } from '../site.config';
import { Icon } from './Icon';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div>
          <p className="site-footer__name">
            {profile.firstName} <em>{profile.lastName}</em>
          </p>
          <p>{profile.roles.join(' · ')}</p>
        </div>
        <ul className="site-footer__links" aria-label="Profiles">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="me noopener">
                <Icon name={s.label} size={16} />
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="site-footer__meta">
          © 2026 {site.name}. Built with React, TypeScript and Vite.{' '}
          <a href={site.sourceRepo} target="_blank" rel="noopener">
            Source code
          </a>
        </p>
      </div>
    </footer>
  );
}
