import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useBulkCart } from "@/context/BulkCartContext";
import {
  ArrowLeft,
  ShoppingCart,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Download,
  FileText,
  Microscope,
  Flag,
  BarChart3,
  Truck,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useBuyerType } from "@/hooks/useBuyerType";
import { resolveProductImage } from "@/lib/resolveProductImage";
import {
  BulkTrendChart,
  BulkPriceTable,
  RFQButton,
  LogisticsTimeline,
  CertificationViewer,
} from "@/components/bulk";
import { useToast } from "@/hooks/use-toast";

/**
 * BulkProductDetail - Enterprise Product Detail Page
 * 
 * Modern, readable, fully interactive product page for bulk buyers
 * with comprehensive analytics, pricing, and procurement tools
 */
export default function BulkProductDetail() {
  const params = useParams<{ id: string }>();
  const [, setLocation] = useLocation();
  const { isBulk, isLoading: buyerTypeLoading } = useBuyerType();
  const { toast } = useToast();
  const { addToCart } = useBulkCart();
  
  const [quantity, setQuantity] = useState(500);
  const [activeTab, setActiveTab] = useState("analytics");
  const [notes, setNotes] = useState("");
  const MIN_BULK_QTY = 100;

  // Scroll to top when component mounts or ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [params.id]);

  // Wait for buyer type to load before redirecting
  if (buyerTypeLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!isBulk) {
    setLocation("/product/" + params.id);
    return null;
  }

  // Fetch product details
  const { data: product, isLoading } = useQuery({
    queryKey: ["/api/produce", params.id],
    queryFn: async () => {
      const res = await fetch(`/api/produce/${params.id}`);
      if (!res.ok) throw new Error("Failed to fetch product");
      return res.json();
    },
  });

  // Loading state
  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center px-4">
        <Card className="bg-white border-slate-200 p-8 text-center max-w-md shadow-sm">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-semibold text-slate-900 mb-2">Product Not Found</h1>
          <p className="text-slate-600 mb-6">We couldn't find this product in our catalog.</p>
          <Button
            onClick={() => setLocation("/marketplace")}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Marketplace
          </Button>
        </Card>
      </div>
    );
  }

  const priceChange = parseFloat(product.percentChange || "0");
  const isPositive = priceChange >= 0;
  const basePrice = parseFloat(product.currentPrice);
  const totalPrice = basePrice * quantity;

  // Handler functions
  const handleExportData = () => {
    toast({
      title: "Exporting Data",
      description: "Generating CSV with pricing and analytics...",
    });
    // TODO: Implement CSV export
    console.log("Export data for product:", product.id);
  };

  const handleRequestSample = () => {
    toast({
      title: "Sample Request Sent",
      description: `Sample request for ${product.name} has been submitted.`,
    });
  };

  const handleScheduleInspection = () => {
    toast({
      title: "Inspection Scheduled",
      description: "Our team will contact you within 24 hours.",
    });
  };

  const handleReportIssue = () => {
    toast({
      title: "Report Submitted",
      description: "Thank you for your feedback. We'll investigate this.",
    });
  };

  const handleSaveNotes = () => {
    toast({
      title: "Notes Saved",
      description: "Your procurement notes have been saved successfully.",
    });
  };

  const handleAddToCart = async () => {
    if (quantity < MIN_BULK_QTY) {
      toast({
        title: "Quantity Too Low",
        description: `Minimum bulk order is ${MIN_BULK_QTY} kg`,
        variant: "destructive",
      });
      return;
    }
    
    if (!product) return;
    
    try {
      await addToCart({
        productId: product.id,
        name: product.name,
        pricePerKg: parseFloat(product.currentPrice),
        quantityKg: quantity,
        maxAvailableKg: product.quantityKg || 10000,
        image: product.image,
      });
    } catch (error) {
      // CartContext already shows toast for errors
      console.error("Failed to add to cart:", error);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Back Button */}
        <button
          onClick={() => setLocation("/marketplace")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-6 font-medium transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Marketplace
        </button>

        {/* Product Header */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-semibold text-slate-900">
                  {product.name}
                </h1>
                <Badge className="bg-emerald-600 text-white">Bulk Available</Badge>
              </div>
              <p className="text-slate-600">{product.category || "Premium Agricultural Product"}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div
                className={`flex items-center gap-1.5 text-sm font-semibold px-3 py-1.5 rounded-lg ${
                  isPositive
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
                }`}
              >
                {isPositive ? (
                  <TrendingUp className="w-4 h-4" />
                ) : (
                  <TrendingDown className="w-4 h-4" />
                )}
                {isPositive ? "+" : ""}{priceChange}%
              </div>
              <p className="text-xs text-slate-500">Last 24 hours</p>
            </div>
          </div>
        </div>

        {/* Main 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Column 1: Product Image & Summary */}
          <div className="lg:col-span-4 space-y-5">
            {/* Product Image */}
            <Card className="bg-white border-slate-200 p-0 overflow-hidden shadow-sm">
              <img
                src={resolveProductImage(product.image)}
                alt={product.name}
                className="w-full h-80 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-slate-900 mb-4">Product Details</h3>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Available Stock</span>
                    <span className="text-slate-900 font-medium">{product.quantityKg || 5000}+ kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Origin</span>
                    <span className="text-slate-900 font-medium">Premium Farm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Quality Grade</span>
                    <span className="text-emerald-700 font-medium">Grade A</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Delivery Time</span>
                    <span className="text-slate-900 font-medium">5-7 days</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Certifications */}
            <CertificationViewer farmId={product.farmId} />

            {/* Quick Actions */}
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  onClick={handleExportData}
                  variant="outline"
                  className="w-full justify-start border-slate-300 hover:bg-slate-50 text-slate-900"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button
                  onClick={handleRequestSample}
                  variant="outline"
                  className="w-full justify-start border-slate-300 hover:bg-slate-50 text-slate-900"
                >
                  <Microscope className="w-4 h-4 mr-2" />
                  Request Sample
                </Button>
                <Button
                  onClick={handleScheduleInspection}
                  variant="outline"
                  className="w-full justify-start border-slate-300 hover:bg-slate-50 text-slate-900"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  Schedule Inspection
                </Button>
                <Button
                  onClick={handleReportIssue}
                  variant="outline"
                  className="w-full justify-start border-slate-300 hover:bg-slate-50 text-slate-900"
                >
                  <Flag className="w-4 h-4 mr-2" />
                  Report Issue
                </Button>
              </div>
            </Card>
          </div>

          {/* Column 2: Analytics & Tables */}
          <div className="lg:col-span-5 space-y-5">
            {/* Tabs for Analytics/Logistics/Compliance */}
            <Card className="bg-white border-slate-200 shadow-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="border-b border-slate-200 px-6 pt-6">
                  <TabsList className="bg-slate-100 border border-slate-200">
                    <TabsTrigger value="analytics" className="data-[state=active]:bg-white">
                      <BarChart3 className="w-4 h-4 mr-2" />
                      Analytics
                    </TabsTrigger>
                    <TabsTrigger value="logistics" className="data-[state=active]:bg-white">
                      <Truck className="w-4 h-4 mr-2" />
                      Logistics
                    </TabsTrigger>
                    <TabsTrigger value="compliance" className="data-[state=active]:bg-white">
                      <Shield className="w-4 h-4 mr-2" />
                      Compliance
                    </TabsTrigger>
                  </TabsList>
                </div>

                <div className="p-6">
                  <TabsContent value="analytics" className="mt-0">
                    <h3 className="font-semibold text-slate-900 mb-4">Price Trend Analysis</h3>
                    <BulkTrendChart product={product} />
                    <p className="text-sm text-slate-600 mt-4">
                      Real-time market analysis over the last 50 data points
                    </p>
                  </TabsContent>

                  <TabsContent value="logistics" className="mt-0">
                    <LogisticsTimeline quantity={quantity} />
                  </TabsContent>

                  <TabsContent value="compliance" className="mt-0">
                    <div className="space-y-4">
                      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <h4 className="font-medium text-slate-900 mb-2">Food Safety</h4>
                        <p className="text-sm text-slate-600">
                          FSSAI certified • ISO 22000 compliant • Regular quality audits
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <h4 className="font-medium text-slate-900 mb-2">Organic Certification</h4>
                        <p className="text-sm text-slate-600">
                          Organic India certified • No synthetic pesticides • Verified by third party
                        </p>
                      </div>
                      <div className="bg-slate-50 rounded-lg p-4 border border-slate-200">
                        <h4 className="font-medium text-slate-900 mb-2">Environmental Standards</h4>
                        <p className="text-sm text-slate-600">
                          Sustainable farming practices • Water conservation • Carbon neutral shipping
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </Card>

            {/* Volume Pricing Table */}
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Volume Pricing Tiers</h3>
              <BulkPriceTable basePrice={basePrice} />
              <p className="text-sm text-slate-600 mt-4">
                Click any tier to filter marketplace by quantity
              </p>
            </Card>
          </div>

          {/* Column 3: Order & Negotiation */}
          <div className="lg:col-span-3 space-y-5">
            {/* Pricing Card */}
            <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-200 p-6 shadow-sm sticky top-6">
              <h3 className="font-semibold text-slate-900 mb-4">Order Details</h3>

              {/* Current Price */}
              <div className="bg-slate-50 rounded-lg p-4 mb-4 border border-slate-200">
                <p className="text-sm text-slate-600 mb-1">Current Price (per kg)</p>
                <p className="text-3xl font-bold text-emerald-700">
                  ₹{basePrice.toFixed(2)}
                </p>
                <p className="text-xs text-slate-500 mt-1">Bulk pricing applied</p>
              </div>

              {/* MOQ Selector */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-900 mb-3">
                  Order Quantity (kg)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[100, 500, 1000].map((preset) => (
                    <button
                      key={preset}
                      onClick={() => setQuantity(preset)}
                      className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                        quantity === preset
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-50 text-slate-900 hover:bg-slate-100 border border-slate-200"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={MIN_BULK_QTY}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(MIN_BULK_QTY, parseInt(e.target.value) || MIN_BULK_QTY))}
                  className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-emerald-500"
                />
                {quantity < MIN_BULK_QTY && (
                  <p className="text-xs text-red-600 mt-2">
                    Minimum order: {MIN_BULK_QTY} kg
                  </p>
                )}
              </div>

              {/* Total Price */}
              <div className="bg-slate-50 rounded-lg p-4 mb-4 border border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Total Price</span>
                  <span className="text-2xl font-bold text-slate-900">
                    ₹{totalPrice.toFixed(2)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">
                  {quantity} kg × ₹{basePrice.toFixed(2)}/kg
                </p>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <Button
                  onClick={handleAddToCart}
                  disabled={quantity < MIN_BULK_QTY}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6 disabled:bg-slate-300 disabled:cursor-not-allowed"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                
                <RFQButton
                  productId={product.id.toString()}
                  productName={product.name}
                />
              </div>

              <p className="text-xs text-slate-500 text-center mt-4">
                ✓ Secure checkout • ✓ Free shipping on orders over 500kg
              </p>
            </Card>

            {/* Procurement Notes */}
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-4">Procurement Notes</h3>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add internal notes, specifications, or requirements..."
                className="w-full h-32 px-3 py-2 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 text-sm resize-none"
              />
              <Button
                onClick={handleSaveNotes}
                variant="outline"
                className="w-full mt-3 border-slate-300 hover:bg-slate-50 text-slate-900"
              >
                Save Notes
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Loading Skeleton
 */
function ProductDetailSkeleton() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="h-10 w-48 bg-slate-200 rounded mb-6 animate-pulse" />
        <div className="h-12 w-96 bg-slate-200 rounded mb-6 animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-5">
            <div className="h-96 bg-slate-200 rounded animate-pulse" />
            <div className="h-64 bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="lg:col-span-5 space-y-5">
            <div className="h-[500px] bg-slate-200 rounded animate-pulse" />
            <div className="h-64 bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="lg:col-span-3 space-y-5">
            <div className="h-[600px] bg-slate-200 rounded animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
