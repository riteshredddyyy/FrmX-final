import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { COLOR_PALETTE } from "@/lib/designSystem";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  color?: string;
}

export function StatCard({ title, value, icon: Icon, trend, color = COLOR_PALETTE.BRAND_GREEN }: StatCardProps) {
  const isPositive = trend ? trend.value >= 0 : true;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-gradient-to-br from-white to-slate-50/50 rounded-xl p-6 shadow-sm border border-slate-200/60 hover:shadow-md transition-shadow duration-200"
      role="article"
      aria-label={`${title}: ${value}${trend ? `, ${trend.value >= 0 ? 'up' : 'down'} ${Math.abs(trend.value)}% ${trend.label}` : ''}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-slate-900">{value}</p>
        </div>
        <div 
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ 
            backgroundColor: `${color}15`,
          }}
        >
          <Icon className="w-6 h-6" style={{ color }} />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-2">
          <span 
            className={`text-sm font-semibold ${
              isPositive ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {isPositive ? "+" : ""}{trend.value}%
          </span>
          <span className="text-xs text-slate-500">{trend.label}</span>
        </div>
      )}
    </motion.div>
  );
}
