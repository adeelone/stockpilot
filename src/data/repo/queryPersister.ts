import { openDB } from 'idb';
import type { Persister, PersistedClient } from '@tanstack/react-query-persist-client';

const DB_NAME = 'stockpilot-query-cache';
const STORE_NAME = 'cache';
const CACHE_KEY = 'react-query';

async function cacheDb() {
  return openDB(DB_NAME, 1, {
    upgrade(database) {
      database.createObjectStore(STORE_NAME);
    }
  });
}

export function createIdbQueryPersister(): Persister {
  return {
    persistClient: async (client: PersistedClient) => {
      const database = await cacheDb();
      await database.put(STORE_NAME, client, CACHE_KEY);
    },
    restoreClient: async () => {
      const database = await cacheDb();
      return database.get(STORE_NAME, CACHE_KEY);
    },
    removeClient: async () => {
      const database = await cacheDb();
      await database.delete(STORE_NAME, CACHE_KEY);
    }
  };
}
