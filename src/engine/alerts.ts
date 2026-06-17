import type { Quote } from '../types/market';
import type { Alert } from '../types/trading';

export function evaluateAlert(alert: Alert, quote: Quote, previousPrice = quote.previousClose) {
  if (!alert.active) return false;
  if (alert.kind === 'above') return quote.price >= (alert.threshold ?? Number.POSITIVE_INFINITY);
  if (alert.kind === 'below') return quote.price <= (alert.threshold ?? 0);
  if (alert.kind === 'percent-move') {
    const move = Math.abs(((quote.price - previousPrice) / previousPrice) * 100);
    return move >= (alert.threshold ?? Number.POSITIVE_INFINITY);
  }
  if (alert.kind === 'high-52w') return quote.price >= quote.fiftyTwoWeekHigh;
  if (alert.kind === 'low-52w') return quote.price <= quote.fiftyTwoWeekLow;
  return false;
}
