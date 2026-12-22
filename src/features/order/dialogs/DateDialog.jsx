import { useState } from 'react';
import { formatDate } from '../../bakers/availability';
import { OrderDialog } from './OrderDialog';
import './DateDialog.css';

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
const monthName = new Intl.DateTimeFormat('uk-UA', { month: 'long', timeZone: 'UTC' });

function buildMonth(month) {
  const [year, number] = month.split('-').map(Number);
  const first = new Date(Date.UTC(year, number - 1, 1));
  const offset = (first.getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const weeks = Math.ceil((offset + days) / 7);
  const name = monthName.format(first);
  return {
    title: `${name[0].toUpperCase()}${name.slice(1)} ${year}`,
    previous: new Date(Date.UTC(year, number - 2, 1)).toISOString().slice(0, 7),
    next: new Date(Date.UTC(year, number, 1)).toISOString().slice(0, 7),
    dates: Array.from({ length: weeks * 7 }, (_, index) => {
      const day = new Date(Date.UTC(year, number - 1, 1 - offset + index));
      return day.toISOString().slice(0, 10);
    }),
  };
}

export function DateDialog({ baker, weight, date, onClose, onConfirm }) {
  const available = new Set(baker.dates);
  const [selected, setSelected] = useState(() => available.has(date) ? date : baker.dates[0] || '');
  const [month, setMonth] = useState(() => (selected || new Date().toISOString()).slice(0, 7));
  const calendar = buildMonth(month);
  const hasPrevious = baker.dates.some((iso) => iso.slice(0, 7) < month);
  const hasNext = baker.dates.some((iso) => iso.slice(0, 7) > month);
  const visibleSelection = selected.startsWith(month) ? selected : '';
  const hasFreeDates = baker.dates.some((iso) => iso.startsWith(month));

  return (
    <OrderDialog
      title="Оберіть дату"
      baker={baker}
      weight={weight}
      date={visibleSelection}
      onClose={onClose}
      onSubmit={() => onConfirm(visibleSelection)}
      cancelLabel="Скасувати"
      confirmLabel="Підтвердити дату"
      confirmDisabled={!visibleSelection}
    >
      <div className="order-calendar">
        <div className="order-calendar__nav">
          <button
            type="button"
            aria-label="Попередній місяць"
            className="order-dialog__icon"
            disabled={!hasPrevious}
            onClick={() => setMonth(calendar.previous)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12 5 L7 10 L12 15" /></svg>
          </button>
          <h3 aria-live="polite">{calendar.title}</h3>
          <button
            type="button"
            aria-label="Наступний місяць"
            className="order-dialog__icon"
            disabled={!hasNext}
            onClick={() => setMonth(calendar.next)}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M8 5 L13 10 L8 15" /></svg>
          </button>
        </div>
        <div className="order-calendar__weekdays" aria-hidden="true">
          {weekdays.map((weekday) => <span key={weekday}>{weekday}</span>)}
        </div>
        <div className="order-calendar__days" role="group" aria-label={calendar.title}>
          {calendar.dates.map((iso) => {
            const day = Number(iso.slice(-2));
            if (!iso.startsWith(month)) return <span key={iso} aria-hidden="true">{day}</span>;

            const free = available.has(iso);
            const booked = baker.booked?.includes(iso);
            const status = free ? 'вільно' : booked ? 'зайнято' : 'недоступно';
            return (
              <button
                key={iso}
                type="button"
                aria-label={`${formatDate(iso)}, ${status}`}
                data-booked={booked}
                disabled={!free}
                aria-pressed={iso === visibleSelection}
                onClick={() => setSelected(iso)}
              >
                {day}
              </button>
            );
          })}
        </div>
        <div className="order-calendar__legend">
          <span>Вільно</span>
          <span>Зайнято</span>
          <span aria-live="polite">
            {!hasFreeDates ? 'Немає вільних дат' : visibleSelection ? `Обрано: ${formatDate(visibleSelection)}` : 'Дату не обрано'}
          </span>
        </div>
      </div>
    </OrderDialog>
  );
}
