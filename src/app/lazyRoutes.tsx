import { lazy } from 'react';

export const HistoryRoute = lazy(() =>
  import('../routes/History').then((module) => ({ default: module.HistoryRoute })),
);
export const HomeRoute = lazy(() =>
  import('../routes/Home').then((module) => ({ default: module.HomeRoute })),
);
export const LearnRoute = lazy(() =>
  import('../routes/Learn').then((module) => ({ default: module.LearnRoute })),
);
export const MarketsRoute = lazy(() =>
  import('../routes/Markets').then((module) => ({ default: module.MarketsRoute })),
);
export const OrdersRoute = lazy(() =>
  import('../routes/Orders').then((module) => ({ default: module.OrdersRoute })),
);
export const PortfolioRoute = lazy(() =>
  import('../routes/Portfolio').then((module) => ({ default: module.PortfolioRoute })),
);
export const SearchRoute = lazy(() =>
  import('../routes/Search').then((module) => ({ default: module.SearchRoute })),
);
export const SettingsRoute = lazy(() =>
  import('../routes/Settings').then((module) => ({ default: module.SettingsRoute })),
);
export const SymbolRoute = lazy(() =>
  import('../routes/Symbol').then((module) => ({ default: module.SymbolRoute })),
);
export const WatchlistsRoute = lazy(() =>
  import('../routes/Watchlists').then((module) => ({ default: module.WatchlistsRoute })),
);
