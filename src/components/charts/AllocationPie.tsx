import type { Position } from '../../types/trading';
import { compactCurrency } from '../../lib/format';

export function AllocationPie({ positions }: { positions: Position[] }) {
  const total = positions.reduce((sum, position) => sum + position.marketValue, 0);
  return (
    <section className="panel">
      <h2>Allocation</h2>
      <div className="allocation">
        {positions.map((position) => (
          <div key={position.ticker}>
            <span>{position.ticker}</span>
            <meter value={position.marketValue} min={0} max={Math.max(total, 1)} />
            <strong>{compactCurrency.format(position.marketValue)}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
