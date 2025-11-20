import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { BrandLogo } from "@/components/BrandLogo";

const BRAND_GREEN = "#4CAF50";

export function HeroPremium() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 130]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0.6]);

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen overflow-hidden bg-white"
    >
      {/* Large soft greenish glow - far top-right, very blurred */}
      <motion.div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full blur-3xl pointer-events-none z-[1]"
        style={{
          y,
          background: "radial-gradient(circle, rgba(76, 175, 80, 0.06) 0%, transparent 80%)",
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Large soft bluish glow - far bottom-left, very blurred */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full blur-3xl pointer-events-none z-[1]"
        style={{
          y,
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.04) 0%, transparent 80%)",
        }}
        animate={{ scale: [1, 1.05, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content - centered with generous padding */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-20 sm:py-28 md:py-32 lg:py-40">
        <motion.div
          className="text-center max-w-4xl w-full"
          initial={{ opacity: 0, y: 48 }}
          animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 48 }}
          transition={{ duration: 0.88, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Main heading: FrmX - super large, heavy, premium */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.1 }}
            className="mb-6 sm:mb-8"
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <BrandLogo size="hero" variant="hero" clickable={false} />
          </motion.div>

          {/* Tagline - elegant, centered */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6"
            style={{ letterSpacing: '0.01em', lineHeight: '1.2' }}
          >
            <span className="green-sweep-text block">The Future of Agricultural Trading</span>
          </motion.h1>

          {/* Supporting text - soft gray, medium weight, elegant */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
            className="text-lg sm:text-xl md:text-2xl text-slate-700 mb-12 sm:mb-16 md:mb-20 max-w-3xl mx-auto leading-relaxed font-bold"
            style={{ opacity: 0.92 }}
          >
            Where every grain carries a story.
          </motion.h2>

          {/* Premium pill-shaped buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16 sm:mb-24"
          >
            {/* Primary: Green gradient with soft shadow */}
            <Link href="/get-started">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <Button
                  size="lg"
                  className="rounded-xl px-12 sm:px-16 py-7 sm:py-8 text-base sm:text-lg font-semibold text-white hover:brightness-105 transition-all duration-220"
                  style={{
                    background: `linear-gradient(135deg, #10b981 0%, #059669 100%)`,
                    boxShadow: '0 6px 20px rgba(16, 185, 129, 0.35)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(16, 185, 129, 0.45)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.35)';
                  }}
                >
                  Get Started
                </Button>
              </motion.div>
            </Link>

            {/* Secondary: Thin outline, clean white */}
            <a href="#marketplace">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-xl px-10 sm:px-14 py-6 sm:py-7 text-base sm:text-lg font-semibold border-slate-300 text-slate-900 bg-white hover:border-emerald-500 hover:text-emerald-600 transition-all duration-220"
                  style={{
                    borderWidth: '2px',
                    boxShadow: '0 6px 18px -2px rgba(0, 0, 0, 0.1), 0 2px 6px -1px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  Explore Marketplace
                </Button>
              </motion.div>
            </a>
          </motion.div>

          {/* Stats row - subtle, elegant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isMounted ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.5 }}
            className="grid grid-cols-3 gap-6 sm:gap-8 md:gap-12 max-w-2xl mx-auto"
          >
            {[
              { label: "Verified Farmers", value: "1,200+" },
              { label: "Daily Listings", value: "5,000+" },
              { label: "Active Buyers", value: "8,500+" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p
                  className="text-2xl sm:text-3xl md:text-4xl font-black"
                  style={{ color: BRAND_GREEN }}
                >
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm md:text-base text-slate-500 mt-2 md:mt-3 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator - subtle, elegant */}
        <motion.div
          className="absolute bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 12, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-2">
            <ChevronDown
              className="w-5 h-5 sm:w-6 sm:h-6"
              style={{ color: BRAND_GREEN }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
