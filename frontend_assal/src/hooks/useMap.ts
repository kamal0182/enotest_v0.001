import { useEffect, useState } from 'react';

export const useMap = (coordinates: [number, number] | null) => {
  const [mapCenter, setMapCenter] = useState<[number, number]>([33.5731, -7.5898]); // Default to Casablanca

  useEffect(() => {
    if (coordinates) {
      setMapCenter(coordinates);
    }
  }, [coordinates]);

  return {
    mapCenter,
  };
};