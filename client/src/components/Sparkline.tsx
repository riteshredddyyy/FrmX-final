/**
 * Sparkline - Lightweight inline chart component
 * Simple line chart for showing price trends
 */

interface SparklineProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  className?: string;
  isPositive?: boolean; // Optional color override based on trend
}

export function Sparkline({
  data,
  width = 60,
  height = 20,
  color,
  className = "",
  isPositive
}: SparklineProps) {
  if (!data || data.length < 2) {
    return <div className={`inline-block ${className}`} style={{ width, height }} />;
  }

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  // Auto-determine color based on trend if not specified
  const finalColor = color || (isPositive !== undefined
    ? (isPositive ? "#10b981" : "#ef4444")
    : "#10b981");

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      className={`inline-block ${className}`}
      viewBox={`0 0 ${width} ${height}`}
    >
      <polyline
        fill="none"
        stroke={finalColor}
        strokeWidth="1.5"
        points={points}
      />
    </svg>
  );
}

export default Sparkline;
