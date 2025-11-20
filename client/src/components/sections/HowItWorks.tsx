import { motion } from "framer-motion";
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants, EASING } from "@/lib/motionUtils";
import { UserPlus, Package, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Sign Up & Verify",
    description: "Create your account and get verified in minutes.",
  },
  {
    icon: Package,
    title: "Browse or List",
    description: "Buyers view live inventory. Farmers list produce instantly.",
  },
  {
    icon: TrendingUp,
    title: "Trade & Track",
    description: "Execute trades with live pricing. Track shipments with total clarity.",
  },
];

export function HowItWorks() {
  return (
    <section id="bulk-buyers" className="section-separator relative py-20 lg:py-24 overflow-hidden bg-white">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
        >
          <h2 className="mb-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            How It Works
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Trade in three simple steps.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="relative"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainerVariants}
        >
          {/* Gradient line connector */}
          <motion.svg
            className="absolute top-12 left-0 right-0 h-1 hidden lg:block -translate-y-1/2"
            viewBox="0 0 1000 2"
            preserveAspectRatio="none"
          >
            <motion.line
              x1="0"
              y1="1"
              x2="1000"
              y2="1"
              stroke="url(#gradient)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.3, ease: EASING.smooth }}
              viewport={{ once: true }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#059669" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
            </defs>
          </motion.svg>

          {/* Steps grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative z-10">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.title}
                  className="text-center"
                  variants={staggerItemVariants}
                >
                  {/* Circular icon container */}
                  <motion.div
                    className="mb-6 mx-auto"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.2, duration: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <div className="relative w-28 h-28 mx-auto">
                      {/* Outer glow ring */}
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-emerald-200 to-blue-200 opacity-20"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 3, repeat: Infinity, delay: index * 0.3 }}
                      />

                      {/* Inner circle with icon */}
                      <div className="absolute inset-0 rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shadow-sm">
                        <Icon className="w-12 h-12 text-emerald-600" />
                      </div>

                      {/* Step number */}
                      <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-emerald-700 text-white flex items-center justify-center font-bold text-base shadow-lg">
                        {index + 1}
                      </div>
                    </div>
                  </motion.div>

                  {/* Content */}
                  <h3 className="mb-2 text-xl font-bold text-slate-900">{step.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{step.description}</p>
                </motion.div>
              );
            })}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
