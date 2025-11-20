import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  trend?: {
    value: number;
    direction: 'up' | 'down';
  };
  className?: string;
}

const variantStyles = {
  default: 'text-slate-600 bg-slate-50',
  success: 'text-[#10B981] bg-emerald-50',
  warning: 'text-amber-600 bg-amber-50',
  danger: 'text-red-600 bg-red-50',
  info: 'text-blue-600 bg-blue-50',
};

const accentColors = {
  default: '#64748B',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#3B82F6',
};

export function MetricCard({
  label,
  value,
  icon: Icon,
  variant = 'default',
  trend,
  className = '',
}: MetricCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
      className={`
        bg-white rounded-xl p-6
        border border-[#E4E4E7]
        cursor-default
        transition-all duration-200
        hover:shadow-md
        ${className}
      `}
    >
      <div className="flex items-start justify-between mb-4">
        {Icon && (
          <div className={`p-3 rounded-lg ${variantStyles[variant]}`}>
            <Icon size={20} style={{ color: accentColors[variant] }} />
          </div>
        )}
        {trend && (
          <div className="flex items-center gap-1">
            <span className={`text-xs font-bold ${trend.direction === 'up' ? 'text-[#10B981]' : 'text-red-600'}`}>
              {trend.direction === 'up' ? '↑' : '↓'} {Math.abs(trend.value)}%
            </span>
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold text-slate-600 uppercase tracking-wide">{label}</p>
        <p className="text-3xl font-extrabold text-slate-900 font-mono">{value}</p>
      </div>
    </motion.div>
  );
}

export default MetricCard;
