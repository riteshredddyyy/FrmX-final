import { motion } from "framer-motion";

export function ProductCardSkeleton() {
  return (
    <motion.div
      className="h-full rounded-2xl bg-white p-5 shadow-sm border border-slate-200/50"
      animate={{ opacity: [0.6, 1, 0.6] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      {/* Image skeleton */}
      <div className="relative mb-4 overflow-hidden rounded-xl bg-slate-200 h-48 animate-pulse" />

      {/* Title skeleton */}
      <div className="mb-2 h-4 bg-slate-200 rounded w-3/4 animate-pulse" />

      {/* Description skeleton */}
      <div className="mb-3 space-y-2">
        <div className="h-3 bg-slate-200 rounded w-full animate-pulse" />
        <div className="h-3 bg-slate-200 rounded w-5/6 animate-pulse" />
      </div>

      {/* Price and quantity skeleton */}
      <div className="flex items-center justify-between mb-3">
        <div className="space-y-1">
          <div className="h-2 bg-slate-200 rounded w-12 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-16 animate-pulse" />
        </div>
        <div className="text-right space-y-1">
          <div className="h-2 bg-slate-200 rounded w-12 animate-pulse" />
          <div className="h-4 bg-slate-200 rounded w-16 animate-pulse" />
        </div>
      </div>

      {/* Button skeleton */}
      <div className="w-full h-10 rounded-lg bg-slate-200 animate-pulse" />
    </motion.div>
  );
}

export function GridSkeletonLoader({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  );
}
