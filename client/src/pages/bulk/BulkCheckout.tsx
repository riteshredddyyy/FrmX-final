import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuyerType } from "@/hooks/useBuyerType";

/**
 * BulkCheckout - Checkout flow for bulk orders
 * Includes logistics step for carrier selection
 * TODO: Implement pricing review, logistics quotes, payment
 */
export default function BulkCheckout() {
  const [, setLocation] = useLocation();
  const { requireBulk } = useBuyerType();

  if (!requireBulk("/bulk/market")) return null;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setLocation("/bulk/cart")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </button>

        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Checkout</h1>
          <p className="text-slate-600 mb-8">Checkout flow coming soon.</p>
          
          <Button
            onClick={() => setLocation("/bulk/cart")}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            Back to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
