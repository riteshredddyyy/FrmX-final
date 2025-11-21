import { ReactNode } from "react";
import { Redirect } from "wouter";
import { useBuyerContext } from "@/context/BuyerContext";
import { Skeleton } from "@/components/ui/skeleton";

interface RequireBulkProps {
  children: ReactNode;
}

/**
 * RequireBulk - Route guard for bulk-only routes
 * 
 * - Redirects retail/personal buyers to /home
 * - Only allows bulk buyers to access
 * - Shows loading skeleton while checking buyer type
 */
export function RequireBulk({ children }: RequireBulkProps) {
  const { buyerType, isLoading } = useBuyerContext();

  // Show loading skeleton while checking buyer type
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  // Redirect retail/personal buyers to home
  if (buyerType !== "bulk") {
    return <Redirect to="/home" replace />;
  }

  // Allow bulk buyers to access
  return <>{children}</>;
}
