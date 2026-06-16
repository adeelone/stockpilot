import type { Position } from '../../types/trading';
import { currency, number, signedCurrency } from '../../lib/format';
import { tone } from '../../lib/color';

export function PositionRow({ position }: { position: Position }) {
  return (
    <tr>
      <td>{position.ticker}</td>
      <td>{number.format(position.quantity)}</td>
      <td>{currency.format(position.averageCost)}</td>
      <td>{currency.format(position.marketValue)}</td>
      <td className={tone(position.unrealizedPnl)}>{signedCurrency(position.unrealizedPnl)}</td>
    </tr>
  );
}
