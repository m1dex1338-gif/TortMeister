import { useId, useState } from 'react';
import { Input } from '../../../shared/ui/Input';
import { OrderDialog } from './OrderDialog';
import './ContactDialog.css';

function validPhone(value) {
  const compact = value.replace(/[\s()-]/g, '');
  return /^(?:\+?38)?0\d{9}$/.test(compact);
}

export function ContactDialog({ baker, weight, date, contact, onContactChange, onClose, onConfirm }) {
  const [touched, setTouched] = useState({});
  const nameErrorId = useId();
  const phoneErrorId = useId();
  const invalidName = !contact.name.trim();
  const invalidPhone = !validPhone(contact.phone);
  const showNameError = touched.name && invalidName;
  const showPhoneError = touched.phone && invalidPhone;

  function update(event) {
    const { name, value, type, checked } = event.target;
    onContactChange({ ...contact, [name]: type === 'checkbox' ? checked : value });
  }

  function markTouched(event) {
    setTouched({ ...touched, [event.target.name]: true });
  }

  function submit(form) {
    if (invalidName || invalidPhone) {
      setTouched({ name: true, phone: true });
      form.elements.namedItem(invalidName ? 'name' : 'phone').focus();
      return;
    }
    onConfirm();
  }

  return (
    <OrderDialog
      title="Контактні дані"
      baker={baker}
      weight={weight}
      date={date}
      onClose={onClose}
      onSubmit={submit}
      cancelLabel="Назад"
      confirmLabel="Надіслати запит"
    >
      <div className="order-contact">
        <div>
          <Input
            label="Ім’я"
            name="name"
            autoComplete="name"
            placeholder="Олена"
            value={contact.name}
            onChange={update}
            onBlur={markTouched}
            required
            aria-invalid={showNameError}
            aria-describedby={showNameError ? nameErrorId : undefined}
          />
          {showNameError && <p id={nameErrorId} role="alert">Вкажіть своє ім’я.</p>}
        </div>
        <div>
          <Input
            label="Телефон"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+380 __ ___ __ __"
            value={contact.phone}
            onChange={update}
            onBlur={markTouched}
            required
            aria-invalid={showPhoneError}
            aria-describedby={showPhoneError ? phoneErrorId : undefined}
          />
          {showPhoneError && (
            <p id={phoneErrorId} role="alert">Введіть повний номер у форматі +380 XX XXX XX XX.</p>
          )}
        </div>
        <label className="order-contact__telegram">
          <input type="checkbox" name="telegram" checked={contact.telegram} onChange={update} />
          Надсилати оновлення в Telegram
        </label>
      </div>
    </OrderDialog>
  );
}
