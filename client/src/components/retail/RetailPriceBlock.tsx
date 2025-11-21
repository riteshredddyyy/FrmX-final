import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { Produce } from "@shared/schema";

interface RetailPriceBlockProps {
  product: Produce;
}

export function RetailPriceBlock({ product }: RetailPriceBlockProps) {
  const price = parseFloat(product.currentPrice);
  const change = parseFloat(product.percentChange);
  const isPositive = change > 0;

  return (
    <Card className="p-6 bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-200">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm text-neutral-600 mb-1">Price per kg</p>
          <p className="text-4xl font-bold text-neutral-900">
            ₹{price.toFixed(2)}
          </p>
        </div>
        <div className={`flex items-center gap-1 px-3 py-2 rounded-lg ${
          isPositive 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {isPositive ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          <span className="text-sm font-semibold">
            {isPositive ? '+' : ''}{change.toFixed(2)}%
          </span>
        </div>
      </div>
    </Card>
  );
}
