import { useEffect, useState } from 'react';
import { Button } from '../../shared/ui/Button';

export function ThemeToggle() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ?? 'light');
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);
  const dark = theme === 'dark';
  return (
    <Button variant="secondary" aria-label={dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'} onClick={() => setTheme(dark ? 'light' : 'dark')}>
      {dark ? '☀' : '☾'}
    </Button>
  );
}
