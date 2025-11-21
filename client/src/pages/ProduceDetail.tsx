import { useState, useEffect } from "react";
import { PriceChart } from "@/components/PriceChart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useParams, useLocation } from "wouter";
import { useCart } from "@/context/CartContext";
import { useBuyerContext } from "@/context/BuyerContext";
import type { Produce, Farm, InsertCartItem } from "@shared/schema";
import { Clock, MapPin, Star, TrendingUp, TrendingDown, CheckCircle, Truck, Package, Minus, Plus, Heart, Share2 } from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import { SPACING, TYPOGRAPHY, ANIMATION, GRADIENTS, COLOR_PALETTE, RADIUS, SHADOWS, CARD_STYLES } from "@/lib/designSystem";
import { ROUTES } from "@/lib/routes";
import { SmartBackButton } from "@/components/navigation";

export default function ProduceDetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { addToCart } = useCart();
  const { buyerType } = useBuyerContext();
  const [quantity, setQuantity] = useState(1);
  const [chartPeriod, setChartPeriod] = useState<"24h" | "7d" | "30d">("24h");
  const [isFavorited, setIsFavorited] = useState(false);

  // Scroll to top when component mounts or ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [id]);

  const { data: produce, isLoading } = useQuery<Produce>({
    queryKey: ["/api/produce", id],
    enabled: !!id,
    refetchInterval: 8000,
  });

  const { data: allProduce = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
    refetchInterval: 8000,
  });

  const { data: farm } = useQuery<Farm>({
    queryKey: ["/api/farms", produce?.farmId],
    enabled: !!produce?.farmId,
  });

  const handleAddToCart = async () => {
    if (!produce) return;
    
    try {
      await addToCart({
        productId: produce.id,
        name: produce.name,
        pricePerKg: parseFloat(produce.currentPrice),
        quantityKg: quantity,
        maxAvailableKg: produce.quantityKg,
        image: produce.image,
      });
    } catch (error) {
      // CartContext already shows toast for errors
      console.error("Failed to add to cart:", error);
    }
  };

  // Calculate max quantity based on buyer type and stock
  const maxQuantity = buyerType === "retail" 
    ? Math.min(50, produce?.quantityKg || 0)
    : produce?.quantityKg || 0;
  
  const canAddToCart = produce && quantity > 0 && quantity <= maxQuantity;

  if (isLoading) {
    return (
      <div className={`min-h-screen ${GRADIENTS.BG_SOFT}`}>
        <main className={`${SPACING.CONTAINER_MAX} mx-auto ${SPACING.SECTION_PX} ${SPACING.SECTION_PY_SM}`}>
          <Skeleton className={`h-80 w-full rounded-2xl mb-10`} />
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <Skeleton className={`h-40 w-full rounded-2xl`} />
              <Skeleton className={`h-60 w-full rounded-2xl`} />
            </div>
            <Skeleton className={`h-96 w-full rounded-2xl`} />
          </div>
        </main>
      </div>
    );
  }

  if (!produce) {
    return (
      <div className={`min-h-screen ${GRADIENTS.BG_SOFT}`}>
        <main className={`${SPACING.CONTAINER_MAX} mx-auto ${SPACING.SECTION_PX} ${SPACING.SECTION_PY_SM}`}>
          <p className={`text-center ${TYPOGRAPHY.BODY_LG} text-slate-600`}>Produce not found</p>
        </main>
      </div>
    );
  }

  const isPositive = parseFloat(produce.percentChange) >= 0;
  const priceHistory = (produce.priceHistory as any[]) || [];
  
  const getFilteredPriceHistory = () => {
    if (!priceHistory.length) return priceHistory;
    
    const periodLengths = {
      "24h": Math.min(24, priceHistory.length),
      "7d": Math.min(168, priceHistory.length),
      "30d": priceHistory.length,
    };
    
    const length = periodLengths[chartPeriod];
    return priceHistory.slice(-length);
  };
  
  const filteredPriceHistory = getFilteredPriceHistory();
  const totalPrice = Number(produce?.currentPrice ?? 0) * quantity;
  const harvestTimeLeft = formatDistanceToNow(new Date(produce.harvestTime), { addSuffix: true });
  const harvestDate = format(new Date(produce.harvestTime), "MMM dd, yyyy");
  
  const recommended = allProduce.filter(p => p.id !== produce.id).slice(0, 4);

  return (
    <div className={`min-h-screen ${GRADIENTS.BG_SOFT}`}>
      <main className={`${SPACING.CONTAINER_MAX} mx-auto ${SPACING.SECTION_PX} ${SPACING.SECTION_PY_SM}`}>
        {/* Back Button */}
        <div className="mb-6">
          <SmartBackButton />
        </div>

        {/* Hero Section */}
        <motion.div 
          className="grid lg:grid-cols-3 gap-12 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Left: Product Image */}
          <div className="lg:col-span-1">
            <div className={`w-full ${RADIUS.ROUNDED} overflow-hidden ${SHADOWS.CARD_LG} bg-slate-100 sticky top-24`}>
              <img 
                src={resolveProductImage(produce.image)}
                alt={produce.name}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/images/fallback.svg';
                }}
                data-testid="img-produce-hero"
              />
            </div>
          </div>

          {/* Middle: Product Info */}
          <div className="lg:col-span-1 space-y-8">
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className={`${TYPOGRAPHY.H2} text-slate-900 mb-2`} data-testid="text-produce-name">
                    {produce.name}
                  </h1>
                  {farm && (
                    <p className={`${TYPOGRAPHY.BODY_SM} text-slate-600`}>From {farm.name}</p>
                  )}
                </div>
                <motion.button 
                  className={`p-2 hover:bg-red-50/70 rounded-lg transition-all`}
                  onClick={() => setIsFavorited(!isFavorited)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Heart 
                    className={`w-6 h-6 transition-colors ${isFavorited ? "fill-red-500 text-red-500" : "text-slate-300"}`}
                  />
                </motion.button>
              </div>

              {/* Price & Trend */}
              <div className="flex items-end gap-4 mb-6">
                <span className={`text-5xl font-black`} style={{ color: COLOR_PALETTE.BRAND_GREEN }} data-testid="text-current-price">
                  ₹{Number(produce?.currentPrice ?? 0).toFixed(0)}
                </span>
                <Badge 
                  className={`${isPositive ? 'bg-emerald-100 text-emerald-700 border-emerald-300' : 'bg-red-100 text-red-700 border-red-300'} border px-3 py-1.5 font-bold ${RADIUS.PILL}`}
                  data-testid="badge-price-trend"
                >
                  {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                  {isPositive ? '+' : ''}{Number(produce?.percentChange ?? 0).toFixed(1)}%
                </Badge>
              </div>
            </div>

            {/* Key Metrics */}
            <motion.div 
              className={`${CARD_STYLES.WITH_PAD} ${RADIUS.ROUNDED} ${SHADOWS.CARD}`}
              variants={ANIMATION.scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className={`${TYPOGRAPHY.BODY_SM} text-slate-600`}>Available Stock</span>
                  <span className={`${TYPOGRAPHY.BODY_SM} font-black text-slate-900`}>{produce.quantityKg} kg</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`${TYPOGRAPHY.BODY_SM} text-slate-600`}>Harvest Date</span>
                  <span className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-900`}>{harvestDate}</span>
                </div>
                {farm && (
                  <div className="flex items-center justify-between pt-4 border-t border-slate-200/60">
                    <span className={`${TYPOGRAPHY.BODY_SM} text-slate-600`}>Farm Rating</span>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span className={`${TYPOGRAPHY.BODY_SM} font-bold text-slate-900`}>{parseFloat(farm.rating).toFixed(1)}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Benefits */}
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Fresh from verified farms</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Truck className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Fast delivery (1-2 days)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-700">
                <Package className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                <span>Quality guaranteed</span>
              </div>
            </div>
          </div>

          {/* Right: Purchase Card */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white border border-slate-200/60 shadow-md sticky top-24">
              <h3 className="font-semibold text-slate-900 mb-6">Order Now</h3>
              
              {/* Quantity Selector */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-slate-600 uppercase tracking-tight mb-3">Quantity (kg)</p>
                <div className="flex items-center justify-center gap-4 bg-slate-50 rounded-lg p-3">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-10 h-10 rounded-lg hover:bg-slate-200"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="w-4 h-4 text-slate-600" />
                  </Button>
                  
                  <div className="text-center min-w-[60px]">
                    <div className="text-2xl font-bold text-slate-900" data-testid="text-quantity-kg">
                      {quantity}
                    </div>
                  </div>
                  
                  <Button
                    size="icon"
                    variant="ghost"
                    className="w-10 h-10 rounded-lg hover:bg-slate-200"
                    onClick={() => setQuantity(Math.min(produce.quantityKg, quantity + 1))}
                    disabled={quantity >= produce.quantityKg}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="w-4 h-4 text-slate-600" />
                  </Button>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-slate-50 rounded-lg p-4 mb-6 space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Price per kg</span>
                  <span className="font-medium text-slate-900">₹{Number(produce?.currentPrice ?? 0).toFixed(0)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-600">Quantity</span>
                  <span className="font-medium text-slate-900">{quantity} kg</span>
                </div>
                <div className="border-t border-slate-200/60 pt-2 mt-2 flex items-center justify-between font-semibold">
                  <span className="text-slate-900">Total</span>
                  <span className="text-2xl text-emerald-600" data-testid="text-total-price">
                    ₹{totalPrice.toFixed(0)}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              {!canAddToCart && quantity > maxQuantity && (
                <p className="text-sm text-red-600 mb-2 text-center">
                  {buyerType === "retail" 
                    ? `Retail buyers limited to ${maxQuantity} kg per product`
                    : `Only ${maxQuantity} kg available in stock`}
                </p>
              )}
              <Button 
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg shadow-sm hover:shadow-md transition-all mb-4"
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                data-testid="button-add-to-cart"
              >
                Add to Cart
              </Button>

              {/* Share Button */}
              <Button 
                variant="outline"
                className="w-full border-slate-200/60"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </Card>
          </div>
        </motion.div>

        {/* Details Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Price Chart */}
          <Card className="lg:col-span-2 p-6 bg-white border border-slate-200/60 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4">Price History</h3>
            <Tabs value={chartPeriod} onValueChange={(v) => setChartPeriod(v as any)}>
              <TabsList className="mb-4 bg-slate-100">
                <TabsTrigger value="24h" data-testid="tab-24h" className="text-xs">24H</TabsTrigger>
                <TabsTrigger value="7d" data-testid="tab-7d" className="text-xs">7D</TabsTrigger>
                <TabsTrigger value="30d" data-testid="tab-30d" className="text-xs">30D</TabsTrigger>
              </TabsList>
              <TabsContent value={chartPeriod} className="h-64">
                <PriceChart data={filteredPriceHistory} isPositive={isPositive} />
              </TabsContent>
            </Tabs>
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200/60 text-sm">
              <div>
                <span className="text-slate-600">Min:</span>
                <span className="ml-2 font-semibold text-slate-900">₹{(Number(produce?.currentPrice ?? 0) * 0.95).toFixed(0)}</span>
              </div>
              <div>
                <span className="text-slate-600">Avg:</span>
                <span className="ml-2 font-semibold text-slate-900">₹{Number(produce?.currentPrice ?? 0).toFixed(0)}</span>
              </div>
              <div>
                <span className="text-slate-600">Max:</span>
                <span className="ml-2 font-semibold text-slate-900">₹{(Number(produce?.currentPrice ?? 0) * 1.05).toFixed(0)}</span>
              </div>
            </div>
          </Card>

          {/* About Product */}
          <Card className="p-6 bg-white border border-slate-200/60 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4">Details</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-600 mb-1">Farming Method</p>
                <p className="font-medium text-slate-900">Traditional & Organic</p>
              </div>
              <div className="pt-3 border-t border-slate-200/60">
                <p className="text-slate-600 mb-1">Harvest Timeline</p>
                <p className="font-medium text-slate-900">{harvestTimeLeft}</p>
              </div>
              <div className="pt-3 border-t border-slate-200/60">
                <p className="text-slate-600 mb-1">Storage</p>
                <p className="font-medium text-slate-900">Refrigerated (2-5°C)</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Farm Information */}
        {farm && (
          <Card className="p-8 bg-white border border-slate-200/60 shadow-sm mb-16">
            <h3 className="font-semibold text-slate-900 mb-6">About The Farm</h3>
            <div className="flex items-start gap-6">
              <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-2xl flex-shrink-0">
                {farm.name[0]}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="font-semibold text-lg text-slate-900" data-testid="text-farm-name">{farm.name}</h4>
                  <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-600 mb-3">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span data-testid="text-farm-location">{farm.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                      <span data-testid="text-farm-rating">{Number(farm?.rating ?? 0).toFixed(1)}</span>
                  </div>
                </div>
                <p className="text-slate-700">Trusted farm with sustainable farming practices and commitment to quality produce for our customers.</p>
              </div>
            </div>
          </Card>
        )}

        {/* Recommended Products */}
        {recommended.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {recommended.map((item) => {
                const itemIsPositive = parseFloat(item.percentChange) >= 0;
                return (
                  <Card 
                    key={item.id}
                    className="overflow-hidden rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer bg-white border border-slate-200/60"
                    onClick={() => setLocation(`/produce/${item.id}`)}
                    data-testid={`card-recommended-${item.id}`}
                  >
                    <div className="aspect-square overflow-hidden bg-slate-100">
                      <img 
                        src={resolveProductImage(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-200"
                        onError={(e) => {
                          e.currentTarget.src = '/images/clients/fallback-produce.png';
                        }}
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-slate-900 mb-3 text-sm" data-testid={`text-recommended-name-${item.id}`}>
                        {item.name}
                      </h3>
                      <div className="flex items-center justify-between">
                        <span className="text-base font-semibold text-emerald-600">
                          ₹{Number(item?.currentPrice ?? 0).toFixed(0)}
                        </span>
                        <Badge 
                          className={`${itemIsPositive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'} border-0 text-xs`}
                        >
                          {itemIsPositive ? '↑' : '↓'}{Math.abs(Number(item?.percentChange ?? 0)).toFixed(1)}%
                        </Badge>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

