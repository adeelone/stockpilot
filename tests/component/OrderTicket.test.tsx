import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { OrderTicket } from '../../src/components/trading/OrderTicket';

describe('OrderTicket', () => {
  it('opens a review sheet', async () => {
    render(
      <QueryClientProvider client={new QueryClient()}>
        <OrderTicket ticker="AAPL" />
      </QueryClientProvider>
    );

    await userEvent.click(screen.getByRole('button', { name: /review paper order/i }));
    expect(await screen.findByRole('dialog', { name: /review order/i })).toBeInTheDocument();
  });
});
