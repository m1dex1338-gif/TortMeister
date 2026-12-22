import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { IconCalendar } from '../../shared/icons/icons';
import './Hero.css';

export function BakerSearch({ occasion = '', date = '' }) {
  function search(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const params = new URLSearchParams();

    for (const field of ['occasion', 'date']) {
      const value = form.get(field).trim();
      if (value) params.set(field, value);
    }

    const query = params.toString();
    window.location.hash = query ? `/bakers?${query}` : '/bakers';
  }

  return (
    <form className="hero__search" onSubmit={search}>
      <Input label="Привід" name="occasion" placeholder="День народження" defaultValue={occasion} />
      <Input label="Дата" name="date" placeholder="21 листопада" defaultValue={date} icon={<IconCalendar />} />
      <Button type="submit">Знайти кондитера</Button>
    </form>
  );
}
