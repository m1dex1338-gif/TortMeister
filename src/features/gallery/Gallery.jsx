import { Card } from '../../shared/ui/Card';
import { bakers } from '../bakers/bakers';
import { CakePhoto } from './CakePhoto';
import { cakes } from './cakes';

export default function Gallery() {
  return (
    <section className="subpage">
      <header className="subpage__intro">
        <h1>Галерея робіт</h1>
        <p>Ідеї для торта на день народження, весілля чи річницю.</p>
      </header>
      <div className="bakers__grid">
        {cakes.map((cake) => {
          const baker = bakers.find(({ id }) => id === cake.bakerId);

          return (
            <Card key={cake.bakerId} className="gallery__card">
              <CakePhoto cake={cake} />
              <h2>{cake.name}</h2>
              <p>{cake.description}</p>
              <a href={`#/bakers/${baker.id}`}>{baker.name}</a>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
