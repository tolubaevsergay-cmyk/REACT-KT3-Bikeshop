import React, { useEffect, useState } from 'react';
import { useBookingStore } from '../store/booking';

export const BookingBadge = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const unsubscribe = useBookingStore.subscribe(
      (state) => state.items,
      (items) => {
        setCount(items.length);
      },
      { fireImmediately: true }
    );
    return unsubscribe;
  }, []);

  if (count === 0) return null;

  return (
    <span style={{
      position: 'absolute', top: -6, right: -6,
      background: 'red', color: 'white', borderRadius: '50%',
      padding: '2px 6px', fontSize: 12
    }}>
      {count}
    </span>
  );
};