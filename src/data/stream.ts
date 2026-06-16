import type { Quote } from '../types/market';
import { getMarketProvider } from './providers';

type QuoteListener = (quote: Quote) => void;

const listeners = new Map<string, Set<QuoteListener>>();
const timers = new Map<string, number>();

export function subscribeQuote(ticker: string, listener: QuoteListener) {
  const symbol = ticker.toUpperCase();
  const existing = listeners.get(symbol) ?? new Set<QuoteListener>();
  existing.add(listener);
  listeners.set(symbol, existing);

  if (!timers.has(symbol)) {
    const provider = getMarketProvider();
    const tick = async () => {
      const quote = await provider.getQuote(symbol);
      listeners.get(symbol)?.forEach((callback) => callback(quote));
    };
    void tick();
    timers.set(symbol, window.setInterval(tick, 5000));
  }

  return () => {
    const current = listeners.get(symbol);
    current?.delete(listener);
    if (current && current.size === 0) {
      listeners.delete(symbol);
      const timer = timers.get(symbol);
      if (timer) window.clearInterval(timer);
      timers.delete(symbol);
    }
  };
}
