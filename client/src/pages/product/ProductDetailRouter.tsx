import { useBuyerType } from "@/hooks/useBuyerType";
import { Skeleton } from "@/components/ui/skeleton";
import BulkProductDetail from "@/pages/bulk/BulkProductDetail";
import ProductDetailRetail from "./ProductDetailRetail";

/**
 * ProductDetailRouter
 * 
 * Clean separation router that detects buyer type and renders
 * completely different product detail pages for bulk vs retail buyers.
 * 
 * Uses the redesigned BulkProductDetail from /pages/bulk/
 */
export default function ProductDetailRouter() {
  const { buyerType, isLoading } = useBuyerType();

  // Show loading state while buyer type is being determined
  if (isLoading) {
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

  // Route to appropriate buyer-specific page
  if (buyerType === "bulk") {
    return <BulkProductDetail />;
  }

  return <ProductDetailRetail />;
}
