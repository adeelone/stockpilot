import { useQuery } from '@tanstack/react-query';
import { getMarketProvider } from '../data/providers';
import type { Timeframe } from '../types/market';

const provider = getMarketProvider();

export function useSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => provider.search(query),
    staleTime: 60_000
  });
}

export function useQuote(ticker: string) {
  return useQuery({
    queryKey: ['quote', ticker],
    queryFn: () => provider.getQuote(ticker),
    refetchInterval: 5000,
    staleTime: 4000
  });
}

export function useCandles(ticker: string, timeframe: Timeframe) {
  return useQuery({
    queryKey: ['candles', ticker, timeframe],
    queryFn: () => provider.getCandles(ticker, timeframe),
    staleTime: 60_000
  });
}

export function useNews(ticker?: string) {
  return useQuery({
    queryKey: ['news', ticker],
    queryFn: () => provider.getNews(ticker),
    staleTime: 300_000
  });
}

export function useCalendar(ticker?: string) {
  return useQuery({
    queryKey: ['calendar', ticker],
    queryFn: () => provider.getCalendar(ticker),
    staleTime: 300_000
  });
}
