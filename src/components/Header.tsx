import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { sections, site } from '../site.config';
import { ThemeToggle } from './ThemeToggle';

const navItems = sections.filter((s) => s.enabled && s.navLabel);

export function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the menu item for the section in view.
  useEffect(() => {
    const targets = navItems.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => el !== null);
    if (!('IntersectionObserver' in window) || targets.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a className="brand" href="#top">
          <span className="brand__mark" aria-hidden="true">
            K<i>D</i>
          </span>
          <span className="brand__name">{site.name}</span>
        </a>
        <nav id="site-nav" className="site-nav" data-open={open} aria-label="Sections">
          <ul>
            {navItems.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined} onClick={() => setOpen(false)}>
                  {s.navLabel}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--gold btn--sm site-nav__cta" href="#contact" onClick={() => setOpen(false)}>
            Get in touch
          </a>
        </nav>
        <div className="site-header__actions">
          <ThemeToggle />
          <button type="button" className="nav-toggle" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span>{open ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
