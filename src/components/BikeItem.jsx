import React from 'react';
import { useBookingStore } from '../store/booking';
import { useSavedStore } from '../store/saved';

export const BikeItem = ({ bike }) => {
  const item = useBookingStore(
    (state) => state.items.find(i => i.id === bike.id),
  );
  
  const addBike = useBookingStore((state) => state.addBike);
  const removeBike = useBookingStore((state) => state.removeBike);
  const toggleHelmet = useBookingStore((state) => state.toggleHelmet);

  const isSaved = useSavedStore((state) => state.ids.includes(bike.id));
  const toggleSaved = useSavedStore((state) => state.toggleSaved);

  if (!item) {
    return (
      <div style={{ border: '1px solid #ccc', padding: 12, margin: 8 }}>
        <h3>{bike.title}</h3>
        <p>Цена: {bike.pricePerHour} ₽/час</p>
        <button onClick={() => addBike(bike)}>Добавить</button>
        <button onClick={() => toggleSaved(bike.id)}>
          {isSaved ? '★' : '☆'}
        </button>
      </div>
    );
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: 12, margin: 8 }}>
      <h3>{bike.title}</h3>
      <p>Цена: {bike.pricePerHour} ₽/час</p>
      <p>Часов: {item.hours}</p>
      <label>
        <input 
          type="checkbox" 
          checked={item.helmet} 
          onChange={() => toggleHelmet(bike.id)} 
        />
        Шлем
      </label>
      <button onClick={() => removeBike(bike.id)} style={{ marginLeft: 8 }}>
        Удалить
      </button>
      <button onClick={() => toggleSaved(bike.id)}>
        {isSaved ? '★' : '☆'}
      </button>
    </div>
  );
};
