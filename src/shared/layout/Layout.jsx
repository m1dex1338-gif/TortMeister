import { useState } from 'react';
import { SignInDialog } from '../../features/account/SignInDialog';
import { ThemeToggle } from '../../features/theme/ThemeToggle';
import { Button } from '../ui/Button';
import { IconCake, IconMenu } from '../icons/icons';
import './layout.css';

const navigation = [
  { label: 'Кондитери', href: '#/bakers' },
  { label: 'Галерея робіт', href: '#/gallery' },
  { label: 'Як це працює', href: '#steps' },
];

function NavLinks({ route, onNavigate }) {
  return navigation.map(({ label, href }) => (
    <a key={href} href={href} aria-current={href === `#${route}` ? 'page' : undefined} onClick={onNavigate}>
      {label}
    </a>
  ));
}

export function Header({ route, mobile }) {
  const [open, setOpen] = useState(false);
  const themeInMenu = mobile && (route === '/bakers' || route.endsWith('/order'));

  return (
    <header className="header">
      <a className="header__logo" href="#/" onClick={() => setOpen(false)}>
        <IconCake />ТортМайстер
      </a>
      <nav id="main-navigation" aria-label="Основна навігація" className={`header__nav ${open ? 'header__nav--open' : ''}`}>
        <NavLinks route={route} onNavigate={() => setOpen(false)} />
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

export function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo"><IconCake />ТортМайстер © 2026</span>
      <nav className="footer__nav" aria-label="Навігація в підвалі">
        <NavLinks />
        <span>Контакти</span>
      </nav>
    </footer>
  );
}
