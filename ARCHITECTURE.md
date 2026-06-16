# Architecture

StockPilot is a local-first simulator. Routes render market views through React Router, query data through TanStack Query, and persist the paper account to IndexedDB.

## Boundaries

- `src/data/providers`: provider contracts and adapters.
- `src/data/repo`: local persistence and deletion flow.
- `src/data/stream.ts`: reference-counted quote polling; a WebSocket transport can slot in here.
- `src/engine`: deterministic order, fill, fee, cost-basis, and P&L logic.
- `src/components`: reusable chart, data, trading, common, and system UI.
- `src/routes`: deep-linkable product surfaces.

## Cache Strategy

Quotes refresh every five seconds. Candles, news, and calendars use longer stale times. IndexedDB stores only the simulated account, watchlists, orders, fills, alerts, and activity.

## PWA Strategy

`vite-plugin-pwa` generates the manifest and service worker. The app shell is installable and can render the last-seen paper account offline.
