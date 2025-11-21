/**
 * Real-time Market WebSocket Service
 * Provides live price updates, tick-by-tick movements, and order book streaming
 */

import { calculateMarketPrice, generateOrderBook, type PriceFactors, type OrderBookEntry } from './marketEngine';

export interface MarketTick {
  productId: string;
  price: number;
  previousPrice: number;
  change: number;
  percentChange: number;
  timestamp: number;
  volume: number;
  direction: 'up' | 'down' | 'neutral';
}

export interface MarketSubscription {
  productId: string;
  onTick: (tick: MarketTick) => void;
  onOrderBook?: (orders: OrderBookEntry[]) => void;
}

class MarketWebSocketService {
  private subscriptions: Map<string, MarketSubscription[]> = new Map();
  private intervals: Map<string, NodeJS.Timeout> = new Map();
  private priceCache: Map<string, number> = new Map();
  private connected: boolean = false;

  /**
   * Initialize simulated WebSocket connection
   * In production, this would connect to a real WebSocket server
   */
  connect() {
    if (this.connected) return;
    
    this.connected = true;
    console.log('[MarketWS] Connected to market data stream');
  }

  /**
   * Subscribe to real-time price updates for a product
   */
  subscribe(subscription: MarketSubscription) {
    const { productId } = subscription;
    
    if (!this.subscriptions.has(productId)) {
      this.subscriptions.set(productId, []);
    }
    
    this.subscriptions.get(productId)!.push(subscription);
    
    // Start simulated price ticks if not already running
    if (!this.intervals.has(productId)) {
      this.startPriceTicks(productId);
    }
  }

  /**
   * Unsubscribe from price updates
   */
  unsubscribe(productId: string, callback: (tick: MarketTick) => void) {
    const subs = this.subscriptions.get(productId);
    if (!subs) return;
    
    const filtered = subs.filter(sub => sub.onTick !== callback);
    
    if (filtered.length === 0) {
      // No more subscribers, stop ticks
      this.stopPriceTicks(productId);
      this.subscriptions.delete(productId);
    } else {
      this.subscriptions.set(productId, filtered);
    }
  }

  /**
   * Start simulated real-time price ticks
   */
  private startPriceTicks(productId: string) {
    // Get initial price from cache or use default
    const initialPrice = this.priceCache.get(productId) || 50;
    this.priceCache.set(productId, initialPrice);

    // Simulate tick-by-tick updates every 2-5 seconds
    const interval = setInterval(() => {
      const currentPrice = this.priceCache.get(productId) || initialPrice;
      
      // Calculate new price with micro-movements
      const factors: PriceFactors = {
        basePrice: currentPrice,
        demand: 0.5 + Math.random() * 0.3, // Randomized demand
        supply: 0.5 + Math.random() * 0.3, // Randomized supply
        volatility: 0.1 + Math.random() * 0.2, // Low to medium volatility
        seasonality: 0,
        eventImpact: (Math.random() - 0.5) * 0.05, // Small random events
        timestamp: Date.now(),
      };
      
      const newPrice = calculateMarketPrice(factors);
      const change = newPrice - currentPrice;
      const percentChange = (change / currentPrice) * 100;
      
      // Update cache
      this.priceCache.set(productId, newPrice);
      
      // Create tick
      const tick: MarketTick = {
        productId,
        price: newPrice,
        previousPrice: currentPrice,
        change,
        percentChange,
        timestamp: Date.now(),
        volume: Math.floor(Math.random() * 1000) + 100,
        direction: change > 0 ? 'up' : change < 0 ? 'down' : 'neutral',
      };
      
      // Notify all subscribers
      const subs = this.subscriptions.get(productId);
      if (subs) {
        subs.forEach(sub => {
          sub.onTick(tick);
          
          // Send order book if requested
          if (sub.onOrderBook) {
            const orders = generateOrderBook(newPrice);
            sub.onOrderBook(orders);
          }
        });
      }
    }, 2000 + Math.random() * 3000); // 2-5 second intervals
    
    this.intervals.set(productId, interval);
  }

  /**
   * Stop price ticks for a product
   */
  private stopPriceTicks(productId: string) {
    const interval = this.intervals.get(productId);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(productId);
    }
  }

  /**
   * Disconnect and cleanup
   */
  disconnect() {
    this.intervals.forEach(interval => clearInterval(interval));
    this.intervals.clear();
    this.subscriptions.clear();
    this.connected = false;
    console.log('[MarketWS] Disconnected from market data stream');
  }

  /**
   * Check connection status
   */
  isConnected(): boolean {
    return this.connected;
  }
}

// Singleton instance
export const marketWebSocket = new MarketWebSocketService();
