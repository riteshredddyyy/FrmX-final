/**
 * Market Modes Service
 * Handles different marketplace interaction modes (auction, fixed-price, etc.)
 */

export type MarketMode = "fixed" | "auction" | "negotiable";

export interface Bid {
  id: string;
  buyerId: string;
  userId: string; // Alias for buyerId
  buyerName: string;
  userName: string; // Alias for buyerName
  amount: number;
  quantity: number;
  timestamp: string;
  status: "active" | "accepted" | "rejected" | "winning";
}

export interface AuctionData {
  productId: string;
  startPrice: number;
  currentPrice: number;
  currentBid?: number;
  minBidIncrement: number;
  reservePrice?: number;
  reserveMet?: boolean;
  bidCount: number;
  endTime: string;
  bids: Bid[];
  status: "active" | "ended";
}

// Alias for compatibility
export type AuctionDetails = AuctionData;

export interface PriceHistoryPoint {
  timestamp: string;
  price: number;
  volume: number;
  reason?: string; // Optional reason for price change
}

export function getMarketMode(productId: string): MarketMode {
  // Default to fixed pricing for all products
  return "fixed";
}

export function placeBid(productId: string, amount: number, quantity: number): Promise<Bid> {
  const userId = "current-user";
  const userName = "Current User";

  return Promise.resolve({
    id: `bid-${Date.now()}`,
    buyerId: userId,
    userId: userId,
    buyerName: userName,
    userName: userName,
    amount,
    quantity,
    timestamp: new Date().toISOString(),
    status: "active"
  });
}

export function validateBid(amount: number, currentPrice: number): { valid: boolean; message?: string } {
  if (amount <= currentPrice) {
    return {
      valid: false,
      message: "Bid must be higher than current price"
    };
  }

  return { valid: true };
}

export function getAuctionData(productId: string): Promise<AuctionData> {
  return Promise.resolve({
    productId,
    startPrice: 100,
    currentPrice: 120,
    currentBid: 120,
    minBidIncrement: 5,
    reservePrice: 150,
    reserveMet: false,
    bidCount: 0,
    endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    bids: [],
    status: "active"
  });
}

export function getPriceHistory(productId: string): Promise<PriceHistoryPoint[]> {
  // Generate sample price history
  const now = Date.now();
  const points: PriceHistoryPoint[] = [];

  for (let i = 30; i >= 0; i--) {
    points.push({
      timestamp: new Date(now - i * 24 * 60 * 60 * 1000).toISOString(),
      price: 100 + Math.random() * 20,
      volume: Math.floor(Math.random() * 1000)
    });
  }

  return Promise.resolve(points);
}
