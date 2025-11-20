import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DashboardCardProps {
  title?: string;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
}

export function DashboardCard({ title, children, actions, className = "" }: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`bg-white rounded-xl p-6 shadow-sm border border-slate-200/60 ${className}`}
    >
      {(title || actions) && (
        <div className="flex items-center justify-between mb-6">
          {title && (
            <h3 className="text-lg font-bold text-slate-900">{title}</h3>
          )}
          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}
      {children}
    </motion.div>
  );
}
