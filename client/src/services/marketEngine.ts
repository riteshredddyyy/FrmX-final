/**
 * Market Engine Service
 * Simulates real-time market data and price movements
 */

export interface MarketData {
  productId: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  volume: number;
  high: number;
  low: number;
  timestamp: string;
}

export interface OrderBookEntry {
  price: number;
  quantity: number;
  timestamp: string;
  type: "buy" | "sell";
}

export interface OrderBook {
  bids: OrderBookEntry[];
  asks: OrderBookEntry[];
}

export function subscribeToMarketData(
  productId: string,
  callback: (data: MarketData) => void
): () => void {
  // Simulate market data updates
  const interval = setInterval(() => {
    const basePrice = 100;
    const change = (Math.random() - 0.5) * 10;
    const currentPrice = basePrice + change;

    callback({
      productId,
      currentPrice,
      change,
      changePercent: (change / basePrice) * 100,
      volume: Math.floor(Math.random() * 10000),
      high: currentPrice + Math.random() * 5,
      low: currentPrice - Math.random() * 5,
      timestamp: new Date().toISOString()
    });
  }, 5000);

  return () => clearInterval(interval);
}

export function getOrderBook(productId: string): Promise<OrderBook> {
  const bids: OrderBookEntry[] = [];
  const asks: OrderBookEntry[] = [];

  // Generate sample order book
  const basePrice = 100;
  for (let i = 0; i < 5; i++) {
    bids.push({
      price: basePrice - (i + 1) * 0.5,
      quantity: Math.floor(Math.random() * 1000) + 100,
      timestamp: new Date().toISOString(),
      type: "buy"
    });

    asks.push({
      price: basePrice + (i + 1) * 0.5,
      quantity: Math.floor(Math.random() * 1000) + 100,
      timestamp: new Date().toISOString(),
      type: "sell"
    });
  }

  return Promise.resolve({ bids, asks });
}

export function calculateMarketMetrics(productId: string) {
  return {
    volatility: Math.random() * 10,
    liquidity: Math.random() * 100,
    marketCap: Math.floor(Math.random() * 1000000),
    sentiment: Math.random() > 0.5 ? "bullish" : "bearish"
  };
}
