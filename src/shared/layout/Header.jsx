import { useState } from 'react';
import { Button } from '../ui/Button';
import { IconCake, IconMenu } from '../icons/icons';
import './layout.css';

const links = ['Кондитери', 'Галерея робіт', 'Як це працює'];

export function Header({ actions }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <span className="header__logo"><IconCake />ТортМайстер</span>
      <nav className={`header__nav ${open ? 'header__nav--open' : ''}`}>
        {links.map((l) => <a key={l} href="#">{l}</a>)}
        <Button variant="secondary">Увійти</Button>
      </nav>
      <div className="header__actions">
        {actions}
        <Button variant="secondary" className="header__menu" aria-label="Меню" aria-expanded={open} onClick={() => setOpen(!open)}><IconMenu /></Button>
      </div>
    </header>
  );
}
