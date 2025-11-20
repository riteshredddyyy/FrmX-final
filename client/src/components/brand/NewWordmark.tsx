import React from "react";
import { cn } from "@/lib/utils";

interface NewWordmarkProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * FrmX New Wordmark
 * 
 * Typography-focused brand text
 * - "Frm" in dark slate (confident, grounded)
 * - "X" in gradient (premium accent, represents convergence/intersection)
 * - Modern fintech weight (600-700)
 * - Tight, confident kerning
 */
export function NewWordmark({ className, size = "md" }: NewWordmarkProps) {
  const sizeClass = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  }[size];

  return (
    <div className={cn("font-sans font-bold tracking-tight select-none", sizeClass, className)}>
      {/* "Frm" - dark, grounded, confident */}
      <span className="text-slate-900">Frm</span>
      
      {/* "X" - gradient, premium accent */}
      <span
        className="ml-0.5"
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #64748b 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          fontWeight: 700,
          letterSpacing: "-0.02em",
        }}
      >
        X
      </span>
    </div>
  );
}

export default NewWordmark;
