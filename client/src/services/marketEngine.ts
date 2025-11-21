/**
 * Advanced Market Price Engine
 * Calculates real-time prices using supply/demand dynamics, volatility, seasonality, and events
 */

export interface PriceFactors {
  basePrice: number;
  demand: number; // 0-1 scale
  supply: number; // 0-1 scale
  volatility: number; // 0-1 scale
  seasonality: number; // -0.2 to +0.2 modifier
  eventImpact: number; // -0.3 to +0.3 modifier
  timestamp: number;
}

export interface PriceUpdate {
  price: number;
  change: number;
  percentChange: number;
  timestamp: number;
  volume: number;
}

export interface OrderBookEntry {
  type: 'buy' | 'sell';
  price: number;
  quantity: number;
  timestamp: number;
  buyerId?: string;
}

/**
 * Calculate new market price using advanced formula
 */
export function calculateMarketPrice(factors: PriceFactors): number {
  const {
    basePrice,
    demand,
    supply,
    volatility,
    seasonality,
    eventImpact,
    timestamp,
  } = factors;

  // Supply-demand pressure
  const supplyDemandPressure = (demand - supply) * volatility;
  
  // Time-based micro-movement (hourly fluctuation)
  const hour = new Date(timestamp).getHours();
  const timeMovement = Math.sin(hour / 24 * Math.PI * 2) * 0.02; // ±2%
  
  // Calculate new price
  let newPrice = basePrice * (1 + supplyDemandPressure + timeMovement + seasonality + eventImpact);
  
  // Apply volatility caps (prevent extreme spikes)
  const maxChange = basePrice * 0.15; // Max 15% change
  newPrice = Math.max(basePrice - maxChange, Math.min(basePrice + maxChange, newPrice));
  
  // Ensure positive price
  return Math.max(1, newPrice);
}

/**
 * Get seasonality modifier for a given month and product type
 */
export function getSeasonalityModifier(month: number, productType: string): number {
  // Seasonal curves (example patterns)
  const seasonalPatterns: Record<string, number[]> = {
    tomato: [0.1, 0.05, -0.05, -0.1, -0.15, -0.1, 0, 0.1, 0.15, 0.1, 0.05, 0.1],
    wheat: [-0.1, -0.15, -0.1, 0, 0.1, 0.15, 0.2, 0.15, 0.05, -0.05, -0.1, -0.1],
    rice: [0, -0.05, -0.1, -0.05, 0.05, 0.1, 0.15, 0.1, 0.05, 0, -0.05, 0],
    default: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  };

  const pattern = seasonalPatterns[productType.toLowerCase()] || seasonalPatterns.default;
  return pattern[month] || 0;
}

/**
 * Simulate weather/event impact (stub for future integration)
 */
export function getEventImpact(productId: string, timestamp: number): number {
  // Placeholder: Random events
  const random = Math.sin(timestamp / 1000000) * Math.cos(timestamp / 500000);
  return random * 0.1; // ±10% impact
}

/**
 * Calculate bulk order impact on price
 */
export function calculateBulkImpact(
  currentPrice: number,
  orderQuantity: number,
  availableSupply: number
): number {
  const supplyRatio = orderQuantity / availableSupply;
  const priceImpact = supplyRatio * 0.05; // 5% per 100% of supply
  return currentPrice * (1 + Math.min(priceImpact, 0.2)); // Cap at 20%
}

/**
 * Simulate order book for a product
 */
export function generateOrderBook(
  currentPrice: number,
  volumeMultiplier: number = 1
): OrderBookEntry[] {
  const orders: OrderBookEntry[] = [];
  const now = Date.now();

  // Generate recent buy orders (below current price)
  for (let i = 0; i < 5; i++) {
    orders.push({
      type: 'buy',
      price: currentPrice * (0.95 - i * 0.01),
      quantity: Math.floor(Math.random() * 100 * volumeMultiplier) + 10,
      timestamp: now - Math.random() * 3600000, // Last hour
    });
  }

  // Generate recent sell orders (above current price)
  for (let i = 0; i < 5; i++) {
    orders.push({
      type: 'sell',
      price: currentPrice * (1.05 + i * 0.01),
      quantity: Math.floor(Math.random() * 100 * volumeMultiplier) + 10,
      timestamp: now - Math.random() * 3600000,
    });
  }

  return orders.sort((a, b) => b.timestamp - a.timestamp);
}

/**
 * Calculate price momentum score (0-100)
 */
export function calculateMomentum(priceHistory: number[]): number {
  if (priceHistory.length < 2) return 50;

  const recent = priceHistory.slice(-10);
  const older = priceHistory.slice(-20, -10);

  const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
  const olderAvg = older.reduce((a, b) => a + b, 0) / (older.length || 1);

  const momentum = ((recentAvg - olderAvg) / olderAvg) * 100;
  
  // Normalize to 0-100 scale
  return Math.max(0, Math.min(100, 50 + momentum * 5));
}

/**
 * Predict price direction based on trends
 */
export function predictPriceDirection(
  priceHistory: number[],
  demand: number,
  supply: number
): 'up' | 'down' | 'neutral' {
  const momentum = calculateMomentum(priceHistory);
  const supplyDemandBalance = demand - supply;

  if (momentum > 60 && supplyDemandBalance > 0.1) return 'up';
  if (momentum < 40 && supplyDemandBalance < -0.1) return 'down';
  return 'neutral';
}

/**
 * Calculate volatility index (0-100)
 */
export function calculateVolatilityIndex(priceHistory: number[]): number {
  if (priceHistory.length < 10) return 50;

  const recent = priceHistory.slice(-20);
  const changes = recent.slice(1).map((price, i) => 
    Math.abs((price - recent[i]) / recent[i])
  );

  const avgChange = changes.reduce((a, b) => a + b, 0) / changes.length;
  
  // Normalize to 0-100 scale (assuming 5% avg change = 50 volatility)
  return Math.min(100, avgChange * 1000);
}
