# Privacy

StockPilot is anonymous-first. By default, the paper account lives in browser IndexedDB.

Stored locally:

- simulated cash balance
- orders and fills
- positions and lots
- watchlists and alerts
- activity history
- settings

Optional Supabase sync is behind a feature flag and is disabled by default. "Delete all data" clears IndexedDB and unregisters service workers.
