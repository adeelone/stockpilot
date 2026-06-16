import type { MarketProvider } from '../../types/market';
import { AlphaVantageProvider } from './alphavantage';
import { FinnhubProvider } from './finnhub';
import { mockProvider } from './mock';

const providers: Record<string, MarketProvider> = {
  mock: mockProvider,
  finnhub: new FinnhubProvider(),
  alphavantage: new AlphaVantageProvider()
};

export function getMarketProvider(name = import.meta.env.VITE_DEFAULT_PROVIDER ?? 'mock') {
  return providers[name] ?? mockProvider;
}
