/**
 * Shimmer Skeleton Loader
 * Premium loading state with shimmer animation
 */

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ShimmerLoaderProps {
  variant?: 'text' | 'card' | 'avatar' | 'button' | 'chart';
  className?: string;
  count?: number;
}

export function ShimmerLoader({ 
  variant = 'text', 
  className,
  count = 1 
}: ShimmerLoaderProps) {
  const variants = {
    text: 'h-4 w-full rounded',
    card: 'h-64 w-full rounded-xl',
    avatar: 'h-12 w-12 rounded-full',
    button: 'h-10 w-32 rounded-xl',
    chart: 'h-80 w-full rounded-xl',
  };

  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className={cn(
            'relative overflow-hidden bg-slate-200',
            variants[variant],
            className
          )}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        </div>
      ))}
    </>
  );
}

/**
 * Product Card Skeleton
 */
export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
      <ShimmerLoader variant="card" className="h-48" />
      <ShimmerLoader variant="text" className="w-3/4" />
      <ShimmerLoader variant="text" className="w-1/2" />
      <div className="flex gap-2">
        <ShimmerLoader variant="button" />
        <ShimmerLoader variant="button" />
      </div>
    </div>
  );
}

/**
 * Table Skeleton
 */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="flex gap-4">
          <ShimmerLoader variant="text" className="flex-1" />
          <ShimmerLoader variant="text" className="flex-1" />
          <ShimmerLoader variant="text" className="w-24" />
        </div>
      ))}
    </div>
  );
}
