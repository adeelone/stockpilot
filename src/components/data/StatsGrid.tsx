import type { Quote } from '../../types/market';
import { compactCurrency, currency, number } from '../../lib/format';

export function StatsGrid({ quote }: { quote: Quote }) {
  const stats = [
    ['Open', currency.format(quote.open)],
    ['High', currency.format(quote.high)],
    ['Low', currency.format(quote.low)],
    ['Prev close', currency.format(quote.previousClose)],
    ['Volume', number.format(quote.volume)],
    ['Avg volume', number.format(quote.avgVolume)],
    ['52w high', currency.format(quote.fiftyTwoWeekHigh)],
    ['52w low', currency.format(quote.fiftyTwoWeekLow)],
    ['Market cap', quote.marketCap ? compactCurrency.format(quote.marketCap) : 'N/A'],
    ['P/E', quote.peRatio?.toFixed(2) ?? 'N/A'],
    ['EPS', quote.eps ? currency.format(quote.eps) : 'N/A'],
    ['Beta', quote.beta?.toFixed(2) ?? 'N/A']
  ];

  return (
    <section className="stats-grid" aria-label="Stats">
      {stats.map(([label, value]) => (
        <div key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </section>
  );
}
