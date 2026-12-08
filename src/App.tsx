import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { registry } from './sections/registry';
import { sections } from './site.config';

export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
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
    </>
  );
}
