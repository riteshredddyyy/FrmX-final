/**
 * PriceSparkline - Specialized sparkline for price data
 * Shows price trend with up/down coloring
 */

import { Sparkline } from "./Sparkline";

interface PriceSparklineProps {
  priceHistory?: { price: string; timestamp: string }[] | any[];
  data?: any[]; // Alternative prop name for compatibility
  width?: number;
  height?: number;
  className?: string;
  showGrid?: boolean;
  isTrending?: boolean;
}

export function PriceSparkline({
  priceHistory,
  data,
  width = 60,
  height = 20,
  className = "",
  showGrid,
  isTrending
}: PriceSparklineProps) {
  // Support both prop names
  const historyData = data || priceHistory;

  if (!historyData || historyData.length < 2) {
    return null;
  }

  const prices = historyData.map((item) => parseFloat(item.price || item));
  const isUpTrend = isTrending !== undefined ? isTrending : prices[prices.length - 1] >= prices[0];
  const color = isUpTrend ? "#10b981" : "#ef4444";

  return (
    <Sparkline
      data={prices}
      width={width}
      height={height}
      color={color}
      className={className}
    />
  );
}

export default PriceSparkline;
