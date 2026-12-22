import { useState } from 'react';
import { IconCalendar } from '../../shared/icons/icons';
import { Badge } from '../../shared/ui/Badge';
import { Button } from '../../shared/ui/Button';
import { Chip } from '../../shared/ui/Chip';
import { DateDialog } from '../order/dialogs/DateDialog';
import { BakerCard } from './BakerCard';
import { bakers } from './bakers';
import { formatDate, parseDate } from './availability';
import { useMobileLayout } from '../../shared/hooks/useMobileLayout';
import './bakers.css';
import './Directory.css';

const calendar = { dates: [...new Set(bakers.flatMap((baker) => baker.dates))] };

export function BakerDirectory({ query }) {
  const mobile = useMobileLayout();
  const pageSize = mobile ? 3 : 8;
  const [calendarOpen, setCalendarOpen] = useState(false);
  const occasion = query.get('occasion')?.trim() ?? '';
  const dateText = query.get('date')?.trim() ?? '';
  const date = parseDate(dateText);
  const available = Boolean(dateText) || query.get('available') !== '0';
  const nutFree = query.get('nutFree') === '1';
  const sort = query.get('sort') || 'popular';
  const showAll = query.get('all') === '1';
  const hasFilters = occasion || dateText || nutFree || !available || sort !== 'popular';

  function updateFilters(changes) {
    const params = new URLSearchParams(query);
    params.delete('all');
    for (const [name, value] of Object.entries(changes)) {
      if (value) params.set(name, value);
      else params.delete(name);
    }
    window.location.hash = params.size ? `/bakers?${params}` : '/bakers';
  }

  const matchingBakers = bakers.filter((baker) => {
    if (available && !baker.dates.length) return false;
    if (dateText && !baker.dates.includes(date)) return false;
    if (nutFree && !baker.nutFree) return false;
    return !occasion || baker.occasions.some((item) => (
      item.toLocaleLowerCase('uk').includes(occasion.toLocaleLowerCase('uk'))
    ));
  });

  if (sort === 'cheapest') matchingBakers.sort((a, b) => a.price - b.price);
  if (sort === 'priciest') matchingBakers.sort((a, b) => b.price - a.price);
  if (sort === 'rating') matchingBakers.sort((a, b) => b.rating - a.rating);

  const visibleBakers = showAll ? matchingBakers : matchingBakers.slice(0, pageSize);

  return (
    <section className="subpage directory">
      <header className="directory__heading">
        <h1>Кондитери</h1>
        <span role="status"><Badge tone="neutral">Знайдено {matchingBakers.length}</Badge></span>
      </header>

      <div className="directory__filters" role="group" aria-label="Фільтри кондитерів">
        <label className="input directory__date">
          Дата
          <button
            type="button"
            className="input__box directory__picker"
            aria-haspopup="dialog"
            onClick={() => setCalendarOpen(true)}
          >
            <span className={dateText ? undefined : 'directory__placeholder'}>
              {date ? formatDate(date) : dateText || '21 листопада'}
            </span>
            <IconCalendar />
          </button>
        </label>
        <Chip
          selected={available}
          onClick={() => updateFilters({ available: available ? '0' : '', date: '' })}
        >
          Є вільна дата
        </Chip>
        <Chip selected={nutFree} onClick={() => updateFilters({ nutFree: nutFree ? '' : '1' })}>
          Без горіхів
        </Chip>
        <label className="input directory__sort">
          Сортування
          <select
            className={`input__box ${sort === 'popular' ? 'directory__placeholder' : ''}`}
            value={sort}
            onChange={({ target }) => updateFilters({ sort: target.value === 'popular' ? '' : target.value })}
          >
            <option value="popular">За популярністю</option>
            <option value="rating">За рейтингом</option>
            <option value="cheapest">Спочатку дешевші</option>
            <option value="priciest">Спочатку дорожчі</option>
          </select>
        </label>
        {occasion && (
          <Chip selected aria-label={`Прибрати привід «${occasion}»`} onClick={() => updateFilters({ occasion: '' })}>
            <span className="directory__occasion">{occasion}</span> ×
          </Chip>
        )}
        {hasFilters && <a className="directory__reset" href="#/bakers">Скинути фільтри</a>}
      </div>

      {matchingBakers.length ? (
        <div className="bakers__grid">
          {visibleBakers.map((baker) => (
            <BakerCard key={baker.id} baker={baker} heading="h2" compactDate={mobile} selectedDate={date} filters={query} />
          ))}
        </div>
      ) : (
        <section className="subpage__empty">
          <h2>Кондитерів не знайдено</h2>
          <p>Спробуйте змінити дату або скинути фільтри.</p>
        </section>
      )}

      {visibleBakers.length < matchingBakers.length && (
        <Button variant="secondary" className="directory__more" onClick={() => updateFilters({ all: '1' })}>
          Показати ще
        </Button>
      )}

      {calendarOpen && (
        <DateDialog
          baker={calendar}
          date={date}
          onClose={() => setCalendarOpen(false)}
          onConfirm={(value) => {
            updateFilters({ date: value, available: '' });
            setCalendarOpen(false);
          }}
        />
      )}
    </section>
  );
}
