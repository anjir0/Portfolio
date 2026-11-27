import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'vesti-portfolio-theme';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
      return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(STORAGE_KEY, theme); } catch { /* Storage may be unavailable. */ }
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider.');
  return context;
}

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const light = theme === 'light';
  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => setTheme(light ? 'dark' : 'light')}
      aria-label={`Switch to ${light ? 'dark' : 'light'} mode`}
      aria-pressed={light}
      title={`Switch to ${light ? 'dark' : 'light'} mode`}
    >
      <span aria-hidden="true">{light ? '☼' : '☾'}</span>
      <span>{light ? 'Light' : 'Dark'}</span>
    </button>
  );
}
