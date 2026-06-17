import { ShoppingCart } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useAppStore } from '../../app/store';
import { getMarketProvider } from '../../data/providers';
import { createOrder, evaluateOrder } from '../../engine/orderEngine';
import { applyTrade } from '../../engine/portfolio';
import { currency } from '../../lib/format';
import type { Order, OrderSide, OrderType, TimeInForce } from '../../types/trading';
import { NumberStepper } from '../common/NumberStepper';
import { ReviewSheet } from './ReviewSheet';

export function OrderTicket({ ticker }: { ticker: string }) {
  const [side, setSide] = useState<OrderSide>('buy');
  const [type, setType] = useState<OrderType>(useAppStore.getState().account.defaultOrderType);
  const [quantity, setQuantity] = useState(1);
  const [limitPrice, setLimitPrice] = useState(0);
  const [stopPrice, setStopPrice] = useState(0);
  const [timeInForce, setTimeInForce] = useState<TimeInForce>('day');
  const [reviewOrder, setReviewOrder] = useState<Order | null>(null);
  const { account, orders, fills, lots, activity, updateState } = useAppStore();
  const buyingPower = account.cash;
  const estimated = useMemo(
    () => quantity * (limitPrice || stopPrice || 100),
    [quantity, limitPrice, stopPrice],
  );

  useEffect(() => {
    const onSide = (event: Event) => {
      setSide((event as CustomEvent<OrderSide>).detail);
    };
    window.addEventListener('stockpilot:ticket-side', onSide);
    return () => window.removeEventListener('stockpilot:ticket-side', onSide);
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const quote = await getMarketProvider().getQuote(ticker);
    setReviewOrder(
      createOrder(
        {
          ticker,
          side,
          type,
          quantity,
          limitPrice: limitPrice || undefined,
          stopPrice: stopPrice || undefined,
          timeInForce,
          extendedHours: false,
        },
        quote,
      ),
    );
  }

  async function confirm(order: Order) {
    const quote = await getMarketProvider().getQuote(order.ticker);
    const result = evaluateOrder(order, quote, account.strictRealism ? 8 : 4, account.feeConfig);
    if (!result.fill) {
      updateState({
        orders: [result.order, ...orders],
        activity: [
          {
            id: `act-${order.id}`,
            type: 'order',
            title: `Opened ${order.type} ${order.side}`,
            createdAt: order.createdAt,
          },
          ...activity,
        ],
      });
      setReviewOrder(null);
      return;
    }
    if (result.order.side === 'buy' && Math.abs(result.cashDelta) > account.cash) {
      const rejected: Order = {
        ...result.order,
        status: 'rejected',
        note: 'Insufficient buying power for this paper order.',
      };
      updateState({
        orders: [rejected, ...orders],
        activity: [
          {
            id: `act-${rejected.id}`,
            type: 'order',
            title: `Rejected ${rejected.ticker} buy`,
            createdAt: rejected.createdAt,
          },
          ...activity,
        ],
      });
      setReviewOrder(null);
      return;
    }
    const trade = applyTrade(account, lots, result.order, result.fill, result.cashDelta);
    updateState({
      account: trade.account,
      orders: [result.order, ...orders],
      fills: [result.fill, ...fills],
      lots: trade.lots,
      activity: [trade.activity, ...activity],
    });
    window.dispatchEvent(new CustomEvent('stockpilot:order-status'));
    setReviewOrder(null);
  }

  return (
    <aside className="order-ticket" aria-label="Order ticket">
      <h2>
        <ShoppingCart size={18} aria-hidden="true" /> Trade {ticker}
      </h2>
      <form onSubmit={submit} noValidate>
        <div className="segmented two">
          <button
            type="button"
            className={side === 'buy' ? 'active' : ''}
            onClick={() => setSide('buy')}
          >
            Buy
          </button>
          <button
            type="button"
            className={side === 'sell' ? 'active' : ''}
            onClick={() => setSide('sell')}
          >
            Sell
          </button>
        </div>
        <label className="field">
          <span>Order type</span>
          <select value={type} onChange={(event) => setType(event.target.value as OrderType)}>
            <option value="market">Market</option>
            <option value="limit">Limit</option>
            <option value="stop">Stop</option>
            <option value="stop-limit">Stop-limit</option>
            <option value="trailing-stop">Trailing stop</option>
          </select>
        </label>
        <NumberStepper
          label="Quantity"
          value={quantity}
          min={0.0001}
          step={1}
          onChange={setQuantity}
        />
        {type.includes('limit') ? (
          <NumberStepper
            label="Limit price"
            value={limitPrice}
            min={0}
            step={1}
            onChange={setLimitPrice}
          />
        ) : null}
        {type.includes('stop') ? (
          <NumberStepper
            label="Stop price"
            value={stopPrice}
            min={0}
            step={1}
            onChange={setStopPrice}
          />
        ) : null}
        <label className="field">
          <span>Time in force</span>
          <select
            value={timeInForce}
            onChange={(event) => setTimeInForce(event.target.value as TimeInForce)}
          >
            <option value="day">Day</option>
            <option value="gtc">GTC</option>
          </select>
        </label>
        <div className="ticket-summary">
          <span>Buying power</span>
          <strong>{currency.format(buyingPower)}</strong>
          <span>Preview</span>
          <strong>{currency.format(estimated)}</strong>
        </div>
        <button type="submit">Review paper order</button>
      </form>
      {reviewOrder ? (
        <ReviewSheet
          order={reviewOrder}
          onCancel={() => setReviewOrder(null)}
          onConfirm={() => confirm(reviewOrder)}
        />
      ) : null}
    </aside>
  );
}
