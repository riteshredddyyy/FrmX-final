import { motion } from "framer-motion";
import { Shield, Award, Leaf, Users } from "lucide-react";
import { fadeUp, staggerContainer, staggerItem } from "@/lib/motion";

const trustBadges = [
  {
    icon: Shield,
    title: "100% Quality Verified",
    description: "Every product undergoes rigorous quality checks before listing",
  },
  {
    icon: Award,
    title: "Certified Farms Only",
    description: "All our partner farms are certified and verified",
  },
  {
    icon: Leaf,
    title: "Sustainable Practices",
    description: "Supporting eco-friendly and organic farming methods",
  },
  {
    icon: Users,
    title: "10,000+ Happy Buyers",
    description: "Join thousands of satisfied customers nationwide",
  },
];

export function TrustBadges() {
  return (
    <section className="relative py-20 bg-white overflow-hidden" aria-label="Trust and quality indicators">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
        >
          <h2 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl mb-4">
            Why <span className="text-emerald-600">Thousands</span> Trust FrmX
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We're committed to quality, transparency, and sustainability in every transaction.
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
          {trustBadges.map((badge) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.title}
                className="text-center"
                variants={staggerItem}
                role="listitem"
              >
                <div className="mb-6 flex justify-center" aria-hidden="true">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center">
                    <Icon className="w-10 h-10 text-emerald-600" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {badge.title}
                </h3>
                <p className="text-sm text-slate-600">
                  {badge.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
