import { LineChart, Line, ResponsiveContainer } from "recharts";
import type { Produce } from "@shared/schema";

interface RetailMiniGraphProps {
  product: Produce;
}

export function RetailMiniGraph({ product }: RetailMiniGraphProps) {
  const priceHistory = product.priceHistory as Array<{ timestamp: string; price: number }>;
  const recentHistory = priceHistory?.slice(-24) || [];

  const change = parseFloat(product.percentChange);
  const color = change > 0 ? "#10b981" : "#ef4444";

  return (
    <div className="h-16">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={recentHistory}>
          <Line
            type="monotone"
            dataKey="price"
            stroke={color}
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
