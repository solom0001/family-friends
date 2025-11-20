import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      favorite: [],
      toggleFavorite: (product) => {
        const current = get().favorite;
        const exists = current.includes(product);

        set({
          favorite: exists ? current.filter((fav) => fav !== product) : [...current, product],
        });
      },
    }),
    {
      name: 'favorite-storage',
    },
  ),
);

export default useStore;
