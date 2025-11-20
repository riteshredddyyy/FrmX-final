import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function PremiumHero() {
  const [, navigate] = useLocation();
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 150], [1, 0.96]);
  const opacity = useTransform(scrollY, [0, 150], [1, 0.85]);
  const [glowBrightness, setGlowBrightness] = useState(100);

  // Subtle glow pulse animation
  useEffect(() => {
    const interval = setInterval(() => {
      setGlowBrightness((prev) => (prev === 100 ? 102 : 100));
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.23, 1, 0.82, 1] },
    },
  };

  return (
    <motion.section
      style={{ scale, opacity }}
      className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden"
    >
      {/* Premium background with glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 z-0" />

      {/* Radial glow elements - very subtle */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-emerald-600/10 to-blue-600/10 rounded-full blur-3xl pointer-events-none z-[2]"
        style={{ filter: `brightness(${glowBrightness}%)` }}
      />
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-bl from-slate-700/30 rounded-full blur-3xl pointer-events-none opacity-50 z-[2]" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-slate-700/20 rounded-full blur-3xl pointer-events-none opacity-40 z-[2]" />

      {/* Diagonal texture overlay - very subtle */}
      <div
        className="absolute inset-0 opacity-5 z-[3]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 35px,
            rgba(255,255,255,.05) 35px,
            rgba(255,255,255,.05) 70px
          )`,
        }}
      />

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants}>
          <Badge className="mb-6 px-3 py-1.5 bg-white/10 border-white/20 text-white hover:bg-white/15 backdrop-blur-sm text-xs font-medium tracking-wide">
            ✨ Real-time Agricultural Trading
          </Badge>
        </motion.div>

        {/* Main Title with Gradient Split */}
        <motion.h1 variants={itemVariants} className="mb-6">
          <span className="block text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter">
            Where{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-emerald-400 bg-clip-text text-transparent">
              farms
            </span>{" "}
            meet{" "}
            <span className="bg-gradient-to-r from-blue-500 to-blue-400 bg-clip-text text-transparent">
              markets
            </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p variants={itemVariants} className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
          Real-time prices. Instant orders. Full transparency.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            onClick={() => navigate("/produce")}
            className="px-8 py-6 text-base font-semibold rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-emerald-600/50 transition-all duration-300 hover:scale-105 flex items-center gap-2"
          >
            Explore Market
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            onClick={() => navigate("/signup?role=farmer")}
            variant="outline"
            className="px-8 py-6 text-base font-semibold rounded-full border-white/20 text-white hover:bg-white/5 backdrop-blur-sm transition-all duration-300"
          >
            For Farmers
          </Button>
        </motion.div>

        {/* Micro stats with separators */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center text-sm text-slate-400"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            <span className="font-medium">500+ Active Farmers</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-gradient-to-b from-transparent via-slate-600 to-transparent" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full" />
            <span className="font-medium">2000+ Daily Orders</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-gradient-to-b from-transparent via-slate-600 to-transparent" />
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-slate-400 rounded-full" />
            <span className="font-medium">Live Price Updates</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border border-slate-600 rounded-full flex items-center justify-center">
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2 bg-slate-500 rounded-full"
          />
        </div>
      </motion.div>
    </motion.section>
  );
}
