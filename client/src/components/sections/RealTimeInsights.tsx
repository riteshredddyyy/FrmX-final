import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants, cardHoverVariants, EASING } from "@/lib/motionUtils";
import { BarChart3, Users, Zap } from "lucide-react";

const metrics = [
  {
    icon: BarChart3,
    label: "Daily Transactions",
    value: "2,450+",
    description: "Real-time market activity",
  },
  {
    icon: Users,
    label: "Active Traders",
    value: "12,890",
    description: "Farmers & buyers online",
  },
  {
    icon: Zap,
    label: "Avg Response Time",
    value: "Under 30s",
    description: "Order execution speed",
  },
];

export function RealTimeInsights() {
  const { data: products = [] } = useQuery({
    queryKey: ["produce"],
    queryFn: () => fetch("/api/produce").then((res) => res.json()),
  });

  return (
    <section id="pricing" className="section-separator relative py-20 lg:py-24 overflow-hidden bg-white">
      {/* Background glow */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl" />
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          className="mb-12 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
        >
          <h2 className="mb-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
            Real-Time Market Insights
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Analytics that help you make smart, confident trading decisions.
          </p>
        </motion.div>

        {/* Metrics cards */}
        <motion.div
          className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainerVariants}
        >
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                className="relative group"
                variants={staggerItemVariants}
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                <motion.div
                  className="rounded-2xl bg-gradient-to-br from-white to-slate-50 p-8 border border-slate-200/50 backdrop-blur-sm"
                  style={{
                    boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.1), 0 4px 12px -2px rgba(0, 0, 0, 0.06), 0 0 0 1px rgba(16, 185, 129, 0.04)',
                  }}
                  variants={cardHoverVariants}
                  transition={{ duration: 0.3, ease: EASING.smooth }}
                >
                  {/* Icon */}
                  <motion.div
                    className="mb-4 inline-flex rounded-lg bg-gradient-to-br from-emerald-100/50 to-blue-100/50 p-3"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </motion.div>

                  {/* Content */}
                  <p className="text-sm text-slate-600 mb-2">{metric.label}</p>
                  <motion.p
                    className="text-3xl font-black text-slate-900 mb-2"
                    key={metric.value}
                    initial={{ opacity: 0.5, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {metric.value}
                  </motion.p>
                  <p className="text-sm text-slate-600">{metric.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Price chart section */}
        <motion.div
          className="rounded-2xl bg-gradient-to-br from-white to-slate-50 p-8 border border-slate-200/50 backdrop-blur-sm"
          style={{
            boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.1), 0 4px 12px -2px rgba(0, 0, 0, 0.06)',
          }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASING.smooth }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="mb-2">
            <h3 className="text-xl font-bold text-slate-900">Top Traded Commodities</h3>
            <p className="text-sm text-slate-600 mt-1">Live rankings updated automatically.</p>
          </div>
          <div className="space-y-4 mt-6">
            {products.slice(0, 4).map((product: any) => (
              <motion.div
                key={product.id}
                className="flex items-center gap-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{product.name}</p>
                  <div className="mt-1 h-2 bg-slate-200/50 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-emerald-500 to-blue-500"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.min(product.quantity / 100, 1) * 100}%` }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      viewport={{ once: true }}
                    />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-emerald-600">₹{Number(product?.currentPrice ?? 0).toFixed(2)}</p>
                  <p className="text-xs text-slate-600">{product.quantity} {product.unit}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
