/**
 * Momentum Tag Component
 * Show trending indicators for fast-moving products
 */

import { TrendingUp, Flame, Zap, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export type MomentumLevel = 'rising' | 'hot' | 'trending' | 'viral';

export interface MomentumTagProps {
  level: MomentumLevel;
  showIcon?: boolean;
  animated?: boolean;
  className?: string;
}

const momentumConfig: Record<
  MomentumLevel,
  {
    label: string;
    icon: React.ElementType;
    gradient: string;
    textColor: string;
  }
> = {
  rising: {
    label: 'Rising Fast',
    icon: ArrowUp,
    gradient: 'from-blue-500 to-cyan-500',
    textColor: 'text-blue-700 dark:text-blue-300',
  },
  hot: {
    label: 'Hot Deal',
    icon: Flame,
    gradient: 'from-orange-500 to-red-500',
    textColor: 'text-orange-700 dark:text-orange-300',
  },
  trending: {
    label: 'Trending',
    icon: TrendingUp,
    gradient: 'from-purple-500 to-pink-500',
    textColor: 'text-purple-700 dark:text-purple-300',
  },
  viral: {
    label: 'Going Viral',
    icon: Zap,
    gradient: 'from-yellow-500 to-orange-500',
    textColor: 'text-yellow-700 dark:text-yellow-300',
  },
};

export function MomentumTag({
  level,
  showIcon = true,
  animated = true,
  className,
}: MomentumTagProps) {
  const config = momentumConfig[level];
  const Icon = config.icon;

  const content = (
    <Badge
      variant="secondary"
      className={cn(
        'gap-1.5 px-2.5 py-1 font-semibold text-xs border-0',
        `bg-gradient-to-r ${config.gradient}`,
        'text-white shadow-lg',
        className
      )}
    >
      {showIcon && <Icon className="h-3.5 w-3.5" />}
      <span>{config.label}</span>
    </Badge>
  );

  if (!animated) return content;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
    >
      {content}
    </motion.div>
  );
}

/**
 * Calculate momentum level based on metrics
 */
export function calculateMomentum(
  viewCount: number,
  viewGrowth: number,
  orderCount: number,
  timeOnMarket: number // in days
): MomentumLevel | null {
  const viewsPerDay = viewCount / Math.max(timeOnMarket, 1);
  const recentGrowth = viewGrowth; // percentage growth in last 24h

  if (viewsPerDay > 500 && recentGrowth > 100) return 'viral';
  if (viewsPerDay > 200 && recentGrowth > 50) return 'trending';
  if (orderCount > 20 && recentGrowth > 30) return 'hot';
  if (recentGrowth > 20) return 'rising';

  return null;
}

/**
 * Stock Alert Component
 * Show stock level warnings
 */
export interface StockAlertProps {
  stockLevel: number;
  threshold?: number;
  className?: string;
}

export function StockAlert({
  stockLevel,
  threshold = 10,
  className,
}: StockAlertProps) {
  if (stockLevel > threshold) return null;

  const isCritical = stockLevel <= 3;
  const isLow = stockLevel <= threshold;

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium',
        isCritical
          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
          : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
        className
      )}
    >
      {isCritical && (
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-1.5 rounded-full bg-red-500"
        />
      )}
      <span>
        {isCritical
          ? `Only ${stockLevel} left!`
          : `Low stock - ${stockLevel} remaining`}
      </span>
    </motion.div>
  );
}
