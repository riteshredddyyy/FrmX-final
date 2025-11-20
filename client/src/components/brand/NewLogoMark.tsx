import React from "react";
import { cn } from "@/lib/utils";

interface NewLogoMarkProps {
  size?: number;
  className?: string;
}

/**
 * FrmX New Logo Mark
 * 
 * CONCEPT: "Ascent" - A geometric symbol representing growth and movement
 * - Clean diagonal lines forming an ascending pattern
 * - Abstract, no literal references to agriculture or finance
 * - Reminiscent of modern fintech brands (Stripe, Solana, Linear)
 * - High-contrast, minimal, timeless
 * 
 * DESIGN ELEMENTS:
 * - Three interconnected ascending lines
 * - Each line slightly offset, creating depth
 * - Bold geometric angles
 * - Sharp, confident strokes
 */
export function NewLogoMark({ size = 40, className }: NewLogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("transition-transform duration-200 hover:scale-110", className)}
      aria-label="FrmX Logo Mark"
    >
      <title>FrmX Ascent Mark</title>

      {/* Define gradients and colors */}
      <defs>
        {/* Primary gradient for accent line */}
        <linearGradient
          id="frmxGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>

        {/* Filter for subtle depth */}
        <filter id="frmxShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" />
        </filter>
      </defs>

      {/* Background circle - very subtle */}
      <circle
        cx="24"
        cy="24"
        r="22"
        fill="none"
        stroke="#f1f5f9"
        strokeWidth="0.5"
        opacity="0.3"
      />

      {/* Line 1 - Bottom ascending line (primary) */}
      <line
        x1="12"
        y1="34"
        x2="28"
        y2="18"
        stroke="#0f172a"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Line 2 - Middle ascending line (secondary) */}
      <line
        x1="20"
        y1="28"
        x2="36"
        y2="12"
        stroke="#334155"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.8"
      />

      {/* Line 3 - Top accent line (tertiary, subtle) */}
      <line
        x1="14"
        y1="22"
        x2="26"
        y2="10"
        stroke="#cbd5e1"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.6"
      />

      {/* Accent dot - convergence point */}
      <circle
        cx="28"
        cy="18"
        r="2"
        fill="#0f172a"
        opacity="0.4"
      />

      {/* Premium frame - corners only */}
      <path
        d="M 8 8 L 16 8 M 8 8 L 8 16 M 40 8 L 32 8 M 40 8 L 40 16 M 8 40 L 16 40 M 8 40 L 8 32 M 40 40 L 32 40 M 40 40 L 40 32"
        stroke="#e2e8f0"
        strokeWidth="1.5"
        opacity="0.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default NewLogoMark;
