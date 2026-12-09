/**
 * Light and dark theme. The first choice is made before the page paints by the
 * inline script in index.html (saved choice, else the device setting); this
 * module handles changes after that.
 */
export type Theme = 'light' | 'dark';

export const THEME_KEY = 'kd-theme';
const THEME_COLOR: Record<Theme, string> = { dark: '#070b16', light: '#f4f6fa' };

export function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

export function savedTheme(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === 'light' || t === 'dark' ? t : null;
  } catch {
    return null;
  }
}

/** Apply a theme; `remember` saves it so the next visit opens the same way. */
export function applyTheme(theme: Theme, remember: boolean) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  if (remember) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage blocked: the choice lasts for this visit only */
    }
  }
  window.dispatchEvent(new Event('themechange'));
}

/** Read a colour channel token such as --teal-rgb as "r, g, b". */
export function cssChannels(name: string): string {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v.split(/[\s,]+/).filter(Boolean).join(', ') || '0, 0, 0';
}
