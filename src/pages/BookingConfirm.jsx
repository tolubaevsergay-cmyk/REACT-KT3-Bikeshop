import React from 'react';
import { useBookingStore } from '../store/booking';
import { useUIStore } from '../store/ui';
import { createBooking } from '../api';

export const BookingConfirm = () => {
  const items = useBookingStore((state) => state.items);
  const getFinalTotal = useBookingStore((state) => state.getFinalTotal);
  const clear = useBookingStore((state) => state.clear);
  
  const submitBooking = useUIStore((state) => state.submitBooking);
  const setStatus = useUIStore((state) => state.setStatus);
  const resetStatus = useUIStore((state) => state.resetStatus);

  const handleSubmit = async () => {
    setStatus('loading');
    try {
      await createBooking({ items, total: getFinalTotal() });
      setStatus('success');
      clear();
    } catch (e) {
      setStatus('error');
    }
  };

  const disabled = submitBooking === 'loading' || items.length === 0;

  return (
    <div style={{ padding: 16 }}>
      <h1>Подтверждение заявки</h1>
      
      {items.length === 0 ? <p>Заявка пуста</p> : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              {item.title} × {item.hours} ч. = {item.pricePerHour * item.hours} ₽
              {item.helmet && ' (шлем)'}
            </li>
          ))}
        </ul>
      )}

      <p>Итого: {getFinalTotal().toFixed(2)} ₽</p>

      <button onClick={handleSubmit} disabled={disabled}>
        {submitBooking === 'loading' ? 'Отправка...' : 'Забронировать'}
      </button>

      {submitBooking === 'success' && <p style={{ color: 'green' }}>Успех!</p>}
      {submitBooking === 'error' && <p style={{ color: 'red' }}>Ошибка!</p>}
    </div>
  );
};