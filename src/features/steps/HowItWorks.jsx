import { Card } from '../../shared/ui/Card';
import { Badge } from '../../shared/ui/Badge';
import './steps.css';

const steps = [
  ['Опишіть торт', 'Вкажіть смак, вагу, кількість гостей та побажання до декору.'],
  ['Оберіть дату', 'Перегляньте вільні слоти в календарі кондитера.'],
  ['Отримайте підтвердження', 'Кондитер підтвердить замовлення протягом 24 годин.'],
];

export function HowItWorks({ showOnMobile }) {
  return (
    <section id="steps" className={showOnMobile ? 'steps steps--visible' : 'steps'}>
      <h2>Як це працює</h2>
      <div className="steps__grid">
        {steps.map(([title, text], i) => (
          <Card key={title} className="step">
            <Badge tone="neutral">Крок {i + 1}</Badge>
            <h3>{title}</h3>
            <p>{text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
