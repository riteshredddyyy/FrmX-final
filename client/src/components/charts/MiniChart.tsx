import { useMemo } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface MiniChartProps {
  data: Array<{ name: string; value: number }>;
  color?: string;
  height?: number;
  showShimmer?: boolean;
  className?: string;
}

export function MiniChart({
  data,
  color = '#4CAF50',
  height = 60,
  showShimmer = true,
  className = '',
}: MiniChartProps) {
  const isSmallScreen = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  }, []);

  // Guard for very small datasets
  if (!data || data.length < 2) {
    return (
      <div
        className={`bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg ${className}`}
        style={{ height }}
      />
    );
  }

  // Don't render on small screens to reduce memory
  if (isSmallScreen) {
    return (
      <div
        className={`bg-gradient-to-r from-green-50/20 to-slate-50/20 rounded-lg ${className}`}
        style={{ height }}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`relative w-full ${className}`}
      style={{ height }}
    >
      {showShimmer && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent rounded-lg"
          animate={{
            x: ['0%', '100%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 2, right: 2, bottom: 2, left: 2 }}
        >
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            dot={false}
            strokeWidth={2}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export default MiniChart;
