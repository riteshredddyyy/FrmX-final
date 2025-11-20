import { motion } from "framer-motion";
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { COLOR_PALETTE } from "@/lib/designSystem";

interface BarChartProps {
  data: Array<{ name: string; value: number }>;
  title?: string;
  color?: string;
  height?: number;
  formatValue?: (value: number) => string;
  horizontal?: boolean;
}

export function BarChart({ 
  data, 
  title, 
  color = COLOR_PALETTE.BRAND_GREEN, 
  height = 250,
  formatValue = (value) => value.toLocaleString(),
  horizontal = false
}: BarChartProps) {
  const colors = [
    COLOR_PALETTE.BRAND_GREEN,
    "#10B981",
    "#34D399",
    "#6EE7B7",
    "#A7F3D0",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60"
      role="img"
      aria-label={`${title || 'Bar chart'} showing ${data.length} categories`}
    >
      {title && (
        <h3 className="text-lg font-bold text-slate-900 mb-4">{title}</h3>
      )}
      <div role="img" aria-label="Bar chart visualization">
        <ResponsiveContainer width="100%" height={height}>
        <RechartsBarChart 
          data={data} 
          margin={{ top: 5, right: 5, left: 0, bottom: 5 }}
          layout={horizontal ? "vertical" : "horizontal"}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          {horizontal ? (
            <>
              <XAxis type="number" stroke="#94A3B8" fontSize={12} tickLine={false} />
              <YAxis type="category" dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} width={100} />
            </>
          ) : (
            <>
              <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} />
              <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} />
            </>
          )}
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
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
