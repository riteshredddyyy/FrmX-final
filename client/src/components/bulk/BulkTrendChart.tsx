import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import type { Produce } from "@shared/schema";

interface BulkTrendChartProps {
  product: Produce;
}

export function BulkTrendChart({ product }: BulkTrendChartProps) {
  const priceHistory = product.priceHistory as Array<{ timestamp: string; price: number }>;
  const data = priceHistory?.slice(-50) || [];

  const change = parseFloat(product.percentChange);
  const strokeColor = change > 0 ? "#34d399" : "#f87171";
  const fillColor = change > 0 ? "rgba(52, 211, 153, 0.15)" : "rgba(248, 113, 113, 0.15)";

  return (
    <div className="h-80">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={strokeColor} stopOpacity={0.4} />
              <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#4b5563" opacity={0.3} />
          <XAxis
            dataKey="timestamp"
            stroke="#9ca3af"
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            tickFormatter={(value) => {
              const date = new Date(value);
              return `${date.getHours()}:00`;
            }}
          />
          <YAxis
            stroke="#9ca3af"
            tick={{ fontSize: 12, fill: "#9ca3af" }}
            tickFormatter={(value) => `₹${value}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #4b5563",
              borderRadius: "8px",
              color: "#f3f4f6",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
            labelStyle={{ color: "#e5e7eb", fontWeight: 600 }}
            labelFormatter={(value) => {
              const date = new Date(value);
              return date.toLocaleString();
            }}
            formatter={(value: any) => [`₹${Number(value).toFixed(2)}`, "Price"]}
          />
          <Area
            type="monotone"
            dataKey="price"
            stroke={strokeColor}
            strokeWidth={3}
            fill="url(#priceGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
