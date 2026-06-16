import type {
  Candle,
  MarketProvider,
  NewsItem,
  Quote,
  SearchResult,
  Security,
  Timeframe
} from '../../types/market';

export const securities: Security[] = [
  {
    ticker: 'AAPL',
    name: 'Apple Inc.',
    assetClass: 'stock',
    exchange: 'NASDAQ',
    currency: 'USD',
    sector: 'Technology',
    industry: 'Consumer Electronics',
    description:
      'Apple designs consumer hardware, software, and services with a global installed base.'
  },
  {
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    assetClass: 'stock',
    exchange: 'NASDAQ',
    currency: 'USD',
    sector: 'Technology',
    industry: 'Software',
    description:
      'Microsoft builds productivity software, cloud platforms, gaming products, and devices.'
  },
  {
    ticker: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    assetClass: 'etf',
    exchange: 'NYSE Arca',
    currency: 'USD',
    sector: 'Broad Market',
    industry: 'ETF',
    description: 'SPY tracks the S&P 500 index and is the default benchmark in StockPilot.'
  },
  {
    ticker: 'BTC',
    name: 'Bitcoin',
    assetClass: 'crypto',
    exchange: 'CoinGecko',
    currency: 'USD',
    sector: 'Crypto',
    industry: 'Digital Asset',
    description: 'Bitcoin is a decentralized digital asset that trades continuously.'
  },
  {
    ticker: 'ETH',
    name: 'Ethereum',
    assetClass: 'crypto',
    exchange: 'CoinGecko',
    currency: 'USD',
    sector: 'Crypto',
    industry: 'Smart Contracts',
    description: 'Ethereum is a programmable blockchain network with a native digital asset.'
  }
];

const basePrices: Record<string, number> = {
  AAPL: 214.12,
  MSFT: 486.34,
  SPY: 548.76,
  BTC: 104250.22,
  ETH: 3568.91
};

const driftFor = (ticker: string) =>
  ticker.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 13;

export function makeQuote(ticker: string, tick = Date.now()): Quote {
  const base = basePrices[ticker] ?? 100;
  const drift = driftFor(ticker);
  const wave = Math.sin(tick / 450000 + drift) * 0.012;
  const price = round(base * (1 + wave));
  const previousClose = round(base * (1 - (drift - 6) / 1000));
  const high = round(Math.max(price, previousClose) * 1.012);
  const low = round(Math.min(price, previousClose) * 0.988);

  return {
    ticker,
    price,
    previousClose,
    open: round(previousClose * 1.002),
    high,
    low,
    volume: Math.round(900000 + drift * 250000),
    avgVolume: Math.round(1100000 + drift * 260000),
    marketCap: base * 1_000_000_000,
    peRatio: ticker === 'BTC' || ticker === 'ETH' ? undefined : round(18 + drift * 1.7),
    eps: ticker === 'BTC' || ticker === 'ETH' ? undefined : round(4.3 + drift / 3),
    dividendYield: ticker === 'SPY' ? 1.28 : ticker === 'AAPL' ? 0.46 : undefined,
    beta: ticker === 'BTC' || ticker === 'ETH' ? 1.9 : round(0.86 + drift / 20),
    fiftyTwoWeekHigh: round(base * 1.22),
    fiftyTwoWeekLow: round(base * 0.78),
    timestamp: tick
  };
}

export function makeCandles(ticker: string, timeframe: Timeframe): Candle[] {
  const pointsByTimeframe: Record<Timeframe, number> = {
    '1D': 78,
    '1W': 70,
    '1M': 84,
    '3M': 90,
    YTD: 120,
    '1Y': 180,
    '5Y': 240,
    All: 260
  };
  const points = pointsByTimeframe[timeframe];
  const base = basePrices[ticker] ?? 100;
  const drift = driftFor(ticker);
  const candles: Candle[] = [];

  for (let index = 0; index < points; index += 1) {
    const trend = 1 + (index - points / 2) / points / 8;
    const wave = Math.sin(index / 5 + drift) * 0.018;
    const close = round(base * trend * (1 + wave));
    const open = round(close * (1 + Math.sin(index + drift) * 0.004));
    candles.push({
      time: new Date(Date.now() - (points - index) * 86_400_000).toISOString().slice(0, 10),
      open,
      high: round(Math.max(open, close) * 1.01),
      low: round(Math.min(open, close) * 0.99),
      close,
      volume: 800000 + index * 1200 + drift * 42000
    });
  }

  return candles;
}

const news: NewsItem[] = [
  {
    id: 'n1',
    title: 'Market breadth improves as mega-cap technology steadies',
    source: 'StockPilot Wire',
    url: '#',
    publishedAt: new Date().toISOString(),
    summary: 'Large-cap software and semiconductor shares helped index futures hold a narrow gain.'
  },
  {
    id: 'n2',
    title: 'Crypto liquidity remains firm during the U.S. session',
    source: 'Mock Market Desk',
    url: '#',
    publishedAt: new Date(Date.now() - 3_600_000).toISOString(),
    summary: 'Bitcoin and Ethereum spreads stayed contained in simulated quote feeds.'
  }
];

export const mockProvider: MarketProvider = {
  name: 'Mock',
  async search(query) {
    const normalized = query.trim().toLowerCase();
    return securities
      .filter(
        (security) =>
          !normalized ||
          security.ticker.toLowerCase().includes(normalized) ||
          security.name.toLowerCase().includes(normalized)
      )
      .map<SearchResult>((security) => {
        const quote = makeQuote(security.ticker);
        return {
          ...security,
          price: quote.price,
          changePercent: ((quote.price - quote.previousClose) / quote.previousClose) * 100
        };
      });
  },
  async getQuote(ticker) {
    return makeQuote(ticker.toUpperCase());
  },
  async getCandles(ticker, timeframe) {
    return makeCandles(ticker.toUpperCase(), timeframe);
  },
  async getNews() {
    return news;
  },
  async getCalendar(ticker) {
    return [
      {
        ticker: ticker?.toUpperCase() ?? 'AAPL',
        type: 'earnings',
        date: new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10),
        note: 'Next simulated earnings date'
      }
    ];
  }
};

function round(value: number) {
  return Math.round(value * 100) / 100;
}
