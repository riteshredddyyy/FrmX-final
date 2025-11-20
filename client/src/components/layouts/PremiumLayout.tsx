import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PremiumLayoutProps {
  children: ReactNode;
  className?: string;
}

/**
 * Unified Premium Layout System for all pages
 * Provides consistent:
 * - max-width (max-w-7xl)
 * - horizontal padding (px-6 md:px-10)
 * - vertical spacing (py-16)
 * - subtle radial glow background
 * - section spacing rhythm
 */
export function PremiumLayout({ children, className = '' }: PremiumLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      {/* Radial glow background - matches landing page aesthetic */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-emerald-50/40 via-emerald-50/20 to-transparent rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-50/30 via-emerald-50/20 to-transparent rounded-full blur-3xl opacity-30" />
      </div>

      {/* Content container */}
      <div className={`relative z-10 mx-auto px-6 md:px-10 py-16 max-w-7xl ${className}`}>
        {/* Flexible vertical rhythm with consistent spacing between sections */}
        <div className="flex flex-col gap-y-20 md:gap-y-28">
          {children}
        </div>
      </div>
    </div>
  );
}

/**
 * Section wrapper for consistent spacing within PremiumLayout
 */
interface PremiumSectionProps {
  children: ReactNode;
  className?: string;
}

export function PremiumSection({ children, className = '' }: PremiumSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      viewport={{ once: true, margin: '-100px' }}
      className={`flex flex-col gap-6 md:gap-8 ${className}`}
    >
      {children}
    </motion.section>
  );
}
