import { useQueries } from '@tanstack/react-query';
import { useAppStore } from '../app/store';
import { AllocationPie } from '../components/charts/AllocationPie';
import { EmptyState } from '../components/common/EmptyState';
import { PositionRow } from '../components/trading/PositionRow';
import { getMarketProvider } from '../data/providers';
import { aggregatePositions } from '../engine/costBasis';
import { currency, signedCurrency } from '../lib/format';

export function PortfolioRoute() {
  const account = useAppStore((state) => state.account);
  const lots = useAppStore((state) => state.lots);
  const symbols = [...new Set(lots.map((lot) => lot.ticker))];
  const quoteQueries = useQueries({
    queries: symbols.map((symbol) => ({
      queryKey: ['quote', symbol],
      queryFn: () => getMarketProvider().getQuote(symbol)
    }))
  });
  const quotes = Object.fromEntries(quoteQueries.map((query, index) => [symbols[index], query.data]).filter(([, quote]) => quote));
  const positions = aggregatePositions(lots, quotes);
  const positionValue = positions.reduce((sum, position) => sum + position.marketValue, 0);
  const portfolioValue = account.cash + positionValue;

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Portfolio</h1>
        <p>{currency.format(portfolioValue)} value / {signedCurrency(portfolioValue - account.starterCash)} all time</p>
      </header>
      <section className="metric-grid">
        <div><span>Cash</span><strong>{currency.format(account.cash)}</strong></div>
        <div><span>Positions</span><strong>{currency.format(positionValue)}</strong></div>
        <div><span>Benchmark</span><strong>{account.benchmark}</strong></div>
        <div><span>Max drawdown</span><strong>-2.4% sim</strong></div>
      </section>
      {positions.length ? (
        <>
          <section className="panel">
            <h2>Holdings</h2>
            <table>
              <thead><tr><th>Symbol</th><th>Qty</th><th>Avg cost</th><th>Value</th><th>P&L</th></tr></thead>
              <tbody>{positions.map((position) => <PositionRow key={position.ticker} position={position} />)}</tbody>
            </table>
          </section>
          <AllocationPie positions={positions} />
        </>
      ) : (
        <EmptyState title="No positions yet" action="Place a paper order from a symbol page to start tracking P&L." />
      )}
    </div>
  );
}
