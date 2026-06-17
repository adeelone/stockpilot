import { describe, expect, it } from 'vitest';
import { makeQuote } from '../../src/data/providers/mock';
import { evaluateAlert } from '../../src/engine/alerts';

describe('alert evaluator', () => {
  it('fires price alerts', () => {
    const quote = makeQuote('AAPL', 1);
    expect(
      evaluateAlert(
        { id: 'a', ticker: 'AAPL', kind: 'above', threshold: quote.price - 1, active: true },
        quote,
      ),
    ).toBe(true);
  });

  it('ignores inactive alerts', () => {
    const quote = makeQuote('AAPL', 1);
    expect(
      evaluateAlert(
        { id: 'a', ticker: 'AAPL', kind: 'below', threshold: quote.price + 1, active: false },
        quote,
      ),
    ).toBe(false);
  });
});
