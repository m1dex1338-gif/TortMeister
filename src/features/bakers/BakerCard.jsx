import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import { CakePhoto } from '../gallery/CakePhoto';
import { cakes } from '../gallery/cakes';
import { formatDate } from './availability';

export function BakerCard({ baker, heading: Heading = 'h3', selectedDate }) {
  const cake = cakes.find(({ bakerId }) => bakerId === baker.id);
  const date = selectedDate ? formatDate(selectedDate) : baker.date;
  const href = `#/bakers/${baker.id}${selectedDate ? '?date=' + selectedDate : ''}`;

  return (
    <Card className="baker">
      <CakePhoto cake={cake} className="baker__photo" />
      <Heading><a href={href}>{baker.name}</a></Heading>
      {date ? <Badge>Вільно: {date}</Badge> : <Badge tone="neutral">Немає вільних дат</Badge>}
      <p className="baker__meta"><strong>від {baker.price} грн/кг</strong><span>★ {baker.rating}</span></p>
    </Card>
  );
}
