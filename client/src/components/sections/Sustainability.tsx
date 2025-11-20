import { motion } from "framer-motion";
import { Leaf, Droplets, Recycle, Sun } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const sustainabilityFeatures = [
  {
    icon: Leaf,
    title: "Organic Farming",
    description: "Supporting farms that use organic and natural farming methods without harmful chemicals.",
    impact: "70% of our partner farms",
  },
  {
    icon: Droplets,
    title: "Water Conservation",
    description: "Promoting efficient irrigation techniques and water management practices.",
    impact: "30% water savings",
  },
  {
    icon: Recycle,
    title: "Waste Reduction",
    description: "Minimizing food waste through direct farmer-to-buyer connections.",
    impact: "40% less waste",
  },
  {
    icon: Sun,
    title: "Renewable Energy",
    description: "Encouraging solar-powered operations and sustainable energy use.",
    impact: "50+ solar farms",
  },
];

export function Sustainability() {
  return (
    <section className="relative py-24 bg-emerald-50/30 overflow-hidden" aria-label="Sustainability and eco-friendly farming practices">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-semibold mb-4">
            <Leaf className="w-4 h-4" aria-hidden="true" />
            Sustainability First
          </div>
          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl mb-4">
            Farming for a <span className="text-emerald-600">Better Tomorrow</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            We're committed to sustainable agriculture practices that benefit farmers, buyers, and our planet. Every transaction supports eco-friendly farming.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {sustainabilityFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                className="group relative rounded-2xl bg-white border border-emerald-100 p-8 hover:border-emerald-300 hover:shadow-lg transition-all"
                variants={staggerItem}
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 mb-4">
                      {feature.description}
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-semibold">
                      ✓ {feature.impact}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <p className="text-sm text-slate-600 mb-4">
            Certified by leading sustainability organizations
          </p>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {["Organic India", "Green Certified", "Eco Alliance", "Sustainable Farms"].map((cert) => (
              <div key={cert} className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 font-medium text-sm">
                {cert}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
