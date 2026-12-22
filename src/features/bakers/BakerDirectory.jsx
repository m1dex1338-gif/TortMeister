import { BakerSearch } from '../search/BakerSearch';
import { BakerCard } from './BakerCard';
import { bakers } from './bakers';
import './bakers.css';

export function BakerDirectory({ query }) {
  const occasion = query.get('occasion') ?? '';
  const date = query.get('date') ?? '';
  const matchingBakers = bakers.filter((baker) => (
    baker.date.toLocaleLowerCase('uk').includes(date.toLocaleLowerCase('uk')) &&
    (!occasion || baker.occasions.some((item) => (
      item.toLocaleLowerCase('uk').includes(occasion.toLocaleLowerCase('uk'))
    )))
  ));

  return (
    <section className="subpage">
      <header className="subpage__intro">
        <h1>Кондитери</h1>
        <p>Оберіть майстра за приводом та вільною датою.</p>
      </header>
      <BakerSearch key={query.toString()} occasion={occasion} date={date} />
      {matchingBakers.length ? (
        <div className="bakers__grid">
          {matchingBakers.map((baker) => <BakerCard key={baker.id} baker={baker} heading="h2" />)}
        </div>
      ) : (
        <section className="subpage__empty">
          <h2>Кондитерів не знайдено</h2>
          <p>Спробуйте змінити привід або дату.</p>
          <a href="#/bakers">Скинути фільтри</a>
        </section>
      )}
    </section>
  );
}
