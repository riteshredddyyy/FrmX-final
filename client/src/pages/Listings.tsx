import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { ProduceCard } from "@/components/ProduceCard";
import type { Produce } from "@shared/schema";
import { motion } from "framer-motion";
import { SPACING, TYPOGRAPHY, ANIMATION, GRADIENTS, COLOR_PALETTE } from "@/lib/designSystem";
import { GridSkeleton, EmptyProducts } from "@/components/design-system";
import { MarketplaceFilters, FilterState, SortOption } from "@/components/marketplace/MarketplaceFilters";
import ProductQuickView from "@/components/marketplace/ProductQuickView";
import { useState, useMemo } from "react";
import { useSeedData } from "@/data/seed/useSeedData";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
};

export default function Listings() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 10000],
    availability: false,
    certifications: [],
    categories: [],
    freshnessScore: null,
    regions: [],
  });
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  const [quickViewProduct, setQuickViewProduct] = useState<Produce | null>(null);

  // Get seed data as fallback
  const seedData = useSeedData();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["produce"],
    queryFn: async () => {
      const res = await fetch("/api/produce");
      if (!res.ok) {
        // Use seed data as fallback if API fails
        return seedData.products.map(p => ({
          id: p.id,
          name: p.name,
          description: p.description || `Fresh ${p.name.toLowerCase()}`,
          currentPrice: p.currentPrice,
          percentChange: p.percentChange || '0',
          image: p.image,
          quantityKg: p.quantityKg,
          harvestTime: new Date(p.harvestTime),
          farmId: p.farmId,
          priceHistory: p.priceHistory || [],
          sentiment: p.sentiment || 'medium',
          volatility: p.volatility || 'medium',
        } as Produce));
      }
      const data = await res.json() as Produce[];
      // If no data from API, use seed data
      if (!data || data.length === 0) {
        return seedData.products.map(p => ({
          id: p.id,
          name: p.name,
          description: p.description || `Fresh ${p.name.toLowerCase()}`,
          currentPrice: p.currentPrice,
          percentChange: p.percentChange || '0',
          image: p.image,
          quantityKg: p.quantityKg,
          harvestTime: new Date(p.harvestTime),
          farmId: p.farmId,
          priceHistory: p.priceHistory || [],
          sentiment: p.sentiment || 'medium',
          volatility: p.volatility || 'medium',
        } as Produce));
      }
      return data;
    },
  });

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Price range - parse currentPrice (string) to number
    filtered = filtered.filter((p) => {
      const price = parseFloat(p.currentPrice);
      return price >= filters.priceRange[0] && price <= filters.priceRange[1];
    });

    // Availability filter
    if (filters.availability) {
      filtered = filtered.filter((p) => p.quantityKg && p.quantityKg > 0);
    }

    // Sorting
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => parseFloat(a.currentPrice) - parseFloat(b.currentPrice));
        break;
      case "price-desc":
        filtered.sort((a, b) => parseFloat(b.currentPrice) - parseFloat(a.currentPrice));
        break;
      case "date-desc":
        filtered.sort((a, b) => new Date(b.harvestTime).getTime() - new Date(a.harvestTime).getTime());
        break;
      case "popular":
      default:
        // Keep original order
        break;
    }

    return filtered;
  }, [products, searchQuery, filters, sortBy]);

  return (
    <div className={`min-h-screen ${GRADIENTS.BG_SOFT}`}>
      <section className={`relative ${SPACING.SECTION_PY} ${SPACING.SECTION_PX} overflow-hidden`}>
        {/* Background glows */}
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{
              background: COLOR_PALETTE.BRAND_GREEN,
              opacity: 0.03,
            }}
            animate={{ scale: [1, 1.1, 1], opacity: [0.03, 0.05, 0.03] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden="true"
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{
              background: '#3b82f6',
              opacity: 0.02,
            }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.02, 0.04, 0.02] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className={`${SPACING.CONTAINER_MAX} mx-auto`}>
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h1 className={`${TYPOGRAPHY.H2} mb-4 text-slate-900`}>
              Fresh Produce Listings
            </h1>
            <p className={`${TYPOGRAPHY.BODY_LG} text-slate-600 max-w-2xl mx-auto`}>
              Browse all available products in our marketplace. Real-time pricing and inventory.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <MarketplaceFilters
              onSearch={setSearchQuery}
              onFilter={setFilters}
              onSort={setSortBy}
            />
          </motion.div>

          {/* Results count */}
          {!isLoading && products.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 text-sm text-slate-600"
            >
              Showing {filteredProducts.length} of {products.length} products
              {searchQuery && (
                <span className="font-medium text-slate-900">
                  {" "}
                  for "{searchQuery}"
                </span>
              )}
            </motion.div>
          )}

          {/* Products grid */}
          {isLoading ? (
            <GridSkeleton count={9} />
          ) : filteredProducts.length === 0 ? (
            <EmptyProducts />
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {filteredProducts.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProduceCard 
                    produce={product} 
                    onQuickView={setQuickViewProduct}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Quick View Modal */}
      <ProductQuickView
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
