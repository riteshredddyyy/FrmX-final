/**
 * Market Mode Types
 * Support for fixed, dynamic, and auction pricing modes
 */

export type MarketMode = 'fixed' | 'dynamic' | 'auction' | 'negotiable';

export interface PricingConfig {
  mode: MarketMode;
  basePrice: number;
  currentPrice?: number;
  minPrice?: number;
  maxPrice?: number;
  bidIncrement?: number;
  reservePrice?: number;
  auctionEndTime?: Date;
  priceHistory?: PriceHistoryPoint[];
}

export interface PriceHistoryPoint {
  timestamp: Date;
  price: number;
  volume?: number;
  reason?: string;
}

export interface Bid {
  id: string;
  userId: number;
  userName: string;
  amount: number;
  timestamp: Date;
  status: 'active' | 'outbid' | 'winning' | 'lost' | 'won';
}

export interface AuctionDetails {
  productId: number;
  startTime: Date;
  endTime: Date;
  currentBid: number;
  bidCount: number;
  bids: Bid[];
  minBidIncrement: number;
  reservePrice?: number;
  reserveMet: boolean;
}

/**
 * Calculate price based on market mode
 */
export function calculatePrice(config: PricingConfig): number {
  switch (config.mode) {
    case 'fixed':
      return config.basePrice;

    case 'dynamic':
      return config.currentPrice || config.basePrice;

    case 'auction':
      return config.currentPrice || config.basePrice;

    case 'negotiable':
      return config.basePrice;

    default:
      return config.basePrice;
  }
}

/**
 * Validate bid amount
 */
export function validateBid(
  amount: number,
  currentBid: number,
  minIncrement: number,
  reservePrice?: number
): { valid: boolean; error?: string } {
  if (amount <= currentBid) {
    return {
      valid: false,
      error: `Bid must be higher than current bid of ₹${currentBid}`,
    };
  }

  if (amount < currentBid + minIncrement) {
    return {
      valid: false,
      error: `Minimum bid increment is ₹${minIncrement}`,
    };
  }

  if (reservePrice && amount < reservePrice) {
    return {
      valid: false,
      error: 'Bid does not meet reserve price',
    };
  }

  return { valid: true };
}

/**
 * Get market mode badge properties
 */
export function getMarketModeBadge(mode: MarketMode): {
  label: string;
  variant: 'default' | 'secondary' | 'outline' | 'destructive';
  icon: string;
} {
  switch (mode) {
    case 'fixed':
      return {
        label: 'Fixed Price',
        variant: 'secondary',
        icon: '💰',
      };
    case 'dynamic':
      return {
        label: 'Dynamic Pricing',
        variant: 'default',
        icon: '📊',
      };
    case 'auction':
      return {
        label: 'Auction',
        variant: 'destructive',
        icon: '🔨',
      };
    case 'negotiable':
      return {
        label: 'Negotiable',
        variant: 'outline',
        icon: '💬',
      };
  }
}
