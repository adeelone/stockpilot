export type AssetClass = 'stock' | 'etf' | 'crypto';
export type Timeframe = '1D' | '1W' | '1M' | '3M' | 'YTD' | '1Y' | '5Y' | 'All';

export interface Security {
  ticker: string;
  name: string;
  assetClass: AssetClass;
  exchange: string;
  currency: string;
  sector?: string;
  industry?: string;
  description?: string;
}

export interface Quote {
  ticker: string;
  price: number;
  previousClose: number;
  open: number;
  high: number;
  low: number;
  volume: number;
  avgVolume: number;
  marketCap?: number;
  peRatio?: number;
  eps?: number;
  dividendYield?: number;
  beta?: number;
  fiftyTwoWeekHigh: number;
  fiftyTwoWeekLow: number;
  timestamp: number;
}

export interface Candle {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface NewsItem {
  id: string;
  title: string;
  source: string;
  url: string;
  imageUrl?: string;
  publishedAt: string;
  summary: string;
}

export interface CalendarEvent {
  ticker: string;
  type: 'earnings' | 'dividend' | 'split';
  date: string;
  note: string;
}

export interface SearchResult extends Security {
  price?: number;
  changePercent?: number;
}

export interface MarketProvider {
  name: string;
  search(query: string): Promise<SearchResult[]>;
  getQuote(ticker: string): Promise<Quote>;
  getCandles(ticker: string, timeframe: Timeframe): Promise<Candle[]>;
  getNews(ticker?: string): Promise<NewsItem[]>;
  getCalendar(ticker?: string): Promise<CalendarEvent[]>;
}
