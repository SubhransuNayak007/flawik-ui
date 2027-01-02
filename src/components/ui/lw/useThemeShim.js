import { useEffect, useState } from 'react';

function readTheme() {
  if (typeof document === 'undefined') return 'dark';
  const root = document.documentElement;
  if (root.getAttribute('data-theme') === 'dark' || root.classList.contains('dark')) {
    return 'dark';
  }
  return 'light';
}

export function useTheme() {
  const [theme, setThemeState] = useState(readTheme);

  useEffect(() => {
    if (typeof document === 'undefined') return undefined;
    const root = document.documentElement;
    const sync = () => setThemeState(readTheme());
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ['data-theme', 'class'] });
    return () => obs.disconnect();
  }, []);

  const setTheme = (next) => {
    if (typeof document !== 'undefined') {
      const val = next === 'dark' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', val);
      document.documentElement.classList.toggle('dark', val === 'dark');
    }
    setThemeState(next);
  };

  return {
    theme,
    resolvedTheme: theme,
    systemTheme: theme,
    setTheme,
  };
}
