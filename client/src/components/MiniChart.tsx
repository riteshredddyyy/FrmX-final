import { LineChart, Line, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { useEffect } from 'react';

interface MiniChartProps {
  data: Array<{ price?: number | string; date?: string } | { value?: number | string; date?: string }>;
  height?: number;
  onPriceChange?: (percentChange: number) => void;
}

/**
 * Premium light-themed sparkline chart for product cards
 * Matches FrmX hero design with soft gradients, green accents, and minimal styling
 * 
 * PRODUCTION-SAFE: Handles invalid data, missing fields, type mismatches, and edge cases
 */
export default function MiniChart({ data, height = 60, onPriceChange }: MiniChartProps) {
  // Early validation: ensure data exists and is an array
  if (!data || !Array.isArray(data) || data.length === 0) {
    return null;
  }

  // Normalize and coerce data to standard shape: { value: number, date: string, index: number }
  const chartData = data
    .map((point: any, idx: number) => {
      // Guard against non-object values
      if (typeof point !== 'object' || point === null) {
        return null;
      }

      // Extract numeric value from either 'price' or 'value' property
      const rawValue = point?.price ?? point?.value ?? 0;
      
      // Safe numeric conversion
      let numericValue = 0;
      try {
        numericValue = Number(rawValue);
        // If NaN or Infinity, default to 0
        if (!isFinite(numericValue)) {
          numericValue = 0;
        }
      } catch {
        numericValue = 0;
      }

      // Extract date or use index-based fallback
      const date = String(point?.date ?? `Day ${idx + 1}`).trim();

      return {
        value: numericValue,
        date: date || `Day ${idx + 1}`, // Fallback if date is empty string
        index: idx,
      };
    })
    .filter((point): point is { value: number; date: string; index: number } => {
      // Filter out nulls and invalid entries
      return point !== null && isFinite(point.value);
    });

  // Return null if no valid data points after normalization
  if (chartData.length === 0) {
    return null;
  }

  // Calculate price change percentage
  const firstValue = chartData[0]?.value ?? 0;
  const lastValue = chartData[chartData.length - 1]?.value ?? 0;
  const percentChange = firstValue > 0 ? ((lastValue - firstValue) / firstValue) * 100 : 0;

  // Notify parent of price change
  useEffect(() => {
    onPriceChange?.(percentChange);
  }, [percentChange, onPriceChange]);

  // Custom tooltip - robust, handles all states safely
  const CustomTooltip = (props: any): React.ReactNode => {
    try {
      // Safely extract props with defensive checks
      const active = Boolean(props?.active);
      const payload = Array.isArray(props?.payload) ? props.payload : [];

      // Return early if tooltip shouldn't be shown
      if (!active || payload.length === 0) {
        return null;
      }

      // Safely extract first payload entry
      const payloadEntry = payload?.[0];
      if (!payloadEntry || typeof payloadEntry !== 'object') {
        return null;
      }

      // Extract and validate numeric value
      const rawValue = payloadEntry.value ?? 0;
      let numericValue = 0;

      try {
        numericValue = Number(rawValue);
        if (!isFinite(numericValue)) {
          numericValue = 0;
        }
      } catch {
        numericValue = 0;
      }

      // Format price - guarantee valid output
      const formattedPrice = Math.max(0, numericValue).toFixed(2);

      // Return properly structured JSX
      return (
        <div className="bg-white px-3 py-1.5 rounded-full text-xs font-semibold text-slate-900 shadow-md shadow-slate-200 border border-slate-100 whitespace-nowrap">
          ₹{formattedPrice}
        </div>
      );
    } catch (error) {
      // Log for debugging, return null to prevent component crash
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('[MiniChart] CustomTooltip error:', error);
      }
      return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.23, 1, 0.82, 1] }}
      className="w-full"
    >
      <div className="flex flex-col gap-2">
        {/* Chart container with subtle rounded border and soft shadow */}
        <div className="relative w-full h-[70px] rounded-lg bg-gradient-to-b from-emerald-50/30 to-white/50 border border-emerald-100/40 shadow-sm group-hover:shadow-md transition-all duration-200 overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/5 via-transparent to-blue-400/5 pointer-events-none rounded-lg" />

          {/* Shimmer overlay - subtle animated gradient */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(79, 175, 80, 0.05), transparent)',
            }}
          />

          {/* Chart - with validated dimensions */}
          <ResponsiveContainer
            width="100%"
            height={Math.max(30, Math.min(200, height || 60))}
            className="relative z-10"
          >
            <LineChart
              data={chartData}
              margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
            >
              <defs>
                {/* Green gradient fill - soft and subtle (10-15% opacity) */}
                <linearGradient
                  id="priceGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#4CAF50" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#4CAF50" stopOpacity={0} />
                </linearGradient>
              </defs>

              {/* Minimal styling: no grid, no axes */}
              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  stroke: '#4CAF50',
                  strokeWidth: 1,
                  opacity: 0.3,
                }}
                contentStyle={{
                  backgroundColor: 'transparent',
                  border: 'none',
                  boxShadow: 'none',
                }}
                wrapperStyle={{
                  outline: 'none',
                }}
              />

              {/* Green line with monotone curves and smooth animation */}
              <Line
                type="monotone"
                dataKey="value"
                stroke="#4CAF50"
                strokeWidth={2.5}
                dot={false}
                fill="url(#priceGradient)"
                isAnimationActive={true}
                animationDuration={800}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Percentage change label */}
        {percentChange !== 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-medium text-slate-500">
              % change today
            </span>
            <span
              className={`text-xs font-semibold tracking-tight ${
                percentChange > 0
                  ? 'text-emerald-600'
                  : percentChange < 0
                    ? 'text-red-500'
                    : 'text-slate-500'
              }`}
            >
              {percentChange > 0 ? '+' : ''}{percentChange.toFixed(1)}%
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
