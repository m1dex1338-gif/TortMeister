import { useState } from 'react';
import { Button } from '../ui/Button';
import { IconCake, IconMenu } from '../icons/icons';
import { navigation } from './navigation';
import './layout.css';

export function Header({ actions, onSignIn, route }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a className="header__logo" href="#/" onClick={() => setOpen(false)}><IconCake />ТортМайстер</a>
      <nav id="main-navigation" aria-label="Основна навігація" className={`header__nav ${open ? 'header__nav--open' : ''}`}>
        {navigation.map(({ label, href }) => (
          <a key={href} href={href} aria-current={href === `#${route}` ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <Button variant="secondary" onClick={onSignIn}>Увійти</Button>
      </nav>
      <div className="header__actions">
        {actions}
        <Button variant="secondary" className="header__menu" aria-label="Меню" aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(!open)}><IconMenu /></Button>
      </div>
    </header>
  );
}
