/**
 * View Counter Component
 * Display real-time view counts with social proof
 */

import { useState, useEffect } from 'react';
import { Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ViewCounterProps {
  productId: number;
  initialViews?: number;
  showLiveIndicator?: boolean;
  className?: string;
}

export function ViewCounter({
  productId,
  initialViews = 0,
  showLiveIndicator = true,
  className,
}: ViewCounterProps) {
  const [views, setViews] = useState(initialViews);
  const [recentViews, setRecentViews] = useState(0);
  const [showPulse, setShowPulse] = useState(false);

  useEffect(() => {
    // Simulate view tracking
    const trackView = async () => {
      try {
        // In production: await fetch(`/api/products/${productId}/view`, { method: 'POST' });
        setViews((prev) => prev + 1);
      } catch (error) {
        console.error('Failed to track view:', error);
      }
    };

    trackView();

    // Simulate live view updates
    const interval = setInterval(() => {
      const increment = Math.random() > 0.7 ? Math.floor(Math.random() * 3) + 1 : 0;
      if (increment > 0) {
        setViews((prev) => prev + increment);
        setRecentViews(increment);
        setShowPulse(true);
        setTimeout(() => {
          setShowPulse(false);
          setRecentViews(0);
        }, 2000);
      }
    }, 8000 + Math.random() * 7000);

    return () => clearInterval(interval);
  }, [productId]);

  const formatViews = (count: number): string => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <div className="relative">
        <Eye className={cn('h-4 w-4 text-muted-foreground', showPulse && 'text-primary')} />
        {showLiveIndicator && showPulse && (
          <motion.div
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 rounded-full bg-primary"
          />
        )}
      </div>

      <div className="flex items-center gap-1">
        <motion.span
          key={views}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="text-sm font-medium text-muted-foreground"
        >
          {formatViews(views)}
        </motion.span>

        <AnimatePresence>
          {recentViews > 0 && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs font-medium text-primary"
            >
              +{recentViews}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * Watching Now Component
 * Show how many users are currently viewing
 */
export interface WatchingNowProps {
  productId: number;
  className?: string;
}

export function WatchingNow({ productId, className }: WatchingNowProps) {
  const [watching, setWatching] = useState(0);

  useEffect(() => {
    // Simulate real-time watchers (in production: WebSocket)
    const baseWatching = Math.floor(Math.random() * 12) + 3;
    setWatching(baseWatching);

    const interval = setInterval(() => {
      const change = Math.floor(Math.random() * 5) - 2;
      setWatching((prev) => Math.max(1, prev + change));
    }, 5000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, [productId]);

  if (watching < 3) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium',
        className
      )}
    >
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-1.5 h-1.5 rounded-full bg-primary"
      />
      <span>{watching} watching now</span>
    </motion.div>
  );
}
