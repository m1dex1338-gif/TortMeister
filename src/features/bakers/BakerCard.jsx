import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import { IconCake } from '../../shared/icons/icons';

export function BakerCard({ name, date, price, rating }) {
  return (
    <Card className="baker">
      <div className="baker__photo"><IconCake /></div>
      <h3>{name}</h3>
      <Badge>Вільно: {date}</Badge>
      <p className="baker__meta"><strong>від {price} грн/кг</strong><span>★ {rating}</span></p>
    </Card>
  );
}
