import { describe, expect, it } from 'vitest';
import {
  benchmarkReturn,
  maxDrawdown,
  moneyWeightedReturn,
  simpleReturn,
} from '../../src/engine/performance';

describe('performance metrics', () => {
  it('calculates simple return', () => {
    expect(simpleReturn(110, 100)).toBe(10);
  });

  it('calculates benchmark return and drawdown from candles', () => {
    const candles = [
      { time: '1', open: 100, high: 110, low: 90, close: 100, volume: 1 },
      { time: '2', open: 100, high: 120, low: 95, close: 120, volume: 1 },
      { time: '3', open: 120, high: 121, low: 105, close: 108, volume: 1 },
    ];

    expect(benchmarkReturn(candles)).toBe(8);
    expect(maxDrawdown(candles)).toBe(-10);
  });

  it('calculates money-weighted return from cash activity', () => {
    expect(
      moneyWeightedReturn(12_000, [
        { id: 'a', type: 'deposit', title: 'Deposit', amount: 10_000, createdAt: '2026-01-01' },
      ]),
    ).toBe(20);
  });

  it('subtracts withdrawals from contributed capital', () => {
    expect(
      moneyWeightedReturn(4_500, [
        { id: 'a', type: 'deposit', title: 'Deposit', amount: 5_000, createdAt: '2026-01-01' },
        {
          id: 'b',
          type: 'withdrawal',
          title: 'Withdrawal',
          amount: 1_000,
          createdAt: '2026-01-02',
        },
      ]),
    ).toBe(12.5);
  });

  it('uses the configured starter cash when cash activity has no deposits', () => {
    expect(moneyWeightedReturn(10_500, [], 10_000)).toBe(5);
  });
});
