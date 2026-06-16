import type { Order } from '../../types/trading';
import { currency, number } from '../../lib/format';

export function ReviewSheet({
  order,
  onCancel,
  onConfirm
}: {
  order: Order;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="modal-backdrop">
      <section className="modal" role="dialog" aria-modal="true" aria-label="Review order">
        <h2>Review order</h2>
        <dl className="review-list">
          <div>
            <dt>Symbol</dt>
            <dd>{order.ticker}</dd>
          </div>
          <div>
            <dt>Side</dt>
            <dd>{order.side}</dd>
          </div>
          <div>
            <dt>Quantity</dt>
            <dd>{number.format(order.quantity)}</dd>
          </div>
          <div>
            <dt>Estimated cost</dt>
            <dd>{currency.format(order.estimatedCost)}</dd>
          </div>
          <div>
            <dt>Estimated slippage</dt>
            <dd>4 bps</dd>
          </div>
        </dl>
        <div className="actions">
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" onClick={onConfirm}>
            Confirm paper order
          </button>
        </div>
      </section>
    </div>
  );
}
