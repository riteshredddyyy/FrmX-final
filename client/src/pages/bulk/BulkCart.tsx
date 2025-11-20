import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuyerType } from "@/hooks/useBuyerType";

/**
 * BulkCart - Shopping cart for bulk buyers
 * TODO: Implement full cart functionality with mixed items support
 */
export default function BulkCart() {
  const [, setLocation] = useLocation();
  const { requireBulk } = useBuyerType();

  if (!requireBulk("/bulk/market")) return null;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setLocation("/bulk/market")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>

        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Your Cart</h1>
          <p className="text-slate-600 mb-8">Cart is empty. Add items from the marketplace.</p>
          
          <Button
            onClick={() => setLocation("/bulk/market")}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            Continue Shopping
          </Button>
        </div>
      </div>
    </div>
  );
}
