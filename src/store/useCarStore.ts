import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Car } from '../types';
import { mockCars } from '../utils/mockData';

interface CarState {
  cars: Car[];
  isLoading: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  fetchCars: () => Promise<void>;
  addCar: (car: Car) => void;
  getCarById: (id: string) => Car | undefined;
}

export const useCarStore = create<CarState>()(
  persist(
    (set, get) => ({
      cars: [],
      isLoading: false,
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),
      fetchCars: async () => {
        set({ isLoading: true });
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        
        const currentCars = get().cars;
        if (currentCars.length === 0) {
          set({ cars: mockCars, isLoading: false });
        } else {
          set({ isLoading: false });
        }
      },
      addCar: (car) => set((state) => ({ cars: [car, ...state.cars] })),
      getCarById: (id) => get().cars.find((c) => c.id === id) || mockCars.find((c) => c.id === id),
    }),
    {
      name: 'car-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ cars: state.cars }), // Only persist cars array
    }
  )
);
