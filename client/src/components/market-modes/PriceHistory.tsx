/**
 * Price History Chart
 * Visualize price changes over time for dynamic pricing
 */

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { PriceHistoryPoint } from '@/services/marketModes';

export interface PriceHistoryChartProps {
  history: PriceHistoryPoint[];
  currentPrice: number;
  className?: string;
}

export function PriceHistoryChart({
  history,
  currentPrice,
  className,
}: PriceHistoryChartProps) {
  if (history.length === 0) {
    return (
      <div className={cn('p-8 text-center text-muted-foreground', className)}>
        No price history available
      </div>
    );
  }

  const chartData = history.map((point) => ({
    time: new Date(point.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    price: point.price,
    volume: point.volume || 0,
  }));

  const firstPrice = history[0].price;
  const priceChange = currentPrice - firstPrice;
  const priceChangePercent = (priceChange / firstPrice) * 100;
  const isPositive = priceChange >= 0;

  const minPrice = Math.min(...history.map((p) => p.price));
  const maxPrice = Math.max(...history.map((p) => p.price));

  return (
    <div className={cn('space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground">
            Price Trend
          </h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl font-bold">
              ₹{currentPrice.toLocaleString()}
            </span>
            <Badge
              variant={isPositive ? 'default' : 'destructive'}
              className={cn(
                'gap-1',
                isPositive
                  ? 'bg-green-500 text-white'
                  : 'bg-red-500 text-white'
              )}
            >
              {isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {isPositive ? '+' : ''}
              {priceChangePercent.toFixed(2)}%
            </Badge>
          </div>
        </div>

        <div className="text-right text-xs text-muted-foreground">
          <div>High: ₹{maxPrice.toLocaleString()}</div>
          <div>Low: ₹{minPrice.toLocaleString()}</div>
        </div>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-48"
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <XAxis
              dataKey="time"
              stroke="#888888"
              fontSize={10}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#888888"
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `₹${value}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
              formatter={(value: number) => [`₹${value}`, 'Price']}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke={isPositive ? '#22c55e' : '#ef4444'}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Recent Events */}
      {history.some((p) => p.reason) && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-muted-foreground">
            Recent Price Changes
          </h4>
          <div className="space-y-1">
            {history
              .filter((p) => p.reason)
              .slice(-3)
              .reverse()
              .map((point, index) => (
                <div
                  key={index}
                  className="text-xs text-muted-foreground flex items-start gap-2"
                >
                  <span className="text-primary">•</span>
                  <span>
                    {new Date(point.timestamp).toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                    : {point.reason}
                  </span>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * Market Mode Selector
 * Switch between different pricing modes
 */
export interface MarketModeSelectorProps {
  currentMode: 'fixed' | 'dynamic' | 'auction';
  onModeChange: (mode: 'fixed' | 'dynamic' | 'auction') => void;
  disabled?: boolean;
  className?: string;
}

export function MarketModeSelector({
  currentMode,
  onModeChange,
  disabled,
  className,
}: MarketModeSelectorProps) {
  const modes = [
    { value: 'fixed' as const, label: 'Fixed Price', icon: '💰' },
    { value: 'dynamic' as const, label: 'Dynamic', icon: '📊' },
    { value: 'auction' as const, label: 'Auction', icon: '🔨' },
  ];

  return (
    <div className={cn('flex gap-2', className)}>
      {modes.map((mode) => (
        <button
          key={mode.value}
          onClick={() => onModeChange(mode.value)}
          disabled={disabled}
          className={cn(
            'flex-1 p-3 rounded-lg border-2 transition-all',
            'hover:border-primary/50 disabled:opacity-50 disabled:cursor-not-allowed',
            currentMode === mode.value
              ? 'border-primary bg-primary/5'
              : 'border-border bg-card'
          )}
        >
          <div className="text-2xl mb-1">{mode.icon}</div>
          <div className="text-sm font-medium">{mode.label}</div>
        </button>
      ))}
    </div>
  );
}
