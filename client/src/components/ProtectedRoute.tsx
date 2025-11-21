import { ReactNode } from "react";
import { Redirect } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useBuyerContext } from "@/context/BuyerContext";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserRole } from "@/types/auth";

interface ProtectedRouteProps {
  children: ReactNode;
  role?: UserRole;
  requireBulk?: boolean; // For bulk-only routes
  requireRetail?: boolean; // For retail-only routes
}

/**
 * ProtectedRoute - Role-based route protection with intelligent redirects
 * 
 * - Requires authentication
 * - Optionally validates user role
 * - Optionally validates buyer type (for bulk/retail routes)
 * - Shows loading state while auth/buyerType is initializing
 * - Redirects unauthorized users to role-appropriate home
 */
export function ProtectedRoute({ children, role, requireBulk, requireRetail }: ProtectedRouteProps) {
  const { user, loading: authLoading, isTokenExpired } = useAuth();
  const { buyerType, isLoading: buyerLoading } = useBuyerContext();

  // Show loading skeleton while checking auth state or buyer type
  if (authLoading || buyerLoading) {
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
    return <Redirect to="/signin" />;
  }

  // No user - redirect to signin
  if (!user) {
    return <Redirect to="/signin" />;
  }

  // User exists but role doesn't match - redirect to role-appropriate home
  if (role && user.role !== role) {
    if (user.role === "admin") {
      return <Redirect to="/admin/dashboard" />;
    } else if (user.role === "farmer") {
      return <Redirect to="/farmer/dashboard" />;
    } else if (user.role === "buyer") {
      // Redirect buyer to correct marketplace based on buyerType
      return <Redirect to={buyerType === "bulk" ? "/bulk" : "/"} />;
    }
    return <Redirect to="/signin" />;
  }

  // Check buyer type restrictions (only for buyer role)
  if (user.role === "buyer") {
    if (requireBulk && buyerType !== "bulk") {
      return <Redirect to="/home" replace />;
    }
    if (requireRetail && buyerType !== "retail") {
      return <Redirect to="/bulk" replace />;
    }
  }

  // All checks passed - render protected content
  return <>{children}</>;
}
