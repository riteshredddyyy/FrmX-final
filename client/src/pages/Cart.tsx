import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/QuantitySelector";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { useLocation } from "wouter";
import type { CartItem, Produce } from "@shared/schema";
import { Trash2, ShoppingBag, TrendingDown, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { 
  PremiumLayout, 
  PremiumSection, 
  PremiumCard, 
  CardContent, 
  CardHeader,
  PercentBadge,
  typography, 
  textClasses 
} from "@/components";
import { SPACING, TYPOGRAPHY, ANIMATION, GRADIENTS, COLOR_PALETTE, RADIUS, SHADOWS, CARD_STYLES } from "@/lib/designSystem";

export default function Cart() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { user } = useAuth();

  const { data: cartItems = [], isLoading } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  const { data: produceItems = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
    refetchInterval: 8000,
  });

  const updateQuantityMutation = useMutation({
    mutationFn: async ({ id, quantityKg }: { id: string; quantityKg: number }) => {
      return apiRequest("PATCH", `/api/cart/${id}`, { quantityKg });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });

  const removeItemMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest("DELETE", `/api/cart/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({
        title: "Item removed",
        description: "Item removed from cart",
      });
    },
  });

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => {
    const produce = produceItems.find(p => p.id === item.produceId);
    const currentPrice = produce ? parseFloat(produce.currentPrice) : parseFloat(item.pricePerKg);
    return sum + (currentPrice * item.quantityKg);
  }, 0);

  const deliveryFee = subtotal > 500 ? 0 : 50;
  const platformFee = subtotal * 0.02;
  const total = subtotal + deliveryFee + platformFee;

  if (isLoading) {
    return (
      <>
        <PremiumLayout>
          <PremiumSection>
            <Skeleton className="h-10 w-48 rounded-lg" />
            <div className="grid lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-40 w-full rounded-xl" />
                ))}
              </div>
              <Skeleton className="h-96 w-full rounded-xl sticky top-24" />
            </div>
          </PremiumSection>
        </PremiumLayout>
      </>
    );
  }

  if (cartItems.length === 0) {
    return (
      <>
        <PremiumLayout>
          <PremiumSection className="flex items-center justify-center min-h-[60vh]">
            <motion.div 
              className="text-center max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div 
                className="mb-8 flex justify-center"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="w-24 h-24 rounded-full flex items-center justify-center bg-emerald-50 border border-emerald-100">
                  <ShoppingBag className="w-12 h-12 text-emerald-500" />
                </div>
              </motion.div>
              <h1 className={`${typography.sectionTitle} mb-4`} data-testid="text-empty-cart-title">
                Your cart is empty
              </h1>
              <p className={`${typography.body} mb-10`} data-testid="text-empty-cart-description">
                Start adding fresh, premium produce from local farmers
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  onClick={() => setLocation(user?.buyerType === "bulk" ? "/bulk/market" : "/marketplace")} 
                  className="rounded-full text-white font-semibold px-10 py-3 shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
                  data-testid="button-continue-shopping"
                >
                  Continue Shopping
                </Button>
              </motion.div>
            </motion.div>
          </PremiumSection>
        </PremiumLayout>
      </>
    );
  }

  return (
    <>
      <PremiumLayout>
        <PremiumSection>
          <div>
            <motion.h1 
              className={`${typography.sectionTitle} mb-2`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              data-testid="text-cart-title"
            >
              Your Cart
            </motion.h1>
            <p className={typography.supplemental}>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Cart Items Column */}
            <motion.div 
              className="lg:col-span-2 space-y-4"
              variants={ANIMATION.staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {cartItems.map((item) => {
                const produce = produceItems.find(p => p.id === item.produceId);
                if (!produce) return null;

                const currentPrice = parseFloat(produce.currentPrice);
                const pricePerKg = parseFloat(item.pricePerKg);
                const priceChanged = currentPrice !== pricePerKg;
                const priceIncreased = currentPrice > pricePerKg;
                const percentChange = ((currentPrice - pricePerKg) / pricePerKg * 100);
                const itemTotal = currentPrice * item.quantityKg;

                return (
                  <motion.div
                    key={item.id}
                    variants={ANIMATION.staggerItem}
                  >
                    <PremiumCard data-testid={`card-cart-item-${item.id}`} className="p-0 overflow-hidden">
                      <div className="flex gap-6 p-6">
                        {/* Product Image */}
                        <div className="w-32 h-32 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                          <img 
                            src={resolveProductImage(produce.image)} 
                            alt={produce.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = '/images/fallback.svg';
                            }}
                            data-testid={`img-cart-item-${item.id}`}
                          />
                        </div>

                        {/* Product Details */}
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className={textClasses.cardTitle} data-testid={`text-item-name-${item.id}`}>
                              {produce.name}
                            </h3>
                            
                            <div className="flex items-center gap-3 mt-4">
                              <span className="text-2xl font-bold text-emerald-600" data-testid={`text-item-price-${item.id}`}>
                                ₹{currentPrice.toFixed(0)}/kg
                              </span>
                              {priceChanged && (
                                <PercentBadge 
                                  value={percentChange}
                                  icon={priceIncreased ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                />
                              )}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                            {/* Quantity */}
                            <div className="flex items-center gap-2">
                              <span className={textClasses.formLabel}>Qty</span>
                              <QuantitySelector
                                value={item.quantityKg}
                                onChange={(newQuantity) => {
                                  updateQuantityMutation.mutate({ id: item.id, quantityKg: newQuantity });
                                }}
                                min={1}
                                max={produce.quantityKg}
                                disabled={updateQuantityMutation.isPending}
                              />
                              <span className={textClasses.formLabel}>kg</span>
                            </div>

                            {/* Item Total & Remove */}
                            <div className="flex items-center gap-6">
                              <span className="text-2xl font-bold text-slate-900 min-w-[100px] text-right" data-testid={`text-item-total-${item.id}`}>
                                ₹{itemTotal.toFixed(0)}
                              </span>
                              <motion.button 
                                whileHover={{ scale: 1.1 }} 
                                whileTap={{ scale: 0.9 }}
                                onClick={() => removeItemMutation.mutate(item.id)}
                                disabled={removeItemMutation.isPending}
                                className="p-2 rounded-lg hover:bg-red-50 transition-colors"
                                data-testid={`button-remove-${item.id}`}
                              >
                                <Trash2 className="w-5 h-5 text-red-500" />
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </PremiumCard>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* Order Summary Sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-fit"
            >
              <PremiumCard className="sticky top-24">
                <CardHeader 
                  title="Order Summary"
                />
                
                <CardContent className="space-y-6">
                  {/* Pricing Breakdown */}
                  <div className="space-y-3 bg-slate-50/80 rounded-lg p-5">
                    <div className="flex justify-between items-center">
                      <span className={typography.bodySm}>Subtotal ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})</span>
                      <span className="font-semibold text-slate-900" data-testid="text-subtotal">₹{subtotal.toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={typography.bodySm}>Delivery</span>
                      <span className="font-semibold" data-testid="text-delivery-fee">
                        {deliveryFee === 0 ? (
                          <span className="text-emerald-600">FREE</span>
                        ) : (
                          <span className="text-slate-900">₹{deliveryFee.toFixed(0)}</span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={typography.bodySm}>Platform Fee</span>
                      <span className="font-semibold text-slate-900" data-testid="text-platform-fee">₹{platformFee.toFixed(0)}</span>
                    </div>
                    <div className="border-t border-slate-200/80 pt-4 mt-4 flex justify-between items-center">
                      <span className="font-semibold text-slate-900">Total</span>
                      <span className="text-3xl font-bold text-emerald-600" data-testid="text-total">₹{total.toFixed(0)}</span>
                    </div>
                  </div>

                  {/* Free Delivery Threshold */}
                  {subtotal > 0 && subtotal < 500 && (
                    <motion.div 
                      className="text-sm font-semibold bg-blue-50 text-blue-700 p-4 rounded-lg border border-blue-100"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      Add <span className="font-bold">₹{(500 - subtotal).toFixed(0)}</span> more for free delivery!
                    </motion.div>
                  )}

                  {/* Checkout Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="pt-2"
                  >
                    <Button 
                      className="w-full rounded-full text-white font-bold py-4 text-lg shadow-md hover:shadow-lg transition-all bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
                      onClick={() => setLocation("/checkout")}
                      data-testid="button-checkout"
                    >
                      Proceed to Checkout
                    </Button>
                  </motion.div>
                  
                  {/* Continue Shopping Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      variant="outline"
                      className="w-full rounded-full border-2 border-slate-300 text-slate-900 font-bold py-3 hover:bg-slate-50 transition-colors"
                      onClick={() => setLocation(user?.buyerType === "bulk" ? "/bulk/market" : "/marketplace")}
                    >
                      Continue Shopping
                    </Button>
                  </motion.div>
                </CardContent>
              </PremiumCard>
            </motion.div>
          </div>
        </PremiumSection>
      </PremiumLayout>
    </>
  );
}
