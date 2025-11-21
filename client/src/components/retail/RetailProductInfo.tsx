import { Card } from "@/components/ui/card";
import { Clock, Package } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { Produce, Farm } from "@shared/schema";

interface RetailProductInfoProps {
  product: Produce;
  farm: Farm | undefined;
}

export function RetailProductInfo({ product, farm }: RetailProductInfoProps) {
  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Description */}
        <div>
          <h3 className="font-semibold text-lg mb-3">About this product</h3>
          <p className="text-neutral-700 leading-relaxed">{product.description}</p>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-6 pt-6 border-t border-neutral-200">
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-neutral-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-neutral-900 mb-1">
                Harvest Time
              </p>
              <p className="text-sm text-neutral-600">
                {formatDistanceToNow(new Date(product.harvestTime), {
                  addSuffix: true,
                })}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Package className="h-5 w-5 text-neutral-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-neutral-900 mb-1">
                Market Sentiment
              </p>
              <p className="text-sm text-neutral-600">{product.sentiment}</p>
            </div>
          </div>
        </div>

        {/* Farm Info */}
        {farm && (
          <div className="pt-6 border-t border-neutral-200">
            <h4 className="font-semibold mb-3">Sourced from</h4>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-100 to-green-100 flex items-center justify-center">
                <span className="text-lg font-bold text-emerald-700">
                  {farm.name[0]}
                </span>
              </div>
              <div>
                <p className="font-medium text-neutral-900">{farm.name}</p>
                <p className="text-sm text-neutral-600">{farm.location}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
