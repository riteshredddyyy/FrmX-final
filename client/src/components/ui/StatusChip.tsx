import { motion } from 'framer-motion';

interface StatusChipProps {
  label: string;
  status: 'success' | 'pending' | 'warning' | 'error' | 'info';
  className?: string;
  size?: 'sm' | 'md';
}

const statusStyles = {
  success: 'bg-green-50/80 text-green-700 border border-green-200/50',
  pending: 'bg-amber-50/80 text-amber-700 border border-amber-200/50',
  warning: 'bg-orange-50/80 text-orange-700 border border-orange-200/50',
  error: 'bg-red-50/80 text-red-700 border border-red-200/50',
  info: 'bg-blue-50/80 text-blue-700 border border-blue-200/50',
};

const dotColors = {
  success: 'bg-green-500',
  pending: 'bg-amber-500',
  warning: 'bg-orange-500',
  error: 'bg-red-500',
  info: 'bg-blue-500',
};

const sizeStyles = {
  sm: 'px-2.5 py-1 text-xs font-medium',
  md: 'px-3 py-1.5 text-sm font-medium',
};

export function StatusChip({
  label,
  status,
  className = '',
  size = 'md',
}: StatusChipProps) {
  return (
    <motion.span
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className={`
        inline-flex items-center gap-1.5
        rounded-full
        ${statusStyles[status]}
        ${sizeStyles[size]}
        transition-all duration-200
        ${className}
      `}
    >
      <span className={`inline-block w-2 h-2 rounded-full ${dotColors[status]}`} />
      {label}
    </motion.span>
  );
}

export default StatusChip;
