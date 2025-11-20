import { useMemo, useEffect, useState } from "react";

/**
 * FrmXSparkline - Premium smooth sparkline for FrmX product cards
 * 
 * A lightweight, elegant SVG sparkline with smooth curves, subtle gradients,
 * and animations. Designed to match FrmX's wheat-cream + emerald aesthetic.
 * 
 * Features:
 * - Smooth cubic bezier curves (no jagged lines)
 * - Automatic trend detection (up/down coloring)
 * - Soft gradient fill under the line
 * - Stroke animation on mount (left-to-right reveal)
 * - Accessible with trend summary
 * - Zero dependencies (pure SVG)
 */

interface FrmXSparklineProps {
  /** Array of numeric values (e.g., last 7 days of prices) */
  data: number[];
  /** SVG width in pixels */
  width?: number;
  /** SVG height in pixels */
  height?: number;
  /** Line thickness */
  strokeWidth?: number;
  /** Color for upward trend */
  upColor?: string;
  /** Color for downward trend */
  downColor?: string;
  /** Color for gradient fill (mint-ish) */
  gradientColor?: string;
  /** Enable stroke animation on mount */
  animate?: boolean;
  /** Additional CSS classes */
  className?: string;
  /** Hide from screen readers (decorative only) */
  ariaHidden?: boolean;
}

/**
 * Normalize data points to fit within SVG viewBox with padding
 */
function normalizeData(
  data: number[],
  width: number,
  height: number,
  padding = 0.06
): { x: number; y: number }[] {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1; // Prevent division by zero

  const paddingY = height * padding;
  const usableHeight = height - paddingY * 2;

  return data.map((value, index) => ({
    x: (index / (data.length - 1)) * width,
    y: paddingY + usableHeight - ((value - min) / range) * usableHeight,
  }));
}

/**
 * Generate smooth SVG path using simplified Catmull-Rom to Cubic Bezier conversion
 * Creates flowing curves instead of straight line segments
 */
function createSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length < 2) return "";
  if (points.length === 2) {
    return `M ${points[0].x},${points[0].y} L ${points[1].x},${points[1].y}`;
  }

  let path = `M ${points[0].x},${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];

    // Calculate control points for smooth curve
    const prev = points[i - 1] || current;
    const afterNext = points[i + 2] || next;

    // Tension factor (0 = straight lines, 0.5 = very curvy)
    const tension = 0.3;

    // Control point 1 (from current point)
    const cp1x = current.x + (next.x - prev.x) * tension;
    const cp1y = current.y + (next.y - prev.y) * tension;

    // Control point 2 (to next point)
    const cp2x = next.x - (afterNext.x - current.x) * tension;
    const cp2y = next.y - (afterNext.y - current.y) * tension;

    path += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${next.x},${next.y}`;
  }

  return path;
}

/**
 * Calculate percentage change from first to last value
 */
function calculateTrend(data: number[]): number {
  if (data.length < 2) return 0;
  const first = data[0];
  const last = data[data.length - 1];
  return ((last - first) / first) * 100;
}

export default function FrmXSparkline({
  data,
  width = 240,
  height = 40,
  strokeWidth = 1.2,
  upColor = "#16A34A",
  downColor = "#DC2626",
  gradientColor = "#D8F5DD",
  animate = true,
  className = "",
  ariaHidden = false,
}: FrmXSparklineProps) {
  const [isAnimating, setIsAnimating] = useState(animate);

  // Calculate normalized points and paths (memoized for performance)
  const { points, linePath, areaPath, trend, trendPercent } = useMemo(() => {
    if (!data || data.length < 2) {
      return {
        points: [],
        linePath: "",
        areaPath: "",
        trend: "flat",
        trendPercent: 0,
      };
    }

    const normalizedPoints = normalizeData(data, width, height);
    const smoothLine = createSmoothPath(normalizedPoints);

    // Create area path (line + close to bottom)
    const areaPathStr = smoothLine + ` L ${width},${height} L 0,${height} Z`;

    const percentChange = calculateTrend(data);
    const trendDirection =
      percentChange > 0.1 ? "up" : percentChange < -0.1 ? "down" : "flat";

    return {
      points: normalizedPoints,
      linePath: smoothLine,
      areaPath: areaPathStr,
      trend: trendDirection,
      trendPercent: percentChange,
    };
  }, [data, width, height]);

  // Determine colors based on trend
  const strokeColor = trend === "up" ? upColor : trend === "down" ? downColor : "#93A1A1";
  const glowColor = trend === "up" 
    ? `${upColor}40` 
    : trend === "down" 
    ? `${downColor}40` 
    : "#93A1A140";

  // Unique ID for gradient (prevents conflicts when multiple sparklines on page)
  const gradientId = useMemo(
    () => `sparkline-gradient-${Math.random().toString(36).substr(2, 9)}`,
    []
  );

  const filterId = useMemo(
    () => `sparkline-glow-${Math.random().toString(36).substr(2, 9)}`,
    []
  );

  // Reset animation state when data changes
  useEffect(() => {
    if (animate) {
      setIsAnimating(false);
      const timer = setTimeout(() => setIsAnimating(true), 50);
      return () => clearTimeout(timer);
    }
  }, [data, animate]);

  // Accessibility label
  const trendLabel =
    trend === "up"
      ? `Price trend: up ${Math.abs(trendPercent).toFixed(1)}%`
      : trend === "down"
      ? `Price trend: down ${Math.abs(trendPercent).toFixed(1)}%`
      : "Price trend: stable";

  if (!data || data.length < 2) {
    return null;
  }

  return (
    <div className={`inline-block ${className}`} style={{ width: "100%" }}>
      <svg
        width="100%"
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="overflow-visible transition-opacity duration-200 hover:opacity-100 opacity-90"
        aria-hidden={ariaHidden}
        role={ariaHidden ? undefined : "img"}
        aria-label={ariaHidden ? undefined : trendLabel}
      >
        <title>{trendLabel}</title>

        {/* Gradient definition for area fill */}
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.15" />
            <stop offset="50%" stopColor={gradientColor} stopOpacity="0.08" />
            <stop offset="100%" stopColor={gradientColor} stopOpacity="0.02" />
          </linearGradient>

          {/* Soft glow filter for line */}
          <filter id={filterId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="1.2" />
            </feComponentTransfer>
          </filter>
        </defs>

        {/* Area fill under the line */}
        <path
          d={areaPath}
          fill={`url(#${gradientId})`}
          className={animate && isAnimating ? "animate-fade-in" : ""}
          style={{
            animation: animate && isAnimating ? "fadeIn 0.6s ease-out" : "none",
          }}
        />

        {/* Glow layer (subtle) */}
        <path
          d={linePath}
          fill="none"
          stroke={glowColor}
          strokeWidth={strokeWidth + 0.8}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${filterId})`}
          opacity="0.6"
        />

        {/* Main line stroke */}
        <path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={animate && isAnimating ? "animate-draw" : ""}
          style={{
            strokeDasharray: animate && isAnimating ? width * 1.5 : "none",
            strokeDashoffset: animate && isAnimating ? width * 1.5 : 0,
            animation:
              animate && isAnimating
                ? "drawStroke 1s ease-out forwards"
                : "none",
          }}
        />

        {/* Optional: subtle dot at the last point */}
        {points.length > 0 && (
          <circle
            cx={points[points.length - 1].x}
            cy={points[points.length - 1].y}
            r={strokeWidth * 1.5}
            fill={strokeColor}
            opacity="0.8"
            className={animate && isAnimating ? "animate-fade-in" : ""}
            style={{
              animation: animate && isAnimating ? "fadeIn 0.8s ease-out 0.4s both" : "none",
            }}
          />
        )}
      </svg>

      {/* Inline keyframe animations */}
      <style>
        {`
          @keyframes drawStroke {
            to {
              stroke-dashoffset: 0;
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}

/**
 * USAGE EXAMPLE:
 * 
 * In a product card component:
 * 
 * ```tsx
 * import FrmXSparkline from '@/components/FrmXSparkline';
 * 
 * function ProductCard({ product }) {
 *   const priceHistory = [22.2, 21.9, 21.5, 22.0, 22.3, 22.1, 22.2];
 * 
 *   return (
 *     <div className="p-4 bg-white rounded-xl">
 *       <h3>{product.name}</h3>
 *       <p className="text-2xl font-bold text-emerald-600">₹{product.price}</p>
 *       
 *       <div className="mt-3">
 *         <FrmXSparkline 
 *           data={priceHistory} 
 *           width={240} 
 *           height={40}
 *           animate={true}
 *         />
 *         <span className="text-xs text-slate-500 mt-1 block">Last 7 days</span>
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 * 
 * With custom colors:
 * 
 * ```tsx
 * <FrmXSparkline 
 *   data={[100, 105, 103, 108, 110, 107, 112]} 
 *   width={200}
 *   height={36}
 *   upColor="#2ECC71"
 *   downColor="#E74C3C"
 *   gradientColor="#D8F5DD"
 *   strokeWidth={1.5}
 * />
 * ```
 */
