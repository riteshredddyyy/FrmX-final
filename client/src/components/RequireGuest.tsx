import { Redirect } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useBuyerContext } from "@/context/BuyerContext";
import { Skeleton } from "@/components/ui/skeleton";

interface RequireGuestProps {
  children: React.ReactNode;
}

/**
 * RequireGuest - Route Guard for Public Pages
 * 
 * Prevents logged-in users from accessing public pages like the landing page.
 * Redirects authenticated users to their appropriate home based on buyer type.
 * 
 * Behavior:
 * - If user is logged in → redirect to /bulk (bulk buyers) or /home (retail buyers)
 * - If user is not logged in → allow access to public page
 * - Shows loading state while checking authentication
 * 
 * Usage:
 * <RequireGuest>
 *   <LandingPage />
 * </RequireGuest>
 */
export function RequireGuest({ children }: RequireGuestProps) {
  const { user, loading: authLoading } = useAuth();
  const { buyerType, isLoading: buyerTypeLoading } = useBuyerContext();

  // Show loading state while checking authentication
  if (authLoading || buyerTypeLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="space-y-4 w-full max-w-md px-4">
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    );
  }

  // If user is logged in, redirect to appropriate home
  if (user) {
    const destination = buyerType === "bulk" ? "/bulk" : "/home";
    return <Redirect to={destination} replace />;
  }

  // User is not logged in, allow access to public page
  return <>{children}</>;
}
