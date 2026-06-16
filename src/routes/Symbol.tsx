import { Plus, Share2, Bell } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppStore } from '../app/store';
import { PriceChart } from '../components/charts/PriceChart';
import { EarningsCard } from '../components/data/EarningsCard';
import { NewsRail } from '../components/data/NewsRail';
import { StatsGrid } from '../components/data/StatsGrid';
import { TickerHeader } from '../components/data/TickerHeader';
import { OrderTicket } from '../components/trading/OrderTicket';
import { securities } from '../data/providers/mock';
import { useCalendar, useCandles, useNews, useQuote } from '../hooks/useMarket';
import type { Timeframe } from '../types/market';

export function SymbolRoute() {
  const ticker = (useParams().ticker ?? 'AAPL').toUpperCase();
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const watchlists = useAppStore((state) => state.watchlists);
  const updateState = useAppStore((state) => state.updateState);
  const { data: quote } = useQuote(ticker);
  const { data: candles = [] } = useCandles(ticker, timeframe);
  const { data: news = [] } = useNews(ticker);
  const { data: calendar = [] } = useCalendar(ticker);
  const security = securities.find((item) => item.ticker === ticker);

  if (!quote) return <div className="panel">Loading {ticker}...</div>;

  function addToWatchlist() {
    const [first, ...rest] = watchlists;
    if (!first || first.symbols.includes(ticker)) return;
    updateState({ watchlists: [{ ...first, symbols: [...first.symbols, ticker] }, ...rest] });
  }

  return (
    <div className="symbol-layout">
      <div className="symbol-main">
        <TickerHeader security={security} quote={quote} />
        <PriceChart candles={candles} timeframe={timeframe} onTimeframe={setTimeframe} />
        <div className="action-row">
          <button type="button">Buy</button>
          <button type="button" className="secondary">Sell</button>
          <button type="button" className="icon-text" onClick={addToWatchlist}><Plus size={16} /> Watchlist</button>
          <button type="button" className="icon-text"><Bell size={16} /> Alert</button>
          <button type="button" className="icon-text"><Share2 size={16} /> Share</button>
        </div>
        <StatsGrid quote={quote} />
        <section className="panel">
          <h2>About</h2>
          <p>{security?.description ?? 'Security description is unavailable from the active provider.'}</p>
          <dl className="meta-grid">
            <div><dt>Sector</dt><dd>{security?.sector ?? 'N/A'}</dd></div>
            <div><dt>Industry</dt><dd>{security?.industry ?? 'N/A'}</dd></div>
            <div><dt>Exchange</dt><dd>{security?.exchange ?? quote.ticker}</dd></div>
            <div><dt>HQ</dt><dd>Provider supplied</dd></div>
          </dl>
        </section>
        <NewsRail news={news} />
      </div>
      <aside className="symbol-side">
        <OrderTicket ticker={ticker} />
        <EarningsCard events={calendar} />
      </aside>
    </div>
  );
}
