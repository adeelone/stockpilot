import { Link } from 'react-router-dom';
import { useAppStore } from '../app/store';
import { PriceChart } from '../components/charts/PriceChart';
import { NewsRail } from '../components/data/NewsRail';
import { useCandles, useNews, useSearch } from '../hooks/useMarket';
import { compactCurrency, currency, signedCurrency } from '../lib/format';
import type { Timeframe } from '../types/market';
import { useState } from 'react';

export function HomeRoute() {
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const account = useAppStore((state) => state.account);
  const lots = useAppStore((state) => state.lots);
  const watchlists = useAppStore((state) => state.watchlists);
  const { data: candles = [] } = useCandles('SPY', timeframe);
  const { data: movers = [] } = useSearch('');
  const { data: news = [] } = useNews();
  const positionsValue = lots.reduce((sum, lot) => sum + lot.quantity * lot.costBasis, 0);
  const portfolioValue = account.cash + positionsValue;

  return (
    <div className="page-grid">
      <section className="hero-panel">
        <p>Portfolio value</p>
        <h1>{currency.format(portfolioValue)}</h1>
        <span className="positive">{signedCurrency(portfolioValue - account.starterCash)} all time</span>
        <PriceChart candles={candles} timeframe={timeframe} onTimeframe={setTimeframe} />
      </section>
      <aside className="rail">
        <section className="panel">
          <h2>Watchlists</h2>
          <div className="watchlist-row">
            {watchlists.flatMap((list) => list.symbols).slice(0, 6).map((symbol) => (
              <Link key={symbol} to={`/symbol/${symbol}`}>{symbol}</Link>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>Top movers</h2>
          {movers.slice(0, 5).map((item) => (
            <Link className="quote-row" key={item.ticker} to={`/symbol/${item.ticker}`}>
              <span>{item.ticker}</span>
              <strong>{item.price ? compactCurrency.format(item.price) : 'N/A'}</strong>
            </Link>
          ))}
        </section>
        <section className="panel">
          <h2>What's new</h2>
          <p>Starter lessons, alerts, and a deterministic paper order engine are enabled.</p>
        </section>
      </aside>
      <NewsRail news={news} />
    </div>
  );
}
