import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PremiumCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
  testId?: string;
}

/**
 * Unified Card Component - matches product card quality
 * Features:
 * - White background with premium gradient
 * - Soft border (slate-200)
 * - Consistent rounded corners
 * - Soft shadow that strengthens on hover
 * - Optional hover scale animation
 * - Even padding throughout
 */
export function PremiumCard({
  children,
  className = '',
  hover = true,
  onClick,
  testId,
}: PremiumCardProps) {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.015 } : {}}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      data-testid={testId}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl bg-gradient-to-br from-white/95 to-slate-50/80 border border-slate-200 shadow-[0_4px_14px_rgba(0,0,0,0.05)] group-hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-200 ease-out ${
        onClick ? 'cursor-pointer' : ''
      } ${className}`}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/50 via-transparent to-transparent pointer-events-none rounded-xl" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

/**
 * Card content wrapper with consistent padding
 */
interface CardContentProps {
  children: ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function CardContent({
  children,
  padding = 'md',
  className = '',
}: CardContentProps) {
  const paddingClass = {
    sm: 'p-4 md:p-5',
    md: 'p-6 md:p-7',
    lg: 'p-8 md:p-10',
  }[padding];

  return <div className={`${paddingClass} ${className}`}>{children}</div>;
}

/**
 * Card header for titles and actions
 */
interface CardHeaderProps {
  title?: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function CardHeader({
  title,
  subtitle,
  action,
  className = '',
}: CardHeaderProps) {
  return (
    <div className={`flex items-start justify-between gap-4 pb-4 border-b border-slate-100 ${className}`}>
      <div className="flex-1 min-w-0">
        {title && <h3 className="text-lg font-semibold text-slate-900">{title}</h3>}
        {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

/**
 * Card footer for actions or metadata
 */
interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`pt-4 border-t border-slate-100 ${className}`}>{children}</div>
  );
}
