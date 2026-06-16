import { lazy } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './shell';

const HistoryRoute = lazy(() => import('../routes/History').then((module) => ({ default: module.HistoryRoute })));
const HomeRoute = lazy(() => import('../routes/Home').then((module) => ({ default: module.HomeRoute })));
const LearnRoute = lazy(() => import('../routes/Learn').then((module) => ({ default: module.LearnRoute })));
const MarketsRoute = lazy(() => import('../routes/Markets').then((module) => ({ default: module.MarketsRoute })));
const OrdersRoute = lazy(() => import('../routes/Orders').then((module) => ({ default: module.OrdersRoute })));
const PortfolioRoute = lazy(() => import('../routes/Portfolio').then((module) => ({ default: module.PortfolioRoute })));
const SearchRoute = lazy(() => import('../routes/Search').then((module) => ({ default: module.SearchRoute })));
const SettingsRoute = lazy(() => import('../routes/Settings').then((module) => ({ default: module.SettingsRoute })));
const SymbolRoute = lazy(() => import('../routes/Symbol').then((module) => ({ default: module.SymbolRoute })));
const WatchlistsRoute = lazy(() => import('../routes/Watchlists').then((module) => ({ default: module.WatchlistsRoute })));

export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      { path: '/', element: <HomeRoute /> },
      { path: '/markets', element: <MarketsRoute /> },
      { path: '/symbol/:ticker', element: <SymbolRoute /> },
      { path: '/search', element: <SearchRoute /> },
      { path: '/watchlists', element: <WatchlistsRoute /> },
      { path: '/portfolio', element: <PortfolioRoute /> },
      { path: '/orders', element: <OrdersRoute /> },
      { path: '/history', element: <HistoryRoute /> },
      { path: '/learn', element: <LearnRoute /> },
      { path: '/settings', element: <SettingsRoute /> }
    ]
  }
]);
