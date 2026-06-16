import { create } from 'zustand';
import type { Account, Activity, Alert, Fill, Order, PositionLot, Watchlist } from '../types/trading';
import { defaultState, loadState, saveState } from '../data/repo/localRepo';

interface AppState {
  hydrated: boolean;
  account: Account;
  orders: Order[];
  fills: Fill[];
  lots: PositionLot[];
  watchlists: Watchlist[];
  alerts: Alert[];
  activity: Activity[];
  hydrate: () => Promise<void>;
  persist: () => Promise<void>;
  setTheme: (theme: Account['theme']) => void;
  updateState: (partial: Partial<Omit<AppState, 'hydrate' | 'persist' | 'setTheme' | 'updateState'>>) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  hydrated: false,
  ...defaultState,
  hydrate: async () => {
    const state = await loadState();
    set({ ...state, hydrated: true });
    document.documentElement.dataset.theme = state.account.theme;
  },
  persist: async () => {
    const { account, orders, fills, lots, watchlists, alerts, activity } = get();
    await saveState({ account, orders, fills, lots, watchlists, alerts, activity });
  },
  setTheme: (theme) => {
    set((state) => ({ account: { ...state.account, theme } }));
    document.documentElement.dataset.theme = theme;
    void get().persist();
  },
  updateState: (partial) => {
    set(partial);
    void get().persist();
  }
}));
