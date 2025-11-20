import { motion } from "framer-motion";
import { TrendingUp, MapPin, Package, Users } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const stats = [
  {
    icon: Users,
    value: "5,000+",
    label: "Active Farmers",
    subtext: "Across 15 states",
  },
  {
    icon: Package,
    value: "50,000+",
    label: "Products Listed",
    subtext: "Fresh produce daily",
  },
  {
    icon: TrendingUp,
    value: "₹120Cr+",
    label: "Trade Volume",
    subtext: "Last 12 months",
  },
  {
    icon: MapPin,
    value: "250+",
    label: "Cities Served",
    subtext: "Pan-India delivery",
  },
];

export function FarmStatistics() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden" aria-label="Platform growth statistics">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl mb-4">
            Growing Together
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Building India's largest farmer-to-buyer marketplace with transparency and trust.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          role="list"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                className="relative rounded-2xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-lg transition-all"
                variants={staggerItem}
                role="listitem"
                aria-label={`${stat.label}: ${stat.value}`}
              >
                <div className="mb-4" aria-hidden="true">
                  <Icon className="w-8 h-8 text-emerald-600" aria-hidden="true" />
                </div>
                <p className="text-4xl font-bold text-slate-900 font-mono mb-2">
                  {stat.value}
                </p>
                <p className="text-lg font-semibold text-slate-700 mb-1">
                  {stat.label}
                </p>
                <p className="text-sm text-slate-500">
                  {stat.subtext}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
