import { useMemo, useState } from 'react';
import { useAppStore } from '../app/store';
import { EmptyState } from '../components/common/EmptyState';
import { OrderRow } from '../components/trading/OrderRow';
import type { OrderStatus } from '../types/trading';

export function OrdersRoute() {
  const [status, setStatus] = useState<OrderStatus | 'all'>('all');
  const orders = useAppStore((state) => state.orders);
  const filtered = useMemo(() => orders.filter((order) => status === 'all' || order.status === status), [orders, status]);

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Orders</h1>
        <p>Open, filled, cancelled, and rejected paper orders.</p>
      </header>
      <div className="segmented compact">
        {(['all', 'open', 'filled', 'cancelled', 'rejected'] as const).map((item) => (
          <button key={item} className={status === item ? 'active' : ''} type="button" onClick={() => setStatus(item)}>
            {item}
          </button>
        ))}
      </div>
      {filtered.length ? (
        <section className="panel">
          <table>
            <thead><tr><th>Symbol</th><th>Side</th><th>Type</th><th>Qty</th><th>Price</th><th>Status</th></tr></thead>
            <tbody>{filtered.map((order) => <OrderRow key={order.id} order={order} />)}</tbody>
          </table>
        </section>
      ) : (
        <EmptyState title="No orders" action="Use the order ticket on any symbol page." />
      )}
    </div>
  );
}
