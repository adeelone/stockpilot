import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './shell';
import {
  HistoryRoute,
  HomeRoute,
  LearnRoute,
  MarketsRoute,
  OrdersRoute,
  PortfolioRoute,
  SearchRoute,
  SettingsRoute,
  SymbolRoute,
  WatchlistsRoute,
} from './lazyRoutes';

export const router = createBrowserRouter(
  [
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
        { path: '/settings', element: <SettingsRoute /> },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
    },
  },
);
