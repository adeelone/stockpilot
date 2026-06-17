import { useQuery } from '@tanstack/react-query';
import { useAppStore } from '../app/store';
import { getMarketProvider } from '../data/providers';
import type { Timeframe } from '../types/market';

export function useSearch(query: string) {
  const providerName = useAppStore((state) => state.account.provider);
  const provider = getMarketProvider(providerName);
  return useQuery({
    queryKey: ['search', providerName, query],
    queryFn: () => provider.search(query),
    staleTime: 60_000,
  });
}

export function useQuote(ticker: string) {
  const providerName = useAppStore((state) => state.account.provider);
  const provider = getMarketProvider(providerName);
  return useQuery({
    queryKey: ['quote', providerName, ticker],
    queryFn: () => provider.getQuote(ticker),
    refetchInterval: 5000,
    staleTime: 4000,
  });
}

export function useCandles(ticker: string, timeframe: Timeframe) {
  const providerName = useAppStore((state) => state.account.provider);
  const provider = getMarketProvider(providerName);
  return useQuery({
    queryKey: ['candles', providerName, ticker, timeframe],
    queryFn: () => provider.getCandles(ticker, timeframe),
    staleTime: 60_000,
  });
}

export function useNews(ticker?: string) {
  const providerName = useAppStore((state) => state.account.provider);
  const provider = getMarketProvider(providerName);
  return useQuery({
    queryKey: ['news', providerName, ticker],
    queryFn: () => provider.getNews(ticker),
    staleTime: 300_000,
  });
}

export function useCalendar(ticker?: string) {
  const providerName = useAppStore((state) => state.account.provider);
  const provider = getMarketProvider(providerName);
  return useQuery({
    queryKey: ['calendar', providerName, ticker],
    queryFn: () => provider.getCalendar(ticker),
    staleTime: 300_000,
  });
}
