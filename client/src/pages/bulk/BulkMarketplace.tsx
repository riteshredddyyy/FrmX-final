import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useBuyerType } from "@/hooks/useBuyerType";
import { BulkProductCard, BulkLayout } from "@/components/bulk";
import type { Produce } from "@shared/schema";
import { Search, Filter, Grid3x3, List } from "lucide-react";

/**
 * BulkMarketplace - Dedicated marketplace for bulk buyers
 * Shows only bulk-relevant products with bulk pricing
 * Enforces 150 kg minimum throughout
 */
export default function BulkMarketplace() {
  const { isBulk, isLoading: buyerTypeLoading } = useBuyerType();
  const [, setLocation] = useLocation();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  // Redirect if not bulk buyer
  if (!buyerTypeLoading && !isBulk) {
    setLocation("/home");
    return null;
  }

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["/api/produce"],
    queryFn: async () => {
      const res = await fetch("/api/produce");
      return res.json() as Promise<Produce[]>;
    },
  });

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <BulkLayout>
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Bulk Marketplace
          </h1>
          <p className="text-lg text-slate-600">
            Wholesale pricing for bulk orders. Minimum 150 kg per item.
          </p>
        </motion.div>

        {/* Search & Filters Bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-slate-200"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-slate-50 border-slate-200 rounded-lg"
              />
            </div>

            {/* View Mode Toggle */}
            <div className="flex gap-2 border border-slate-200 rounded-lg p-1">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded transition-all ${
                  viewMode === "grid"
                    ? "bg-emerald-100 text-emerald-700"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Grid3x3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded transition-all ${
                  viewMode === "list"
                    ? "bg-emerald-100 text-emerald-700"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Filters Button */}
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant={showFilters ? "default" : "outline"}
              className="gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Filter Panel - Collapsible */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Min Available Qty (kg)
                </label>
                <Input type="number" placeholder="e.g., 500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Price per 100kg
                </label>
                <Input type="text" placeholder="e.g., ₹2500-₹3500" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Delivery Options
                </label>
                <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm">
                  <option value="">All Options</option>
                  <option value="standard">Standard</option>
                  <option value="express">Express</option>
                </select>
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Products Grid/List */}
        {isLoading ? (
          <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"} gap-6`}>
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-96 rounded-xl" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-slate-600">No products found. Try adjusting your search or filters.</p>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"} gap-6`}
          >
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <BulkProductCard product={product} viewMode={viewMode} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </BulkLayout>
  );
}
