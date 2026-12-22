import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import { CakePhoto } from '../gallery/CakePhoto';
import { cakes } from '../gallery/cakes';

export function BakerCard({ baker, heading: Heading = 'h3' }) {
  const cake = cakes.find(({ bakerId }) => bakerId === baker.id);

  return (
    <Card className="baker">
      <CakePhoto cake={cake} className="baker__photo" />
      <Heading><a href={`#/bakers/${baker.id}`}>{baker.name}</a></Heading>
      <Badge>Вільно: {baker.date}</Badge>
      <p className="baker__meta"><strong>від {baker.price} грн/кг</strong><span>★ {baker.rating}</span></p>
    </Card>
  );
}
