import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from './shell';
import { HistoryRoute } from '../routes/History';
import { HomeRoute } from '../routes/Home';
import { LearnRoute } from '../routes/Learn';
import { MarketsRoute } from '../routes/Markets';
import { OrdersRoute } from '../routes/Orders';
import { PortfolioRoute } from '../routes/Portfolio';
import { SearchRoute } from '../routes/Search';
import { SettingsRoute } from '../routes/Settings';
import { SymbolRoute } from '../routes/Symbol';
import { WatchlistsRoute } from '../routes/Watchlists';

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
