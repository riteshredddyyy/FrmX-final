import { useLocation } from "wouter";
import { useBuyerType } from "@/hooks/useBuyerType";
import { Button } from "@/components/ui/button";
import {
  Package,
  TrendingUp,
  DollarSign,
  Truck,
} from "lucide-react";

/**
 * BulkDashboard - Dashboard for bulk buyers
 * Shows KPIs, recent orders, saved carriers
 * TODO: Implement full dashboard with analytics
 */
export default function BulkDashboard() {
  const [, setLocation] = useLocation();
  const { isBulk, isLoading } = useBuyerType();

  // Redirect if not bulk buyer
  if (!isLoading && !isBulk) {
    setLocation("/home");
    return null;
  }

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard</h1>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Open Orders</h3>
              <Package className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">0</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Pending Logistics</h3>
              <Truck className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">0</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Total Spent</h3>
              <DollarSign className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">₹0</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-slate-600">Total Volume</h3>
              <TrendingUp className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-2xl font-bold text-slate-900">0 kg</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h2>
          <div className="flex gap-4">
            <Button
              onClick={() => setLocation("/bulk/market")}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              Browse Products
            </Button>
            <Button
              variant="outline"
              onClick={() => setLocation("/bulk/cart")}
            >
              View Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
