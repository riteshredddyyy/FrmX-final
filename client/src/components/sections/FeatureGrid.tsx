import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants, cardHoverVariants, EASING } from "@/lib/motionUtils";
import { TrendingUp, Zap, Shield } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Real-Time Markets",
    description: "Live prices, market depth, and trends updated every second.",
  },
  {
    icon: Zap,
    title: "Instant Execution",
    description: "Place orders that confirm immediately. No waiting, no hassle.",
  },
  {
    icon: Shield,
    title: "Full Transparency",
    description: "Every trade logged. Every price visible. Trust is built in.",
  },
];

export function FeatureGrid() {
  return (
    <section id="why-frmx" className="section-separator relative py-20 lg:py-24 overflow-hidden bg-white">
      {/* Subtle radial glow behind header */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-radial from-emerald-500/8 via-emerald-500/3 to-transparent blur-3xl pointer-events-none" />
      
      <div className="mx-auto max-w-6xl px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
        >
          <h2 className="mb-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Why <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">FrmX</span>?
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600 mb-2">
            A better market for a new era of farming.
          </p>
          <p className="mx-auto max-w-2xl text-base text-slate-500">
            We built FrmX so farmers and buyers can trade without middlemen, confusion, or guesswork — just clean data, fair prices, and instant decisions.
          </p>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainerVariants}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="relative group"
                variants={staggerItemVariants}
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                <motion.div
                  className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200/50"
                  variants={cardHoverVariants}
                  transition={{ duration: 0.3, ease: EASING.smooth }}
                >
                  {/* Icon with gradient background */}
                  <motion.div
                    className="mb-6 inline-flex rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 p-4"
                    whileHover={{ scale: 1.1, backgroundColor: 'rgba(212, 184, 124, 0.08)' }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Icon className="w-9 h-9 text-emerald-600" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-bold text-slate-900">{feature.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{feature.description}</p>

                  {/* Hover accent line */}
                  <motion.div
                    className="mt-6 h-1 w-0 rounded-full"
                    style={{ background: 'linear-gradient(90deg, #D4B87C 0%, #E8D4A8 100%)' }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.4, ease: EASING.smooth }}
                  />
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
