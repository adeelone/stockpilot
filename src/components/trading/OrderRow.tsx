import type { Order } from '../../types/trading';
import { currency, number } from '../../lib/format';

export function OrderRow({ order }: { order: Order }) {
  return (
    <tr>
      <td>{order.ticker}</td>
      <td>{order.side}</td>
      <td>{order.type}</td>
      <td>{number.format(order.quantity)}</td>
      <td>{currency.format(order.fillPrice ?? order.estimatedCost / order.quantity)}</td>
      <td>
        <span className={`status ${order.status}`}>{order.status}</span>
      </td>
    </tr>
  );
}
