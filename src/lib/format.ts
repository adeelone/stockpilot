export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2
});

export const compactCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 2
});

export const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 2
});

export const number = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 4
});

export function signedCurrency(value: number) {
  const formatted = currency.format(Math.abs(value));
  return `${value >= 0 ? '+' : '-'}${formatted}`;
}

export function signedPercent(value: number) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
}
