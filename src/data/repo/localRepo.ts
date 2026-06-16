import { openDB } from 'idb';
import type { Account, Activity, Alert, Fill, Order, PositionLot, Watchlist } from '../../types/trading';

const DB_NAME = 'stockpilot';
const DB_VERSION = 1;

export interface PersistedState {
  account: Account;
  orders: Order[];
  fills: Fill[];
  lots: PositionLot[];
  watchlists: Watchlist[];
  alerts: Alert[];
  activity: Activity[];
}

export const defaultState: PersistedState = {
  account: {
    id: 'local',
    cash: 10000,
    starterCash: 10000,
    language: 'en',
    theme: 'dark',
    strictRealism: false,
    educationalMode: true,
    benchmark: 'SPY'
  },
  orders: [],
  fills: [],
  lots: [],
  watchlists: [
    { id: 'stocks', name: 'Stocks', symbols: ['AAPL', 'MSFT', 'SPY'] },
    { id: 'crypto', name: 'Crypto', symbols: ['BTC', 'ETH'] },
    { id: 'earnings', name: 'Earnings this week', symbols: ['AAPL', 'MSFT'] }
  ],
  alerts: [],
  activity: [
    {
      id: 'deposit-starter',
      type: 'deposit',
      title: 'Starter cash deposited',
      amount: 10000,
      createdAt: new Date().toISOString()
    }
  ]
};

async function db() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(database) {
      database.createObjectStore('state');
    }
  });
}

export async function loadState(): Promise<PersistedState> {
  const database = await db();
  return (await database.get('state', 'current')) ?? defaultState;
}

export async function saveState(state: PersistedState) {
  const database = await db();
  await database.put('state', state, 'current');
}

export async function deleteAllLocalData() {
  const database = await db();
  await database.clear('state');
  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    await Promise.all(registrations.map((registration) => registration.unregister()));
  }
}
