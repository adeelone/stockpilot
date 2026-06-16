import { describe, expect, it } from 'vitest';
import { signedCurrency, signedPercent } from '../../src/lib/format';

describe('formatters', () => {
  it('formats signed values', () => {
    expect(signedCurrency(12)).toBe('+$12.00');
    expect(signedPercent(-1.25)).toBe('-1.25%');
  });
});
