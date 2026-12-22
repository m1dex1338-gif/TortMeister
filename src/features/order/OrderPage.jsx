import { useState } from 'react';
import { Breadcrumb } from '../../shared/ui/Breadcrumb';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { Chip } from '../../shared/ui/Chip';
import { Input } from '../../shared/ui/Input';
import { formatDate } from '../bakers/availability';
import { DateDialog } from './dialogs/DateDialog';
import { ContactDialog } from './dialogs/ContactDialog';
import { ReferenceUpload } from './ReferenceUpload';
import { RequestPreview } from './RequestPreview';
import './OrderPage.css';

const desserts = ['Торт', 'Капкейки', 'Бенто-торт'];
const numberFormat = new Intl.NumberFormat('uk-UA', { useGrouping: 'always' });

export function OrderPage({ baker, selectedDate, query }) {
  const [dessert, setDessert] = useState(desserts[0]);
  const [weight, setWeight] = useState('2');
  const [guests, setGuests] = useState('10');
  const [taste, setTaste] = useState('');
  const [decor, setDecor] = useState('');
  const [allergies, setAllergies] = useState('');
  const [file, setFile] = useState(null);
  const [date, setDate] = useState(selectedDate);
  const [stage, setStage] = useState('edit');
  const [contact, setContact] = useState({ name: '', phone: '', telegram: true });
  const price = weight && Number(weight) >= 2 ? numberFormat.format(Number(weight) * baker.price) : '';
  const filters = new URLSearchParams(query);
  if (date) filters.set('date', date);
  const profilePath = `#/bakers/${baker.id}${filters.size ? '?' + filters : ''}`;

  function requestContact(event) {
    event.preventDefault();
    setStage(date ? 'contact' : 'date-and-contact');
  }

  function confirmDate(value) {
    setDate(value);
    setStage(stage === 'date-and-contact' ? 'contact' : 'edit');
  }

  function closeDialog() {
    setStage('edit');
  }

  return (
    <section className="subpage order">
      <Breadcrumb href={profilePath} parent={baker.name} current="Нове замовлення" />
      <h1>Нове замовлення</h1>
      {stage === 'preview' ? (
        <RequestPreview
          order={{ baker, dessert, taste, weight, guests, decor, allergies, file, date, price, contact }}
          onEdit={() => setStage('edit')}
        />
      ) : (
        <form className="order-form" onSubmit={requestContact}>
          <div className="order-form__fields">
            <div className="order-form__type" role="group" aria-label="Тип десерту">
              <p>Тип десерту</p>
              <div className="order-form__chips">
                {desserts.map((type) => (
                  <Chip key={type} selected={type === dessert} onClick={() => setDessert(type)}>{type}</Chip>
                ))}
              </div>
            </div>
            <Input
              label="Смак"
              placeholder="Ваніль-малина з фісташковим кремом"
              value={taste}
              onChange={(event) => setTaste(event.target.value)}
            />
            <div className="order-form__quantity">
              <Input
                label="Вага, кг"
                type="number"
                inputMode="decimal"
                min="2"
                step="0.1"
                required
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
              />
              <Input
                label="Кількість гостей"
                type="number"
                inputMode="numeric"
                min="1"
                required
                value={guests}
                onChange={(event) => setGuests(event.target.value)}
              />
            </div>
            <Input
              label="Побажання до декору"
              placeholder="Пастельні рожеві відтінки, живі квіти, надпис «З Днем народження!»"
              value={decor}
              onChange={(event) => setDecor(event.target.value)}
            />
            <Input
              label="Алергії та обмеження"
              placeholder="Без горіхів"
              value={allergies}
              onChange={(event) => setAllergies(event.target.value)}
            />
            <ReferenceUpload file={file} onChange={setFile} />
            <div className="order-form__date">
              <p>Дата виконання: {date ? formatDate(date) : 'Дата не обрана'}</p>
              <Button
                variant="secondary"
                aria-haspopup="dialog"
                onClick={(event) => {
                  if (event.currentTarget.form.reportValidity()) setStage('date');
                }}
              >
                Обрати дату
              </Button>
            </div>
          </div>
          <Card className="order-summary">
            <h2>Ваш запит</h2>
            <dl aria-live="polite">
              <div><dt>Кондитер</dt><dd>{baker.shortName}</dd></div>
              <div><dt>Вага</dt><dd>{weight ? weight + ' кг' : '—'}</dd></div>
              <div>
                <dt>Дата</dt>
                <dd title={date ? undefined : 'Найближча вільна дата до підтвердження'}>
                  {formatDate(date || baker.dates[0])}
                </dd>
              </div>
              <div><dt>Гості</dt><dd>{guests || '—'}</dd></div>
              <div><dt>Орієнтовна ціна</dt><dd>{price ? `від ${price} грн` : '—'}</dd></div>
            </dl>
            <Button type="submit" aria-haspopup="dialog">Надіслати запит</Button>
          </Card>
        </form>
      )}
      {(stage === 'date' || stage === 'date-and-contact') && (
        <DateDialog baker={baker} weight={weight} date={date} onConfirm={confirmDate} onClose={closeDialog} />
      )}
      {stage === 'contact' && (
        <ContactDialog
          baker={baker}
          weight={weight}
          date={date}
          contact={contact}
          onContactChange={setContact}
          onClose={closeDialog}
          onConfirm={() => setStage('preview')}
        />
      )}
    </section>
  );
}
