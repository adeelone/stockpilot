import { Search, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { securities } from '../../data/providers/mock';

export function CommandK() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return securities.slice(0, 6);
    return securities
      .filter(
        (security) =>
          security.ticker.toLowerCase().includes(normalized) ||
          security.name.toLowerCase().includes(normalized),
      )
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  function submit(event: FormEvent) {
    event.preventDefault();
    go(query);
  }

  function go(value: string) {
    const target = value.trim();
    if (!target) return;
    if (target.startsWith('/')) {
      navigate(target);
      setQuery('');
      setOpen(false);
      return;
    }
    const yahooMatch = target.match(/quote\/([A-Za-z.-]+)/);
    const finnhubMatch = target.match(/symbol=([A-Za-z.-]+)/);
    const symbol = (yahooMatch?.[1] ?? finnhubMatch?.[1] ?? target).toUpperCase();
    navigate(
      symbol.includes('/') ? `/search?q=${encodeURIComponent(symbol)}` : `/symbol/${symbol}`,
    );
    setQuery('');
    setOpen(false);
  }

  return (
    <>
      <form className="command" onSubmit={submit} role="search">
        <Search size={16} aria-hidden="true" />
        <input
          data-search-input
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search symbol or paste a URL"
          aria-label="Search symbol"
        />
        <kbd>Ctrl K</kbd>
      </form>
      {open ? (
        <div className="modal-backdrop" role="presentation">
          <section
            className="modal command-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Quick switch"
          >
            <form className="command modal-command" onSubmit={submit} role="search">
              <Search size={16} aria-hidden="true" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Jump to a symbol, route, or pasted market URL"
                aria-label="Quick switch search"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setOpen(false)}
                aria-label="Close quick switch"
              >
                <X size={16} />
              </button>
            </form>
            <div className="command-results">
              {[
                ['Home', '/'],
                ['Markets', '/markets'],
                ['Portfolio', '/portfolio'],
                ['Orders', '/orders'],
                ['Watchlists', '/watchlists'],
              ].map(([label, path]) => (
                <button
                  key={path}
                  type="button"
                  className="command-result"
                  onClick={() => go(path)}
                >
                  <span>{label}</span>
                  <small>{path}</small>
                </button>
              ))}
              {results.map((security) => (
                <button
                  key={security.ticker}
                  type="button"
                  className="command-result"
                  onClick={() => go(security.ticker)}
                >
                  <span>{security.ticker}</span>
                  <small>{security.name}</small>
                </button>
              ))}
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
