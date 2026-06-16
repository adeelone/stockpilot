# Providers

The app uses `MarketProvider` for quotes, candles, news, search, and calendars.

## Default

`mock` is deterministic and CI-safe.

## Finnhub

Adapter file: `src/data/providers/finnhub.ts`. Add server-proxy transport for quotes, candles, company news, and WebSocket trades.

## Alpha Vantage

Adapter file: `src/data/providers/alphavantage.ts`. Use as a fallback for quotes and candles.

## CoinGecko

Adapter file: `src/data/providers/coingecko.ts`. Use for crypto search, quotes, and candles.

## Adding a Provider

Create one adapter file, implement `MarketProvider`, add it to `src/data/providers/index.ts`, add fixtures, and cover it with MSW tests. Never put secret keys in `VITE_` variables.
