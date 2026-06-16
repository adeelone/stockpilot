import { Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function CommandK() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function submit(event: FormEvent) {
    event.preventDefault();
    const symbol = query.trim().toUpperCase();
    if (!symbol) return;
    navigate(symbol.includes('/') ? '/search?q=' + encodeURIComponent(symbol) : `/symbol/${symbol}`);
    setQuery('');
  }

  return (
    <form className="command" onSubmit={submit} role="search">
      <Search size={16} aria-hidden="true" />
      <input
        data-search-input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search symbol or paste a URL"
        aria-label="Search symbol"
      />
      <kbd>?</kbd>
    </form>
  );
}
