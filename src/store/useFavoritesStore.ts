import { create } from 'zustand';

interface FavoritesState {
  favoriteIds: string[];
  toggleFavorite: (carId: string) => void;
  isFavorite: (carId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  favoriteIds: [],
  toggleFavorite: (carId) => {
    const { favoriteIds } = get();
    if (favoriteIds.includes(carId)) {
      set({ favoriteIds: favoriteIds.filter((id) => id !== carId) });
    } else {
      set({ favoriteIds: [...favoriteIds, carId] });
    }
  },
  isFavorite: (carId) => get().favoriteIds.includes(carId),
}));
