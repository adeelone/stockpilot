import type { Account, Fill, Order, PositionLot } from '../types/trading';
import { applyFillToLots } from './costBasis';

export function applyTrade(
  account: Account,
  lots: PositionLot[],
  order: Order,
  fill: Fill,
  cashDelta: number
) {
  return {
    account: { ...account, cash: round(account.cash + cashDelta) },
    lots: applyFillToLots(lots, fill),
    activity: {
      id: `act-${fill.id}`,
      type: 'fill' as const,
      title: `${order.side === 'buy' ? 'Bought' : 'Sold'} ${fill.quantity} ${fill.ticker}`,
      amount: cashDelta,
      createdAt: fill.createdAt
    }
  };
}

function round(value: number) {
  return Math.round(value * 100) / 100;
}
