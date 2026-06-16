import { describe, expect, it } from 'vitest';
import { aggregatePositions, applyFillToLots } from '../../src/engine/costBasis';
import type { Fill } from '../../src/types/trading';
import { makeQuote } from '../../src/data/providers/mock';

describe('cost basis', () => {
  it('applies FIFO sells', () => {
    const buyA: Fill = {
      id: 'a',
      orderId: 'a',
      ticker: 'AAPL',
      side: 'buy',
      quantity: 2,
      price: 100,
      fees: 0,
      createdAt: '2026-01-01'
    };
    const sell: Fill = { ...buyA, id: 's', side: 'sell', quantity: 1, price: 110 };
    const lots = applyFillToLots(applyFillToLots([], buyA), sell);
    expect(lots).toHaveLength(1);
    expect(lots[0].quantity).toBe(1);
  });

  it('aggregates P&L from quotes', () => {
    const fill: Fill = {
      id: 'a',
      orderId: 'a',
      ticker: 'AAPL',
      side: 'buy',
      quantity: 1,
      price: 100,
      fees: 0,
      createdAt: '2026-01-01'
    };
    const quote = makeQuote('AAPL', 1);
    const positions = aggregatePositions(applyFillToLots([], fill), { AAPL: quote });
    expect(positions[0].marketValue).toBe(quote.price);
  });
});
