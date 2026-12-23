import { useState } from 'react';
import { withFilters } from '../../shared/layout/navigation';
import { Breadcrumb } from '../../shared/ui/Breadcrumb';
import { Button } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { Input } from '../../shared/ui/Input';
import { useMobileLayout } from '../../shared/hooks/useMobileLayout';
import { IconCalendar } from '../../shared/icons/icons';
import { formatDate, formatDateWithYear } from '../bakers/availability';
import { DateDialog } from './dialogs/DateDialog';
import { ContactDialog } from './dialogs/ContactDialog';
import { ReferenceUpload } from './ReferenceUpload';
import { RequestPreview } from './RequestPreview';
import '../../shared/ui/Chip.css';
import './OrderPage.css';

const desserts = ['Торт', 'Капкейки', 'Бенто-торт'];
const guestForms = { one: 'гість', few: 'гості', many: 'гостей', other: 'гостя' };
const guestPlural = new Intl.PluralRules('uk-UA');
const numberFormat = new Intl.NumberFormat('uk-UA', { useGrouping: 'always' });

export default function OrderPage({ baker, selectedDate, query }) {
  const mobile = useMobileLayout();
  const [weight, setWeight] = useState('2');
  const [guests, setGuests] = useState('10');
  const [details, setDetails] = useState({ dessert: desserts[0] });
  const [file, setFile] = useState(null);
  const [date, setDate] = useState(selectedDate);
  const [stage, setStage] = useState('edit');
  const [contact, setContact] = useState({ name: '', phone: '', telegram: true });
  const price = Number(weight) >= 2 ? numberFormat.format(weight * baker.price) : '';
  const displayedDate = date || baker.dates[0];
  const guestLabel = guestForms[guestPlural.select(guests)];
  const profilePath = withFilters(`#/bakers/${baker.id}`, query, { date });

  function requestContact(event) {
    event.preventDefault();
    setDetails(Object.fromEntries(new FormData(event.currentTarget)));
    setStage('contact');
  }

  function confirmDate(value) {
    setDate(value);
    if (stage === 'date') setStage('edit');
  }

  function openDatePicker(event) {
    if (event.currentTarget.form.reportValidity()) setStage('date');
  }

  function returnToForm() {
    setStage('edit');
  }

  return (
    <section className="subpage order">
      <Breadcrumb href={profilePath} parent={baker.name} current="Нове замовлення" />
      <h1>Нове замовлення</h1>
      {stage === 'preview' ? (
        <RequestPreview
          order={{ ...details, baker, weight, guests, file, date, price, contact }}
          onEdit={returnToForm}
        />
      ) : (
        <form className="order-form" onSubmit={requestContact}>
          <div className="order-form__fields">
            <div className="order-form__type" role="radiogroup" aria-label="Тип десерту">
              {!mobile && <p>Тип десерту</p>}
              <div className="order-form__chips">
                {desserts.map((type) => (
                  <label key={type} className="chip">
                    <input
                      type="radio"
                      name="dessert"
                      value={type}
                      defaultChecked={type === details.dessert}
                    />
                    {mobile && type === 'Бенто-торт' ? 'Бенто' : type}
                  </label>
                ))}
              </div>
            </div>
            <Input
              label="Смак"
              placeholder={mobile ? 'Ваніль-малина' : 'Ваніль-малина з фісташковим кремом'}
              name="taste"
              defaultValue={details.taste}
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
            <div className="order-form__extras">
              <Input
                label="Побажання до декору"
                placeholder="Пастельні рожеві відтінки, живі квіти, надпис «З Днем народження!»"
                name="decor"
                defaultValue={details.decor}
              />
              <Input
                label="Алергії та обмеження"
                placeholder="Без горіхів"
                name="allergies"
                defaultValue={details.allergies}
              />
              <ReferenceUpload file={file} onChange={setFile} />
            </div>
            {mobile ? (
              <div className="input order-form__date-picker">
                <span>Дата виконання</span>
                <button
                  type="button"
                  className="input__box"
                  aria-label="Обрати дату"
                  aria-describedby="order-date-value"
                  aria-haspopup="dialog"
                  onClick={openDatePicker}
                >
                  <span id="order-date-value">
                    {!date && <span className="order-form__date-hint">Запропонована дата. </span>}
                    {formatDateWithYear(displayedDate)}
                  </span>
                  <IconCalendar />
                </button>
              </div>
            ) : (
              <div className="order-form__date">
                <p>Дата виконання: {date ? formatDate(date) : 'Дата не обрана'}</p>
                <Button variant="secondary" aria-haspopup="dialog" onClick={openDatePicker}>
                  Обрати дату
                </Button>
              </div>
            )}
          </div>
          <Card className="order-summary">
            <h2>Ваш запит</h2>
            <dl aria-live="polite">
              {mobile ? (
                <div>
                  <dt>Вага / Гості</dt>
                  <dd>{weight ? weight + ' кг' : '—'} · {guests ? guests + ' ' + guestLabel : '—'}</dd>
                </div>
              ) : (
                <>
                  <div><dt>Кондитер</dt><dd>{baker.shortName}</dd></div>
                  <div><dt>Вага</dt><dd>{weight ? weight + ' кг' : '—'}</dd></div>
                  <div>
                    <dt>Дата</dt>
                    <dd title={date ? undefined : 'Найближча вільна дата до підтвердження'}>
                      {formatDate(displayedDate)}
                    </dd>
                  </div>
                  <div><dt>Гості</dt><dd>{guests || '—'}</dd></div>
                </>
              )}
              <div><dt>Орієнтовна ціна</dt><dd>{price ? `від ${price} грн` : '—'}</dd></div>
            </dl>
            <Button type="submit" aria-haspopup="dialog">Надіслати запит</Button>
          </Card>
        </form>
      )}
      {(stage === 'date' || (stage === 'contact' && !date)) && (
        <DateDialog baker={baker} weight={weight} date={date} onConfirm={confirmDate} onClose={returnToForm} />
      )}
      {stage === 'contact' && date && (
        <ContactDialog
          baker={baker}
          weight={weight}
          date={date}
          contact={contact}
          onContactChange={setContact}
          onClose={returnToForm}
          onConfirm={() => setStage('preview')}
        />
      )}
    </section>
  );
}
