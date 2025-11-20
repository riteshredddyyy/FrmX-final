import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export function UltraFinalCTA() {
  const { user } = useAuth();

  const getRoleLink = () => {
    if (!user) return "/signup";
    switch (user.role) {
      case "admin":
        return "/admin/dashboard";
      case "farmer":
        return "/farmer/dashboard";
      case "buyer":
        return user.buyerType === "bulk" ? "/bulk/market" : "/marketplace";
      default:
        return "/marketplace";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] },
    },
  };

  return (
    <section id="contact" className="section-separator relative py-32 lg:py-40 overflow-hidden bg-white">
      {/* Semi-transparent white overlay for text readability */}
      <div className="absolute inset-0 bg-white/25 z-0" />
      
      {/* Dramatic radial glow behind headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gradient-radial from-emerald-500/15 via-emerald-500/5 to-transparent blur-3xl pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10">
        <motion.div
          className="mx-auto max-w-4xl px-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-emerald-200 backdrop-blur-sm"
          >
            <Zap className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-medium text-slate-800">Ready to transform your farm?</span>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="mb-6 text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-tight"
          >
            Start Trading on Frm<span className="text-emerald-600">X</span> Today
          </motion.h2>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="mx-auto mb-12 max-w-2xl text-lg text-slate-700 leading-relaxed"
          >
            Join thousands of farmers and buyers already growing their business with India's most transparent agricultural exchange.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            {user ? (
              // Logged-in user: show Go to Dashboard button
              <Link href={getRoleLink()}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Button 
                    className="px-14 py-8 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-full transition-all inline-flex items-center gap-2"
                    style={{ boxShadow: '0 12px 32px -4px rgba(16, 185, 129, 0.4), 0 6px 16px -2px rgba(16, 185, 129, 0.25)' }}
                  >
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            ) : (
              // Non-logged-in user: show Get Started button
              <Link href="/get-started">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Button 
                    className="px-14 py-8 text-lg font-semibold bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-full transition-all inline-flex items-center gap-2"
                    style={{ boxShadow: '0 12px 32px -4px rgba(16, 185, 129, 0.4), 0 6px 16px -2px rgba(16, 185, 129, 0.25)' }}
                  >
                    Get Started Free
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </motion.div>
              </Link>
            )}

            <a href="#contact">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  variant="outline"
                  className="px-10 py-7 text-base font-semibold border-white/20 hover:border-white/40 hover:bg-white/10 text-slate-700 rounded-full backdrop-blur-sm bg-white/60"
                >
                  Contact Us
                </Button>
              </motion.div>
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            variants={itemVariants}
            className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-slate-400"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span>Instant verification</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span>24/7 support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full" />
              <span>Secure transactions</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
