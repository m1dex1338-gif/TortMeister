import { IconCake } from '../icons/icons';
import './layout.css';

const links = ['Кондитери', 'Галерея робіт', 'Як це працює', 'Контакти'];

export function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo"><IconCake />ТортМайстер © 2026</span>
      <nav className="footer__nav">{links.map((l) => <a key={l} href="#">{l}</a>)}</nav>
    </footer>
  );
}
