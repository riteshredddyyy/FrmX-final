import { useEffect, useRef, useState } from "react";
import { createChart, IChartApi, LineData, UTCTimestamp } from "lightweight-charts";
import { motion, AnimatePresence } from "framer-motion";

/**
 * FrmXGraph - Premium micro-graph with Bloomberg/Stripe-style structure
 * 
 * A structured area chart using TradingView's Lightweight Charts library.
 * Features real graph architecture with baselines, guide bands, hover tracking,
 * and glassmorphism tooltips. Designed for FrmX's wheat-cream aesthetic.
 */

interface DataPoint {
  time: number | string;
  value: number;
}

interface FrmXGraphProps {
  /** Array of time-series data points */
  data: DataPoint[];
  /** Graph height in pixels */
  height?: number;
  /** Graph width (number in px or "100%" string) */
  width?: number | string;
  /** Additional CSS classes */
  className?: string;
}

interface TooltipData {
  price: number;
  time: string;
  trend: "up" | "down";
  index: number;
}

export default function FrmXGraph({
  data,
  height = 80,
  width = "100%",
  className = "",
}: FrmXGraphProps) {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<any>(null);
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  const [isHovering, setIsHovering] = useState(false);

  // Determine trend based on first and last values
  const trend = data.length >= 2 && data[data.length - 1].value >= data[0].value ? "up" : "down";

  // Premium colors
  const upColor = "#2EB872"; // Premium emerald
  const downColor = "#E06666"; // Soft red
  const lineColor = trend === "up" ? upColor : downColor;
  const topColor = trend === "up" 
    ? "rgba(46, 184, 114, 0.18)" 
    : "rgba(224, 102, 102, 0.18)";
  const bottomColor = trend === "up"
    ? "rgba(46, 184, 114, 0.02)"
    : "rgba(224, 102, 102, 0.02)";

  useEffect(() => {
    if (!chartContainerRef.current || data.length === 0) return;

    const container = chartContainerRef.current;
    
    // Create chart with premium settings
    const chart = createChart(container, {
      width: typeof width === "number" ? width : container.clientWidth,
      height,
      layout: {
        background: { color: "transparent" },
        textColor: "rgba(0, 0, 0, 0.5)",
        fontSize: 10,
      },
      grid: {
        vertLines: {
          color: "rgba(0, 0, 0, 0.04)", // Faint vertical guide bands
          style: 1,
          visible: true,
        },
        horzLines: {
          color: "rgba(0, 0, 0, 0.03)", // Soft baseline
          style: 1,
          visible: true,
        },
      },
      crosshair: {
        vertLine: {
          color: lineColor,
          width: 1,
          style: 3, // Dashed
          labelVisible: false,
        },
        horzLine: {
          color: lineColor,
          width: 1,
          style: 3,
          labelVisible: false,
        },
      },
      rightPriceScale: {
        visible: false, // No axis labels
      },
      timeScale: {
        visible: false, // No time axis
        borderVisible: false,
      },
      handleScroll: false,
      handleScale: false,
    });

    // Create area series with premium styling using addSeries
    const areaSeries = chart.addSeries({
      type: 'Area',
      lineColor: lineColor,
      topColor: topColor,
      bottomColor: bottomColor,
      lineWidth: 2,
      crosshairMarkerVisible: true,
      crosshairMarkerRadius: 5,
      crosshairMarkerBorderColor: lineColor,
      crosshairMarkerBackgroundColor: "white",
      priceLineVisible: false,
      lastValueVisible: false,
    } as any);

    // Convert data to chart format
    const chartData: LineData[] = data.map((point, index) => ({
      time: (typeof point.time === "number" ? point.time : index) as UTCTimestamp,
      value: point.value,
    }));

    areaSeries.setData(chartData);

    // Fit content with padding
    chart.timeScale().fitContent();

    // Store references
    chartRef.current = chart;
    seriesRef.current = areaSeries;

    // Crosshair move handler for tooltip
    chart.subscribeCrosshairMove((param) => {
      if (
        param.point === undefined ||
        !param.time ||
        param.point.x < 0 ||
        param.point.y < 0
      ) {
        setTooltip(null);
        setIsHovering(false);
        return;
      }

      const dataPoint = param.seriesData.get(areaSeries) as LineData | undefined;
      if (dataPoint) {
        const index = chartData.findIndex((d) => d.time === dataPoint.time);
        const timeStr = typeof data[index]?.time === "string" 
          ? data[index].time 
          : `Day ${index + 1}`;

        setTooltip({
          price: dataPoint.value,
          time: timeStr,
          trend: trend,
          index: index,
        });
        setIsHovering(true);
      }
    });

    // Handle resize
    const handleResize = () => {
      if (chart && container) {
        chart.applyOptions({
          width: typeof width === "number" ? width : container.clientWidth,
        });
      }
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [data, height, width, trend, lineColor, topColor, bottomColor]);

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
      {/* Chart container */}
      <div
        ref={chartContainerRef}
        className="relative"
        style={{ width: "100%", height: `${height}px` }}
        onMouseLeave={() => {
          setTooltip(null);
          setIsHovering(false);
        }}
      />

      {/* Glassmorphism tooltip */}
      <AnimatePresence>
        {tooltip && isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            style={{
              marginTop: "-48px",
            }}
          >
            <div
              className="px-4 py-2 rounded-xl shadow-lg border"
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                borderColor: "rgba(255, 255, 255, 0.6)",
                boxShadow: "0 8px 24px -4px rgba(0, 0, 0, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.08)",
              }}
            >
              <div className="flex items-center gap-2">
                {/* Trend badge */}
                <div
                  className="px-2 py-0.5 rounded-full text-xs font-semibold"
                  style={{
                    backgroundColor: tooltip.trend === "up" 
                      ? "rgba(46, 184, 114, 0.15)" 
                      : "rgba(224, 102, 102, 0.15)",
                    color: tooltip.trend === "up" ? upColor : downColor,
                  }}
                >
                  {tooltip.trend === "up" ? "↑" : "↓"}
                </div>

                {/* Price */}
                <span className="text-sm font-bold text-slate-900">
                  {formatPrice(tooltip.price)}
                </span>
              </div>

              {/* Timestamp */}
              <div className="text-xs text-slate-500 mt-0.5">
                {tooltip.time}
              </div>
            </div>

            {/* Tooltip arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-[-4px]"
              style={{
                width: 0,
                height: 0,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "4px solid rgba(255, 255, 255, 0.95)",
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
 * In a product card component:
 * 
 * ```tsx
 * import FrmXGraph from '@/components/FrmXGraph';
 * 
 * function ProductCard({ product }) {
 *   const priceHistory = [
 *     { time: "2024-11-14", value: 22.2 },
 *     { time: "2024-11-15", value: 21.9 },
 *     { time: "2024-11-16", value: 21.5 },
 *     { time: "2024-11-17", value: 22.0 },
 *     { time: "2024-11-18", value: 22.3 },
 *     { time: "2024-11-19", value: 22.1 },
 *     { time: "2024-11-20", value: 22.5 },
 *   ];
 * 
 *   return (
 *     <div className="p-4 bg-white rounded-xl">
 *       <h3>{product.name}</h3>
 *       <p className="text-2xl font-bold text-emerald-600">₹{product.price}</p>
 *       
 *       <div className="mt-3">
 *         <FrmXGraph 
 *           data={priceHistory} 
 *           height={80}
 *           width="100%"
 *         />
 *         <span className="text-xs text-slate-500 mt-1 block">Last 7 days</span>
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 * 
 * With numeric time values (timestamps):
 * 
 * ```tsx
 * const data = [
 *   { time: 1699920000, value: 100 },
 *   { time: 1700006400, value: 105 },
 *   { time: 1700092800, value: 103 },
 *   { time: 1700179200, value: 108 },
 *   { time: 1700265600, value: 110 },
 *   { time: 1700352000, value: 107 },
 *   { time: 1700438400, value: 112 },
 * ];
 * 
 * <FrmXGraph data={data} height={100} />
 * ```
 * 
 * In a dashboard with custom width:
 * 
 * ```tsx
 * <div className="grid grid-cols-2 gap-4">
 *   <FrmXGraph data={tomatoPrices} height={120} width={400} />
 *   <FrmXGraph data={onionPrices} height={120} width={400} />
 * </div>
 * ```
 */
