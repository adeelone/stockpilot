import { describe, expect, it } from 'vitest';
import { exportRows, toCsv } from '../../src/lib/exportCsv';

describe('CSV export', () => {
  it('exports mixed activity rows', () => {
    const rows = exportRows({
      orders: [],
      fills: [],
      lots: [],
      activity: [{ id: 'a', type: 'deposit', title: 'Starter cash', amount: 10000, createdAt: '2026-01-01' }]
    });

    expect(toCsv(rows)).toContain('"Starter cash"');
  });
});
