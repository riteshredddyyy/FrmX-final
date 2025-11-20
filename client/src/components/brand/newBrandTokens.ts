/**
 * FrmX Brand Design System Tokens (New)
 * 
 * Fresh design system for the new FrmX brand identity.
 * Inspired by Stripe, Solana, and Linear minimalism.
 * Clean, premium, abstract, timeless.
 */

// ─────────────────────────────────────────────────────────────────
// COLOR PALETTE
// ─────────────────────────────────────────────────────────────────

export const brandColors = {
  // Primary: Dark slate foundation
  primary: {
    900: "#0f172a",
    800: "#1e293b",
    700: "#334155",
    600: "#475569",
  },

  // Neutral: Gray scale for UI
  neutral: {
    50: "#f9fafb",
    100: "#f3f4f6",
    200: "#e5e7eb",
    300: "#d1d5db",
    400: "#9ca3af",
    500: "#6b7280",
    600: "#4b5563",
    700: "#374151",
    800: "#1f2937",
    900: "#111827",
  },

  // Accents
  accent: {
    emerald: "#10b981",
    blue: "#3b82f6",
    red: "#ef4444",
    amber: "#f59e0b",
    cyan: "#06b6d4",
  },

  // Semantic
  success: "#10b981",
  warning: "#f59e0b",
  error: "#ef4444",
  info: "#3b82f6",
};

// ─────────────────────────────────────────────────────────────────
// GRADIENTS
// ─────────────────────────────────────────────────────────────────

export const brandGradients = {
  // X accent gradient (used in logo and CTAs)
  xAccent: "linear-gradient(135deg, #0f172a 0%, #334155 50%, #64748b 100%)",

  // Subtle background gradient
  darkBg:
    "linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #334155 100%)",

  // Emerald accent
  emerald: "linear-gradient(135deg, #10b981 0%, #059669 100%)",

  // Blue accent
  blue: "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
};

// ─────────────────────────────────────────────────────────────────
// SHADOWS
// ─────────────────────────────────────────────────────────────────

export const brandShadows = {
  xs: "0 1px 2px 0 rgba(15, 23, 42, 0.05)",
  sm: "0 1px 3px 0 rgba(15, 23, 42, 0.1), 0 1px 2px -1px rgba(15, 23, 42, 0.1)",
  md: "0 4px 6px -1px rgba(15, 23, 42, 0.1), 0 2px 4px -2px rgba(15, 23, 42, 0.1)",
  lg: "0 10px 15px -3px rgba(15, 23, 42, 0.1), 0 4px 6px -4px rgba(15, 23, 42, 0.1)",
  xl: "0 20px 25px -5px rgba(15, 23, 42, 0.1), 0 8px 10px -6px rgba(15, 23, 42, 0.1)",
  inset: "inset 0 1px 3px 0 rgba(15, 23, 42, 0.1)",
};

// ─────────────────────────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────────────────────────

export const brandTypography = {
  family: {
    sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    mono: '"Fira Code", "Courier New", monospace',
  },

  size: {
    xs: "12px",
    sm: "14px",
    base: "16px",
    lg: "18px",
    xl: "20px",
    "2xl": "24px",
    "3xl": "30px",
    "4xl": "36px",
    "5xl": "48px",
  },

  weight: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    relaxed: 1.75,
    loose: 2,
  },

  // Preset combinations
  heading: {
    h1: "48px / 1.2 / 700",
    h2: "36px / 1.2 / 700",
    h3: "30px / 1.2 / 600",
    h4: "24px / 1.3 / 600",
  },

  body: {
    base: "16px / 1.5 / 400",
    large: "18px / 1.6 / 400",
    small: "14px / 1.5 / 400",
  },

  label: "14px / 1.4 / 600",
};

// ─────────────────────────────────────────────────────────────────
// SPACING
// ─────────────────────────────────────────────────────────────────

export const brandSpacing = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  "2xl": "32px",
  "3xl": "48px",
  "4xl": "64px",
  "5xl": "80px",
  "6xl": "96px",
};

// ─────────────────────────────────────────────────────────────────
// LAYOUT GRID
// ─────────────────────────────────────────────────────────────────

export const brandGrid = {
  columns: 12,
  gap: "24px",
  gapMobile: "16px",
  containerWidth: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
};

// ─────────────────────────────────────────────────────────────────
// Z-INDEX SCALE
// ─────────────────────────────────────────────────────────────────

export const brandZIndex = {
  auto: "auto",
  base: 0,
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  backdrop: 1040,
  offcanvas: 1050,
  modal: 1060,
  popover: 1070,
  tooltip: 1080,
};

// ─────────────────────────────────────────────────────────────────
// BORDER RADIUS
// ─────────────────────────────────────────────────────────────────

export const brandRadius = {
  none: "0",
  sm: "4px",
  md: "8px",
  lg: "12px",
  xl: "16px",
  "2xl": "24px",
  full: "9999px",
};

// ─────────────────────────────────────────────────────────────────
// BREAKPOINTS
// ─────────────────────────────────────────────────────────────────

export const brandBreakpoints = {
  xs: "0px",
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
};

// ─────────────────────────────────────────────────────────────────
// TRANSITIONS & TIMING
// ─────────────────────────────────────────────────────────────────

export const brandTiming = {
  fast: "150ms",
  normal: "200ms",
  slow: "300ms",
  slower: "500ms",
};

export const brandEasing = {
  linear: "linear",
  easeInQuad: "cubic-bezier(0.11, 0, 0.5, 0)",
  easeOutQuad: "cubic-bezier(0.5, 1, 0.89, 1)",
  easeInOutQuad: "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
  easeInCubic: "cubic-bezier(0.32, 0, 0.67, 0)",
  easeOutCubic: "cubic-bezier(0.33, 1, 0.68, 1)",
  easeInOutCubic: "cubic-bezier(0.65, 0.05, 0.36, 1)",
};

// ─────────────────────────────────────────────────────────────────
// COMPOSITE BRAND TOKENS
// ─────────────────────────────────────────────────────────────────

export const brandTokens = {
  colors: brandColors,
  gradients: brandGradients,
  shadows: brandShadows,
  typography: brandTypography,
  spacing: brandSpacing,
  grid: brandGrid,
  zIndex: brandZIndex,
  radius: brandRadius,
  breakpoints: brandBreakpoints,
  timing: brandTiming,
  easing: brandEasing,
};

export default brandTokens;
