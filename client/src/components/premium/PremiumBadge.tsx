import { ReactNode } from 'react';
import { motion } from 'framer-motion';

type BadgeVariant = 'success' | 'danger' | 'warning' | 'neutral' | 'info';

interface PremiumBadgeProps {
  variant: BadgeVariant;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  animated?: boolean;
}

/**
 * Unified Badge Component - consistent styling across the app
 * - Light pill shapes
 * - Soft shadows
 * - Multiple variants (success, danger, warning, neutral, info)
 */
export function PremiumBadge({
  variant,
  children,
  className = '',
  icon,
  animated = false,
}: PremiumBadgeProps) {
  const variants = {
    success: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
    },
    danger: {
      bg: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200',
    },
    warning: {
      bg: 'bg-amber-50',
      text: 'text-amber-700',
      border: 'border-amber-200',
    },
    neutral: {
      bg: 'bg-slate-50',
      text: 'text-slate-700',
      border: 'border-slate-200',
    },
    info: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
    },
  };

  const colors = variants[variant];

  const content = (
    <div
      className={`
        inline-flex items-center gap-1.5
        px-3 py-1.5 rounded-full
        text-xs font-semibold
        border
        shadow-sm
        ${colors.bg}
        ${colors.text}
        ${colors.border}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
    </div>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {content}
      </motion.div>
    );
  }

  return content;
}

/**
 * Status badge - specifically for status indicators (Available, Out of Stock, etc.)
 */
interface StatusBadgeProps {
  status: 'available' | 'unavailable' | 'pending' | 'active' | 'inactive';
  label?: string;
  className?: string;
}

export function StatusBadge({
  status,
  label,
  className = '',
}: StatusBadgeProps) {
  const statusConfig = {
    available: {
      variant: 'success' as BadgeVariant,
      defaultLabel: 'Available',
    },
    unavailable: {
      variant: 'danger' as BadgeVariant,
      defaultLabel: 'Out of Stock',
    },
    pending: {
      variant: 'warning' as BadgeVariant,
      defaultLabel: 'Pending',
    },
    active: {
      variant: 'success' as BadgeVariant,
      defaultLabel: 'Active',
    },
    inactive: {
      variant: 'neutral' as BadgeVariant,
      defaultLabel: 'Inactive',
    },
  };

  const config = statusConfig[status];

  return (
    <PremiumBadge variant={config.variant} className={className}>
      {label || config.defaultLabel}
    </PremiumBadge>
  );
}

/**
 * Percentage change badge - for price/trend indicators
 */
interface PercentBadgeProps {
  value: number;
  prefix?: string;
  className?: string;
  icon?: ReactNode;
}

export function PercentBadge({
  value,
  prefix = '',
  className = '',
  icon,
}: PercentBadgeProps) {
  const variant = value > 0 ? 'success' : value < 0 ? 'danger' : 'neutral';
  const displayValue = `${prefix}${value > 0 ? '+' : ''}${value.toFixed(1)}%`;

  return (
    <PremiumBadge variant={variant} className={className} icon={icon}>
      {displayValue}
    </PremiumBadge>
  );
}
