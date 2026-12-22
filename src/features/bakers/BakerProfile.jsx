import { useState } from 'react';
import { Badge } from '../../shared/ui/Badge';
import { Breadcrumb } from '../../shared/ui/Breadcrumb';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { Chip } from '../../shared/ui/Chip';
import { CakePhoto } from '../gallery/CakePhoto';
import { cakes } from '../gallery/cakes';
import { formatDate, shortDate } from './availability';
import './BakerProfile.css';

function BakerMessage({ baker }) {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message.trim());
      setStatus('Повідомлення скопійовано.');
    } catch {
      setStatus('Виділіть текст і скопіюйте його вручну.');
    }
  }

  return (
    <Card className="profile-panel message-draft">
      <h2>Повідомлення для {baker.shortName}</h2>
      <p>Можна підготувати текст і скопіювати його для надсилання кондитеру.</p>
      <textarea
        aria-label="Текст повідомлення"
        rows={3}
        value={message}
        onChange={(event) => {
          setMessage(event.target.value);
          setStatus('');
        }}
      />
      <Button disabled={!message.trim()} onClick={copyMessage}>Скопіювати повідомлення</Button>
      <p role="status">{status}</p>
    </Card>
  );
}

const reviewForms = { one: 'відгук', few: 'відгуки', many: 'відгуків' };
const plurals = new Intl.PluralRules('uk-UA');

export function BakerProfile({ baker, selectedDate, query }) {
  const [writing, setWriting] = useState(false);
  const cake = cakes.find(({ bakerId }) => bakerId === baker.id);
  const reviewLabel = reviewForms[plurals.select(baker.reviews)];
  const filters = query.size ? '?' + query : '';
  const orderPath = `#/bakers/${baker.id}/order`;

  function orderLink(date) {
    const params = new URLSearchParams(query);
    if (date) params.set('date', date);
    return orderPath + (params.size ? '?' + params : '');
  }

  const dates = baker.dates.slice(0, 3);
  if (selectedDate && !dates.includes(selectedDate)) dates.push(selectedDate);

  return (
    <section className="subpage profile">
      <Breadcrumb href={`#/bakers${filters}`} parent="Кондитери" current={baker.name} />
      <div className="baker-profile">
        <CakePhoto cake={cake} className="profile__photo" />
        <div className="profile__details">
          <h1>{baker.name}</h1>
          <p className="profile__rating">★ {baker.ratingLabel} · {baker.reviews} {reviewLabel} · Київ, {baker.district}</p>
          <div className="profile__tags">
            {baker.specialties.map((label) => <Chip key={label}>{label}</Chip>)}
            {baker.nutFree && <Chip>Без горіхів</Chip>}
          </div>
          <strong className="profile__price">від {baker.price} грн/кг</strong>
          {dates.length > 0 ? (
            <>
              <p>Найближчі вільні дати</p>
              <div className="profile__dates">
                {dates.map((date) => (
                  <a
                    key={date}
                    href={orderLink(date)}
                    className={date === selectedDate ? 'profile__selected' : undefined}
                    aria-label={`Замовити на ${formatDate(date)}`}
                  >
                    <Badge>{shortDate(date)}</Badge>
                  </a>
                ))}
              </div>
            </>
          ) : <p>Наразі вільних дат немає</p>}
          <div className="profile__actions">
            <Button href={dates.length ? orderLink(selectedDate) : undefined} disabled={!dates.length}>
              Замовити торт
            </Button>
            <Button variant="secondary" aria-expanded={writing} onClick={() => setWriting(!writing)}>
              Написати кондитеру
            </Button>
          </div>
          <div hidden={!writing}><BakerMessage baker={baker} /></div>
        </div>
      </div>
      <div className="profile__panels">
        <Card className="profile-panel">
          <h2>Про кондитера</h2>
          <p>{baker.about}</p>
        </Card>
        <Card className="profile-panel">
          <h2>Умови замовлення</h2>
          <p>Мінімальна вага — 2 кг. Передплата 30% після узгодження декору. Самовивіз або доставка по Києву.</p>
        </Card>
      </div>
    </section>
  );
}
