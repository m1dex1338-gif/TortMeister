import { Badge } from '../../shared/ui/Badge';
import { Card } from '../../shared/ui/Card';
import { CakePhoto } from '../gallery/CakePhoto';
import { cakes } from '../gallery/cakes';

export function BakerProfile({ baker }) {
  const cake = cakes.find(({ bakerId }) => bakerId === baker.id);

  return (
    <section className="subpage">
      <a className="subpage__back" href="#/bakers">← Усі кондитери</a>
      <div className="baker-profile">
        <CakePhoto key={cake.bakerId} cake={cake} />
        <div className="subpage__intro">
          <h1>{baker.name}</h1>
          <Badge>Вільно: {baker.date}</Badge>
          <p>від {baker.price} грн/кг · ★ {baker.rating}</p>
          <p>Приводи: {baker.occasions.join(', ')}</p>
          <Card className="gallery__card">
            <h2>{cake.name}</h2>
            <p>{cake.description}</p>
          </Card>
          <a className="subpage__back" href="#/gallery">Дивитися галерею →</a>
        </div>
      </div>
    </section>
  );
}
