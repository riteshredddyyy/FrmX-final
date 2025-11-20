/**
 * Unified Typography Scale for FrmX
 * Ensures consistent text sizing and styling across the entire application
 */

export const typography = {
  // Section titles - prominent, bold, neutral
  sectionTitle: 'text-3xl md:text-4xl font-bold tracking-tight text-slate-900',
  
  // Section subtitles - secondary headings
  sectionSubtitle: 'text-xl md:text-2xl font-semibold tracking-tight text-slate-800',
  
  // Subsection headings - smaller than subtitle
  subsectionHeading: 'text-lg font-semibold text-slate-900',
  
  // Body text - primary content
  body: 'text-base text-slate-600 leading-relaxed',
  
  // Body small - slightly smaller body text
  bodySm: 'text-sm text-slate-600 leading-relaxed',
  
  // Supplemental - labels, hints, metadata
  supplemental: 'text-sm text-slate-500',
  
  // Supplemental small - very small text
  supplementalSm: 'text-xs text-slate-500',
  
  // Button text - bold, actionable
  button: 'text-base font-semibold',
  buttonSm: 'text-sm font-semibold',
  
  // Badge text - small, semibold
  badge: 'text-xs font-semibold',
  
  // Caption - smallest text for images, footnotes
  caption: 'text-xs text-slate-500 leading-tight',
};

/**
 * Reusable text component classes for consistent markup
 */
export const textClasses = {
  // Headings with icon support
  pageTitle: `${typography.sectionTitle} flex items-center gap-3`,
  
  // Card titles
  cardTitle: `${typography.subsectionHeading}`,
  
  // Form labels
  formLabel: `${typography.supplemental} font-semibold uppercase tracking-widest`,
  
  // Help text
  helpText: `${typography.supplementalSm} text-slate-500 italic`,
  
  // Error message
  errorText: 'text-sm font-medium text-red-600',
  
  // Success message
  successText: 'text-sm font-medium text-emerald-600',
  
  // Muted text
  mutedText: 'text-slate-400',
  
  // Emphasis
  emphasisText: 'font-semibold text-slate-900',
};
