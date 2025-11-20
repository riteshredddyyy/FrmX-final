import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShoppingCart,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Truck,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuyerType } from "@/hooks/useBuyerType";
import { resolveProductImage } from "@/lib/resolveProductImage";
import MiniChart from "@/components/MiniChart";
import { GridSkeletonLoader } from "@/components/SkeletonLoader";
import { computeProductPrice, MIN_BULK_QUANTITY, formatBulkPrice } from "@/lib/bulkPricingEngine";

/**
 * BulkProductDetail
 * 
 * Detailed product view for bulk buyers.
 * Shows comprehensive pricing, logistics info, inventory, and add-to-cart flow.
 * Enforces 150 kg minimum and displays formatted bulk pricing.
 */
export default function BulkProductDetail() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { requireBulk } = useBuyerType();
  const [quantity, setQuantity] = useState(150); // Default to min bulk qty
  const [error, setError] = useState<string>("");

  // Guard: ensure bulk buyer
  if (!requireBulk("/bulk/market")) return null;

  // Fetch product details
  const { data: product, isLoading, error: queryError } = useQuery({
    queryKey: ["produce", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/produce/${params.id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      return res.json();
    },
  });

  // Compute bulk pricing
  const pricing = product
    ? computeProductPrice(product, quantity, "bulk")
    : null;

  // Handle quantity change
  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.max(0, parseInt(e.target.value) || 0);
    setQuantity(val);
    
    // Clear error if valid
    if (val >= MIN_BULK_QUANTITY) {
      setError("");
    }
  };

  // Add to cart handler
  const handleAddToCart = () => {
    if (quantity < MIN_BULK_QUANTITY) {
      setError(`Minimum bulk order is ${MIN_BULK_QUANTITY} kg`);
      return;
    }
    
    if (pricing?.error) {
      setError(pricing.error.message);
      return;
    }

    // TODO: Add to cart via API
    
    // Navigate to cart
    setLocation("/bulk/cart");
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 pb-16 px-4 md:px-6">
        <GridSkeletonLoader count={3} />
      </div>
    );
  }

  if (queryError || !product) {
    return (
      <div className="min-h-screen pt-20 pb-16 px-4 md:px-6 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h1 className="text-xl font-bold text-slate-900">Product Not Found</h1>
          <p className="text-slate-600 mt-2">We couldn't find this product.</p>
          <Button
            onClick={() => setLocation("/bulk/market")}
            className="mt-6 bg-emerald-600 hover:bg-emerald-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
        </div>
      </div>
    );
  }

  // Compute % change for display
  const priceChange = parseFloat(product.change || 0);
  const isPositive = priceChange >= 0;

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => setLocation("/bulk/market")}
        className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-8 font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Marketplace
      </motion.button>

      <div className="max-w-6xl mx-auto">
        {/* Header with product name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                {product.name}
              </h1>
              <p className="text-slate-600">{product.category || "Produce"}</p>
            </div>
            <div className="text-right">
              <div
                className={`flex items-center gap-1 text-sm font-medium ${
                  isPositive ? "text-green-600" : "text-red-600"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {isPositive ? "+" : ""}{priceChange}%
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: Image and chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            {/* Product image */}
            <div className="mb-6 rounded-xl overflow-hidden bg-slate-50 border border-slate-200 shadow-sm">
              <img
                src={resolveProductImage(product)}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Chart and description */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Price chart */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">Price Trend</h3>
                {product?.priceHistory ? (
                  <MiniChart data={product.priceHistory} height={60} />
                ) : (
                  <div className="h-16 bg-slate-100 rounded-lg animate-pulse" />
                )}
                <p className="text-sm text-slate-600 mt-4">
                  Last 30 days price movement
                </p>
              </div>

              {/* Description */}
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="font-bold text-slate-900 mb-4">About</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {product.description ||
                    `Premium quality ${product.name} sourced directly from our network of certified farmers.`}
                </p>
              </div>
            </div>

            {/* Inventory info */}
            <div className="mt-6 bg-emerald-50 border border-emerald-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-emerald-900">Available for Bulk</h4>
                  <p className="text-emerald-700 text-sm mt-1">
                    {product.available_bulk_qty || product.quantity || 500}+ kg in stock
                  </p>
                  <p className="text-emerald-600 text-xs mt-2">
                    ✓ Quality verified · ✓ Ready to ship
                  </p>
                </div>
              </div>
            </div>

            {/* Logistics info */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">DELIVERY</span>
                </div>
                <p className="font-bold text-slate-900">2-3 Days</p>
                <p className="text-xs text-slate-600 mt-1">Across India</p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">ORIGIN</span>
                </div>
                <p className="font-bold text-slate-900">
                  {product.origin || "Premium Farm"}
                </p>
                <p className="text-xs text-slate-600 mt-1">Certified source</p>
              </div>

              <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-4 h-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">FRESHNESS</span>
                </div>
                <p className="font-bold text-slate-900">Peak Season</p>
                <p className="text-xs text-slate-600 mt-1">Just arrived</p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Pricing and order */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Pricing card */}
            <div className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="font-bold text-slate-900 mb-6">Bulk Pricing</h3>

              {/* Retail vs Bulk comparison */}
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-slate-600 mb-1">Retail Price (per kg)</p>
                  <p className="text-lg line-through text-slate-500">
                    ₹{product.currentPrice}/kg
                  </p>
                </div>
                <div className="border-t border-emerald-200 pt-4">
                  <p className="text-sm text-emerald-700 font-medium mb-1">
                    Bulk Price (per kg)
                  </p>
                  <p className="text-3xl font-bold text-emerald-600">
                    {formatBulkPrice(pricing?.unitPrice || product.currentPrice)}
                  </p>
                  <p className="text-xs text-emerald-600 mt-1">
                    ₹{(pricing?.unitPrice || product.currentPrice) * 100}/100kg
                  </p>
                </div>
              </div>

              {/* 150 kg minimum warning */}
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-6">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-amber-900">Minimum Order</p>
                    <p className="text-amber-700 text-xs mt-1">
                      Minimum bulk order is {MIN_BULK_QUANTITY} kg
                    </p>
                  </div>
                </div>
              </div>

              {/* Quantity selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  Quantity (kg)
                </label>
                <input
                  type="number"
                  min={0}
                  value={quantity}
                  onChange={handleQuantityChange}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900"
                />
                <p className="text-xs text-slate-600 mt-2">
                  {quantity < MIN_BULK_QUANTITY
                    ? `Add ${MIN_BULK_QUANTITY - quantity} kg more to reach minimum`
                    : "✓ Meets minimum order"}
                </p>
              </div>

              {/* Pricing breakdown */}
              {pricing && !pricing.error && (
                <div className="bg-white rounded-lg p-4 mb-6 space-y-2 border border-slate-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Subtotal</span>
                    <span className="font-medium text-slate-900">
                      ₹{pricing.subtotal.toFixed(2)}
                    </span>
                  </div>
                  {pricing.discountAmount > 0 && (
                    <>
                      <div className="flex justify-between text-sm">
                        <span className="text-green-600">Discount</span>
                        <span className="font-medium text-green-600">
                          -₹{pricing.discountAmount.toFixed(2)}
                        </span>
                      </div>
                      <div className="text-xs text-green-600">
                        You save {pricing.discountPercent}%
                      </div>
                    </>
                  )}
                  <div className="border-t border-slate-200 pt-2 flex justify-between">
                    <span className="font-bold text-slate-900">Total</span>
                    <span className="text-xl font-bold text-emerald-600">
                      ₹{pricing.subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              )}

              {/* Error message */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Add to cart button */}
              <Button
                onClick={handleAddToCart}
                disabled={quantity < MIN_BULK_QUANTITY}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 mb-3 transition-all"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </Button>

              <p className="text-xs text-slate-600 text-center">
                ✓ Shipping calculated at checkout
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
