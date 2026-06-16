import type { Fill, Position, PositionLot } from '../types/trading';
import type { Quote } from '../types/market';

export function applyFillToLots(lots: PositionLot[], fill: Fill): PositionLot[] {
  if (fill.side === 'buy') {
    return [
      ...lots,
      {
        id: `lot-${fill.id}`,
        ticker: fill.ticker,
        quantity: fill.quantity,
        costBasis: fill.price,
        openedAt: fill.createdAt
      }
    ];
  }

  let remaining = fill.quantity;
  const nextLots: PositionLot[] = [];
  for (const lot of lots) {
    if (lot.ticker !== fill.ticker || remaining <= 0) {
      nextLots.push(lot);
      continue;
    }
    const consumed = Math.min(lot.quantity, remaining);
    remaining -= consumed;
    const balance = lot.quantity - consumed;
    if (balance > 0) nextLots.push({ ...lot, quantity: balance });
  }
  return nextLots;
}

export function aggregatePositions(lots: PositionLot[], quotes: Record<string, Quote>): Position[] {
  const grouped = lots.reduce<Record<string, PositionLot[]>>((accumulator, lot) => {
    accumulator[lot.ticker] = [...(accumulator[lot.ticker] ?? []), lot];
    return accumulator;
  }, {});

  return Object.entries(grouped).map(([ticker, tickerLots]) => {
    const quantity = tickerLots.reduce((sum, lot) => sum + lot.quantity, 0);
    const totalCost = tickerLots.reduce((sum, lot) => sum + lot.quantity * lot.costBasis, 0);
    const averageCost = totalCost / quantity;
    const quote = quotes[ticker];
    const price = quote?.price ?? averageCost;
    const marketValue = quantity * price;
    return {
      ticker,
      quantity,
      averageCost,
      marketValue,
      unrealizedPnl: marketValue - totalCost,
      dayPnl: quote ? quantity * (quote.price - quote.previousClose) : 0,
      lots: tickerLots
    };
  });
}
