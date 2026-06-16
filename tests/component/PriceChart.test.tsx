import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { PriceChart } from '../../src/components/charts/PriceChart';
import { makeCandles } from '../../src/data/providers/mock';

describe('PriceChart', () => {
  it('switches timeframes', async () => {
    const onTimeframe = vi.fn();
    render(<PriceChart candles={makeCandles('AAPL', '1D')} timeframe="1D" onTimeframe={onTimeframe} />);

    await userEvent.click(screen.getByRole('button', { name: '1M' }));
    expect(onTimeframe).toHaveBeenCalledWith('1M');
  });
});
