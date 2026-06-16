import { describe, expect, it } from 'vitest';
import { createOrder, evaluateOrder, shouldFill } from '../../src/engine/orderEngine';
import { makeQuote } from '../../src/data/providers/mock';

describe('order engine', () => {
  it('fills market orders with slippage', () => {
    const quote = makeQuote('AAPL', 1);
    const order = createOrder(
      { ticker: 'AAPL', side: 'buy', type: 'market', quantity: 1, timeInForce: 'day', extendedHours: true },
      quote
    );
    const result = evaluateOrder(order, quote);

    expect(result.order.status).toBe('filled');
    expect(result.fill?.price).toBeGreaterThan(quote.price);
    expect(result.cashDelta).toBeLessThan(0);
  });

  it('fills buy limit orders when price crosses down', () => {
    const quote = makeQuote('AAPL', 1);
    const order = createOrder(
      {
        ticker: 'AAPL',
        side: 'buy',
        type: 'limit',
        quantity: 1,
        limitPrice: quote.price + 1,
        timeInForce: 'gtc',
        extendedHours: true
      },
      quote
    );

    expect(shouldFill(order, quote)).toBe(true);
  });

  it('keeps stop-limit orders open until both trigger and limit pass', () => {
    const quote = makeQuote('MSFT', 1);
    const order = createOrder(
      {
        ticker: 'MSFT',
        side: 'buy',
        type: 'stop-limit',
        quantity: 1,
        stopPrice: quote.price - 5,
        limitPrice: quote.price - 1,
        timeInForce: 'gtc',
        extendedHours: true
      },
      quote
    );

    expect(shouldFill(order, quote)).toBe(false);
  });

  it('lets crypto fill outside regular stock market hours', () => {
    const quote = makeQuote('BTC', 1);
    const order = createOrder(
      { ticker: 'BTC', side: 'buy', type: 'market', quantity: 0.01, timeInForce: 'day', extendedHours: false },
      quote
    );

    expect(evaluateOrder(order, quote).order.status).toBe('filled');
  });
});
