import { site } from '../site.config';

export function Footer() {
  const year = 2026;
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p>
          © {year} {site.name}
        </p>
        <p>
          Set in Source Serif 4 and IBM Plex Sans. Built with React and Vite.{' '}
          <a href={site.sourceRepo} target="_blank" rel="noopener">
            Source code
          </a>
        </p>
      </div>
    </footer>
  );
}
