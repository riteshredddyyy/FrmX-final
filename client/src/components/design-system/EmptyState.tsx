import * as React from "react";
import { cn } from "@/lib/utils";
import { PackageOpen, Search, ShoppingCart, FileQuestion, Inbox } from "lucide-react";
import { Button } from "./Button";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

/**
 * EmptyState Component - FrmX Design System
 * 
 * Used when there's no data to display:
 * - No orders
 * - No products
 * - No search results
 * - Empty cart
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center py-16 px-4 text-center", className)}>
      <div className="mb-4 text-slate-400">
        {icon || <Inbox className="w-16 h-16" />}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-slate-600 max-w-md mb-6">{description}</p>
      )}
      {action && (
        <Button onClick={action.onClick} variant="primary">
          {action.label}
        </Button>
      )}
    </div>
  );
}

/**
 * Pre-built Empty State Variants
 */
export function EmptyOrders({ onBrowse }: { onBrowse?: () => void }) {
  return (
    <EmptyState
      icon={<PackageOpen className="w-16 h-16" />}
      title="No orders yet"
      description="You haven't placed any orders. Browse our marketplace to find fresh produce from local farms."
      action={
        onBrowse
          ? {
              label: "Browse Marketplace",
              onClick: onBrowse,
            }
          : undefined
      }
    />
  );
}

export function EmptyProducts() {
  return (
    <EmptyState
      icon={<Inbox className="w-16 h-16" />}
      title="No products available"
      description="There are currently no products listed. Check back soon!"
    />
  );
}

export function EmptySearchResults({ query }: { query?: string }) {
  return (
    <EmptyState
      icon={<Search className="w-16 h-16" />}
      title="No results found"
      description={
        query
          ? `We couldn't find any products matching "${query}". Try different keywords.`
          : "No products match your search criteria."
      }
    />
  );
}

export function EmptyCart({ onBrowse }: { onBrowse?: () => void }) {
  return (
    <EmptyState
      icon={<ShoppingCart className="w-16 h-16" />}
      title="Your cart is empty"
      description="Add some fresh produce to your cart to get started."
      action={
        onBrowse
          ? {
              label: "Start Shopping",
              onClick: onBrowse,
            }
          : undefined
      }
    />
  );
}

export function EmptyListings({ onCreate }: { onCreate?: () => void }) {
  return (
    <EmptyState
      icon={<PackageOpen className="w-16 h-16" />}
      title="No listings yet"
      description="Create your first listing to start selling your produce."
      action={
        onCreate
          ? {
              label: "Create Listing",
              onClick: onCreate,
            }
          : undefined
      }
    />
  );
}

export function EmptyData({ message }: { message?: string }) {
  return (
    <EmptyState
      icon={<FileQuestion className="w-16 h-16" />}
      title="No data available"
      description={message || "There's no data to display at this time."}
    />
  );
}
