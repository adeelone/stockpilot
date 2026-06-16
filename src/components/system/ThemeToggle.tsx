import { Moon, Sun, Circle } from 'lucide-react';
import { useAppStore } from '../../app/store';

export function ThemeToggle() {
  const theme = useAppStore((state) => state.account.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const next = theme === 'dark' ? 'light' : theme === 'light' ? 'black' : 'dark';
  const Icon = theme === 'light' ? Sun : theme === 'black' ? Circle : Moon;

  return (
    <button className="icon-button" type="button" onClick={() => setTheme(next)} title="Change theme">
      <Icon size={18} aria-hidden="true" />
    </button>
  );
}
