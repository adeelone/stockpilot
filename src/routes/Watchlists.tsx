import { GripVertical, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../app/store';

export function WatchlistsRoute() {
  const watchlists = useAppStore((state) => state.watchlists);
  return (
    <div className="stack">
      <header className="page-header">
        <h1>Watchlists</h1>
        <p>Stocks and crypto can live together in any list.</p>
      </header>
      <div className="cards-grid">
        {watchlists.map((list) => (
          <section key={list.id} className="panel">
            <h2>{list.name}</h2>
            {list.symbols.map((symbol) => (
              <Link className="watch-row" key={symbol} to={`/symbol/${symbol}`}>
                <GripVertical size={16} aria-label="Drag handle" />
                <span>{symbol}</span>
              </Link>
            ))}
            <button type="button" className="secondary icon-text"><Plus size={16} /> Add symbol</button>
          </section>
        ))}
      </div>
    </div>
  );
}
