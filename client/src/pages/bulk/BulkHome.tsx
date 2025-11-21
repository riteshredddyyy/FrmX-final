import { useBuyerType } from "@/hooks/useBuyerType";
import { useQuery } from "@tanstack/react-query";
import { Redirect, useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BulkTrendChart,
  BulkPriceTable,
  RFQButton,
  CertificationViewer,
  LogisticsTimeline,
} from "@/components/bulk";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Package,
  DollarSign,
  Truck,
  ShoppingCart,
  BarChart3,
} from "lucide-react";
import type { Produce } from "@shared/schema";

/**
 * BulkHome - Homepage for Bulk Buyers
 * 
 * Enterprise-grade layout with global design system showcasing:
 * - Featured products with trend charts
 * - Bulk pricing tables
 * - RFQ functionality
 * - Farm certifications
 * - Logistics timelines
 * - Quick action KPIs
 */
export default function BulkHome() {
  const { buyerType, isLoading: buyerTypeLoading } = useBuyerType();
  const [, setLocation] = useLocation();

  // Fetch featured products for bulk buyers
  const { data: products, isLoading: productsLoading } = useQuery<Produce[]>({
    queryKey: ["/api/produce"],
  });

  // Loading state
  if (buyerTypeLoading) {
    return <BulkHomeSkeleton />;
  }

  // Redirect if not bulk buyer
  if (buyerType !== "bulk") {
    return <Redirect to="/home" replace />;
  }

  // Get featured product for showcase
  const featuredProduct = products?.[0];

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            Bulk Buyer Dashboard
          </h1>
          <p className="text-slate-600">
            Enterprise procurement platform for wholesale agricultural products
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card 
            className="bg-white border-slate-200 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all"
            onClick={() => setLocation("/bulk/orders")}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-600">Active Orders</h3>
              <Package className="h-5 w-5 text-emerald-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">0</p>
            <p className="text-xs text-slate-500 mt-2">Pending fulfillment</p>
          </Card>

          <Card 
            className="bg-white border-slate-200 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all"
            onClick={() => setLocation("/bulk/insights")}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-600">Total Volume</h3>
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">0 <span className="text-lg">kg</span></p>
            <p className="text-xs text-slate-500 mt-2">This month</p>
          </Card>

          <Card 
            className="bg-white border-slate-200 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all"
            onClick={() => setLocation("/bulk/insights")}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-600">Total Spend</h3>
              <DollarSign className="h-5 w-5 text-purple-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">₹0</p>
            <p className="text-xs text-slate-500 mt-2">Last 30 days</p>
          </Card>

          <Card 
            className="bg-white border-slate-200 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all"
            onClick={() => setLocation("/bulk/orders")}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-slate-600">In Transit</h3>
              <Truck className="h-5 w-5 text-orange-600" />
            </div>
            <p className="text-3xl font-bold text-slate-900">0</p>
            <p className="text-xs text-slate-500 mt-2">Shipments tracking</p>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Featured Product with Trend Chart */}
          <div className="lg:col-span-2 space-y-5">
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2 text-slate-900">
                  <BarChart3 className="h-5 w-5 text-emerald-600" />
                  Market Trends
                </h2>
                {featuredProduct && (
                  <RFQButton
                    productId={featuredProduct.id.toString()}
                    productName={featuredProduct.name}
                  />
                )}
              </div>
              {productsLoading ? (
                <Skeleton className="h-80 bg-slate-100" />
              ) : featuredProduct ? (
                <BulkTrendChart product={featuredProduct} />
              ) : (
                <div className="h-80 flex items-center justify-center text-slate-500">
                  No market data available
                </div>
              )}
            </Card>

            {/* Bulk Pricing Table */}
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4 text-slate-900">Volume Pricing Tiers</h2>
              {featuredProduct ? (
                <BulkPriceTable basePrice={parseFloat(featuredProduct.currentPrice)} />
              ) : (
                <div className="text-center py-8 text-slate-500">
                  Loading pricing information...
                </div>
              )}
            </Card>

            {/* Logistics Timeline */}
            <LogisticsTimeline quantity={500} />
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Quick Actions */}
            <Card className="bg-white border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold mb-4 text-slate-900">Quick Actions</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => setLocation("/marketplace")}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  Browse Marketplace
                </Button>
                <Button
                  onClick={() => setLocation("/cart")}
                  variant="outline"
                  className="w-full border-slate-300 hover:bg-slate-50 text-slate-900 font-medium"
                >
                  View Cart
                </Button>
                <Button
                  onClick={() => setLocation("/bulk/orders")}
                  variant="outline"
                  className="w-full border-slate-300 hover:bg-slate-50 text-slate-900 font-medium"
                >
                  Track Orders
                </Button>
              </div>
            </Card>

            {/* Certifications */}
            <CertificationViewer farmId={featuredProduct?.farmId.toString()} />

            {/* Featured RFQ */}
            <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-200 p-6 shadow-sm">
              <h3 className="font-semibold mb-2 text-slate-900">Need a Custom Quote?</h3>
              <p className="text-sm text-slate-600 mb-4">
                Submit an RFQ for bulk orders, special requirements, or contract farming
              </p>
              {featuredProduct && (
                <RFQButton
                  productId={featuredProduct.id.toString()}
                  productName={featuredProduct.name}
                />
              )}
            </Card>

            {/* Market Insights */}
            <Card 
              className="bg-white border-slate-200 p-6 shadow-sm cursor-pointer hover:shadow-md transition-all"
              onClick={() => setLocation("/bulk/insights")}
            >
              <h3 className="font-semibold mb-4 text-slate-900">Market Insights</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-600">Top Product</p>
                    <p className="font-medium text-slate-900">{featuredProduct?.name || "N/A"}</p>
                  </div>
                  <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium">
                    {featuredProduct?.percentChange || "0%"}
                  </span>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-600">Available Suppliers</p>
                    <p className="font-medium text-slate-900">{products?.length || 0}</p>
                  </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-slate-600">Avg Lead Time</p>
                    <p className="font-medium text-slate-900">5-7 days</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-emerald-50 to-blue-50 border-emerald-200 p-8 mt-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold mb-2 text-slate-900">Ready to Place Your First Order?</h3>
              <p className="text-slate-600">
                Access premium agricultural products with enterprise-grade service
              </p>
            </div>
            <Button
              onClick={() => setLocation("/marketplace")}
              size="lg"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shrink-0"
            >
              Explore Marketplace
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

/**
 * Loading skeleton for BulkHome
 */
function BulkHomeSkeleton() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Skeleton className="h-10 w-64 mb-2 bg-slate-200" />
        <Skeleton className="h-5 w-96 mb-8 bg-slate-200" />
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 bg-slate-200" />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 space-y-5">
            <Skeleton className="h-96 bg-slate-200" />
            <Skeleton className="h-64 bg-slate-200" />
          </div>
          <div className="space-y-5">
            <Skeleton className="h-48 bg-slate-200" />
            <Skeleton className="h-64 bg-slate-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
