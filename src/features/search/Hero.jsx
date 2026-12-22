import { BakerSearch } from './BakerSearch';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">ЗАМОВЛЕННЯ КАСТОМНИХ ТОРТІВ</p>
      <h1>Авторські торти та десерти від кондитерів</h1>
      <p className="hero__lead">Оберіть перевіреного майстра за датою, смаком та приводом — без зайвих дзвінків і посередників.</p>
      <BakerSearch />
    </section>
  );
}
