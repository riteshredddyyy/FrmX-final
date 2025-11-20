import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingCart, TrendingUp, TrendingDown } from "lucide-react";
import type { Produce } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SPACING, GRADIENTS, ANIMATION, COLOR_PALETTE } from "@/lib/designSystem";
import { Sparkline } from "@/components/Sparkline";
import { Link } from "wouter";
import { useEffect, useRef } from "react";

interface ProductQuickViewProps {
  product: Produce | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart?: (product: Produce) => void;
}

export default function ProductQuickView({ product, isOpen, onClose, onAddToCart }: ProductQuickViewProps) {
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus trapping
  useEffect(() => {
    if (!isOpen) return;

    const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements?.[0];
    const lastElement = focusableElements?.[focusableElements.length - 1];

    // Focus first element when modal opens
    firstElement?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        // Shift + Tab
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        // Tab
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleTab);
    document.addEventListener('keydown', handleEscape);
    
    return () => {
      document.removeEventListener('keydown', handleTab);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!product) return null;

  const priceChange = parseFloat(product.percentChange);
  const isPositive = priceChange >= 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              ref={modalRef}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl pointer-events-auto"
              role="dialog"
              aria-modal="true"
              aria-labelledby="quick-view-title"
              aria-describedby="quick-view-description"
            >
              <Card className="overflow-hidden bg-white shadow-xl rounded-xl border border-slate-200/60">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                  {/* Left: Image */}
                    <div className="relative bg-gradient-to-br from-slate-50 to-slate-100 aspect-square md:aspect-auto">
                    <img
                      src={product.image}
                      alt={`${product.name} - Fresh produce available for purchase`}
                      className="w-full h-full object-cover"
                    />
                    {/* Close button */}
                    <button
                      onClick={onClose}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                      aria-label={`Close quick view of ${product.name}`}
                    >
                      <X className="w-5 h-5 text-slate-700" aria-hidden="true" />
                    </button>
                  </div>                  {/* Right: Details */}
                  <div className="p-8 flex flex-col">
                    {/* Header */}
                    <div className="mb-6">
                      <h2 id="quick-view-title" className="text-3xl font-bold text-slate-900 mb-2">
                        {product.name}
                      </h2>
                      <p id="quick-view-description" className="text-slate-600 text-sm">
                        {product.description}
                      </p>
                    </div>

                    {/* Price and trend */}
                    <div className="mb-6">
                      <div className="flex items-baseline gap-3 mb-2">
                        <span className="text-4xl font-bold text-slate-900">
                          ₹{parseFloat(product.currentPrice).toFixed(2)}
                        </span>
                        <span className="text-lg text-slate-500">/kg</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={isPositive ? "default" : "destructive"}
                          className="gap-1"
                        >
                          {isPositive ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          {isPositive ? "+" : ""}
                          {priceChange.toFixed(2)}%
                        </Badge>
                        <span className="text-xs text-slate-500">vs last week</span>
                      </div>
                    </div>

                    {/* Price history sparkline */}
                    <div className="mb-6">
                      <h3 className="text-sm font-semibold text-slate-700 mb-3">
                        7-Day Price Trend
                      </h3>
                      <div className="h-16">
                        <Sparkline
                          data={
                            Array.isArray(product.priceHistory)
                              ? product.priceHistory.map((p: any) => p.price)
                              : []
                          }
                          isPositive={isPositive}
                        />
                      </div>
                    </div>

                    {/* Availability */}
                    <div className="mb-6">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">Availability:</span>
                        <span className="font-semibold text-slate-900">
                          {product.quantityKg}kg in stock
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm mt-2">
                        <span className="text-slate-600">Harvest Date:</span>
                        <span className="font-semibold text-slate-900">
                          {new Date(product.harvestTime).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto pt-6 space-y-3">
                      <Button
                        onClick={() => {
                          onAddToCart?.(product);
                          onClose();
                        }}
                        className="w-full h-12 text-base font-semibold gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                        style={{
                          background: COLOR_PALETTE.BRAND_GREEN,
                        }}
                        aria-label={`Add ${product.name} to cart`}
                      >
                        <ShoppingCart className="w-5 h-5" aria-hidden="true" />
                        Add to Cart
                      </Button>
                      <Link href={`/produce/${product.id}`}>
                        <Button
                          variant="outline"
                          className="w-full h-12 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                          onClick={onClose}
                          aria-label={`View full details for ${product.name}`}
                        >
                          View Full Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
