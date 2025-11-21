import { TrendingUp, TrendingDown } from "lucide-react";
import type { Produce } from "@shared/schema";

interface WholesalePriceBlockProps {
  product: Produce;
  quantity: number;
}

export function WholesalePriceBlock({ product, quantity }: WholesalePriceBlockProps) {
  const basePrice = parseFloat(product.currentPrice);
  const change = parseFloat(product.percentChange);
  const isPositive = change > 0;

  // Volume discount tiers
  const discount = quantity >= 1000 ? 0.15 : quantity >= 500 ? 0.1 : quantity >= 100 ? 0.05 : 0;
  const pricePerKg = basePrice * (1 - discount);
  const pricePerTonne = pricePerKg * 1000;
  const totalPrice = pricePerKg * quantity;

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-xs text-neutral-500 uppercase mb-1">Per Kg</p>
          <p className="text-2xl font-bold text-white">
            ₹{pricePerKg.toFixed(2)}
          </p>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded ${
          isPositive ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
        }`}>
          {isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          <span className="text-xs font-semibold">
            {isPositive ? '+' : ''}{change.toFixed(2)}%
          </span>
        </div>
      </div>

      {discount > 0 && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-neutral-500 line-through">
            ₹{basePrice.toFixed(2)}
          </span>
          <span className="text-xs font-semibold text-emerald-400">
            {(discount * 100).toFixed(0)}% volume discount
          </span>
        </div>
      )}

      <div className="pt-3 border-t border-neutral-800 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-neutral-500">Per Tonne</span>
          <span className="font-semibold text-white">₹{pricePerTonne.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-neutral-500">Total ({quantity} kg)</span>
          <span className="font-bold text-emerald-400">₹{totalPrice.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
