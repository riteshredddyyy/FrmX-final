/**
 * GLOBAL DESIGN SYSTEM FOR FrmX
 * Premium Apple-style aesthetic with soft gradients, generous spacing, and gentle animations
 */

// ============================================================================
// COLOR PALETTE - Unified across entire app
// ============================================================================
export const COLOR_PALETTE = {
  // Brand colors
  BRAND_GREEN: '#1B8A4E',
  BRAND_GREEN_LIGHT: '#4CAF50',
  BRAND_GREEN_DARK: '#155a3f',
  
  // Neutrals - slate family (not gray)
  SLATE_900: '#0f172a',
  SLATE_800: '#1e293b',
  SLATE_700: '#334155',
  SLATE_600: '#475569',
  SLATE_500: '#64748b',
  SLATE_400: '#94a3b8',
  SLATE_300: '#cbd5e1',
  SLATE_200: '#e2e8f0',
  SLATE_100: '#f1f5f9',
  SLATE_50: '#f8fafc',
  
  // Status colors
  SUCCESS: '#10b981',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#3b82f6',
  
  // Background layers
  BG_PRIMARY: '#ffffff',
  BG_SECONDARY: '#f8fafc',
  BG_TERTIARY: '#f1f5f9',
  
  // Accessibility - WCAG AA compliant focus colors
  FOCUS_RING: '#10b981',
  FOCUS_RING_OFFSET: '#ffffff',
} as const;

// ============================================================================
// TYPOGRAPHY SCALE - Inter Tight headings, Inter body
// ============================================================================
export const TYPOGRAPHY = {
  // Headings - Inter Tight, tight tracking
  H1: 'text-6xl md:text-7xl lg:text-8xl font-black tracking-tight',
  H2: 'text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight',
  H3: 'text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight',
  H4: 'text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight',
  H5: 'text-xl md:text-2xl lg:text-3xl font-semibold tracking-tight',
  H6: 'text-lg md:text-xl lg:text-2xl font-semibold tracking-tight',
  
  // Body text - Inter, comfortable reading
  BODY_LG: 'text-lg md:text-xl leading-relaxed',
  BODY: 'text-base md:text-lg leading-relaxed',
  BODY_SM: 'text-sm md:text-base leading-relaxed',
  
  // Supporting text
  CAPTION: 'text-sm text-slate-600 leading-normal',
  LABEL: 'text-xs md:text-sm font-semibold uppercase tracking-wide',
  
  // Special
  TAGLINE: 'text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight',
  SUBLINE: 'text-lg md:text-xl lg:text-2xl text-slate-600 leading-relaxed',
} as const;

// ============================================================================
// SPACING SYSTEM - Generous, breathable, premium (24/32/48 scale)
// ============================================================================
export const SPACING = {
  // Section padding - standardized vertical rhythm
  SECTION_PX: 'px-6 md:px-8 lg:px-12',
  SECTION_PY: 'py-24 md:py-32 lg:py-48',
  SECTION_PY_LG: 'py-32 md:py-48 lg:py-64',
  SECTION_PY_SM: 'py-12 md:py-16 lg:py-24',
  
  // Container width
  CONTAINER_MAX: 'max-w-7xl',
  CONTAINER_NARROW: 'max-w-4xl',
  CONTAINER_WIDE: 'max-w-[1440px]',
  
  // Gap utilities - 24/32/48 scale
  GAP_SECTION: 'gap-24 md:gap-32 lg:gap-48',
  GAP_LARGE: 'gap-12 md:gap-16 lg:gap-24',
  GAP_NORMAL: 'gap-6 md:gap-8 lg:gap-12',
  GAP_SMALL: 'gap-3 md:gap-4 lg:gap-6',
  
  // Padding utilities - consistent scale
  PAD_LG: 'p-8 md:p-10 lg:p-12',
  PAD: 'p-6 md:p-8',
  PAD_SM: 'p-4 md:p-6',
  PAD_XS: 'p-3 md:p-4',
} as const;

// ============================================================================
// BORDER RADIUS - Consistent, modern aesthetic
// ============================================================================
export const RADIUS = {
  PILL: 'rounded-full',
  ROUNDED_2XL: 'rounded-2xl',
  ROUNDED_XL: 'rounded-xl',
  ROUNDED_LG: 'rounded-lg',
  ROUNDED: 'rounded-md',
  ROUNDED_SM: 'rounded',
} as const;

// ============================================================================
// SHADOWS - Soft, layered elevation
// ============================================================================
export const SHADOWS = {
  // Cards and elevated elements
  CARD: 'shadow-sm border border-slate-200/60',
  CARD_HOVER: 'hover:shadow-md transition-shadow duration-200',
  CARD_LG: 'shadow-md border border-slate-200/60',
  
  // Buttons
  BTN: 'shadow-sm',
  BTN_HOVER: 'hover:shadow-md transition-shadow duration-200',
  
  // None
  NONE: 'shadow-none',
} as const;

// ============================================================================
// GRADIENTS - Soft, multi-radial, premium
// ============================================================================
export const GRADIENTS = {
  // Background gradients
  BG_SOFT: 'bg-white',
  BG_SOFT_BLUE: 'bg-white',
  BG_SOFT_INVERSE: 'bg-slate-50',
  
  // Button gradients
  BTN_PRIMARY: 'bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700',
  BTN_PRIMARY_LIGHT: 'bg-gradient-to-br from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600',
  
  // Text gradients
  TEXT_GRADIENT: 'bg-gradient-to-r from-slate-900 to-emerald-600 bg-clip-text text-transparent',
  
  // Glow effects
  GLOW_GREEN: 'radial-gradient(circle, rgba(76, 175, 80, 0.08) 0%, transparent 80%)',
  GLOW_BLUE: 'radial-gradient(circle, rgba(59, 130, 246, 0.06) 0%, transparent 80%)',
} as const;

// ============================================================================
// ANIMATION VARIANTS - Framer Motion (0.15-0.25s for snappy feel)
// ============================================================================
export const ANIMATION = {
  // Fade up on view
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2,
        delay: i * 0.05,
        ease: 'easeOut',
      },
    }),
  },
  
  // Fade in
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.25, ease: 'easeOut' },
    },
  },
  
  // Scale in
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  },
  
  // Slide from left
  slideFromLeft: {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.25, ease: 'easeOut' },
    },
  },
  
  // Slide from right
  slideFromRight: {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.25, ease: 'easeOut' },
    },
  },
  
  // Stagger container
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  },
  
  // Stagger item
  staggerItem: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  },
} as const;

// ============================================================================
// BUTTON STYLES - Premium pill-shaped
// ============================================================================
export const BUTTON_STYLES = {
  // Primary: Green gradient with soft shadow
  PRIMARY: `${RADIUS.PILL} ${SHADOWS.BTN} ${GRADIENTS.BTN_PRIMARY} text-white font-semibold px-8 py-3 transition-all duration-200`,
  
  // Secondary: Thin outline, white fill
  SECONDARY: `${RADIUS.PILL} border-2 border-slate-300 bg-white text-slate-900 font-semibold px-8 py-3 hover:border-slate-400 ${SHADOWS.BTN_HOVER} transition-all duration-200`,
  
  // Outline
  OUTLINE: `${RADIUS.PILL} border-2 border-slate-200 bg-transparent text-slate-900 font-semibold px-8 py-3 hover:bg-slate-50 transition-all duration-200`,
  
  // Ghost
  GHOST: `${RADIUS.PILL} text-slate-900 font-semibold px-6 py-2 hover:bg-slate-100 transition-all duration-200`,
} as const;

// ============================================================================
// CARD STYLES - Clean, white, subtle shadow
// ============================================================================
export const CARD_STYLES = {
  // Premium card base
  BASE: `${RADIUS.ROUNDED_XL} bg-white ${SHADOWS.CARD} overflow-hidden`,
  
  // With padding
  WITH_PAD: `${RADIUS.ROUNDED_XL} bg-white ${SHADOWS.CARD} overflow-hidden ${SPACING.PAD}`,
} as const;

// ============================================================================
// FORM STYLES - Minimal, elegant
// ============================================================================
export const FORM_STYLES = {
  // Input base
  INPUT: `${RADIUS.ROUNDED_LG} border border-slate-300 bg-white px-4 py-2 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200`,
  
  // Label
  LABEL: 'block text-sm font-semibold text-slate-700 mb-2',
} as const;

// ============================================================================
// ACCESSIBILITY UTILITIES - WCAG AA compliant
// ============================================================================
export const A11Y = {
  // Focus ring - visible, high contrast
  FOCUS_RING: 'focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-white',
  FOCUS_RING_DARK: 'focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-900',
  
  // Skip link for keyboard navigation
  SKIP_LINK: 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-emerald-600 focus:text-white focus:rounded-lg',
  
  // Screen reader only
  SR_ONLY: 'sr-only',
  
  // Visible focus for interactive elements
  INTERACTIVE_FOCUS: 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2',
} as const;

// ============================================================================
// PREMIUM DESIGN UTILITIES (Legacy - kept for backward compatibility)
// ============================================================================
export const premiumDesign = {
  // Card shadows - ultra soft
  cardShadow: SHADOWS.CARD,
  
  // Premium radius
  radius: RADIUS.ROUNDED_XL,
  radiusLg: RADIUS.ROUNDED_2XL,
  radiusXl: RADIUS.ROUNDED_2XL,
  
  // Spacing grid (24px)
  sectionSpacing: SPACING.SECTION_PY,
  
  // Typography
  headingBlack: 'font-black tracking-tight',
  headingBold: 'font-bold tracking-tight',
  subtext: 'font-light text-slate-600',
  
  // Colors
  colorDarkNav: COLOR_PALETTE.SLATE_900,
  colorGreen: COLOR_PALETTE.BRAND_GREEN,
  colorBlue: '#3A70FF',
  
  // Gradients
  gradientGreen: 'from-green-500 to-emerald-600',
  gradientBlue: 'from-blue-400 to-blue-600',
  gradientDark: 'from-slate-950 via-slate-900 to-slate-950',
  
  // Animations
  smoothTransition: 'transition-all duration-300 ease-out',
  premiumEasing: 'cubic-bezier(0.23, 1, 0.82, 1)',
};

/**
 * Framer Motion variants for premium animations
 */
export const motionVariants = {
  // Fade up on view
  fadeUp: {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.23, 1, 0.82, 1] },
    },
  },

  // Staggered container for children
  staggerContainer: (staggerChildren = 0.1) => ({
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren, delayChildren: 0.1 },
    },
  }),

  // Item in stagger group
  staggerItem: {
    hidden: { opacity: 0, y: 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.23, 1, 0.82, 1] },
    },
  },

  // Scale on hover
  scaleHover: {
    whileHover: { scale: 1.02, y: -4 },
    transition: { duration: 0.3, ease: [0.23, 1, 0.82, 1] },
  },

  // Glow breathing
  glowBreathe: {
    animate: {
      opacity: [0.15, 0.25, 0.15],
    },
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },

  // Pulsing indicator
  pulse: {
    animate: { scale: [1, 1.2, 1] },
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },

  // Scroll reveal
  scrollReveal: (delay = 0) => ({
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.23, 1, 0.82, 1] },
    },
  }),
};

/**
 * Color system
 */
export const frmxColors = {
  // Navy/Dark
  dark: '#0E1217',
  darkGray: '#1A1F2E',
  
  // Green (FrmX Brand)
  green: '#1B8A4E',
  greenLight: '#4CAF50',
  
  // Blue (Fintech)
  blue: '#3A70FF',
  blueDark: '#1E40AF',
  
  // Neutrals
  white: '#FFFFFF',
  slate50: '#F8FAFC',
  slate100: '#F1F5F9',
  slate200: '#E2E8F0',
  slate300: '#CBD5E1',
  slate600: '#475569',
  slate900: '#0F172A',
  
  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
};
