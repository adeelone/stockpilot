import type { MarketProvider } from '../../types/market';
import { mockProvider } from './mock';

export class CoinGeckoProvider implements Pick<MarketProvider, 'name' | 'search' | 'getQuote' | 'getCandles'> {
  name = 'CoinGecko';

  constructor(private readonly baseUrl = import.meta.env.VITE_COINGECKO_BASE_URL) {}

  search = mockProvider.search;
  getQuote = mockProvider.getQuote;
  getCandles = mockProvider.getCandles;

  get configured() {
    return Boolean(this.baseUrl);
  }
}
