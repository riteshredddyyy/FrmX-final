/**
 * Typography system
 * Consistent typography styles for the design system
 */

export const typography = {
  // Headings
  h1: "text-4xl md:text-5xl font-bold tracking-tight",
  h2: "text-3xl md:text-4xl font-bold tracking-tight",
  h3: "text-2xl md:text-3xl font-semibold tracking-tight",
  h4: "text-xl md:text-2xl font-semibold",
  h5: "text-lg md:text-xl font-semibold",
  h6: "text-base md:text-lg font-semibold",

  // Body text
  body: "text-base text-slate-700",
  bodyLarge: "text-lg text-slate-700",
  bodySmall: "text-sm text-slate-600",

  // Labels
  label: "text-sm font-medium text-slate-900",
  caption: "text-xs text-slate-500",

  // Special
  lead: "text-xl text-slate-600 leading-relaxed",
  quote: "text-lg italic text-slate-600 border-l-4 border-emerald-500 pl-4"
};

// Alias for compatibility
export const textClasses = typography;

export default typography;
