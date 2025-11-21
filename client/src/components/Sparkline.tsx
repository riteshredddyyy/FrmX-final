import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { useState } from "react";

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  className?: string;
  isPositive?: boolean;
  showTrendIcon?: boolean;
  animated?: boolean;
}

export function Sparkline({ 
  data, 
  width = 120, 
  height = 36, 
  className = "",
  isPositive = true,
  showTrendIcon = false,
  animated = true
}: SparklineProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  if (data.length < 2) return null;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  // Determine color based on trend
  const getColor = () => {
    if (isPositive) return { line: '#3FAF62', glow: 'rgba(63, 175, 98, 0.4)' };
    return { line: '#D9534F', glow: 'rgba(217, 83, 79, 0.4)' };
  };

  const colors = getColor();
  const isFlat = Math.abs(data[data.length - 1] - data[0]) < 0.01;
  
  // If price hasn't changed, use gray
  const strokeColor = isFlat ? '#93A1A1' : colors.line;
  const glowColor = isFlat ? 'rgba(147, 161, 161, 0.3)' : colors.glow;

  // Create SVG path with smooth curves
  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * width;
    const y = height - ((value - min) / range) * (height - 4) - 2;
    return { x, y, value };
  });

  // Create smooth curve path using quadratic bezier curves
  let pathD = `M ${points[0].x},${points[0].y}`;
  
  for (let i = 1; i < points.length; i++) {
    const prevPoint = points[i - 1];
    const currentPoint = points[i];
    const controlX = (prevPoint.x + currentPoint.x) / 2;
    const controlY = (prevPoint.y + currentPoint.y) / 2;
    pathD += ` Q ${controlX},${prevPoint.y} ${currentPoint.x},${currentPoint.y}`;
  }

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    const svg = e.currentTarget;
    const rect = svg.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const relativeX = (x / rect.width) * width;
    
    // Find closest point
    let closestIndex = 0;
    let minDistance = Infinity;
    
    points.forEach((point, index) => {
      const distance = Math.abs(point.x - relativeX);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });
    
    setHoveredIndex(closestIndex);
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  return (
    <div className={`flex items-center gap-1.5 w-full ${className}`}>
      <div className="relative w-full">
        <svg 
          width="100%" 
          height={height} 
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="overflow-visible cursor-crosshair"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <defs>
            {/* Glow filter for rising prices */}
            {animated && isPositive && !isFlat && (
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            )}
          </defs>
          
          {/* Animated glow path */}
          {animated && isPositive && !isFlat && (
            <motion.path
              d={pathD}
              fill="none"
              stroke={glowColor}
              strokeWidth="4"
              initial={{ opacity: 0.3 }}
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}
          
          {/* Main line */}
          <motion.path
            d={pathD}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={animated && isPositive && !isFlat ? "url(#glow)" : undefined}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
          
          {/* Hover dot */}
          {hoveredIndex !== null && (
            <motion.circle
              cx={points[hoveredIndex].x}
              cy={points[hoveredIndex].y}
              r="4"
              fill={strokeColor}
              stroke="white"
              strokeWidth="2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          )}
        </svg>
        
        {/* Tooltip */}
        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute z-10 pointer-events-none"
            style={{
              left: `${mousePosition.x}px`,
              top: `${mousePosition.y - 40}px`,
              transform: 'translateX(-50%)'
            }}
          >
            <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-lg whitespace-nowrap">
              ₹{Number(data[hoveredIndex]).toFixed(2)}
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Trend icon */}
      {showTrendIcon && !isFlat && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.3 }}
        >
          {isPositive ? (
            <TrendingUp className="w-3 h-3" style={{ color: colors.line }} />
          ) : (
            <TrendingDown className="w-3 h-3" style={{ color: colors.line }} />
          )}
        </motion.div>
      )}
    </div>
  );
}
