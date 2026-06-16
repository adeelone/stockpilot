import { Link, useSearchParams } from 'react-router-dom';
import { useSearch } from '../hooks/useMarket';
import { compactCurrency, signedPercent } from '../lib/format';

export function SearchRoute() {
  const [params] = useSearchParams();
  const query = params.get('q') ?? '';
  const { data: results = [] } = useSearch(query);

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Search</h1>
        <p>Results for {query || 'all supported securities'}.</p>
      </header>
      <section className="panel">
        {results.map((result) => (
          <Link key={result.ticker} className="quote-row" to={`/symbol/${result.ticker}`}>
            <span>{result.ticker} - {result.name}</span>
            <strong>{result.price ? compactCurrency.format(result.price) : 'N/A'}</strong>
            <em className={(result.changePercent ?? 0) >= 0 ? 'positive' : 'negative'}>
              {signedPercent(result.changePercent ?? 0)}
            </em>
          </Link>
        ))}
      </section>
    </div>
  );
}
