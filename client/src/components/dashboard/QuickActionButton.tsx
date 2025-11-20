import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { COLOR_PALETTE } from "@/lib/designSystem";

interface QuickActionButtonProps {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

export function QuickActionButton({ label, icon: Icon, onClick, variant = "primary" }: QuickActionButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Button
        onClick={onClick}
        className={`w-full h-auto py-4 px-6 flex flex-col items-center gap-3 ${
          variant === "primary"
            ? "bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white"
            : "bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 text-slate-900"
        } shadow-sm hover:shadow-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2`}
        aria-label={label}
      >
        <Icon className="w-6 h-6" />
        <span className="text-sm font-semibold">{label}</span>
      </Button>
    </motion.div>
  );
}
