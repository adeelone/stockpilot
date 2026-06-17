import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useShortcuts() {
  const navigate = useNavigate();

  useEffect(() => {
    let prefix = '';
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
      if (event.key === '/') {
        event.preventDefault();
        document.querySelector<HTMLInputElement>('[data-search-input]')?.focus();
      }
      if (event.key === '?') window.dispatchEvent(new CustomEvent('stockpilot:shortcuts'));
      if (event.key === 'b' || event.key === 's') {
        window.dispatchEvent(
          new CustomEvent('stockpilot:ticket-side', {
            detail: event.key === 'b' ? 'buy' : 'sell',
          }),
        );
      }
      if (event.key === 'g') {
        prefix = 'g';
        return;
      }
      if (prefix === 'g') {
        const routes: Record<string, string> = {
          h: '/',
          m: '/markets',
          p: '/portfolio',
          o: '/orders',
          w: '/watchlists',
        };
        if (routes[event.key]) navigate(routes[event.key]);
        prefix = '';
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);
}
