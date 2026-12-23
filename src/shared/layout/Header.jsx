import { useState } from 'react';
import { SignInDialog } from '../../features/account/SignInDialog';
import { ThemeToggle } from '../../features/theme/ThemeToggle';
import { Button } from '../ui/Button';
import { IconCake, IconMenu } from '../icons/icons';
import { navigation } from './navigation';
import { useMobileLayout } from '../hooks/useMobileLayout';
import './layout.css';

export function Header({ route }) {
  const [open, setOpen] = useState(false);
  const themeInMenu = useMobileLayout() && (route === '/bakers' || route.endsWith('/order'));

  return (
    <header className="header">
      <a className="header__logo" href="#/" onClick={() => setOpen(false)}>
        <IconCake />ТортМайстер
      </a>
      <nav id="main-navigation" aria-label="Основна навігація" className={`header__nav ${open ? 'header__nav--open' : ''}`}>
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} aria-current={href === `#${route}` ? 'page' : undefined} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <SignInDialog />
        {themeInMenu && <div className="header__actions"><ThemeToggle /></div>}
      </nav>
      <div className="header__actions">
        {!themeInMenu && <ThemeToggle />}
        <Button
          variant="secondary"
          className="header__menu"
          aria-label="Меню"
          aria-controls="main-navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <IconMenu />
        </Button>
      </div>
    </header>
  );
}
