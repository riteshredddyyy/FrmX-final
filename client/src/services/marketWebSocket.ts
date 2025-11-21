/**
 * Market WebSocket Service
 * Manages WebSocket connections for real-time market data
 */

export type MessageHandler = (data: any) => void;

export interface MarketTick {
  productId: string;
  price: number;
  previousPrice: number;
  change: number;
  percentChange: number;
  direction: 'up' | 'down' | 'neutral';
  volume: number;
  timestamp: string;
}

export interface MarketSubscription {
  channel: string;
  productId: string;
  handler: MessageHandler;
  onTick?: (tick: MarketTick) => void;
  onOrderBook?: (orders: any[]) => void;
}

export interface WebSocketConfig {
  url?: string;
  reconnect?: boolean;
  reconnectInterval?: number;
}

export class MarketWebSocket {
  private ws: WebSocket | null = null;
  private handlers: Map<string, MessageHandler[]> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private config: WebSocketConfig;

  constructor(config: WebSocketConfig = {}) {
    this.config = {
      url: config.url || "ws://localhost:5000",
      reconnect: config.reconnect ?? true,
      reconnectInterval: config.reconnectInterval || 3000
    };
  }

  connect(): void {
    try {
      // For now, just simulate connection without actual WebSocket
      // In production, this would connect to a real WebSocket server
      console.log("Market WebSocket connection simulated");
    } catch (error) {
      console.error("Failed to connect WebSocket:", error);
    }
  }

  disconnect(): void {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  subscribe(subscriptionOrChannel: MarketSubscription | string, handler?: MessageHandler): void {
    // Support both old (channel, handler) and new (subscription object) signatures
    if (typeof subscriptionOrChannel === 'string') {
      const channel = subscriptionOrChannel;
      if (handler) {
        if (!this.handlers.has(channel)) {
          this.handlers.set(channel, []);
        }
        this.handlers.get(channel)?.push(handler);
      }
    } else {
      // Handle subscription object
      const subscription = subscriptionOrChannel;
      if (!this.handlers.has(subscription.channel)) {
        this.handlers.set(subscription.channel, []);
      }
      if (subscription.handler) {
        this.handlers.get(subscription.channel)?.push(subscription.handler);
      }
    }
  }

  unsubscribe(channel: string, handler?: MessageHandler): void {
    if (!handler) {
      // Remove all handlers for this channel
      this.handlers.delete(channel);
      return;
    }

    const handlers = this.handlers.get(channel);
    if (handlers) {
      const index = handlers.indexOf(handler);
      if (index > -1) {
        handlers.splice(index, 1);
      }
    }
  }

  send(channel: string, data: any): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ channel, data }));
    }
  }
}

export const marketWebSocket = new MarketWebSocket();

export function subscribeToPrice(productId: string, callback: (price: number) => void): () => void {
  const handler = (data: any) => {
    if (data.productId === productId) {
      callback(data.price);
    }
  };

  marketWebSocket.subscribe("price", handler);

  return () => {
    marketWebSocket.unsubscribe("price", handler);
  };
}

export function subscribeToOrderBook(productId: string, callback: (orderBook: any) => void): () => void {
  const handler = (data: any) => {
    if (data.productId === productId) {
      callback(data.orderBook);
    }
  };

  marketWebSocket.subscribe("orderBook", handler);

  return () => {
    marketWebSocket.unsubscribe("orderBook", handler);
  };
}
