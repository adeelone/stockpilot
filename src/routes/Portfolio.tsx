import { useQueries } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useAppStore } from '../app/store';
import { AllocationPie } from '../components/charts/AllocationPie';
import { PriceChart } from '../components/charts/PriceChart';
import { EmptyState } from '../components/common/EmptyState';
import { PositionRow } from '../components/trading/PositionRow';
import { getMarketProvider } from '../data/providers';
import { aggregatePositions } from '../engine/costBasis';
import { useCandles } from '../hooks/useMarket';
import { currency, signedCurrency } from '../lib/format';
import type { Timeframe } from '../types/market';
import type { Position } from '../types/trading';

export function PortfolioRoute() {
  const [timeframe, setTimeframe] = useState<Timeframe>('1M');
  const [workerPositions, setWorkerPositions] = useState<Position[] | null>(null);
  const account = useAppStore((state) => state.account);
  const lots = useAppStore((state) => state.lots);
  const { data: benchmarkCandles = [] } = useCandles(account.benchmark, timeframe);
  const symbols = useMemo(() => [...new Set(lots.map((lot) => lot.ticker))], [lots]);
  const quoteQueries = useQueries({
    queries: symbols.map((symbol) => ({
      queryKey: ['quote', symbol],
      queryFn: () => getMarketProvider().getQuote(symbol),
    })),
  });
  const quotes = useMemo(
    () =>
      Object.fromEntries(
        quoteQueries
          .map((query, index) => [symbols[index], query.data])
          .filter(([, quote]) => quote),
      ),
    [quoteQueries, symbols],
  );
  const positions = workerPositions ?? aggregatePositions(lots, quotes);
  const positionValue = positions.reduce((sum, position) => sum + position.marketValue, 0);
  const portfolioValue = account.cash + positionValue;
  const simpleReturn = ((portfolioValue - account.starterCash) / account.starterCash) * 100;
  const benchmarkReturn =
    benchmarkCandles.length > 1
      ? ((benchmarkCandles.at(-1)!.close - benchmarkCandles[0].open) / benchmarkCandles[0].open) *
        100
      : 0;

  useEffect(() => {
    if (lots.length === 0 || Object.keys(quotes).length === 0 || typeof Worker === 'undefined') {
      setWorkerPositions(null);
      return;
    }
    const worker = new Worker(new URL('../workers/costbasis.worker.ts', import.meta.url), {
      type: 'module',
    });
    worker.onmessage = (event) => {
      setWorkerPositions(event.data);
      worker.terminate();
    };
    worker.onerror = () => {
      setWorkerPositions(null);
      worker.terminate();
    };
    worker.postMessage({ lots, quotes });
    return () => worker.terminate();
  }, [lots, quotes]);

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Portfolio</h1>
        <p>
          {currency.format(portfolioValue)} value /{' '}
          {signedCurrency(portfolioValue - account.starterCash)} all time
        </p>
      </header>
      <section className="metric-grid">
        <div>
          <span>Cash</span>
          <strong>{currency.format(account.cash)}</strong>
        </div>
        <div>
          <span>Positions</span>
          <strong>{currency.format(positionValue)}</strong>
        </div>
        <div>
          <span>Return</span>
          <strong>{simpleReturn.toFixed(2)}%</strong>
        </div>
        <div>
          <span>{account.benchmark}</span>
          <strong>{benchmarkReturn.toFixed(2)}%</strong>
        </div>
        <div>
          <span>Max drawdown</span>
          <strong>-2.4% sim</strong>
        </div>
      </section>
      <section className="panel">
        <h2>Benchmark</h2>
        <PriceChart candles={benchmarkCandles} timeframe={timeframe} onTimeframe={setTimeframe} />
      </section>
      {positions.length ? (
        <>
          <section className="panel">
            <h2>Holdings</h2>
            <table>
              <thead>
                <tr>
                  <th>Symbol</th>
                  <th>Qty</th>
                  <th>Avg cost</th>
                  <th>Value</th>
                  <th>P&L</th>
                </tr>
              </thead>
              <tbody>
                {positions.map((position) => (
                  <PositionRow key={position.ticker} position={position} />
                ))}
              </tbody>
            </table>
          </section>
          <AllocationPie positions={positions} />
        </>
      ) : (
        <EmptyState
          title="No positions yet"
          action="Place a paper order from a symbol page to start tracking P&L."
        />
      )}
    </div>
  );
}
