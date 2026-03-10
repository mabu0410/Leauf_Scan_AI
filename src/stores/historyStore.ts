import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ScanHistory } from '../types';
import { MOCK_HISTORY } from '../data/mockData';

interface HistoryFilter {
  severity: 'all' | 'healthy' | 'moderate' | 'severe';
  plantId: string | null;
  dateRange: 'all' | 'today' | 'week' | 'month';
  disease: string | null;
}

interface HistoryState {
  scans: ScanHistory[];
  addScan: (scan: Omit<ScanHistory, 'id'>) => void;
  deleteScan: (id: string) => void;
  getFilteredScans: (filter: HistoryFilter) => ScanHistory[];
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      scans: MOCK_HISTORY,
      addScan: (scan) => set((state) => ({
        scans: [{ ...scan, id: Date.now().toString() }, ...state.scans]
      })),
      deleteScan: (id) => set((state) => ({
        scans: state.scans.filter(s => s.id !== id)
      })),
      getFilteredScans: (filter) => {
        let result = get().scans;

        if (filter.severity !== 'all') {
          result = result.filter(s => s.severity === filter.severity);
        }

        if (filter.plantId) {
          result = result.filter(s => s.plantName === filter.plantId); // simplified
        }

        if (filter.disease) {
          result = result.filter(s => s.result === filter.disease);
        }

        // Date range filtering would go here

        return result;
      }
    }),
    {
      name: 'history-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
