import { BakerCard } from './BakerCard';
import { popularBakers } from './bakers';
import './bakers.css';

export function PopularBakers() {
  return (
    <section className="bakers">
      <div className="bakers__head"><h2>Популярні кондитери</h2><a href="#/bakers">Дивитися всіх →</a></div>
      <div className="bakers__grid bakers__grid--home">
        {popularBakers.map((baker) => <BakerCard key={baker.id} baker={baker} />)}
      </div>
    </section>
  );
}
