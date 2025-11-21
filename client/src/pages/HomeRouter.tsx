import { useBuyerType } from "@/hooks/useBuyerType";
import { useAuth } from "@/hooks/useAuth";
import { Skeleton } from "@/components/ui/skeleton";
import Home from "@/pages/Home";
import BulkMarketplace from "@/pages/bulk/BulkMarketplace";
import { BulkLayout } from "@/components/bulk/BulkLayout";
import { PublicLayout } from "@/components/layouts/RoleLayouts";

/**
 * HomeRouter
 * 
 * Smart home page router that shows:
 * - Public landing page for non-authenticated users
 * - Retail home for retail buyers
 * - Bulk marketplace for bulk buyers
 */
export default function HomeRouter() {
  const { user, loading: authLoading } = useAuth();
  const { buyerType, isLoading: buyerLoading } = useBuyerType();

  // Show loading while determining auth/buyer type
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

  // Not logged in - show public landing page
  if (!user) {
    return (
      <PublicLayout>
        <Home />
      </PublicLayout>
    );
  }

  // Logged in as bulk buyer - show bulk marketplace
  if (buyerType === "bulk") {
    return (
      <BulkLayout>
        <BulkMarketplace />
      </BulkLayout>
    );
  }

  // Logged in as retail buyer - show public home
  return (
    <PublicLayout>
      <Home />
    </PublicLayout>
  );
}
