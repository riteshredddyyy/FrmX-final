import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card } from "@/components/design-system";

interface PerformanceChartProps {
  data: Array<{ name: string; sales: number; revenue: number }>;
  title?: string;
}

export function PerformanceChart({ data, title = "Listing Performance" }: PerformanceChartProps) {
  return (
    <Card padding="lg" className="bg-white">
      <h3 className="text-xl font-bold text-slate-900 mb-6">{title}</h3>
      
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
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
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#fff",
              border: "1px solid #E4E4E7",
              borderRadius: "8px",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Bar dataKey="sales" fill="#10B981" radius={[8, 8, 0, 0]} />
          <Bar dataKey="revenue" fill="#3B82F6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[#10B981]" />
          <span className="text-sm text-slate-600">Sales (kg)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[#3B82F6]" />
          <span className="text-sm text-slate-600">Revenue (₹k)</span>
        </div>
      </div>
    </Card>
  );
}
