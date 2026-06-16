# StockPilot

> Paper trading only. StockPilot is not a broker, does not execute real trades, and does not provide financial advice.

StockPilot is a React, Vite, and TypeScript paper trading simulator for stocks, ETFs, and crypto. It gives users simulated cash, provider-backed market data boundaries, watchlists, charts, education, and a deterministic paper order engine without KYC, bank linking, payments, or brokerage integrations.

## Quickstart

```bash
pnpm install
pnpm dev
```

Run checks:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

## Stack

- Vite + React 18 + strict TypeScript for a fast client build.
- React Router for deep-linkable routes.
- TanStack Query for market data cache and polling.
- Zustand plus IndexedDB for local paper-account state.
- Lightweight Charts is included for production chart replacement; the current chart component uses an accessible SVG fallback for deterministic CI.
- React Hook Form and Zod are available for richer order validation as the ticket expands.
- Mock data is default so CI never depends on live APIs.

## Environment

Copy `.env.example` and set provider values. API secrets must live in server-side proxy routes or deployment secrets, never in the client bundle.

## Feature Flags

- `VITE_DEFAULT_PROVIDER=mock|finnhub|alphavantage`
- `VITE_ENABLE_SUPABASE_SYNC=false`
- `VITE_ENABLE_ANALYTICS=false`

## Data Providers

Providers are abstracted behind `MarketProvider` in `src/data/providers`. The default mock provider is deterministic. Finnhub, Alpha Vantage, and CoinGecko adapters are present so live transport can be added behind a server proxy without changing route code.

## Assumptions

- The first implementation uses local IndexedDB and mock data by default.
- Market, limit, stop, stop-limit, and trailing stop semantics are implemented in the simulator, with partial fills and T+2 cash reserved for strict-realism follow-up work.
- The UI is inspired by modern consumer brokerage apps but does not copy Robinhood branding, colors, trademarks, screenshots, or copy.
- The project starts private on GitHub unless explicitly changed.

## Deploy

### Vercel

Import the repository, set `pnpm build` as the build command, and `dist` as the output directory.

### Netlify

Use `pnpm build` and publish `dist`.

### GitHub Pages

Run `pnpm build`, then publish `dist` through a Pages workflow or a static deployment action.

## Known Limitations

- Live provider HTTP calls are intentionally stubbed until a server-side key proxy exists.
- The social preview image is basic and should be replaced before a public launch.
- Playwright browser binaries may need installation in a fresh machine.
- Next steps: options paper-trading, multi-account cohorts or leagues, native app via Capacitor, authorized partner broker hooks, tax-lot harvesting simulation, and privacy-controlled leaderboards.
