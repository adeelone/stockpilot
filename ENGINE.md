# Order Engine

The engine is deterministic and never contacts a broker, exchange, custodian, or payment rail.

## Supported Orders

- Market: fills against the next quote with configurable slippage.
- Limit: buy fills at or below limit; sell fills at or above limit.
- Stop: triggers when the quote crosses the stop.
- Stop-limit: requires stop trigger and limit condition.
- Trailing stop: uses the configured trailing percentage to derive a trigger.

## Fill Model

Default slippage is 4 bps. A filled buy reduces simulated cash by notional plus fees. A filled sell increases simulated cash by notional minus fees. Settlement is instant by default. T+2 mode is reserved for strict realism.

## Cost Basis

Lots are tracked on each buy. Sells consume lots FIFO. Portfolio aggregation reports quantity, average cost, market value, unrealized P&L, and day P&L.
