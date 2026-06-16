import type { MarketProvider } from '../../types/market';
import { mockProvider } from './mock';

export class FinnhubProvider implements MarketProvider {
  name = 'Finnhub';

  constructor(private readonly baseUrl = import.meta.env.VITE_FINNHUB_BASE_URL) {}

  search = mockProvider.search;
  getQuote = mockProvider.getQuote;
  getCandles = mockProvider.getCandles;
  getNews = mockProvider.getNews;
  getCalendar = mockProvider.getCalendar;

  get configured() {
    return Boolean(this.baseUrl);
  }
}
