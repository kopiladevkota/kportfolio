import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { applyTheme, currentTheme, savedTheme, type Theme } from '../theme';

/**
 * Sun/moon button in the header. Both icons are rendered and CSS shows the one
 * for the theme you would switch to, so the server-rendered HTML is right
 * before any script runs.
 */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    setTheme(currentTheme());
    const sync = () => setTheme(currentTheme());
    window.addEventListener('themechange', sync);

    // Follow the device setting until the visitor picks a theme here.
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onSystem = (e: MediaQueryListEvent) => {
      if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark', false);
    };
    mq.addEventListener?.('change', onSystem);
    return () => {
      window.removeEventListener('themechange', sync);
      mq.removeEventListener?.('change', onSystem);
    };
  }, []);

  const next: Theme = theme === 'light' ? 'dark' : 'light';
  const label = theme ? `Switch to ${next} theme` : 'Switch colour theme';

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true)}
    >
      <Sun className="theme-toggle__sun" aria-hidden="true" />
      <Moon className="theme-toggle__moon" aria-hidden="true" />
    </button>
  );
}
