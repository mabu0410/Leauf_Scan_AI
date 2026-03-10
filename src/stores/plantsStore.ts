import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Plant } from '../types';
import { MOCK_PLANTS, PLANT_CATEGORIES } from '../data/mockData';

interface FilterState {
  category: string;
  status: string;
  sortBy: string;
  searchQuery: string;
}

interface PlantsState {
  plants: Plant[];
  addPlant: (plant: Omit<Plant, 'id'>) => void;
  updatePlant: (id: string, data: Partial<Plant>) => void;
  deletePlant: (id: string) => void;
  getFilteredPlants: (filter: FilterState) => Plant[];
}

export const usePlantsStore = create<PlantsState>()(
  persist(
    (set, get) => ({
      plants: MOCK_PLANTS,
      addPlant: (plant) => set((state) => ({
        plants: [...state.plants, { ...plant, id: Date.now().toString() }]
      })),
      updatePlant: (id, data) => set((state) => ({
        plants: state.plants.map(p => p.id === id ? { ...p, ...data } : p)
      })),
      deletePlant: (id) => set((state) => ({
        plants: state.plants.filter(p => p.id !== id)
      })),
      getFilteredPlants: (filter) => {
        let result = get().plants;

        if (filter.searchQuery) {
          const q = filter.searchQuery.toLowerCase();
          result = result.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
        }

        if (filter.category !== 'all') {
          const categoryObj = PLANT_CATEGORIES.find(c => c.id === filter.category);
          if (categoryObj) {
            result = result.filter(p => p.category === categoryObj.label);
          }
        }

        if (filter.status !== 'all') {
          result = result.filter(p => p.status === filter.status);
        }

        switch (filter.sortBy) {
          case 'name':
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
          case 'health_asc':
            result.sort((a, b) => a.healthScore - b.healthScore);
            break;
          case 'health_desc':
            result.sort((a, b) => b.healthScore - a.healthScore);
            break;
          case 'recent':
          default:
            // Assuming lastScanned is a date string
            result.sort((a, b) => new Date(b.lastScanned).getTime() - new Date(a.lastScanned).getTime());
            break;
        }

        return result;
      }
    }),
    {
      name: 'plants-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
