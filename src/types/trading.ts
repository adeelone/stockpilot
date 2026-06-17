export type OrderSide = 'buy' | 'sell';
export type OrderStatus = 'open' | 'filled' | 'cancelled' | 'rejected';
export type OrderType = 'market' | 'limit' | 'stop' | 'stop-limit' | 'trailing-stop';
export type TimeInForce = 'day' | 'gtc';
export type LotMethod = 'fifo' | 'average';

export interface Account {
  id: string;
  cash: number;
  starterCash: number;
  language: 'en' | 'es';
  region: 'US' | 'ES';
  theme: 'light' | 'dark' | 'black';
  provider: 'mock' | 'finnhub' | 'alphavantage';
  defaultOrderType: OrderType;
  lotMethod: LotMethod;
  strictRealism: boolean;
  educationalMode: boolean;
  benchmark: string;
  feeConfig: {
    commission: number;
    secFeeBps: number;
    tafPerShare: number;
  };
  marginSim: boolean;
}

export interface PositionLot {
  id: string;
  ticker: string;
  quantity: number;
  costBasis: number;
  openedAt: string;
}

export interface Position {
  ticker: string;
  quantity: number;
  averageCost: number;
  marketValue: number;
  unrealizedPnl: number;
  dayPnl: number;
  lots: PositionLot[];
}

export interface Order {
  id: string;
  ticker: string;
  side: OrderSide;
  type: OrderType;
  quantity: number;
  limitPrice?: number;
  stopPrice?: number;
  trailingPercent?: number;
  timeInForce: TimeInForce;
  extendedHours: boolean;
  status: OrderStatus;
  createdAt: string;
  filledAt?: string;
  estimatedCost: number;
  fillPrice?: number;
  note?: string;
}

export interface Fill {
  id: string;
  orderId: string;
  ticker: string;
  side: OrderSide;
  quantity: number;
  price: number;
  fees: number;
  createdAt: string;
}

export interface Activity {
  id: string;
  type: 'order' | 'fill' | 'deposit' | 'withdrawal' | 'dividend' | 'split' | 'interest';
  title: string;
  amount?: number;
  createdAt: string;
}

export interface Alert {
  id: string;
  ticker: string;
  kind: 'above' | 'below' | 'percent-move' | 'high-52w' | 'low-52w' | 'earnings-tomorrow';
  threshold?: number;
  active: boolean;
}

export interface Watchlist {
  id: string;
  name: string;
  symbols: string[];
}
