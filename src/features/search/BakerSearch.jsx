import { withFilters } from '../../shared/layout/navigation';
import { Button } from '../../shared/ui/Button';
import { Input } from '../../shared/ui/Input';
import { IconCalendar } from '../../shared/icons/icons';

export function BakerSearch() {
  function search(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    window.location.hash = withFilters('#/bakers', null, {
      occasion: form.get('occasion').trim(),
      date: form.get('date').trim(),
    });
  }

  return (
    <form className="hero__search" onSubmit={search}>
      <Input label="Привід" name="occasion" placeholder="День народження" />
      <Input label="Дата" name="date" placeholder="21 листопада" icon={<IconCalendar />} />
      <Button type="submit">Знайти кондитера</Button>
    </form>
  );
}
