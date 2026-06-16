import type { Quote, Security } from '../../types/market';
import { currency, signedPercent } from '../../lib/format';
import { tone } from '../../lib/color';

export function TickerHeader({ security, quote }: { security?: Security; quote: Quote }) {
  const change = quote.price - quote.previousClose;
  const changePercent = (change / quote.previousClose) * 100;
  return (
    <section className="ticker-header">
      <div>
        <p>{security?.exchange ?? 'Market'} / {quote.ticker}</p>
        <h1>{security?.name ?? quote.ticker}</h1>
      </div>
      <div className="price-block">
        <strong>{currency.format(quote.price)}</strong>
        <span className={tone(change)}>{currency.format(change)} {signedPercent(changePercent)}</span>
        <em>Open</em>
      </div>
    </section>
  );
}
