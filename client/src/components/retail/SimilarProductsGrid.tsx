import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { Produce } from "@shared/schema";

interface SimilarProductsGridProps {
  products: Produce[];
}

export function SimilarProductsGrid({ products }: SimilarProductsGridProps) {
  const [, setLocation] = useLocation();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map((product, index) => {
        const imageUrl = resolveProductImage(product.image);
        const price = parseFloat(product.currentPrice);
        const change = parseFloat(product.percentChange);
        const isPositive = change > 0;

        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card
              className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setLocation(`/product/${product.id}`)}
            >
              <div className="relative aspect-square bg-gradient-to-br from-neutral-100 to-neutral-50">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.sentiment === "High" && (
                  <Badge className="absolute top-2 right-2 bg-green-500 text-xs">
                    Popular
                  </Badge>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-sm mb-2 line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-neutral-900">
                    ₹{price.toFixed(2)}
                  </span>
                  <div className={`flex items-center gap-1 text-xs ${
                    isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {isPositive ? (
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}
                    <span className="font-semibold">
                      {isPositive ? '+' : ''}{change.toFixed(1)}%
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
