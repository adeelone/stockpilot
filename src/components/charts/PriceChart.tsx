import { useEffect, useMemo, useState } from 'react';
import type { Candle, Timeframe } from '../../types/market';
import { Sparkline } from './Sparkline';

const overlays = ['SMA', 'EMA', 'Bollinger', 'RSI', 'MACD'];

export function PriceChart({
  candles,
  timeframe,
  onTimeframe
}: {
  candles: Candle[];
  timeframe: Timeframe;
  onTimeframe: (timeframe: Timeframe) => void;
}) {
  const [chartLibraryReady, setChartLibraryReady] = useState(false);
  const frames: Timeframe[] = ['1D', '1W', '1M', '3M', 'YTD', '1Y', '5Y', 'All'];
  const last = candles.at(-1);
  const first = candles.at(0);
  const change = useMemo(
    () => (first && last ? ((last.close - first.open) / first.open) * 100 : 0),
    [first, last]
  );

  useEffect(() => {
    let active = true;
    void import('lightweight-charts').then(() => {
      if (active) setChartLibraryReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="chart-panel" aria-label="Price chart">
      <div className="chart-toolbar">
        <div className="segmented" role="tablist" aria-label="Chart timeframe">
          {frames.map((frame) => (
            <button
              key={frame}
              type="button"
              className={frame === timeframe ? 'active' : ''}
              onClick={() => onTimeframe(frame)}
            >
              {frame}
            </button>
          ))}
        </div>
        <div className="overlay-row" aria-label="Chart overlays">
          {overlays.map((overlay) => (
            <label key={overlay} className="check-pill">
              <input type="checkbox" defaultChecked={overlay === 'SMA'} />
              <span>{overlay}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="chart-body">
        <Sparkline candles={candles} />
        <div className="chart-readout">
          <span>{last?.close.toFixed(2)}</span>
          <b className={change >= 0 ? 'positive' : 'negative'}>{change.toFixed(2)}%</b>
          <small>{chartLibraryReady ? 'Chart engine ready' : 'Loading chart engine'}</small>
        </div>
      </div>
      <input className="range" type="range" min="0" max="100" defaultValue="100" aria-label="Chart range" />
    </section>
  );
}
