/**
 * Urgency Timer Component
 * Countdown timers for limited-time offers and flash sales
 */

import { useState, useEffect } from 'react';
import { Clock, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface UrgencyTimerProps {
  endTime: Date | string;
  label?: string;
  showIcon?: boolean;
  variant?: 'default' | 'critical' | 'warning';
  onExpire?: () => void;
  className?: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
}

function calculateTimeRemaining(endTime: Date | string): TimeRemaining {
  const end = typeof endTime === 'string' ? new Date(endTime) : endTime;
  const total = Math.max(0, end.getTime() - Date.now());

  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

export function UrgencyTimer({
  endTime,
  label = 'Ends in',
  showIcon = true,
  variant = 'default',
  onExpire,
  className,
}: UrgencyTimerProps) {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>(
    calculateTimeRemaining(endTime)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const newTime = calculateTimeRemaining(endTime);
      setTimeRemaining(newTime);

      if (newTime.total === 0 && onExpire) {
        onExpire();
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime, onExpire]);

  if (timeRemaining.total === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={cn(
          'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium',
          'bg-destructive/10 text-destructive',
          className
        )}
      >
        <AlertCircle className="h-4 w-4" />
        <span>Offer Expired</span>
      </motion.div>
    );
  }

  const isCritical = timeRemaining.total < 3600000; // Less than 1 hour
  const isWarning = timeRemaining.total < 86400000; // Less than 1 day

  const computedVariant =
    variant === 'default'
      ? isCritical
        ? 'critical'
        : isWarning
        ? 'warning'
        : 'default'
      : variant;

  const variantStyles = {
    default: 'bg-accent/50 text-foreground',
    warning: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300',
    critical: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium',
        variantStyles[computedVariant],
        className
      )}
    >
      {showIcon && (
        <Clock
          className={cn(
            'h-4 w-4',
            computedVariant === 'critical' && 'animate-pulse'
          )}
        />
      )}
      <span className="text-xs opacity-80">{label}</span>
      <div className="flex items-center gap-1 font-mono font-bold">
        <TimeUnit value={timeRemaining.days} label="d" show={timeRemaining.days > 0} />
        <TimeUnit value={timeRemaining.hours} label="h" show={timeRemaining.total >= 3600000} />
        <TimeUnit value={timeRemaining.minutes} label="m" />
        <TimeUnit value={timeRemaining.seconds} label="s" show={isCritical} />
      </div>
    </motion.div>
  );
}

interface TimeUnitProps {
  value: number;
  label: string;
  show?: boolean;
}

function TimeUnit({ value, label, show = true }: TimeUnitProps) {
  if (!show) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 10, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="inline-block min-w-[2ch] text-center"
      >
        {value.toString().padStart(2, '0')}
        <span className="opacity-60 ml-0.5">{label}</span>
      </motion.span>
    </AnimatePresence>
  );
}

/**
 * Flash Sale Badge
 * Animated badge for flash sales
 */
export interface FlashSaleBadgeProps {
  endTime: Date | string;
  discount?: number;
  className?: string;
}

export function FlashSaleBadge({
  endTime,
  discount,
  className,
}: FlashSaleBadgeProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <motion.div
        animate={{
          boxShadow: [
            '0 0 0 0 rgba(239, 68, 68, 0)',
            '0 0 0 8px rgba(239, 68, 68, 0)',
            '0 0 0 0 rgba(239, 68, 68, 0)',
          ],
        }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-lg font-bold"
      >
        <Zap className="h-5 w-5" />
        <span className="text-sm uppercase tracking-wide">Flash Sale</span>
        {discount && <span className="text-lg">-{discount}%</span>}
      </motion.div>
      <UrgencyTimer endTime={endTime} variant="critical" />
    </div>
  );
}

/**
 * Seasonal Badge Component
 * Show peak season indicators
 */
export interface SeasonalBadgeProps {
  season: 'peak' | 'harvest' | 'fresh' | 'premium';
  animated?: boolean;
  className?: string;
}

const seasonConfig = {
  peak: {
    label: 'Peak Season',
    icon: '🌟',
    gradient: 'from-green-500 to-emerald-500',
  },
  harvest: {
    label: 'Fresh Harvest',
    icon: '🌾',
    gradient: 'from-amber-500 to-yellow-500',
  },
  fresh: {
    label: 'Farm Fresh',
    icon: '🌱',
    gradient: 'from-lime-500 to-green-500',
  },
  premium: {
    label: 'Premium Quality',
    icon: '💎',
    gradient: 'from-purple-500 to-pink-500',
  },
};

export function SeasonalBadge({
  season,
  animated = true,
  className,
}: SeasonalBadgeProps) {
  const config = seasonConfig[season];

  const badge = (
    <div
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold',
        `bg-gradient-to-r ${config.gradient} text-white shadow-md`,
        className
      )}
    >
      <span>{config.icon}</span>
      <span>{config.label}</span>
    </div>
  );

  if (!animated) return badge;

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
    >
      {badge}
    </motion.div>
  );
}

// Re-export Zap from lucide-react for FlashSaleBadge
import { Zap } from 'lucide-react';
