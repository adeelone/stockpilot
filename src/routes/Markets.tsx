import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { useSearch } from '../hooks/useMarket';
import { compactCurrency, signedPercent } from '../lib/format';

export function MarketsRoute() {
  const { data: rows = [] } = useSearch('');
  const indices = ['SPY', 'AAPL', 'MSFT'];
  const crypto = rows.filter((row) => row.assetClass === 'crypto');

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Markets</h1>
        <p>Indices, top movers, sectors, and crypto from the active provider.</p>
      </header>
      <section className="market-grid">
        {indices.map((symbol) => {
          const row = rows.find((item) => item.ticker === symbol);
          return (
            <Link key={symbol} className="market-card" to={`/symbol/${symbol}`}>
              <span>{symbol}</span>
              <strong>{row?.price ? compactCurrency.format(row.price) : 'N/A'}</strong>
              <em className={(row?.changePercent ?? 0) >= 0 ? 'positive' : 'negative'}>
                {signedPercent(row?.changePercent ?? 0)}
              </em>
            </Link>
          );
        })}
      </section>
      <section className="panel">
        <h2>Sector heatmap</h2>
        <div className="heatmap">
          {['Technology', 'Broad market', 'Crypto', 'Software', 'Consumer'].map((sector, index) => (
            <div key={sector} style={{ '--weight': index + 2 } as CSSProperties}>{sector}</div>
          ))}
        </div>
      </section>
      <section className="panel">
        <h2>Crypto board</h2>
        {crypto.map((row) => (
          <Link className="quote-row" key={row.ticker} to={`/symbol/${row.ticker}`}>
            <span>{row.name}</span>
            <strong>{row.price ? compactCurrency.format(row.price) : 'N/A'}</strong>
          </Link>
        ))}
      </section>
    </div>
  );
}
