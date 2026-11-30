import React from 'react';
import { bikes } from '../data/bikes';
import { BikeItem } from '../components/BikeItem';
import { useBookingStore } from '../store/booking';

export const BikeShop = () => {
  const getFinalTotal = useBookingStore((state) => state.getFinalTotal);
  const items = useBookingStore((state) => state.items);
  
  const total = getFinalTotal();

  return (
    <div style={{ padding: 16 }}>
      <h1>Прокат велосипедов</h1>
      
      <div style={{ 
        background: '#f0f0f0', 
        padding: 12, 
        borderRadius: 8, 
        marginBottom: 16,
        display: 'inline-block'
      }}>
        <strong>Итого к оплате: {total.toFixed(2)} ₽</strong>
        {items.length > 0 && (
          <span style={{ marginLeft: 8, fontSize: 12, color: '#666' }}>
            (позиций: {items.length})
          </span>
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
        gap: 16 
      }}>
        {bikes.map((bike) => (
          <BikeItem key={bike.id} bike={bike} />
        ))}
      </div>
    </div>
  );
};
