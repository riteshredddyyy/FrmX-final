import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { Card } from "@/components/design-system";
import { TrendingUp, TrendingDown, Download } from "lucide-react";
import { Button } from "@/components/design-system";

interface RevenueChartProps {
  data: Array<{ name: string; value: number; previous?: number }>;
  title?: string;
  timeframe?: "24h" | "7d" | "30d";
  onExport?: () => void;
}

export function RevenueChart({
  data,
  title = "Revenue Trend",
  timeframe = "7d",
  onExport,
}: RevenueChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const average = total / data.length;
  const lastValue = data[data.length - 1]?.value || 0;
  const previousValue = data[data.length - 2]?.value || lastValue;
  const change = ((lastValue - previousValue) / previousValue) * 100;
  const isPositive = change >= 0;

  return (
    <Card padding="lg" className="bg-white">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900 mb-1">{title}</h3>
          <div className="flex items-center gap-3">
            <p className="text-3xl font-bold text-slate-900 font-mono">
              ₹{total.toLocaleString()}
            </p>
            <div
              className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${
                isPositive
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              {Math.abs(change).toFixed(1)}%
            </div>
          </div>
        </div>
        {onExport && (
          <Button variant="outline" size="sm" onClick={onExport}>
            <Download className="w-4 h-4" />
            Export CSV
          </Button>
        )}
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4E4E7" />
          <XAxis
            dataKey="name"
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#64748B"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E4E4E7",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
            formatter={(value: any) => [`₹${value.toLocaleString()}`, "Revenue"]}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#10B981"
            strokeWidth={3}
            dot={{ fill: "#10B981", r: 4 }}
            activeDot={{ r: 6 }}
          />
          {data[0]?.previous !== undefined && (
            <Line
              type="monotone"
              dataKey="previous"
              stroke="#CBD5E1"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          )}
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-slate-200">
        <div>
          <p className="text-sm text-slate-600 mb-1">Average</p>
          <p className="text-lg font-bold text-slate-900 font-mono">
            ₹{average.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
        </div>
        <div>
          <p className="text-sm text-slate-600 mb-1">Total Orders</p>
          <p className="text-lg font-bold text-slate-900 font-mono">
            {data.length * 12}
          </p>
        </div>
      </div>
    </Card>
  );
}
