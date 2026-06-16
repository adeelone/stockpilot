import type { MarketProvider } from '../../types/market';
import { mockProvider } from './mock';

export class AlphaVantageProvider implements MarketProvider {
  name = 'Alpha Vantage';

  constructor(private readonly baseUrl = import.meta.env.VITE_ALPHA_VANTAGE_BASE_URL) {}

  search = mockProvider.search;
  getQuote = mockProvider.getQuote;
  getCandles = mockProvider.getCandles;
  getNews = mockProvider.getNews;
  getCalendar = mockProvider.getCalendar;

  get configured() {
    return Boolean(this.baseUrl);
  }
}
