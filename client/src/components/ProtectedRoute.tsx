import { ReactNode } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserRole } from "@/types/auth";
import type { BuyerType } from "@/../../shared/schema";

interface ProtectedRouteProps {
  children: ReactNode;
  role?: UserRole;
  buyerType?: BuyerType; // Optional: check buyer type for bulk routes
}

/**
 * ProtectedRoute - Role-based route protection with intelligent redirects
 * 
 * - Requires authentication
 * - Optionally validates user role
 * - Optionally validates buyer type (for bulk routes)
 * - Redirects unauthorized users to role-appropriate home:
 *   * Admin -> /admin/dashboard
 *   * Farmer -> /farmer/dashboard
 *   * Bulk buyer -> /bulk/market
 *   * Small buyer -> /marketplace
 *   * Unauthenticated -> /login
 */
export function ProtectedRoute({ children, role, buyerType }: ProtectedRouteProps) {
  const { user, loading, isTokenExpired } = useAuth();

  // Show loading skeleton while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  // Check if token is expired
  if (user && isTokenExpired()) {
    return <Redirect to="/login" />;
  }

  // No user - redirect to login
  if (!user) {
    return <Redirect to="/login" />;
  }

  // User exists but role doesn't match - redirect to role-appropriate home
  if (role && user.role !== role) {
    if (user.role === "admin") {
      return <Redirect to="/admin/dashboard" />;
    } else if (user.role === "farmer") {
      return <Redirect to="/farmer/dashboard" />;
    } else if (user.role === "buyer") {
      return <Redirect to="/marketplace" />;
    }
    return <Redirect to="/login" />;
  }

  // Check buyer type if specified (for bulk-only routes)
  if (buyerType && user.buyerType !== buyerType) {
    // Redirect to appropriate marketplace based on buyer type
    if (user.buyerType === "bulk") {
      return <Redirect to="/bulk/market" />;
    } else {
      return <Redirect to="/marketplace" />;
    }
  }

  // All checks passed - render protected content
  return <>{children}</>;
}
