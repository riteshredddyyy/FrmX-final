/**
 * React Hook for Real-time Market Data
 * Manages WebSocket subscriptions and live price updates
 */

import { useState, useEffect, useRef } from 'react';
import { marketWebSocket, type MarketTick, type MarketSubscription } from '@/services/marketWebSocket';
import type { OrderBookEntry } from '@/services/marketEngine';

export interface UseMarketDataOptions {
  productId: string;
  enabled?: boolean;
  includeOrderBook?: boolean;
}

export interface MarketData {
  currentPrice: number;
  previousPrice: number;
  change: number;
  percentChange: number;
  direction: 'up' | 'down' | 'neutral';
  volume: number;
  lastUpdate: number;
  orderBook?: OrderBookEntry[];
  isLive: boolean;
}

/**
 * Hook to subscribe to real-time market data
 */
export function useMarketData(options: UseMarketDataOptions): MarketData {
  const { productId, enabled = true, includeOrderBook = false } = options;
  
  const [marketData, setMarketData] = useState<MarketData>({
    currentPrice: 0,
    previousPrice: 0,
    change: 0,
    percentChange: 0,
    direction: 'neutral',
    volume: 0,
    lastUpdate: Date.now(),
    isLive: false,
  });
  
  const subscriptionRef = useRef<MarketSubscription | null>(null);

  useEffect(() => {
    if (!enabled) return;
    
    // Connect to market data stream
    marketWebSocket.connect();
    
    // Create subscription
    const subscription: MarketSubscription = {
      channel: 'market',
      productId,
      handler: (data: any) => {
        // Main handler for WebSocket messages
        console.log('Market data received:', data);
      },
      onTick: (tick: MarketTick) => {
        setMarketData(prev => ({
          currentPrice: tick.price,
          previousPrice: tick.previousPrice,
          change: tick.change,
          percentChange: tick.percentChange,
          direction: tick.direction,
          volume: tick.volume,
          lastUpdate: Date.now(),
          orderBook: prev.orderBook,
          isLive: true,
        }));
      },
      onOrderBook: includeOrderBook
        ? (orders: OrderBookEntry[]) => {
            setMarketData(prev => ({
              ...prev,
              orderBook: orders,
            }));
          }
        : undefined,
    };
    
    subscriptionRef.current = subscription;
    marketWebSocket.subscribe(subscription);
    
    // Cleanup on unmount
    return () => {
      if (subscriptionRef.current) {
        marketWebSocket.unsubscribe(productId, subscriptionRef.current.onTick);
      }
    };
  }, [productId, enabled, includeOrderBook]);

  return marketData;
}

/**
 * Hook for price flash animations
 */
export function usePriceFlash(price: number, duration: number = 1000) {
  const [flashState, setFlashState] = useState<'up' | 'down' | 'neutral'>('neutral');
  const previousPriceRef = useRef(price);

  useEffect(() => {
    if (price !== previousPriceRef.current) {
      const direction = price > previousPriceRef.current ? 'up' : 'down';
      setFlashState(direction);
      
      const timer = setTimeout(() => {
        setFlashState('neutral');
      }, duration);
      
      previousPriceRef.current = price;
      
      return () => clearTimeout(timer);
    }
  }, [price, duration]);

  return flashState;
}

/**
 * Hook to calculate time since last update
 */
export function useTimeSinceUpdate(timestamp: number): string {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    const updateTimeAgo = () => {
      const seconds = Math.floor((Date.now() - timestamp) / 1000);
      
      if (seconds < 5) {
        setTimeAgo('just now');
      } else if (seconds < 60) {
        setTimeAgo(`${seconds}s ago`);
      } else if (seconds < 3600) {
        setTimeAgo(`${Math.floor(seconds / 60)}m ago`);
      } else {
        setTimeAgo(`${Math.floor(seconds / 3600)}h ago`);
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [timestamp]);

  return timeAgo;
}
