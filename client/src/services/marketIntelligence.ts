/**
 * Market Intelligence Analytics Service
 * Provides advanced market insights, predictions, and trend analysis
 */

import { 
  calculateMomentum, 
  calculateVolatilityIndex, 
  predictPriceDirection 
} from './marketEngine';

export interface MarketInsights {
  topRisers: ProductPerformance[];
  topFallers: ProductPerformance[];
  volatilityIndex: number;
  demandTrend: 'increasing' | 'decreasing' | 'stable';
  tradingVolume: number;
  marketSentiment: 'bullish' | 'bearish' | 'neutral';
  priceHeatmap: HeatmapData[];
}

export interface ProductPerformance {
  id: string;
  name: string;
  price: number;
  change24h: number;
  percentChange24h: number;
  volume: number;
  momentum: number;
}

export interface HeatmapData {
  category: string;
  value: number;
  change: number;
}

export interface PredictionResult {
  direction: 'up' | 'down' | 'neutral';
  confidence: number; // 0-100
  estimatedChange: number; // percentage
  timeframe: string;
  factors: string[];
}

/**
 * Analyze market and generate insights
 */
export function generateMarketInsights(products: any[]): MarketInsights {
  // Calculate performance metrics for each product
  const performances: ProductPerformance[] = products.map(product => {
    const priceHistory = (product.priceHistory as any[]) || [];
    const currentPrice = Number(product.currentPrice || 0);
    const price24hAgo = priceHistory.length > 24 
      ? Number(priceHistory[priceHistory.length - 24].price)
      : currentPrice;
    
    const change24h = currentPrice - price24hAgo;
    const percentChange24h = (change24h / price24hAgo) * 100;
    const momentum = calculateMomentum(priceHistory.map(p => Number(p.price)));

    return {
      id: product.id,
      name: product.name,
      price: currentPrice,
      change24h,
      percentChange24h,
      volume: Math.floor(Math.random() * 10000) + 1000, // Mock volume
      momentum,
    };
  });

  // Sort by performance
  const sortedByChange = [...performances].sort((a, b) => b.percentChange24h - a.percentChange24h);
  
  const topRisers = sortedByChange.slice(0, 5);
  const topFallers = sortedByChange.slice(-5).reverse();

  // Calculate overall volatility
  const avgVolatility = performances.reduce((sum, p) => {
    const history = products.find(prod => prod.id === p.id)?.priceHistory || [];
    return sum + calculateVolatilityIndex(history.map((h: any) => Number(h.price)));
  }, 0) / performances.length;

  // Determine demand trend
  const avgChange = performances.reduce((sum, p) => sum + p.percentChange24h, 0) / performances.length;
  const demandTrend = avgChange > 2 ? 'increasing' : avgChange < -2 ? 'decreasing' : 'stable';

  // Calculate total trading volume
  const tradingVolume = performances.reduce((sum, p) => sum + p.volume, 0);

  // Determine market sentiment
  const positiveMomentum = performances.filter(p => p.momentum > 50).length;
  const sentimentRatio = positiveMomentum / performances.length;
  const marketSentiment = sentimentRatio > 0.6 ? 'bullish' : sentimentRatio < 0.4 ? 'bearish' : 'neutral';

  // Generate category heatmap
  const categories = ['Vegetables', 'Grains', 'Fruits', 'Dairy', 'Pulses'];
  const priceHeatmap: HeatmapData[] = categories.map(category => ({
    category,
    value: 50 + Math.random() * 30,
    change: (Math.random() - 0.5) * 10,
  }));

  return {
    topRisers,
    topFallers,
    volatilityIndex: avgVolatility,
    demandTrend,
    tradingVolume,
    marketSentiment,
    priceHeatmap,
  };
}

/**
 * Predict price movement for a product
 */
export function predictPrice(
  productId: string,
  priceHistory: number[],
  demand: number,
  supply: number
): PredictionResult {
  const direction = predictPriceDirection(priceHistory, demand, supply);
  const momentum = calculateMomentum(priceHistory);
  const volatility = calculateVolatilityIndex(priceHistory);

  // Calculate confidence based on momentum and volatility
  const momentumConfidence = Math.abs(momentum - 50) * 2; // 0-100
  const volatilityPenalty = volatility / 2; // High volatility reduces confidence
  const confidence = Math.max(0, Math.min(100, momentumConfidence - volatilityPenalty));

  // Estimate price change
  const supplyDemandFactor = (demand - supply) * 5;
  const momentumFactor = (momentum - 50) / 10;
  const estimatedChange = supplyDemandFactor + momentumFactor;

  // Identify key factors
  const factors: string[] = [];
  if (Math.abs(demand - supply) > 0.2) {
    factors.push(demand > supply ? 'High demand' : 'Low demand');
  }
  if (momentum > 60) {
    factors.push('Strong upward momentum');
  } else if (momentum < 40) {
    factors.push('Weak momentum');
  }
  if (volatility > 70) {
    factors.push('High volatility');
  }

  return {
    direction,
    confidence,
    estimatedChange,
    timeframe: '24 hours',
    factors: factors.length > 0 ? factors : ['Market conditions stable'],
  };
}

/**
 * Calculate market health score (0-100)
 */
export function calculateMarketHealth(insights: MarketInsights): number {
  let score = 50; // Start neutral

  // Positive factors
  if (insights.demandTrend === 'increasing') score += 15;
  if (insights.marketSentiment === 'bullish') score += 20;
  if (insights.tradingVolume > 50000) score += 10;

  // Negative factors
  if (insights.demandTrend === 'decreasing') score -= 15;
  if (insights.marketSentiment === 'bearish') score -= 20;
  if (insights.volatilityIndex > 70) score -= 15;

  return Math.max(0, Math.min(100, score));
}
