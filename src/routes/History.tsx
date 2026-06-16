import { useAppStore } from '../app/store';
import { currency } from '../lib/format';

export function HistoryRoute() {
  const activity = useAppStore((state) => state.activity);
  return (
    <div className="stack">
      <header className="page-header">
        <h1>History</h1>
        <p>Orders, fills, deposits, withdrawals, dividends, splits, and simulated interest.</p>
      </header>
      <section className="panel">
        {activity.map((item) => (
          <div className="activity-row" key={item.id}>
            <span>{item.title}</span>
            <time>{new Date(item.createdAt).toLocaleString()}</time>
            {item.amount ? <strong>{currency.format(item.amount)}</strong> : null}
          </div>
        ))}
      </section>
    </div>
  );
}
