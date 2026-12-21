import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { IconCalendar } from '../../shared/icons/icons';
import './Hero.css';

export function Hero() {
  return (
    <section className="hero">
      <p className="hero__eyebrow">ЗАМОВЛЕННЯ КАСТОМНИХ ТОРТІВ</p>
      <h1>Авторські торти та десерти від кондитерів</h1>
      <p className="hero__lead">Оберіть перевіреного майстра за датою, смаком та приводом — без зайвих дзвінків і посередників.</p>
      <form className="hero__search" onSubmit={(e) => e.preventDefault()}>
        <Input label="Привід" placeholder="День народження" />
        <Input label="Дата" placeholder="21 листопада" icon={<IconCalendar />} />
        <Button type="submit">Знайти кондитера</Button>
      </form>
    </section>
  );
}
