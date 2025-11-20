import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { COLOR_PALETTE, SPACING } from "@/lib/designSystem";

interface TrendChartProps {
  data: Array<{ name: string; value: number }>;
  title?: string;
  color?: string;
  height?: number;
  formatValue?: (value: number) => string;
}

export function TrendChart({ 
  data, 
  title, 
  color = COLOR_PALETTE.BRAND_GREEN, 
  height = 250,
  formatValue = (value) => `₹${value.toLocaleString()}`
}: TrendChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60"
      role="img"
      aria-label={`${title || 'Trend chart'} showing ${data.length} data points`}
    >
      {title && (
        <h3 className="text-lg font-bold text-slate-900 mb-4" id={`chart-title-${title.replace(/\s+/g, '-').toLowerCase()}`}>{title}</h3>
      )}
      <div role="img" aria-label={`Line chart visualization`}>
        <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="#94A3B8"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: "#E2E8F0" }}
          />
          <YAxis 
            stroke="#94A3B8"
            fontSize={12}
            tickLine={false}
            axisLine={{ stroke: "#E2E8F0" }}
            tickFormatter={(value) => formatValue(value)}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #E2E8F0",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
            formatter={(value: number) => [formatValue(value), "Value"]}
            labelStyle={{ color: "#1E293B", fontWeight: 600 }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={color}
            strokeWidth={3}
            dot={{ fill: color, r: 4 }}
            activeDot={{ r: 6, fill: color, stroke: "white", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
