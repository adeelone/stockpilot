# Requirements Audit

Source: StockPilot paper-trading app prompt supplied on 2026-06-16.

Summary: 43 PASS, 24 PARTIAL, 0 FAIL.

## Hard Rules

| Requirement                                                    | Status | Notes                                                                                |
| -------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------------ |
| No real trades                                                 | PASS   | The engine only creates local paper orders and fills in `src/engine/orderEngine.ts`. |
| No broker, custodian, exchange, KYC, bank linking, or payments | PASS   | No integration exists for these flows.                                               |
| No financial advice                                            | PASS   | Footer and docs state "Paper trading. Not financial advice."                         |
| Branded as simulator without Robinhood assets                  | PASS   | The app uses StockPilot branding and custom colors/assets.                           |

## Market Data

| Requirement                                 | Status  | Notes                                                                                   |
| ------------------------------------------- | ------- | --------------------------------------------------------------------------------------- |
| Quote provider abstraction                  | PASS    | `MarketProvider` is defined in `src/types/market.ts`.                                   |
| Finnhub and Alpha Vantage adapters          | PARTIAL | Adapter classes exist but delegate to mock data pending server-side transport.          |
| Crypto provider                             | PARTIAL | CoinGecko adapter exists for crypto shape but does not call live API.                   |
| Search across stocks and crypto             | PASS    | Mock provider supports ticker/name search across both.                                  |
| Candles across common timeframes            | PASS    | Mock candles cover the requested timeframe set.                                         |
| News and calendars                          | PARTIAL | Mock news and one calendar event exist.                                                 |
| Streaming WebSocket with polling fallback   | PARTIAL | Polling adapter exists; WebSocket transport is not implemented.                         |
| TanStack Query caching                      | PASS    | Routes use query keys and stale times in `src/hooks/useMarket.ts`.                      |
| IndexedDB query persister                   | PASS    | TanStack Query persistence is wired through `src/data/repo/queryPersister.ts`.          |
| Rate-limit token bucket and circuit breaker | PASS    | `guardProvider` wraps provider calls with a token bucket and temporary circuit breaker. |

## Routes and UI

| Requirement                      | Status  | Notes                                                                                                                                                                                   |
| -------------------------------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home route                       | PASS    | `/` renders portfolio header, chart, watchlists, movers, news, and education rail.                                                                                                      |
| Markets route                    | PASS    | `/markets` renders indices, heatmap, and crypto board.                                                                                                                                  |
| Symbol route                     | PASS    | Core header, chart, actions, stats, about, news, earnings, similar securities, holdings, alerts, and ticket exist.                                                                      |
| Search route                     | PASS    | `/search?q=` renders provider search results.                                                                                                                                           |
| Watchlists route                 | PASS    | Multiple lists render with symbol add and reorder controls.                                                                                                                             |
| Portfolio route                  | PARTIAL | Holdings, cash, allocation, worker-backed P&L, benchmark chart, simple return, approximate money-weighted return, and max drawdown exist; full time-weighted return remains incomplete. |
| Orders route                     | PASS    | Open/filled/cancelled/rejected filter UI exists.                                                                                                                                        |
| History route                    | PASS    | Activity entries render.                                                                                                                                                                |
| Learn route                      | PASS    | Starter lessons exist.                                                                                                                                                                  |
| Settings route                   | PASS    | Theme, language, region, provider, order defaults, fees, benchmark, lot view, realism, margin sim, sync, export, and delete controls exist.                                             |
| Mobile order ticket bottom sheet | PARTIAL | Ticket moves below content on mobile but is not a true bottom sheet.                                                                                                                    |
| Accessibility basics             | PASS    | Routes use landmarks, labels, focus rings, and dialog roles.                                                                                                                            |
| English and Spanish day one      | PARTIAL | Translation files exist, but route text is not fully wired to i18n.                                                                                                                     |

## Order Engine and Portfolio

| Requirement                                    | Status  | Notes                                                                                                                   |
| ---------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| Market, limit, stop, stop-limit, trailing stop | PASS    | Fill checks exist in `src/engine/orderEngine.ts`.                                                                       |
| Day and GTC                                    | PASS    | Order ticket captures both.                                                                                             |
| Fractional shares and crypto                   | PARTIAL | Types and inputs allow fractional quantities; portfolio constraints are minimal.                                        |
| Slippage and delay                             | PARTIAL | Slippage is implemented; fill timestamp simulates delay but no async scheduler exists.                                  |
| Outside-market-hours queue                     | PARTIAL | Stock orders are left open outside regular hours unless extended-hours is enabled; there is no next-open scheduler yet. |
| Instant settlement                             | PASS    | Fills adjust cash immediately.                                                                                          |
| T+2 feature flag                               | PARTIAL | Strict realism setting exists; settlement mode is not implemented.                                                      |
| Commission and fee simulation                  | PASS    | Fee settings are persisted and passed into paper fill evaluation.                                                       |
| Buying power                                   | PASS    | Cash buying power is shown and insufficient buy orders are rejected.                                                    |
| Crypto 24/7 behavior                           | PASS    | Crypto tickers bypass regular stock market-hours checks.                                                                |
| Review screen                                  | PASS    | `ReviewSheet` shows order details before confirmation.                                                                  |
| FIFO lots and average cost views               | PASS    | FIFO lots, average-cost aggregation, and a persisted lot-view setting exist.                                            |
| CSV export                                     | PASS    | Settings exports orders, fills, lots, and activity through the export worker.                                           |

## UX, Performance, and Privacy

| Requirement                                  | Status  | Notes                                                                                                |
| -------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- |
| Dark, light, true-black themes               | PASS    | Theme toggle and CSS variables support all three.                                                    |
| Restrained motion and reduced-motion support | PASS    | CSS includes reduced-motion handling.                                                                |
| Keyboard shortcuts                           | PASS    | Navigation, search focus, shortcut overlay, and buy/sell ticket side shortcuts exist.                |
| Command palette                              | PASS    | Ctrl/Cmd+K opens a searchable quick switcher for routes and securities, including pasted quote URLs. |
| Route-level code splitting                   | PASS    | Routes are loaded with `React.lazy`, producing separate route chunks.                                |
| Lazy chart library                           | PASS    | `PriceChart` dynamically imports `lightweight-charts`, producing a separate chart chunk.             |
| Workers for cost basis and export            | PASS    | Portfolio dispatches to the cost-basis worker and Settings dispatches to the export worker.          |
| Offline shell and PWA                        | PASS    | Vite PWA generates manifest and service worker.                                                      |
| Anonymous local-first storage                | PASS    | IndexedDB stores local paper-account state.                                                          |
| Optional Supabase sync                       | PARTIAL | Feature flag and stub exist; no remote sync tables or API calls exist.                               |
| Delete all data                              | PASS    | Settings calls the local data deletion flow.                                                         |
| No third-party analytics by default          | PASS    | No analytics library is installed or enabled.                                                        |

## Tooling, Docs, and Repo Hygiene

| Requirement                                          | Status  | Notes                                                                                                                  |
| ---------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------- |
| Vite + React + strict TypeScript                     | PASS    | `tsconfig.json` and build pass.                                                                                        |
| ESLint, Prettier, Husky, lint-staged, editorconfig   | PASS    | Tooling files exist and lint passes.                                                                                   |
| Dockerfile and compose                               | PASS    | Static nginx image and compose file exist.                                                                             |
| GitHub Actions                                       | PASS    | CI, E2E, and release workflows exist.                                                                                  |
| Issue templates, PR template, Dependabot, CODEOWNERS | PASS    | GitHub metadata exists.                                                                                                |
| MIT license                                          | PASS    | `LICENSE` uses the configured git user name.                                                                           |
| Docs set                                             | PASS    | README, architecture, engine, providers, disclaimer, privacy, security, contributing, and changelog exist.             |
| pnpm lockfile                                        | PASS    | `pnpm-lock.yaml` is generated with pnpm 9.15.4.                                                                        |
| Playwright happy-path verification                   | PASS    | Chromium E2E passed locally.                                                                                           |
| Lighthouse targets                                   | PARTIAL | Lighthouse CI budgets and script are configured; the local `lhci autorun` attempt timed out before producing a report. |

## Fixes Made During Humanization

- Replaced generated-sounding README wording around provider adapters.
- Replaced the text-only `public/og.png` placeholder with a real PNG image.
- Added this audit instead of pushing a partially complete implementation as if it met the full spec.
- Added route-level code splitting, query cache persistence, provider rate-limit/circuit-breaker wrapping, market-hours handling, crypto 24/7 fills, CSV export, a pnpm lockfile, and verified Playwright E2E.
