const CRYPTO_TICKERS = new Set(['BTC', 'ETH']);

export function isCryptoTicker(ticker: string) {
  return CRYPTO_TICKERS.has(ticker.toUpperCase());
}

export function isRegularMarketOpen(date = new Date()) {
  const eastern = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(date);

  const weekday = eastern.find((part) => part.type === 'weekday')?.value;
  const hour = Number(eastern.find((part) => part.type === 'hour')?.value ?? 0);
  const minute = Number(eastern.find((part) => part.type === 'minute')?.value ?? 0);
  const minutes = hour * 60 + minute;

  if (weekday === 'Sat' || weekday === 'Sun') return false;
  return minutes >= 9 * 60 + 30 && minutes < 16 * 60;
}
