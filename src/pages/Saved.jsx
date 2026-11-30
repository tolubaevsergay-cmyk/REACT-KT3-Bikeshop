import React, { useMemo } from 'react';
import { bikes } from '../data/bikes';
import { useSavedStore } from '../store/saved';
import { BikeItem } from '../components/BikeItem';

export const Saved = () => {
  const ids = useSavedStore((state) => state.ids);

  const savedBikes = useMemo(() => {
    return bikes
      .filter(bike => ids.includes(bike.id))
      .sort((a, b) => {
        if (a.type !== b.type) return a.type.localeCompare(b.type);
        return a.title.localeCompare(b.title);
      });
  }, [ids]);

  return (
    <div style={{ padding: 16 }}>
      <h1>Избранное</h1>
      {savedBikes.length === 0 ? (
        <p>Ничего не сохранено</p>
      ) : (
        savedBikes.map(bike => <BikeItem key={bike.id} bike={bike} />)
      )}
    </div>
  );
};