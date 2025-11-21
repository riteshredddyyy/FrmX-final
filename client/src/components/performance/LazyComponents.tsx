/**
 * Lazy Image Component
 * Optimized image loading with blur placeholder and intersection observer
 */

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useIntersectionObserver } from '@/hooks/usePerformance';
import { cn } from '@/lib/utils';

export interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  blurDataURL?: string;
  aspectRatio?: string;
  onLoad?: () => void;
  priority?: boolean;
}

export function LazyImage({
  src,
  alt,
  className,
  blurDataURL,
  aspectRatio = '1/1',
  onLoad,
  priority = false,
}: LazyImageProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(
    priority ? src : blurDataURL || null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const { targetRef, hasIntersected } = useIntersectionObserver({
    threshold: 0.01,
    rootMargin: '100px',
  });

  useEffect(() => {
    if (priority || hasIntersected) {
      const img = new Image();

      img.onload = () => {
        setImageSrc(src);
        setIsLoading(false);
        onLoad?.();
      };

      img.onerror = () => {
        setHasError(true);
        setIsLoading(false);
      };

      img.src = src;
    }
  }, [src, hasIntersected, priority, onLoad]);

  if (hasError) {
    return (
      <div
        ref={targetRef as any}
        className={cn(
          'flex items-center justify-center bg-muted text-muted-foreground',
          className
        )}
        style={{ aspectRatio }}
      >
        <span className="text-sm">Failed to load</span>
      </div>
    );
  }

  return (
    <div
      ref={targetRef as any}
      className={cn('relative overflow-hidden', className)}
      style={{ aspectRatio }}
    >
      {/* Blur Placeholder */}
      {blurDataURL && isLoading && (
        <img
          src={blurDataURL}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-lg scale-110"
        />
      )}

      {/* Skeleton Loader */}
      {!blurDataURL && isLoading && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}

      {/* Actual Image */}
      {imageSrc && (
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: isLoading ? 0 : 1 }}
          transition={{ duration: 0.3 }}
          src={imageSrc}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          loading={priority ? 'eager' : 'lazy'}
        />
      )}
    </div>
  );
}

/**
 * Virtual List Component
 * Efficiently render large lists with virtual scrolling
 */
export interface VirtualListProps<T> {
  items: T[];
  itemHeight: number;
  containerHeight: number;
  overscan?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function VirtualList<T>({
  items,
  itemHeight,
  containerHeight,
  overscan = 5,
  renderItem,
  className,
}: VirtualListProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const endIndex = Math.min(
    items.length - 1,
    Math.ceil((scrollTop + containerHeight) / itemHeight) + overscan
  );

  const visibleItems = items.slice(startIndex, endIndex + 1);

  return (
    <div
      className={cn('overflow-auto', className)}
      style={{ height: containerHeight }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
    >
      <div style={{ height: totalHeight, position: 'relative' }}>
        {visibleItems.map((item, i) => {
          const index = startIndex + i;
          return (
            <div
              key={index}
              style={{
                position: 'absolute',
                top: index * itemHeight,
                height: itemHeight,
                width: '100%',
              }}
            >
              {renderItem(item, index)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Code Splitting Boundary
 * Lazy load components with suspense
 */
export interface CodeSplitBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function CodeSplitBoundary({
  children,
  fallback = (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
  ),
}: CodeSplitBoundaryProps) {
  return (
    <React.Suspense fallback={fallback}>
      {children}
    </React.Suspense>
  );
}

// Re-export React for Suspense
import React from 'react';
