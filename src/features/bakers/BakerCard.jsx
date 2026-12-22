import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import { CakePhoto } from '../gallery/CakePhoto';
import { cakes } from '../gallery/cakes';
import { formatDate, shortDate } from './availability';

export function BakerCard({ baker, heading: Heading = 'h3', selectedDate, filters, compactDate = false }) {
  const cake = cakes.find(({ bakerId }) => bakerId === baker.id);
  const date = selectedDate || baker.dates[0];
  const displayDate = baker.featured && !compactDate ? formatDate : shortDate;
  const query = new URLSearchParams(filters);
  if (selectedDate) query.set('date', selectedDate);
  const href = `#/bakers/${baker.id}${query.size ? '?' + query : ''}`;

  return (
    <Card className="baker">
      <CakePhoto cake={cake} className="baker__photo" />
      <Heading><a href={href}>{baker.name}</a></Heading>
      {date ? <Badge>Вільно: {displayDate(date)}</Badge> : <Badge tone="neutral">Немає вільних дат</Badge>}
      <p className="baker__meta"><strong>від {baker.price} грн/кг</strong><span>★ {baker.ratingLabel} ({baker.reviews})</span></p>
    </Card>
  );
}
