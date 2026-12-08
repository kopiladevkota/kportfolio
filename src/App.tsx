import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { registry } from './sections/registry';
import { sections } from './site.config';

export function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    // Scroll progress bar and back-to-top button.
    const bar = document.getElementById('progress');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      setShowTop(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Gentle reveal as blocks enter the screen (skipped for reduced motion).
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    let io: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('is-in');
              io?.unobserve(e.target);
            }
          }),
        { rootMargin: '0px 0px -8% 0px' },
      );
      els.forEach((el) => {
        if (el.getBoundingClientRect().top > window.innerHeight) {
          el.classList.add('will-reveal');
          io!.observe(el);
        }
      });
    }

    // Spotlight that follows the pointer across cards.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest<HTMLElement>('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onMove);
      io?.disconnect();
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="progress" className="progress" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        {sections
          .filter((s) => s.enabled)
          .map((s) => {
            const Component = registry[s.id];
            return <Component key={s.id} config={s} />;
          })}
      </main>
      <Footer />
      <nav aria-label="Back to top">
        <a
          href="#top"
          className={`to-top${showTop ? ' is-shown' : ''}`}
          aria-label="Back to top"
          aria-hidden={!showTop}
          tabIndex={showTop ? 0 : -1}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </a>
      </nav>
    </>
  );
}
