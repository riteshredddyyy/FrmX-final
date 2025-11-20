import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface CandlestickData {
  open: number;
  close: number;
  high: number;
  low: number;
}

interface MicroCandlestickChartProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Premium micro candlestick chart for product cards
 * Stock-market style visualization with red/green candles
 */
export function MicroCandlestickChart({ 
  data, 
  width = 120, 
  height = 44, 
  className = "" 
}: MicroCandlestickChartProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (data.length < 2) return null;

  // Convert linear data to candlestick format
  // Each candle represents a price movement
  const candles: CandlestickData[] = [];
  
  for (let i = 0; i < data.length - 1; i++) {
    const current = data[i];
    const next = data[i + 1];
    
    candles.push({
      open: current,
      close: next,
      high: Math.max(current, next),
      low: Math.min(current, next)
    });
  }

  const allValues = data;
  const min = Math.min(...allValues);
  const max = Math.max(...allValues);
  const range = max - min || 1;

  const padding = 4;
  const chartHeight = height - padding * 2;
  const candleWidth = (width / candles.length) * 0.6;
  const candleSpacing = width / candles.length;

  const normalize = (value: number) => {
    return chartHeight - ((value - min) / range) * chartHeight + padding;
  };

  return (
    <div className={`relative ${className}`}>
      <svg 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`}
        className="overflow-visible"
        style={{ filter: 'drop-shadow(0 1px 2px rgba(0, 0, 0, 0.08))' }}
      >
        {/* Subtle background grid - optional */}
        <defs>
          <pattern id="grid" width="20" height="10" patternUnits="userSpaceOnUse">
            <path 
              d="M 20 0 L 0 0 0 10" 
              fill="none" 
              stroke="rgba(0, 0, 0, 0.03)" 
              strokeWidth="0.5"
            />
          </pattern>
          
          {/* Gradient glows for candles */}
          <linearGradient id="greenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#16A34A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#16A34A" stopOpacity="0.4" />
          </linearGradient>
          
          <linearGradient id="redGlow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DC2626" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#DC2626" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {/* Background grid */}
        <rect width={width} height={height} fill="url(#grid)" opacity="0.5" />

        {/* Candlesticks */}
        {candles.map((candle, index) => {
          const isPositive = candle.close >= candle.open;
          const color = isPositive ? '#16A34A' : '#DC2626';
          const gradientId = isPositive ? 'url(#greenGlow)' : 'url(#redGlow)';
          
          const x = index * candleSpacing + (candleSpacing - candleWidth) / 2;
          const highY = normalize(candle.high);
          const lowY = normalize(candle.low);
          const openY = normalize(candle.open);
          const closeY = normalize(candle.close);
          
          const bodyTop = Math.min(openY, closeY);
          const bodyHeight = Math.abs(closeY - openY) || 1;
          
          return (
            <motion.g
              key={index}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={mounted ? { opacity: 1, scaleY: 1 } : { opacity: 0, scaleY: 0 }}
              transition={{ 
                duration: 0.4, 
                delay: index * 0.03,
                ease: "easeOut" 
              }}
              style={{ transformOrigin: `${x + candleWidth / 2}px ${height / 2}px` }}
            >
              {/* Wick (high-low line) */}
              <line
                x1={x + candleWidth / 2}
                y1={highY}
                x2={x + candleWidth / 2}
                y2={lowY}
                stroke={color}
                strokeWidth="1"
                opacity="0.6"
              />
              
              {/* Candle body */}
              <rect
                x={x}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={gradientId}
                stroke={color}
                strokeWidth="0.5"
                rx="1"
                opacity="0.9"
                style={{
                  filter: `drop-shadow(0 0 2px ${color}40)`
                }}
              />
            </motion.g>
          );
        })}

        {/* Subtle baseline */}
        <line
          x1="0"
          y1={height - padding}
          x2={width}
          y2={height - padding}
          stroke="rgba(0, 0, 0, 0.06)"
          strokeWidth="1"
          strokeDasharray="2,2"
        />
      </svg>
    </div>
  );
}
