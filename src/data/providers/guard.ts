import type { MarketProvider } from '../../types/market';

interface Bucket {
  tokens: number;
  lastRefill: number;
  openedUntil: number;
  failures: number;
}

const buckets = new Map<string, Bucket>();
const CAPACITY = 30;
const REFILL_MS = 60_000;
const OPEN_MS = 30_000;

export class ProviderLimitedError extends Error {
  constructor(provider: string, method: string) {
    super(`${provider} ${method} is temporarily limited`);
    this.name = 'ProviderLimitedError';
  }
}

export function guardProvider(provider: MarketProvider): MarketProvider {
  return {
    name: provider.name,
    search: (query) => guarded(provider, 'search', () => provider.search(query)),
    getQuote: (ticker) => guarded(provider, 'getQuote', () => provider.getQuote(ticker)),
    getCandles: (ticker, timeframe) =>
      guarded(provider, 'getCandles', () => provider.getCandles(ticker, timeframe)),
    getNews: (ticker) => guarded(provider, 'getNews', () => provider.getNews(ticker)),
    getCalendar: (ticker) => guarded(provider, 'getCalendar', () => provider.getCalendar(ticker))
  };
}

async function guarded<T>(provider: MarketProvider, method: string, call: () => Promise<T>) {
  const key = `${provider.name}:${method}`;
  const bucket = refill(buckets.get(key) ?? { tokens: CAPACITY, lastRefill: Date.now(), openedUntil: 0, failures: 0 });

  if (bucket.openedUntil > Date.now() || bucket.tokens <= 0) {
    bucket.openedUntil = Date.now() + OPEN_MS;
    buckets.set(key, bucket);
    throw new ProviderLimitedError(provider.name, method);
  }

  bucket.tokens -= 1;
  buckets.set(key, bucket);

  try {
    const result = await call();
    buckets.set(key, { ...bucket, failures: 0 });
    return result;
  } catch (error) {
    const failures = bucket.failures + 1;
    buckets.set(key, {
      ...bucket,
      failures,
      openedUntil: failures >= 3 ? Date.now() + OPEN_MS : bucket.openedUntil
    });
    throw error;
  }
}

function refill(bucket: Bucket) {
  const now = Date.now();
  const refills = Math.floor((now - bucket.lastRefill) / REFILL_MS);
  if (refills <= 0) return bucket;
  return {
    ...bucket,
    tokens: Math.min(CAPACITY, bucket.tokens + refills * CAPACITY),
    lastRefill: now
  };
}
