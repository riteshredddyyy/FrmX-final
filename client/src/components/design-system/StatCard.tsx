import * as React from "react";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, ArrowUp, ArrowDown } from "lucide-react";
import { colors, typography } from "./tokens";

export interface StatCardProps {
  label: string;
  value: string | number;
  change?: {
    value: number;
    label?: string;
  };
  icon?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  className?: string;
}

/**
 * StatCard Component - FrmX Design System
 * 
 * Dashboard metric card with:
 * - Large monospace number display
 * - Trend indicators
 * - Percentage change
 * - Icon support
 */
export function StatCard({
  label,
  value,
  change,
  icon,
  trend,
  className,
}: StatCardProps) {
  const trendColor =
    trend === "up"
      ? "text-emerald-600"
      : trend === "down"
      ? "text-red-600"
      : "text-slate-600";

  const changeBgColor =
    trend === "up"
      ? "bg-emerald-50"
      : trend === "down"
      ? "bg-red-50"
      : "bg-slate-50";

  return (
    <div
      className={cn(
        "rounded-xl border border-[#E4E4E7] bg-white p-6 shadow-sm hover:shadow-md transition-shadow",
        className
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">
          {label}
        </p>
        {icon && <div className="text-slate-400">{icon}</div>}
      </div>

      <p
        className="text-3xl font-bold text-slate-900 mb-2 font-mono tabular-nums"
        style={{ fontFamily: typography.fontMono }}
      >
        {value}
      </p>

      {change && (
        <div className={cn("inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-semibold", changeBgColor, trendColor)}>
          {trend === "up" && <ArrowUp className="w-3 h-3" />}
          {trend === "down" && <ArrowDown className="w-3 h-3" />}
          <span>
            {change.value > 0 && "+"}
            {change.value}%
          </span>
          {change.label && <span className="text-slate-600">· {change.label}</span>}
        </div>
      )}
    </div>
  );
}

export interface MetricRowProps {
  label: string;
  value: string | number;
  subValue?: string;
  icon?: React.ReactNode;
  className?: string;
}

/**
 * MetricRow Component - Compact metric display for tables/lists
 */
export function MetricRow({
  label,
  value,
  subValue,
  icon,
  className,
}: MetricRowProps) {
  return (
    <div className={cn("flex items-center justify-between py-3 border-b border-slate-200 last:border-0", className)}>
      <div className="flex items-center gap-3">
        {icon && <div className="text-slate-400">{icon}</div>}
        <span className="text-sm font-medium text-slate-700">{label}</span>
      </div>
      <div className="text-right">
        <p className="text-base font-bold text-slate-900 font-mono">{value}</p>
        {subValue && <p className="text-xs text-slate-500">{subValue}</p>}
      </div>
    </div>
  );
}
