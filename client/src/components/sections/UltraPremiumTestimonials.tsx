import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Farmer, Maharashtra",
    image: "/images/clients/fallback-produce.png",
    text: "FrmX completely changed how I sell my produce. Faster sales, better pricing, and direct access to verified buyers.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Wholesale Buyer, Delhi",
    image: "/images/clients/fallback-produce.png",
    text: "The consistency and transparency are unmatched. My business has grown 3x since switching to FrmX.",
    rating: 5,
  },
  {
    name: "Vikram Singh",
    role: "Farmer Cooperative, Punjab",
    image: "/images/clients/fallback-produce.png",
    text: "The live analytics dashboard helps us take smarter decisions every single day. Nothing else compares.",
    rating: 5,
  },
];

export function UltraPremiumTestimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <section className="relative py-20 lg:py-32 overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          className="mb-16 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={itemVariants}
        >
          <h2 className="mb-4 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
            Trusted by <span className="text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text">50,000+ Traders</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Real farmers. Real buyers. Real results.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group"
            >
              <div className="h-full rounded-2xl bg-white p-8 border border-slate-200/50 hover:border-emerald-200/50 transition-all duration-300 backdrop-blur-sm hover:bg-gradient-to-br hover:from-emerald-50/50 hover:to-cyan-50/50"
                   style={{
                     boxShadow: '0 6px 20px -4px rgba(0, 0, 0, 0.12), 0 4px 12px -2px rgba(0, 0, 0, 0.08)',
                   }}
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <p className="mb-6 text-slate-800 leading-relaxed italic font-medium">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 border-t border-slate-100 pt-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats footer */}
        <motion.div
          className="mt-16 grid grid-cols-3 gap-6 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          {[
            { stat: "50K+", label: "Active Users" },
            { stat: "$100M+", label: "Trading Volume" },
            { stat: "98.5%", label: "Satisfaction" },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              className="text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-transparent bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text mb-2">
                {item.stat}
              </p>
              <p className="text-slate-600">{item.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
