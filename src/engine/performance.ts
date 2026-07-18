import type { Activity } from '../types/trading';
import type { Candle } from '../types/market';

export function simpleReturn(currentValue: number, startingValue: number) {
  if (startingValue <= 0) return 0;
  return ((currentValue - startingValue) / startingValue) * 100;
}

export function benchmarkReturn(candles: Candle[]) {
  if (candles.length < 2) return 0;
  return simpleReturn(candles.at(-1)!.close, candles[0].open);
}

export function maxDrawdown(candles: Candle[]) {
  let peak = 0;
  let max = 0;
  for (const candle of candles) {
    peak = Math.max(peak, candle.close);
    if (peak > 0) max = Math.min(max, ((candle.close - peak) / peak) * 100);
  }
  return max;
}

export function moneyWeightedReturn(
  currentValue: number,
  activity: Activity[],
  fallbackStartingValue = 0,
) {
  const netContributions = activity
    .filter((item) => item.type === 'deposit' || item.type === 'withdrawal')
    .reduce(
      (sum, item) => sum + (item.type === 'withdrawal' ? -(item.amount ?? 0) : (item.amount ?? 0)),
      0,
    );
  const investedCapital = netContributions > 0 ? netContributions : fallbackStartingValue;
  return simpleReturn(currentValue, investedCapital);
}
