import React from 'react';
import { useBookingStore } from '../store/booking';

export const BookingRow = ({ item }) => {
  const hours = useBookingStore(
    (state) => state.items.find(i => i.id === item.id)?.hours
  );
  const setHours = useBookingStore((state) => state.setHours);
  const removeBike = useBookingStore((state) => state.removeBike);

  return (
    <tr>
      <td>{item.title}</td>
      <td>{item.pricePerHour} ₽</td>
      <td>
        <input
          type="number"
          min="1"
          value={hours}
          onChange={(e) => setHours(item.id, Number(e.target.value))}
        />
      </td>
      <td>
        <button onClick={() => removeBike(item.id)}>Удалить</button>
      </td>
    </tr>
  );
};