/**
 * FrmX Design System Tokens
 * Central source of truth for design values
 */

export const colors = {
  // Brand
  primary: '#10B981',
  primaryDark: '#064E3B',
  primaryLight: '#34D399',
  
  // Backgrounds
  bgMain: '#FFFFFF',
  bgPanel: '#F7F8F9',
  bgHover: '#F5F5F5',
  
  // Borders
  borderDefault: '#E4E4E7',
  borderLight: '#F4F4F5',
  borderDark: '#D4D4D8',
  
  // Text
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textDisabled: '#CBD5E1',
  
  // Status
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
  info: '#3B82F6',
  
  // Status backgrounds
  successBg: '#ECFDF5',
  warningBg: '#FEF3C7',
  errorBg: '#FEE2E2',
  infoBg: '#DBEAFE',
} as const;

export const typography = {
  // Font families
  fontHeading: 'Inter Tight, sans-serif',
  fontBody: 'Inter, sans-serif',
  fontMono: 'JetBrains Mono, monospace',
  
  // Font sizes
  h1: '44px',
  h2: '32px',
  h3: '24px',
  h4: '20px',
  h5: '18px',
  h6: '16px',
  bodyLg: '18px',
  body: '16px',
  bodySm: '14px',
  bodyXs: '12px',
  
  // Font weights
  weightExtrabold: 800,
  weightBold: 700,
  weightSemibold: 600,
  weightMedium: 500,
  weightRegular: 400,
  
  // Line heights
  lineHeightTight: 1.2,
  lineHeightNormal: 1.5,
  lineHeightRelaxed: 1.75,
} as const;

export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '96px',
} as const;

export const radius = {
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '20px',
  full: '9999px',
} as const;

export const shadows = {
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
  default: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
  '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
  none: 'none',
} as const;

export const transitions = {
  fast: '150ms',
  normal: '200ms',
  slow: '300ms',
  slower: '500ms',
} as const;

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;
