import type { Quote } from '../types/market';
import type { Fill, Order, OrderSide, OrderType, TimeInForce } from '../types/trading';
import { calculateFees, type FeeConfig, zeroFeeConfig } from './fees';
import { isCryptoTicker, isRegularMarketOpen } from '../lib/session';

export interface OrderInput {
  ticker: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  trailingPercent?: number;
  timeInForce: TimeInForce;
  extendedHours: boolean;
}

export interface FillResult {
  order: Order;
  fill?: Fill;
  cashDelta: number;
}

export function createOrder(input: OrderInput, quote: Quote): Order {
  const referencePrice = input.limitPrice ?? input.stopPrice ?? quote.price;
  return {
    id: `ord-${cryptoRandomId()}`,
    ticker: input.ticker.toUpperCase(),
    side: input.side,
    type: input.type,
    quantity: input.quantity,
    limitPrice: input.limitPrice,
    stopPrice: input.stopPrice,
    trailingPercent: input.trailingPercent,
    timeInForce: input.timeInForce,
    extendedHours: input.extendedHours,
    status: 'open',
    createdAt: new Date().toISOString(),
    estimatedCost: round(referencePrice * input.quantity),
  };
}

export function evaluateOrder(
  order: Order,
  quote: Quote,
  slippageBps = 4,
  feeConfig: FeeConfig = zeroFeeConfig,
): FillResult {
  if (order.status !== 'open') return { order, cashDelta: 0 };
  if (!order.extendedHours && !isCryptoTicker(order.ticker) && !isRegularMarketOpen()) {
    return {
      order: { ...order, note: 'Queued for the next regular market session.' },
      cashDelta: 0,
    };
  }
  if (!shouldFill(order, quote)) return { order, cashDelta: 0 };

  const direction = order.side === 'buy' ? 1 : -1;
  const fillPrice = round(quote.price * (1 + direction * (slippageBps / 10000)));
  const notional = fillPrice * order.quantity;
  const fees = calculateFees(notional, order.quantity, feeConfig);
  const fill: Fill = {
    id: `fill-${cryptoRandomId()}`,
    orderId: order.id,
    ticker: order.ticker,
    side: order.side,
    quantity: order.quantity,
    price: fillPrice,
    fees,
    createdAt: new Date(Date.now() + 250).toISOString(),
  };

  return {
    order: { ...order, status: 'filled', fillPrice, filledAt: fill.createdAt },
    fill,
    cashDelta: order.side === 'buy' ? -notional - fees : notional - fees,
  };
}

export function shouldFill(order: Order, quote: Quote) {
  if (order.type === 'market') return true;
  if (order.type === 'limit') {
    return order.side === 'buy'
      ? quote.price <= (order.limitPrice ?? 0)
      : quote.price >= (order.limitPrice ?? Number.MAX_SAFE_INTEGER);
  }
  if (order.type === 'stop') {
    return order.side === 'buy'
      ? quote.price >= (order.stopPrice ?? Number.MAX_SAFE_INTEGER)
      : quote.price <= (order.stopPrice ?? 0);
  }
  if (order.type === 'stop-limit') {
    const stopCrossed =
      order.side === 'buy'
        ? quote.price >= (order.stopPrice ?? Number.MAX_SAFE_INTEGER)
        : quote.price <= (order.stopPrice ?? 0);
    if (!stopCrossed) return false;
    return shouldFill({ ...order, type: 'limit' }, quote);
  }
  if (order.type === 'trailing-stop') {
    const trigger =
      order.stopPrice ?? quote.previousClose * (1 - (order.trailingPercent ?? 5) / 100);
    return order.side === 'sell' ? quote.price <= trigger : quote.price >= trigger;
  }
  return false;
}

function cryptoRandomId() {
  if (typeof globalThis.crypto !== 'undefined' && 'randomUUID' in globalThis.crypto) {
    return globalThis.crypto.randomUUID().slice(0, 8);
  }
  return Math.random().toString(16).slice(2, 10);
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
