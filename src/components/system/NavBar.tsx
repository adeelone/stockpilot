import { BarChart3, BookOpen, ClipboardList, Home, PieChart, Settings, Star } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { CommandK } from '../common/CommandK';
import { ThemeToggle } from './ThemeToggle';

const links = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/markets', label: 'Markets', icon: BarChart3 },
  { to: '/watchlists', label: 'Watchlists', icon: Star },
  { to: '/portfolio', label: 'Portfolio', icon: PieChart },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/learn', label: 'Learn', icon: BookOpen },
  { to: '/settings', label: 'Settings', icon: Settings }
];

export function NavBar() {
  return (
    <header className="topbar">
      <NavLink to="/" className="brand" aria-label="StockPilot home">
        <span className="brand-mark">SP</span>
        <span>StockPilot</span>
      </NavLink>
      <CommandK />
      <nav aria-label="Primary navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} title={label}>
            <Icon size={18} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <ThemeToggle />
    </header>
  );
}
