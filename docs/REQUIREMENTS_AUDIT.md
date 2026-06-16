# Requirements Audit

Source: StockPilot paper-trading app prompt supplied on 2026-06-16.

Summary: 26 PASS, 30 PARTIAL, 13 FAIL.

## Hard Rules

| Requirement | Status | Notes |
| --- | --- | --- |
| No real trades | PASS | The engine only creates local paper orders and fills in `src/engine/orderEngine.ts`. |
| No broker, custodian, exchange, KYC, bank linking, or payments | PASS | No integration exists for these flows. |
| No financial advice | PASS | Footer and docs state "Paper trading. Not financial advice." |
| Branded as simulator without Robinhood assets | PASS | The app uses StockPilot branding and custom colors/assets. |

## Market Data

| Requirement | Status | Notes |
| --- | --- | --- |
| Quote provider abstraction | PASS | `MarketProvider` is defined in `src/types/market.ts`. |
| Finnhub and Alpha Vantage adapters | PARTIAL | Adapter classes exist but delegate to mock data pending server-side transport. |
| Crypto provider | PARTIAL | CoinGecko adapter exists for crypto shape but does not call live API. |
| Search across stocks and crypto | PASS | Mock provider supports ticker/name search across both. |
| Candles across common timeframes | PASS | Mock candles cover the requested timeframe set. |
| News and calendars | PARTIAL | Mock news and one calendar event exist. |
| Streaming WebSocket with polling fallback | PARTIAL | Polling adapter exists; WebSocket transport is not implemented. |
| TanStack Query caching | PASS | Routes use query keys and stale times in `src/hooks/useMarket.ts`. |
| IndexedDB query persister | FAIL | App state uses IndexedDB, but TanStack Query persistence is not wired. |
| Rate-limit token bucket and circuit breaker | FAIL | No provider-level rate limiter exists. |

## Routes and UI

| Requirement | Status | Notes |
| --- | --- | --- |
| Home route | PASS | `/` renders portfolio header, chart, watchlists, movers, news, and education rail. |
| Markets route | PASS | `/markets` renders indices, heatmap, and crypto board. |
| Symbol route | PARTIAL | Core header, chart, actions, stats, about, news, earnings, and ticket exist; similar securities and detailed holdings card are missing. |
| Search route | PASS | `/search?q=` renders provider search results. |
| Watchlists route | PARTIAL | Multiple lists render; drag reorder is visual only. |
| Portfolio route | PARTIAL | Holdings, cash, allocation, and P&L exist; benchmark chart and return math are not complete. |
| Orders route | PASS | Open/filled/cancelled/rejected filter UI exists. |
| History route | PASS | Activity entries render. |
| Learn route | PASS | Starter lessons exist. |
| Settings route | PARTIAL | Theme and realism toggles exist; region, provider editing, export, and account sync controls are incomplete. |
| Mobile order ticket bottom sheet | PARTIAL | Ticket moves below content on mobile but is not a true bottom sheet. |
| Accessibility basics | PASS | Routes use landmarks, labels, focus rings, and dialog roles. |
| English and Spanish day one | PARTIAL | Translation files exist, but route text is not fully wired to i18n. |

## Order Engine and Portfolio

| Requirement | Status | Notes |
| --- | --- | --- |
| Market, limit, stop, stop-limit, trailing stop | PASS | Fill checks exist in `src/engine/orderEngine.ts`. |
| Day and GTC | PASS | Order ticket captures both. |
| Fractional shares and crypto | PARTIAL | Types and inputs allow fractional quantities; portfolio constraints are minimal. |
| Slippage and delay | PARTIAL | Slippage is implemented; fill timestamp simulates delay but no async scheduler exists. |
| Outside-market-hours queue | FAIL | Market-hours calendar is not implemented. |
| Instant settlement | PASS | Fills adjust cash immediately. |
| T+2 feature flag | PARTIAL | Strict realism setting exists; settlement mode is not implemented. |
| Commission and fee simulation | PARTIAL | Fee calculator exists with zero defaults; settings UI does not configure fees. |
| Buying power | PARTIAL | Cash buying power is shown; insufficient-funds rejection is not enforced. |
| Crypto 24/7 behavior | FAIL | Crypto-specific market schedule is not implemented. |
| Review screen | PASS | `ReviewSheet` shows order details before confirmation. |
| FIFO lots and average cost views | PARTIAL | FIFO lots and average cost aggregation exist; user-selectable views do not. |
| CSV export | FAIL | Worker shell exists but no user export flow is wired. |

## UX, Performance, and Privacy

| Requirement | Status | Notes |
| --- | --- | --- |
| Dark, light, true-black themes | PASS | Theme toggle and CSS variables support all three. |
| Restrained motion and reduced-motion support | PASS | CSS includes reduced-motion handling. |
| Keyboard shortcuts | PARTIAL | Main navigation shortcuts and search focus exist; buy/sell and full overlay are incomplete. |
| Command palette | PARTIAL | Search command exists; full quick-switch behavior is not implemented. |
| Route-level code splitting | FAIL | Routes are statically imported. |
| Lazy chart library | FAIL | Lightweight Charts dependency is installed but not lazily used. |
| Workers for cost basis and export | PARTIAL | Worker files exist; routes do not dispatch to them. |
| Offline shell and PWA | PASS | Vite PWA generates manifest and service worker. |
| Anonymous local-first storage | PASS | IndexedDB stores local paper-account state. |
| Optional Supabase sync | PARTIAL | Feature flag and stub exist; no remote sync tables or API calls exist. |
| Delete all data | PASS | Settings calls the local data deletion flow. |
| No third-party analytics by default | PASS | No analytics library is installed or enabled. |

## Tooling, Docs, and Repo Hygiene

| Requirement | Status | Notes |
| --- | --- | --- |
| Vite + React + strict TypeScript | PASS | `tsconfig.json` and build pass. |
| ESLint, Prettier, Husky, lint-staged, editorconfig | PASS | Tooling files exist and lint passes. |
| Dockerfile and compose | PASS | Static nginx image and compose file exist. |
| GitHub Actions | PASS | CI, E2E, and release workflows exist. |
| Issue templates, PR template, Dependabot, CODEOWNERS | PASS | GitHub metadata exists. |
| MIT license | PASS | `LICENSE` uses the configured git user name. |
| Docs set | PASS | README, architecture, engine, providers, disclaimer, privacy, security, contributing, and changelog exist. |
| pnpm lockfile | FAIL | `pnpm-lock.yaml` is missing because pnpm was not available locally; npm generated `package-lock.json`. |
| Playwright happy-path verification | FAIL | Spec file exists but browser execution was not verified. |
| Lighthouse targets | FAIL | No Lighthouse run or budget is configured. |

## Fixes Made During Humanization

- Replaced generated-sounding README wording around provider adapters.
- Replaced the text-only `public/og.png` placeholder with a real PNG image.
- Added this audit instead of pushing a partially complete implementation as if it met the full spec.
