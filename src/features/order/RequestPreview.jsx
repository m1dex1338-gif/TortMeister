import { useEffect, useRef, useState } from 'react';
import { Card } from '../../shared/ui/Card';
import { Button } from '../../shared/ui/Button';
import { formatDate } from '../bakers/availability';

export function RequestPreview({ order, onEdit }) {
  const [status, setStatus] = useState('');
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus();
  }, []);

  const { baker, dessert, taste, weight, guests, decor, allergies, file, date, price, contact } = order;
  const request = [
    `Кондитер: ${baker.shortName}`,
    `Дата: ${formatDate(date)}`,
    `${dessert}, ${weight} кг, гостей: ${guests}`,
    taste && `Смак: ${taste}`,
    decor && `Декор: ${decor}`,
    allergies && `Алергії та обмеження: ${allergies}`,
    file && `Фото-референс: ${file.name}`,
    `Орієнтовна ціна: від ${price} грн`,
    `Контакт: ${contact.name}, ${contact.phone}`,
    `Оновлення в Telegram: ${contact.telegram ? 'так' : 'ні'}`,
  ].filter(Boolean).join('\n');

  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(request);
      setStatus('Запит скопійовано.');
    } catch {
      setStatus('Виділіть текст запиту та скопіюйте його вручну.');
    }
  }

  return (
    <Card className="order-preview">
      <h2 tabIndex={-1} ref={heading}>Запит сформовано</h2>
      <p>Це демоверсія. Щоб передати запит кондитеру, скопіюйте текст і надішліть його самостійно.{file && ' Фото додайте окремо.'}</p>
      <p className="order-preview__text">{request}</p>
      <div className="order-preview__actions">
        <Button variant="secondary" onClick={onEdit}>Редагувати</Button>
        <Button onClick={copyRequest}>Скопіювати запит</Button>
      </div>
      <p role="status">{status}</p>
    </Card>
  );
}
