import { BakerCard } from './BakerCard';
import './bakers.css';

const bakers = [
  ['Кондитерська «Марципан»', '21 листопада', 600, '4,9 (128)'],
  ['«Солодка Оля»', '22 листопада', 550, '4,8 (94)'],
  ['«Торти від Анни»', '21 листопада', 700, '5,0 (67)'],
  ['«Ванільне небо»', '25 листопада', 650, '4,8 (112)'],
];

export function PopularBakers() {
  return (
    <section className="bakers">
      <div className="bakers__head"><h2>Популярні кондитери</h2><a href="#">Дивитися всіх →</a></div>
      <div className="bakers__grid">
        {bakers.map(([name, date, price, rating]) => <BakerCard key={name} name={name} date={date} price={price} rating={rating} />)}
      </div>
    </section>
  );
}
