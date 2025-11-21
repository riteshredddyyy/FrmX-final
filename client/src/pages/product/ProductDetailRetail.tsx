import { useState } from "react";
import { useParams, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Heart, Share2, Star, MapPin, TrendingUp, TrendingDown } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Produce } from "@shared/schema";
import { useBuyerType } from "@/hooks/useBuyerType";
import { SmartBackButton } from "@/components/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { resolveProductImage } from "@/lib/resolveProductImage";
import {
  RetailAddToCart,
  RetailQuantitySelector,
  RetailPriceBlock,
  RetailMiniGraph,
  RetailReviews,
  RetailProductInfo,
  SimilarProductsGrid,
} from "@/components/retail";

/**
 * ProductDetailRetail
 * 
 * Lightweight, consumer-friendly product page for retail/personal buyers.
 * Simple layout, mobile-first, rounded cards, friendly spacing.
 */
export default function ProductDetailRetail() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { isRetail, isLoading: buyerTypeLoading } = useBuyerType();
  
  const [quantity, setQuantity] = useState(1);
  const [isFavorited, setIsFavorited] = useState(false);
  const [activeTab, setActiveTab] = useState("details");

  // Fetch product
  const { data: product, isLoading: isLoadingProduct } = useQuery<Produce>({
    queryKey: ["/api/produce", id],
    enabled: !!id,
  });

  const { data: allProducts = [] } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
  });

  // Wait for buyer type to load before redirecting
  if (buyerTypeLoading) {
    return <RetailDetailSkeleton />;
  }

  if (!isRetail) {
    setLocation("/bulk/product/" + id);
    return null;
  }

  if (isLoadingProduct) {
    return <RetailDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-neutral-500">Product not found</p>
      </div>
    );
  }

  const imageUrl = resolveProductImage(product.image);
  const priceChange = parseFloat(product.percentChange || "0");
  const isPositive = priceChange > 0;
  
  // Get similar products from same farm
  const similarProducts = allProducts
    .filter((p) => p.id !== id && p.farmId === product.farmId)
    .slice(0, 4);

  // Mock farm data (can be replaced with actual farm query later)
  const farm = {
    id: product.farmId,
    name: "Local Farm",
    location: "Maharashtra",
    avatar: "/images/farm-default.jpg",
    rating: "4.5"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-50 to-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <SmartBackButton />
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsFavorited(!isFavorited)}
            >
              <Heart
                className={`h-5 w-5 ${
                  isFavorited ? "fill-red-500 text-red-500" : "text-neutral-600"
                }`}
              />
            </Button>
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5 text-neutral-600" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="overflow-hidden rounded-2xl">
              <div className="relative aspect-square bg-gradient-to-br from-neutral-100 to-neutral-50">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.sentiment === "High" && (
                  <Badge className="absolute top-4 right-4 bg-green-500">
                    Popular
                  </Badge>
                )}
              </div>
            </Card>
          </motion.div>

          {/* Product Info & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Title & Farm */}
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-2 text-neutral-600">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">{farm.name}</span>
              <span className="text-sm">•</span>
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{farm.rating}</span>
              </div>
            </div>
            </div>

            {/* Price Block */}
            <RetailPriceBlock product={product} />

            {/* Mini Price Trend */}
            <Card className="p-4 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-neutral-700">
                  24h Price Trend
                </span>
                <div className={`flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                  {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  <span className="text-sm font-semibold">
                    {isPositive ? '+' : ''}{priceChange.toFixed(2)}%
                  </span>
                </div>
              </div>
              <RetailMiniGraph product={product} />
            </Card>

            {/* Quantity Selector */}
            <RetailQuantitySelector
              quantity={quantity}
              setQuantity={setQuantity}
              maxQuantity={product.quantityKg}
            />

            {/* Add to Cart */}
            <RetailAddToCart
              product={product}
              quantity={quantity}
              onSuccess={() => setLocation("/cart")}
            />

            {/* Stock Info */}
            <div className="text-sm text-neutral-600">
              <span className="font-medium">{product.quantityKg} kg</span> available
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="farmInfo">Farm Info</TabsTrigger>
          </TabsList>

          <TabsContent value="details" className="mt-6">
            <RetailProductInfo product={product} farm={farm} />
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <RetailReviews productId={product.id} />
          </TabsContent>

          <TabsContent value="farmInfo" className="mt-6">
            <Card className="p-6 rounded-lg">
              <h3 className="text-lg font-semibold mb-4">About {farm.name}</h3>
              <div className="space-y-3 text-sm text-neutral-700">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-neutral-500" />
                  <span>{farm.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{farm.rating} rating</span>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Similar Products */}
        {similarProducts && similarProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">
              Similar Products
            </h2>
            <SimilarProductsGrid products={similarProducts} />
          </div>
        )}
      </div>
    </div>
  );
}

function RetailDetailSkeleton() {
  return (
    <div className="min-h-screen bg-neutral-50 pb-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="aspect-square rounded-2xl" />
          <div className="space-y-6">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-14 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
