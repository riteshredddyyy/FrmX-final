import React from "react";
import { cn } from "@/lib/utils";
import { NewLogoMark } from "./NewLogoMark";
import { NewWordmark } from "./NewWordmark";

interface NewLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  variant?: "full" | "mark-only";
}

const sizeConfig = {
  sm: { mark: 24, gap: "gap-1.5" },
  md: { mark: 32, gap: "gap-2" },
  lg: { mark: 48, gap: "gap-3" },
};

/**
 * FrmX New Logo (Combined)
 * 
 * - Clean, premium, minimal
 * - Geometric mark + modern wordmark
 * - Responsive sizing
 * - Subtle hover scale effect
 */
export function NewLogo({
  size = "md",
  className,
  variant = "full",
}: NewLogoProps) {
  const config = sizeConfig[size];

  return (
    <div
      className={cn(
        "flex items-center",
        config.gap,
        "transition-transform duration-200 hover:scale-105 cursor-default",
        className
      )}
    >
      <NewLogoMark size={config.mark} />

      {variant === "full" && <NewWordmark size={size} />}
    </div>
  );
}

export default NewLogo;
