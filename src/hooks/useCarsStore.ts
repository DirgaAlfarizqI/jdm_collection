import { useState, useEffect } from 'react';
import { carsData, JdmCar } from '../data/cars';

const STORAGE_KEY = 'kurenai_garage_custom_cars_v1';

export function useCarsStore() {
  const [customCars, setCustomCars] = useState<JdmCar[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore parse errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customCars));
    } catch {
      // Ignore storage errors
    }
  }, [customCars]);

  const allCars = [...carsData, ...customCars];

  const addCar = (newCar: JdmCar) => {
    setCustomCars((prev) => [newCar, ...prev]);
  };

  const deleteCar = (id: string) => {
    setCustomCars((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    allCars,
    customCars,
    addCar,
    deleteCar,
  };
}
