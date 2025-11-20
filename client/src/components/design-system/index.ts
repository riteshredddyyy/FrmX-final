/**
 * FrmX Design System - Component Library
 * 
 * Central export for all design system components
 */

// Tokens
export * from "./tokens";

// Core Components
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./Card";
export type { CardProps } from "./Card";

export { Button } from "./Button";
export type { ButtonProps } from "./Button";

export { Input, Textarea } from "./Input";
export type { InputProps, TextareaProps } from "./Input";

export { Badge } from "./Badge";
export type { BadgeProps } from "./Badge";

// Layout Components
export { PageHeader, SectionHeader } from "./PageHeader";
export type { PageHeaderProps, SectionHeaderProps } from "./PageHeader";

// Data Display
export { StatCard, MetricRow } from "./StatCard";
export type { StatCardProps, MetricRowProps } from "./StatCard";

// Feedback
export {
  Skeleton,
  CardSkeleton,
  TableSkeleton,
  GridSkeleton,
  DashboardSkeleton,
} from "./Skeleton";
export type { SkeletonProps } from "./Skeleton";

export {
  EmptyState,
  EmptyOrders,
  EmptyProducts,
  EmptySearchResults,
  EmptyCart,
  EmptyListings,
  EmptyData,
} from "./EmptyState";
export type { EmptyStateProps } from "./EmptyState";
