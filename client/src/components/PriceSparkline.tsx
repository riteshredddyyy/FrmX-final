import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * PriceSparkline - Ultra-modern micro-line chart
 * 
 * Smooth curved sparkline with hover interactions, trend-based coloring,
 * and floating tooltip. Designed for product cards with Apple x TradingView aesthetics.
 */

interface PriceSparklineProps {
  /** Array of price values (7-14 data points recommended) */
  data: number[];
  /** Chart height in pixels */
  height?: number;
  /** Chart width (defaults to full container width) */
  width?: number | string;
  /** Additional CSS classes */
  className?: string;
  /** Show subtle background grid */
  showGrid?: boolean;
  /** Add glow effect for trending products */
  isTrending?: boolean;
}

interface TooltipData {
  price: number;
  index: number;
  x: number;
  y: number;
}

export default function PriceSparkline({
  data,
  height = 48,
  width = "100%",
  className = "",
  showGrid = true,
  isTrending = false,
}: PriceSparklineProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Calculate trend direction
  const firstValue = data[0] || 0;
  const lastValue = data[data.length - 1] || 0;
  const isUptrend = lastValue >= firstValue;

  // Premium gradient colors
  const upGradientId = "price-up-gradient";
  const downGradientId = "price-down-gradient";
  const glowId = "price-glow";

  // Normalize data to fit within chart bounds
  const normalizeData = (values: number[]): { x: number; y: number }[] => {
    if (values.length === 0) return [];

    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;

    // Add 10% padding to top and bottom
    const padding = 0.1;
    const paddedHeight = height * (1 - 2 * padding);
    const yOffset = height * padding;

    // Add 2% horizontal padding on each side to prevent clipping
    const horizontalPadding = 2;
    const availableWidth = 100 - (2 * horizontalPadding);

    return values.map((value, index) => ({
      x: horizontalPadding + (index / (values.length - 1)) * availableWidth,
      y: yOffset + paddedHeight - ((value - minValue) / range) * paddedHeight,
    }));
  };

  const points = normalizeData(data);

  // Create smooth curved path using cubic bezier curves
  const createSmoothPath = (coords: { x: number; y: number }[]): string => {
    if (coords.length < 2) return "";

    let path = `M ${coords[0].x} ${coords[0].y}`;

    for (let i = 0; i < coords.length - 1; i++) {
      const current = coords[i];
      const next = coords[i + 1];
      
      // Control points for smooth cubic bezier curve
      const controlPoint1X = current.x + (next.x - current.x) * 0.5;
      const controlPoint1Y = current.y;
      const controlPoint2X = current.x + (next.x - current.x) * 0.5;
      const controlPoint2Y = next.y;

      path += ` C ${controlPoint1X} ${controlPoint1Y}, ${controlPoint2X} ${controlPoint2Y}, ${next.x} ${next.y}`;
    }

    return path;
  };

  const linePath = createSmoothPath(points);

  // Create area path (line + close to bottom) with proper boundaries
  const firstX = points.length > 0 ? points[0].x : 0;
  const lastX = points.length > 0 ? points[points.length - 1].x : 100;
  const areaPath = linePath + ` L ${lastX} ${height} L ${firstX} ${height} Z`;

  // Find closest point on hover
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 100;

    // Find closest data point
    let closestIndex = 0;
    let minDistance = Infinity;

    points.forEach((point, index) => {
      const distance = Math.abs(point.x - mouseX);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });

    const closestPoint = points[closestIndex];
    setHoveredIndex(closestIndex);
    setTooltip({
      price: data[closestIndex],
      index: closestIndex,
      x: closestPoint.x,
      y: closestPoint.y,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
    setHoveredIndex(null);
  };

  // Format price for tooltip
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);
  };

  return (
    <div className={`relative ${className}`} style={{ width }}>
      {/* SVG Chart */}
      <svg
        ref={svgRef}
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        className="w-full cursor-crosshair"
        style={{ height: `${height}px` }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Gradient Definitions */}
        <defs>
          {/* Uptrend gradient (green) */}
          <linearGradient id={upGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2EB872" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#2EB872" stopOpacity="0.05" />
          </linearGradient>

          {/* Downtrend gradient (red) */}
          <linearGradient id={downGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E06666" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#E06666" stopOpacity="0.05" />
          </linearGradient>

          {/* Glow filter for trending products */}
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background grid (5% opacity) */}
        {showGrid && (
          <g opacity="0.05">
            {/* Horizontal lines */}
            <line x1="0" y1={height * 0.25} x2="100" y2={height * 0.25} stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1={height * 0.5} x2="100" y2={height * 0.5} stroke="currentColor" strokeWidth="0.5" />
            <line x1="0" y1={height * 0.75} x2="100" y2={height * 0.75} stroke="currentColor" strokeWidth="0.5" />
            
            {/* Vertical lines */}
            {[...Array(7)].map((_, i) => (
              <line
                key={i}
                x1={(i + 1) * (100 / 8)}
                y1="0"
                x2={(i + 1) * (100 / 8)}
                y2={height}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
          </g>
        )}

        {/* Area fill with gradient */}
        <motion.path
          d={areaPath}
          fill={`url(#${isUptrend ? upGradientId : downGradientId})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        />

        {/* Line path */}
        <motion.path
          d={linePath}
          fill="none"
          stroke={isUptrend ? "#2EB872" : "#E06666"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={isTrending ? `url(#${glowId})` : undefined}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ 
            pathLength: { duration: 1.2, ease: "easeOut" },
            opacity: { duration: 0.3 }
          }}
        />

        {/* Hover dot marker */}
        <AnimatePresence>
          {tooltip && hoveredIndex !== null && (
            <motion.circle
              cx={points[hoveredIndex].x}
              cy={points[hoveredIndex].y}
              r="2.5"
              fill="white"
              stroke={isUptrend ? "#2EB872" : "#E06666"}
              strokeWidth="2"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            />
          )}
        </AnimatePresence>
      </svg>

      {/* Floating tooltip */}
      <AnimatePresence>
        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute pointer-events-none z-50"
            style={{
              left: `${tooltip.x}%`,
              top: `${tooltip.y}px`,
              transform: "translate(-50%, -120%)",
            }}
          >
            <div
              className="px-3 py-1.5 rounded-lg shadow-xl border"
              style={{
                background: "rgba(255, 255, 255, 0.98)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                borderColor: isUptrend 
                  ? "rgba(46, 184, 114, 0.2)" 
                  : "rgba(224, 102, 102, 0.2)",
                boxShadow: isUptrend
                  ? "0 8px 24px -4px rgba(46, 184, 114, 0.25), 0 4px 12px -2px rgba(0, 0, 0, 0.1)"
                  : "0 8px 24px -4px rgba(224, 102, 102, 0.25), 0 4px 12px -2px rgba(0, 0, 0, 0.1)",
              }}
            >
              {/* Price */}
              <div className="text-sm font-bold text-slate-900 whitespace-nowrap">
                {formatPrice(tooltip.price)}
              </div>
              
              {/* Day index */}
              <div className="text-xs text-slate-500 whitespace-nowrap">
                Day {tooltip.index + 1}
              </div>
            </div>

            {/* Tooltip arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-[-3px]"
              style={{
                width: 0,
                height: 0,
                borderLeft: "5px solid transparent",
                borderRight: "5px solid transparent",
                borderTop: "3px solid rgba(255, 255, 255, 0.98)",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * USAGE EXAMPLE:
 * 
 * In a product card:
 * 
 * ```tsx
 * import PriceSparkline from '@/components/PriceSparkline';
 * 
 * function ProductCard({ product }) {
 *   // 7-14 data points showing price history
 *   const priceHistory = [22.2, 21.9, 21.5, 22.0, 22.3, 22.1, 22.5, 22.8, 22.6, 23.0];
 * 
 *   return (
 *     <div className="p-4 bg-white rounded-xl shadow-md">
 *       <h3 className="font-semibold text-slate-900">{product.name}</h3>
 *       <p className="text-2xl font-bold text-emerald-600">
 *         ₹{product.currentPrice}
 *       </p>
 *       
 *       <div className="mt-3">
 *         <PriceSparkline 
 *           data={priceHistory}
 *           height={48}
 *           isTrending={product.isTrending}
 *         />
 *         <span className="text-xs text-slate-500 mt-1 block">
 *           Last 10 days
 *         </span>
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 * 
 * With custom height and no grid:
 * 
 * ```tsx
 * <PriceSparkline 
 *   data={[100, 105, 103, 108, 110, 107, 112, 115]}
 *   height={55}
 *   showGrid={false}
 * />
 * ```
 * 
 * With trending glow effect:
 * 
 * ```tsx
 * <PriceSparkline 
 *   data={prices}
 *   height={50}
 *   isTrending={true}
 *   className="mb-2"
 * />
 * ```
 */
