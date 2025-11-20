import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { fadeUp, staggerContainer, staggerItem, cardHover } from "@/lib/motion";
import { resolveProductImage } from "@/lib/resolveProductImage";
import { TrendingUp, ArrowUp, ArrowDown } from "lucide-react";
import { GridSkeletonLoader } from "@/components/SkeletonLoader";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import PriceSparkline from "@/components/PriceSparkline";
import { useState, useEffect } from "react";
import { useSeedData } from "@/data/seed/useSeedData";

// Product card component with candlestick chart
function ProductCard({ product }: { product: any }) {
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const currentPrice = Number(product?.currentPrice ?? 0);
  const percentChange = parseFloat(product?.percentChange ?? 0);
  const isTrending = percentChange > 0;

  useEffect(() => {
    // Fetch price history or generate mock data
    const fetchPriceHistory = async () => {
      try {
        const response = await fetch(`/api/market/price-history/${product.id}`);
        if (response.ok) {
          const data = await response.json();
          const prices = data.map((item: any) => Number(item.price || item.value || 0));
          setPriceHistory(prices.slice(-7));
        } else {
          generateMockPriceHistory();
        }
      } catch (error) {
        generateMockPriceHistory();
      }
    };

    const generateMockPriceHistory = () => {
      const basePrice = currentPrice || 100;
      const volatility = 0.05;
      const trend = isTrending ? 0.01 : -0.01;
      
      const history: number[] = [];
      for (let i = 6; i >= 0; i--) {
        const randomFactor = 1 + (Math.random() - 0.5) * volatility;
        const trendFactor = 1 + trend * i;
        const price = basePrice * randomFactor * trendFactor;
        history.push(Number(price.toFixed(2)));
      }
      setPriceHistory(history);
    };

    fetchPriceHistory();
  }, [product.id, currentPrice, isTrending]);

  const yesterdayPrice = priceHistory.length >= 2 ? priceHistory[priceHistory.length - 2] : currentPrice;
  const priceIsRising = currentPrice > yesterdayPrice;
  const priceIsFalling = currentPrice < yesterdayPrice;

  return (
    <motion.div
      variants={staggerItem}
      className="h-full rounded-2xl bg-white p-5 shadow-md border border-slate-200/60 transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-[2px] hover:shadow-lg hover:border-slate-300/80 relative overflow-hidden group"
      style={{
        background: 'linear-gradient(to bottom, #ffffff 0%, #fafafa 100%)',
        boxShadow: '0 4px 12px -2px rgba(0, 0, 0, 0.08), 0 2px 6px -1px rgba(0, 0, 0, 0.04)',
      }}
    >
      {/* Subtle inner glow on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none" 
           style={{ boxShadow: 'inset 0 1px 0 0 rgba(255,255,255,0.6)' }} 
      />

      {/* Image container */}
      <div className="relative mb-4 overflow-hidden rounded-xl bg-slate-100 h-48">
        <img
          src={resolveProductImage(product.image)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = '/images/fallback.svg';
          }}
        />

        {/* Trending badge */}
        {isTrending && (
          <div className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
            <TrendingUp className="w-3 h-3" />
            Trending
          </div>
        )}

        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>

      {/* Content */}
      <h3 className="mb-2 font-bold text-slate-950 line-clamp-2">{product.name}</h3>
      <p className="text-sm text-slate-600 mb-3 line-clamp-2">{product.description}</p>

      {/* Price section with trend icon */}
      <div className="mb-3">
        <p className="text-xs text-slate-500 mb-1">Price per kg</p>
        <div className="flex items-baseline gap-2">
          <p className="text-xl font-bold text-emerald-600">
            ₹{currentPrice.toFixed(2)}
          </p>
          {priceHistory.length >= 2 && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {priceIsRising && <ArrowUp className="w-3.5 h-3.5 text-[#3FAF62]" />}
              {priceIsFalling && <ArrowDown className="w-3.5 h-3.5 text-[#D9534F]" />}
            </motion.div>
          )}
        </div>
      </div>

      {/* Price Sparkline - Smooth micro-line chart */}
      {priceHistory.length >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-3 w-full"
        >
          <PriceSparkline
            data={priceHistory}
            height={48}
            showGrid={true}
            isTrending={isTrending}
          />
          <span className="text-xs text-slate-500 font-medium mt-1.5 block">
            Last 7 days
          </span>
        </motion.div>
      )}

      {/* Available quantity */}
      <div className="mb-3">
        <p className="text-xs text-slate-500">Available</p>
        <p className="text-lg font-semibold text-slate-900">{Number(product?.quantityKg ?? 0)} kg</p>
      </div>

      {/* Action button */}
      <Link href={`/produce/${product.id}`}>
        <button className="w-full py-2 rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg">
          View Details
        </button>
      </Link>
    </motion.div>
  );
}

export function LiveMarketplace() {
  // Get seed data as fallback
  const seedData = useSeedData();
  
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["produce"],
    queryFn: async () => {
      try {
        const res = await fetch("/api/produce");
        if (!res.ok) {
          // Use seed data products (limit to 6 for homepage)
          return seedData.products.slice(0, 6).map(p => ({
            id: p.id,
            name: p.name,
            description: p.description || `Fresh ${p.name.toLowerCase()} from ${p.farmId}`,
            currentPrice: p.currentPrice,
            quantityKg: p.quantityKg,
            percentChange: p.priceHistory?.length >= 2 
              ? (((parseFloat(p.currentPrice) - Number(p.priceHistory[p.priceHistory.length - 2].price)) / Number(p.priceHistory[p.priceHistory.length - 2].price)) * 100).toFixed(2)
              : '0',
            image: `/images/products/${p.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
            priceHistory: p.priceHistory || [],
          }));
        }
        const data = await res.json();
        // If API returns empty array, use seed data
        if (!data || data.length === 0) {
          return seedData.products.slice(0, 6).map(p => ({
            id: p.id,
            name: p.name,
            description: p.description || `Fresh ${p.name.toLowerCase()} from ${p.farmId}`,
            currentPrice: p.currentPrice,
            quantityKg: p.quantityKg,
            percentChange: p.priceHistory?.length >= 2 
              ? (((parseFloat(p.currentPrice) - Number(p.priceHistory[p.priceHistory.length - 2].price)) / Number(p.priceHistory[p.priceHistory.length - 2].price)) * 100).toFixed(2)
              : '0',
            image: `/images/products/${p.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
            priceHistory: p.priceHistory || [],
          }));
        }
        return data;
      } catch (error) {
        console.error('Failed to fetch products, using seed data:', error);
        return seedData.products.slice(0, 6).map(p => ({
          id: p.id,
          name: p.name,
          description: p.description || `Fresh ${p.name.toLowerCase()} from ${p.farmId}`,
          currentPrice: p.currentPrice,
          quantityKg: p.quantityKg,
          percentChange: p.priceHistory?.length >= 2 
            ? (((parseFloat(p.currentPrice) - Number(p.priceHistory[p.priceHistory.length - 2].price)) / Number(p.priceHistory[p.priceHistory.length - 2].price)) * 100).toFixed(2)
            : '0',
          image: `/images/products/${p.name.toLowerCase().replace(/\s+/g, '-')}.jpg`,
          priceHistory: p.priceHistory || [],
        }));
      }
    },
  });

  if (isLoading) {
    return (
      <section className="section-separator relative py-28 lg:py-36 overflow-hidden bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            className="mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center gap-2">
                <motion.div
                  className="w-2 h-2 bg-emerald-600 rounded-full"
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm font-semibold text-emerald-600">LIVE</span>
              </div>
            </div>
            <h2 className="mb-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Live Marketplace
            </h2>
            <p className="text-lg text-slate-600">
              Real-time trading with fresh updates every second. Premium quality, verified traders.
            </p>
          </motion.div>
          <GridSkeletonLoader count={6} />
        </div>
      </section>
    );
  }

  return (
    <section id="marketplace" className="section-separator relative py-28 lg:py-36 overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header with live indicator */}
        <motion.div
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center gap-2">
              <motion.div
                className="w-2 h-2 bg-emerald-600 rounded-full"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <span className="text-sm font-semibold text-emerald-600">LIVE</span>
            </div>
          </div>
          <h2 className="mb-2 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Live Marketplace
          </h2>
          <p className="text-lg text-slate-600">
            Fresh produce. Real prices. Verified suppliers. Trade like a pro with real-time charts and clean analytics.
          </p>
        </motion.div>

        {/* Product grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {products.slice(0, 6).map((product: any) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* Browse all button */}
        <motion.div
          className="mt-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <Link href="/listings">
            <Button className="px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-200">
              Browse All Listings →
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

