/**
 * Trust & Safety Components
 * Verified badges, ratings, fraud detection
 */

import { Shield, CheckCircle2, Star, AlertTriangle, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

export type VerificationLevel = 'verified' | 'premium' | 'trusted' | 'unverified';

export interface VerificationBadgeProps {
  level: VerificationLevel;
  userName?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const verificationConfig: Record<
  VerificationLevel,
  {
    label: string;
    icon: React.ElementType;
    color: string;
    bgColor: string;
  }
> = {
  verified: {
    label: 'Verified',
    icon: CheckCircle2,
    color: 'text-blue-600',
    bgColor: 'bg-blue-100 dark:bg-blue-950',
  },
  premium: {
    label: 'Premium Seller',
    icon: Award,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100 dark:bg-purple-950',
  },
  trusted: {
    label: 'Trusted',
    icon: Shield,
    color: 'text-green-600',
    bgColor: 'bg-green-100 dark:bg-green-950',
  },
  unverified: {
    label: 'Unverified',
    icon: AlertTriangle,
    color: 'text-neutral-500',
    bgColor: 'bg-neutral-100 dark:bg-neutral-800',
  },
};

export function VerificationBadge({
  level,
  userName,
  showLabel = true,
  size = 'md',
  className,
}: VerificationBadgeProps) {
  const config = verificationConfig[level];
  const Icon = config.icon;

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5',
  };

  if (!showLabel) {
    return (
      <Icon
        className={cn(iconSizes[size], config.color, className)}
        title={config.label}
      />
    );
  }

  return (
    <Badge
      variant="secondary"
      className={cn(
        'gap-1.5',
        config.bgColor,
        config.color,
        className
      )}
    >
      <Icon className={iconSizes[size]} />
      <span>{userName ? `${userName} - ${config.label}` : config.label}</span>
    </Badge>
  );
}

/**
 * Trust Score Component
 * Display seller/buyer trust score
 */
export interface TrustScoreProps {
  score: number; // 0-100
  totalTransactions: number;
  positiveReviews: number;
  responseTime?: string;
  className?: string;
}

export function TrustScore({
  score,
  totalTransactions,
  positiveReviews,
  responseTime,
  className,
}: TrustScoreProps) {
  const getScoreColor = (score: number): string => {
    if (score >= 90) return 'text-green-600';
    if (score >= 75) return 'text-blue-600';
    if (score >= 60) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number): string => {
    if (score >= 90) return 'from-green-500 to-emerald-500';
    if (score >= 75) return 'from-blue-500 to-cyan-500';
    if (score >= 60) return 'from-orange-500 to-yellow-500';
    return 'from-red-500 to-pink-500';
  };

  const positivePercent =
    totalTransactions > 0
      ? Math.round((positiveReviews / totalTransactions) * 100)
      : 0;

  return (
    <div className={cn('space-y-4', className)}>
      {/* Score Display */}
      <div className="flex items-center gap-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
          className={cn(
            'flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br',
            getScoreBgColor(score)
          )}
        >
          <div className="text-center text-white">
            <div className="text-2xl font-bold">{score}</div>
            <div className="text-[10px] opacity-90">Trust</div>
          </div>
        </motion.div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Shield className={cn('h-5 w-5', getScoreColor(score))} />
            <span className={cn('text-lg font-bold', getScoreColor(score))}>
              {score >= 90
                ? 'Excellent'
                : score >= 75
                ? 'Good'
                : score >= 60
                ? 'Fair'
                : 'Poor'}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            Based on {totalTransactions} transactions
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 bg-accent/30 rounded-lg">
          <div className="text-xs text-muted-foreground mb-1">
            Positive Reviews
          </div>
          <div className="text-lg font-bold">{positivePercent}%</div>
        </div>
        {responseTime && (
          <div className="p-3 bg-accent/30 rounded-lg">
            <div className="text-xs text-muted-foreground mb-1">
              Response Time
            </div>
            <div className="text-lg font-bold">{responseTime}</div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Rating Display Component
 * Show star ratings with breakdown
 */
export interface RatingDisplayProps {
  averageRating: number; // 0-5
  totalReviews: number;
  ratingBreakdown?: {
    5: number;
    4: number;
    3: number;
    2: number;
    1: number;
  };
  showBreakdown?: boolean;
  className?: string;
}

export function RatingDisplay({
  averageRating,
  totalReviews,
  ratingBreakdown,
  showBreakdown = true,
  className,
}: RatingDisplayProps) {
  return (
    <div className={cn('space-y-4', className)}>
      {/* Average Rating */}
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-4xl font-bold">{averageRating.toFixed(1)}</div>
          <div className="flex gap-0.5 mt-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={cn(
                  'h-4 w-4',
                  star <= Math.round(averageRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                )}
              />
            ))}
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {totalReviews} reviews
          </div>
        </div>

        {/* Rating Breakdown */}
        {showBreakdown && ratingBreakdown && (
          <div className="flex-1 space-y-1">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center gap-2 text-xs">
                <span className="w-8 text-muted-foreground">{rating}★</span>
                <Progress
                  value={
                    totalReviews > 0
                      ? (ratingBreakdown[rating as keyof typeof ratingBreakdown] /
                          totalReviews) *
                        100
                      : 0
                  }
                  className="h-2 flex-1"
                />
                <span className="w-10 text-right text-muted-foreground">
                  {ratingBreakdown[rating as keyof typeof ratingBreakdown]}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Fraud Alert Component
 * Warning for suspicious activity
 */
export interface FraudAlertProps {
  severity: 'low' | 'medium' | 'high';
  message: string;
  recommendations?: string[];
  className?: string;
}

export function FraudAlert({
  severity,
  message,
  recommendations = [],
  className,
}: FraudAlertProps) {
  const severityConfig = {
    low: {
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/20',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      iconColor: 'text-yellow-600',
    },
    medium: {
      bgColor: 'bg-orange-50 dark:bg-orange-950/20',
      borderColor: 'border-orange-200 dark:border-orange-800',
      iconColor: 'text-orange-600',
    },
    high: {
      bgColor: 'bg-red-50 dark:bg-red-950/20',
      borderColor: 'border-red-200 dark:border-red-800',
      iconColor: 'text-red-600',
    },
  };

  const config = severityConfig[severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'p-4 rounded-lg border',
        config.bgColor,
        config.borderColor,
        className
      )}
    >
      <div className="flex gap-3">
        <AlertTriangle className={cn('h-5 w-5 flex-shrink-0', config.iconColor)} />
        <div className="flex-1 space-y-2">
          <div className="font-medium">{message}</div>
          {recommendations.length > 0 && (
            <ul className="text-sm text-muted-foreground space-y-1">
              {recommendations.map((rec, index) => (
                <li key={index} className="flex items-start gap-1.5">
                  <span className="text-primary mt-0.5">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  );
}
