import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { resolveProductImage } from "@/lib/resolveProductImage";
import PriceSparkline from "@/components/PriceSparkline";
import { MIN_BULK_QUANTITY, formatBulkPrice, formatPricePer100kg } from "@/lib/bulkPricingEngine";
import type { Produce } from "@shared/schema";
import { TrendingUp, TrendingDown, ShoppingCart } from "lucide-react";

interface BulkProductCardProps {
  product: Produce;
  viewMode: "grid" | "list";
}

/**
 * BulkProductCard - Product card for bulk marketplace
 * Shows bulk pricing prominently, 150kg minimum warning
 */
export function BulkProductCard({ product, viewMode }: BulkProductCardProps) {
  const [, setLocation] = useLocation();
  const [showQuantityModal, setShowQuantityModal] = useState(false);
  const [selectedQty, setSelectedQty] = useState(150);

  const retailPrice = Number(product.currentPrice || 0);
  const bulkPrice = retailPrice * 0.9; // Default 10% discount
  const percentChange = Number(product.percentChange || 0);
  const isPositive = percentChange >= 0;
  const priceHistory = (product.priceHistory as any[]) || [];

  const handleOrderInBulk = () => {
    setLocation(`/bulk/product/${product.id}?qty=${selectedQty}`);
    setShowQuantityModal(false);
  };

  if (viewMode === "list") {
    return (
      <motion.div
        whileHover={{ x: 4 }}
        className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md p-6 flex gap-6"
      >
        {/* Image */}
        <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
          <img
            src={resolveProductImage(product.image)}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div className="flex-1 space-y-3">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
            <p className="text-sm text-slate-600">{product.description}</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Retail Price */}
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wider">Retail</p>
              <p className="text-sm text-slate-700 line-through">{formatBulkPrice(retailPrice)}</p>
            </div>

            {/* Bulk Price */}
            <div className="bg-emerald-50 px-3 py-2 rounded-lg">
              <p className="text-xs text-emerald-700 uppercase tracking-wider font-semibold">Bulk</p>
              <p className="text-xl font-bold text-emerald-700">{formatBulkPrice(bulkPrice)}</p>
              <p className="text-xs text-emerald-600">{formatPricePer100kg(bulkPrice)}</p>
            </div>

            {/* % Change */}
            <Badge className={`${isPositive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
              {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
              {isPositive ? "+" : ""}{percentChange.toFixed(1)}%
            </Badge>
          </div>

          {/* Action */}
          <Button
            onClick={() => setShowQuantityModal(true)}
            className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <ShoppingCart className="w-4 h-4" />
            Order in Bulk
          </Button>
        </div>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-lg overflow-hidden transition-all duration-300"
    >
      {/* Image Container */}
      <div className="relative h-48 bg-slate-100 overflow-hidden">
        <img
          src={resolveProductImage(product.image)}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
        {/* Badge */}
        <div className="absolute top-3 right-3">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="bg-emerald-500 text-white px-2 py-1 rounded-full text-xs font-bold"
          >
            BULK
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="font-bold text-slate-900 line-clamp-2">{product.name}</h3>

        {/* Pricing Section */}
        <div className="bg-emerald-50 rounded-lg p-3 space-y-2">
          {/* Retail Price */}
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-600">Retail:</span>
            <span className="text-slate-700 line-through">{formatBulkPrice(retailPrice)}</span>
          </div>

          {/* Bulk Price */}
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-emerald-700">Bulk Price:</span>
            <div className="text-right">
              <p className="text-lg font-bold text-emerald-700">{formatBulkPrice(bulkPrice)}</p>
              <p className="text-xs text-emerald-600">{formatPricePer100kg(bulkPrice)}</p>
            </div>
          </div>
        </div>

        {/* Price Sparkline - Smooth micro-line chart */}
        <div className="bg-slate-50 rounded-lg p-2">
          <PriceSparkline data={priceHistory} height={50} showGrid={true} isTrending={isPositive} />
        </div>

        {/* % Change & Status */}
        <div className="flex items-center justify-between">
          <Badge className={`${isPositive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
            {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {isPositive ? "+" : ""}{percentChange.toFixed(1)}%
          </Badge>
          <span className="text-xs text-slate-600">Live Price</span>
        </div>

        {/* Minimum Warning */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 text-xs text-amber-800">
          ⚠️ Minimum {MIN_BULK_QUANTITY} kg per order
        </div>

        {/* CTA */}
        <Button
          onClick={() => setShowQuantityModal(true)}
          className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
        >
          <ShoppingCart className="w-4 h-4" />
          Order in Bulk
        </Button>
      </div>

      {/* Quantity Modal */}
      {showQuantityModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowQuantityModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl shadow-lg p-6 max-w-sm"
          >
            <h2 className="text-xl font-bold text-slate-900 mb-4">Select Quantity</h2>

            {/* Presets */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[150, 300, 500].map((qty) => (
                <button
                  key={qty}
                  onClick={() => setSelectedQty(qty)}
                  className={`py-2 px-3 rounded-lg font-semibold transition-all ${
                    selectedQty === qty
                      ? "bg-emerald-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {qty} kg
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Custom Quantity (kg)
              </label>
              <input
                type="number"
                min="150"
                value={selectedQty}
                onChange={(e) => setSelectedQty(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg"
              />
              {selectedQty < MIN_BULK_QUANTITY && (
                <p className="text-xs text-red-600 mt-2">
                  ⚠️ Minimum {MIN_BULK_QUANTITY} kg required
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                onClick={() => setShowQuantityModal(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleOrderInBulk}
                disabled={selectedQty < MIN_BULK_QUANTITY}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}
