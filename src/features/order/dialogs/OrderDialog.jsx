import { useId, useLayoutEffect, useRef } from 'react';
import { Button } from '../../../shared/ui/Button';
import { formatDate } from '../../bakers/availability';
import './OrderDialog.css';

export function OrderDialog({
  title, baker, date, weight, children, onClose, onSubmit,
  cancelLabel, confirmLabel, confirmDisabled = false,
}) {
  const dialog = useRef(null);
  const titleId = useId();
  const summaryId = useId();

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  function cancel(event) {
    event.preventDefault();
    onClose();
  }

  function submit(event) {
    event.preventDefault();
    if (!confirmDisabled) onSubmit(event.currentTarget);
  }

  return (
    <dialog
      className="order-dialog"
      ref={dialog}
      aria-labelledby={titleId}
      aria-describedby={baker.shortName ? summaryId : undefined}
      onCancel={cancel}
    >
      <form className="order-dialog__form" onSubmit={submit} noValidate>
        <header className="order-dialog__header">
          <div>
            <h2 id={titleId}>{title}</h2>
            {baker.shortName && (
              <p id={summaryId}>
                Запит: {baker.shortName}, {date ? formatDate(date) : 'дату не обрано'}, {weight} кг
              </p>
            )}
          </div>
          <button type="button" className="order-dialog__icon" aria-label="Закрити" onClick={onClose}>
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M5 5 L15 15 M15 5 L5 15" />
            </svg>
          </button>
        </header>
        {children}
        <div className="order-dialog__actions">
          <Button variant="secondary" onClick={onClose}>{cancelLabel}</Button>
          <Button type="submit" disabled={confirmDisabled}>{confirmLabel}</Button>
        </div>
      </form>
    </dialog>
  );
}
