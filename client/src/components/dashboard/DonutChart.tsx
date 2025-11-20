import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { COLOR_PALETTE } from "@/lib/designSystem";

interface DonutChartProps {
  data: Array<{ name: string; value: number }>;
  title?: string;
  height?: number;
  formatValue?: (value: number) => string;
}

const COLORS = [
  COLOR_PALETTE.BRAND_GREEN,
  "#10B981",
  "#34D399",
  "#6EE7B7",
  "#A7F3D0",
  "#D1FAE5",
];

export function DonutChart({ 
  data, 
  title, 
  height = 250,
  formatValue = (value) => value.toLocaleString()
}: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-slate-200/60"
      role="img"
      aria-label={`${title || 'Donut chart'} showing distribution across ${data.length} categories`}
    >
      {title && (
        <h3 className="text-lg font-bold text-slate-900 mb-4">{title}</h3>
      )}
      <div className="flex items-center gap-6">
        <div role="img" aria-label="Donut chart visualization">
          <ResponsiveContainer width="50%" height={height}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
              formatter={(value: number) => [formatValue(value), "Value"]}
            />
          </PieChart>
        </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-3" role="list" aria-label="Chart legend">
          {data.map((item, index) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-sm text-slate-600">{item.name}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-bold text-slate-900">{formatValue(item.value)}</div>
                <div className="text-xs text-slate-500">
                  {((item.value / total) * 100).toFixed(1)}%
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
