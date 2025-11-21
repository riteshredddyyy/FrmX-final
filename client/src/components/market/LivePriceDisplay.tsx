/**
 * Real-time Price Display Component
 * Shows live price with flash animations and update indicators
 */

import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react';
import { useMarketData, usePriceFlash, useTimeSinceUpdate } from '@/hooks/useMarketData';
import { cn } from '@/lib/utils';

interface LivePriceDisplayProps {
  productId: string;
  initialPrice: number;
  showTrend?: boolean;
  showUpdateTime?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function LivePriceDisplay({
  productId,
  initialPrice,
  showTrend = true,
  showUpdateTime = true,
  size = 'md',
  className,
}: LivePriceDisplayProps) {
  const marketData = useMarketData({ productId, enabled: true });
  const flashState = usePriceFlash(marketData.currentPrice || initialPrice);
  const timeAgo = useTimeSinceUpdate(marketData.lastUpdate);

  const price = marketData.currentPrice || initialPrice;
  const change = marketData.change || 0;
  const percentChange = marketData.percentChange || 0;

  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const flashColors = {
    up: 'bg-emerald-500/20 border-emerald-500',
    down: 'bg-red-500/20 border-red-500',
    neutral: 'bg-transparent border-transparent',
  };

  return (
    <div className={cn('relative', className)}>
      <motion.div
        className={cn(
          'inline-flex items-center gap-3 px-4 py-2 rounded-xl border-2 transition-all duration-300',
          flashColors[flashState]
        )}
        animate={{
          scale: flashState !== 'neutral' ? [1, 1.05, 1] : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Price */}
        <motion.div
          className={cn(
            'font-bold text-slate-900',
            sizeClasses[size]
          )}
          key={price}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          ₹{price.toFixed(2)}
        </motion.div>

        {/* Change Indicator */}
        {showTrend && Math.abs(percentChange) > 0.01 && (
          <motion.div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold',
              percentChange > 0
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-red-100 text-red-700'
            )}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {percentChange > 0 ? (
              <TrendingUp className="w-3 h-3" />
            ) : percentChange < 0 ? (
              <TrendingDown className="w-3 h-3" />
            ) : (
              <Minus className="w-3 h-3" />
            )}
            <span>
              {Math.abs(percentChange).toFixed(2)}%
            </span>
          </motion.div>
        )}

        {/* Live Indicator */}
        {marketData.isLive && (
          <motion.div
            className="flex items-center gap-1.5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-2 h-2 bg-emerald-500 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <span className="text-xs font-medium text-emerald-600">Live</span>
          </motion.div>
        )}
      </motion.div>

      {/* Update Time */}
      {showUpdateTime && (
        <motion.div
          className="flex items-center gap-1 mt-2 text-xs text-slate-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Clock className="w-3 h-3" />
          <span>Updated {timeAgo}</span>
        </motion.div>
      )}
    </div>
  );
}
