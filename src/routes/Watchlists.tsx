import { GripVertical, Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../app/store';

export function WatchlistsRoute() {
  const watchlists = useAppStore((state) => state.watchlists);
  const updateState = useAppStore((state) => state.updateState);
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  function moveSymbol(listId: string, symbol: string, direction: -1 | 1) {
    updateState({
      watchlists: watchlists.map((list) => {
        if (list.id !== listId) return list;
        const index = list.symbols.indexOf(symbol);
        const nextIndex = index + direction;
        if (index < 0 || nextIndex < 0 || nextIndex >= list.symbols.length) return list;
        const symbols = [...list.symbols];
        symbols.splice(index, 1);
        symbols.splice(nextIndex, 0, symbol);
        return { ...list, symbols };
      }),
    });
  }

  function addSymbol(event: FormEvent, listId: string) {
    event.preventDefault();
    const symbol = drafts[listId]?.trim().toUpperCase();
    if (!symbol) return;
    updateState({
      watchlists: watchlists.map((list) =>
        list.id === listId && !list.symbols.includes(symbol)
          ? { ...list, symbols: [...list.symbols, symbol] }
          : list,
      ),
    });
    setDrafts((current) => ({ ...current, [listId]: '' }));
  }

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
              <div className="watch-row" key={symbol}>
                <GripVertical size={16} aria-hidden="true" />
                <Link to={`/symbol/${symbol}`}>{symbol}</Link>
                <button
                  type="button"
                  className="mini-button"
                  onClick={() => moveSymbol(list.id, symbol, -1)}
                  aria-label={`Move ${symbol} up`}
                >
                  Up
                </button>
                <button
                  type="button"
                  className="mini-button"
                  onClick={() => moveSymbol(list.id, symbol, 1)}
                  aria-label={`Move ${symbol} down`}
                >
                  Down
                </button>
              </div>
            ))}
            <form className="inline-form" onSubmit={(event) => addSymbol(event, list.id)}>
              <input
                value={drafts[list.id] ?? ''}
                onChange={(event) =>
                  setDrafts((current) => ({ ...current, [list.id]: event.target.value }))
                }
                placeholder="Ticker"
                aria-label={`Add symbol to ${list.name}`}
              />
              <button type="submit" className="secondary icon-text">
                <Plus size={16} /> Add
              </button>
            </form>
          </section>
        ))}
      </div>
    </div>
  );
}
