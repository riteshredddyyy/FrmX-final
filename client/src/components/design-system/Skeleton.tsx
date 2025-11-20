import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * SkeletonLoader Component - FrmX Design System
 * 
 * Loading placeholder with shimmer animation
 */
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "circle" | "text";
}

export function Skeleton({ className, variant = "default", ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse bg-slate-200",
        variant === "circle" && "rounded-full",
        variant === "text" && "h-4 rounded",
        variant === "default" && "rounded-lg",
        className
      )}
      {...props}
    />
  );
}

/**
 * Card Skeleton - For loading cards
 */
export function CardSkeleton() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Skeleton className="h-48 w-full mb-4" />
      <Skeleton variant="text" className="h-6 w-3/4 mb-2" />
      <Skeleton variant="text" className="h-4 w-full mb-2" />
      <Skeleton variant="text" className="h-4 w-2/3" />
      <div className="flex items-center gap-2 mt-4">
        <Skeleton className="h-10 w-24" />
        <Skeleton className="h-10 flex-1" />
      </div>
    </div>
  );
}

/**
 * Table Skeleton - For loading tables
 */
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-slate-200">
          <Skeleton className="h-12 w-12" />
          <div className="flex-1 space-y-2">
            <Skeleton variant="text" className="h-4 w-1/3" />
            <Skeleton variant="text" className="h-3 w-1/2" />
          </div>
          <Skeleton className="h-8 w-20" />
        </div>
      ))}
    </div>
  );
}

/**
 * Grid Skeleton - For loading product grids
 */
export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

/**
 * Dashboard Skeleton - For loading dashboards
 */
export function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-10 w-64" />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-slate-200 bg-white p-6">
            <Skeleton variant="text" className="h-4 w-24 mb-4" />
            <Skeleton className="h-8 w-32 mb-2" />
            <Skeleton variant="text" className="h-3 w-20" />
          </div>
        ))}
      </div>
      
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <Skeleton className="h-6 w-48 mb-6" />
        <Skeleton className="h-80 w-full" />
      </div>
    </div>
  );
}
