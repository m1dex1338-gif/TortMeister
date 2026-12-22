import { IconCake } from '../icons/icons';
import { navigation } from './navigation';
import './layout.css';

export function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo"><IconCake />ТортМайстер © 2026</span>
      <nav className="footer__nav" aria-label="Навігація в підвалі">
        {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
        <span>Контакти</span>
      </nav>
    </footer>
  );
}
