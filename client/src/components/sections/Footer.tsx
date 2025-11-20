import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Twitter, Linkedin, Facebook, Instagram } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { COLOR_PALETTE, SPACING, TYPOGRAPHY, ANIMATION, RADIUS } from "@/lib/designSystem";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Marketplace", href: "#marketplace" },
      { label: "For Farmers", href: "/get-started" },
      { label: "Pricing", href: "#pricing" },
      { label: "How It Works", href: "#bulk-buyers" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#why-frmx" },
      { label: "Contact", href: "#contact" },
      { label: "Get Started", href: "/get-started" },
      { label: "Sign In", href: "/signin" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`relative text-slate-900 overflow-hidden border-t border-slate-200 bg-white`}>
      {/* Decorative background glows */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-emerald-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tl from-blue-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main footer content */}
      <div className="relative z-10">
        {/* Top section with branding and links */}
        <div className={`${SPACING.SECTION_PY} ${SPACING.SECTION_PX} ${SPACING.CONTAINER_MAX} mx-auto`}>
          <div className="grid md:grid-cols-4 gap-16 mb-16 pb-16 border-b border-slate-200">
            {/* Brand column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="md:col-span-1"
            >
              <div className="flex items-center gap-2 mb-6">
                <BrandLogo size="xl" clickable={false} />
              </div>
              <p className={`${TYPOGRAPHY.BODY_SM} text-slate-600 leading-relaxed mb-8`}>
                Fair prices. Real markets. Smarter farming.
              </p>
              {/* Contact info */}
              <div className="space-y-4">
                <a 
                  href="mailto:hello@frmx.com"
                  className="flex items-center gap-3 text-slate-700 hover:text-emerald-600 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 group-hover:bg-emerald-100 transition-colors duration-300 flex items-center justify-center text-emerald-600">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className={`${TYPOGRAPHY.BODY_SM}`}>hello@frmx.com</span>
                </a>
                <a 
                  href="tel:+919876543210"
                  className="flex items-center gap-3 text-slate-700 hover:text-emerald-600 transition-colors duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 group-hover:bg-emerald-100 transition-colors duration-300 flex items-center justify-center text-emerald-600">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span className={`${TYPOGRAPHY.BODY_SM}`}>+91 98765 43210</span>
                </a>
                <div className="flex items-center gap-3 text-slate-700">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className={`${TYPOGRAPHY.BODY_SM}`}>New Delhi, India</span>
                </div>
              </div>
            </motion.div>

            {/* Footer links sections */}
            {footerSections.map((section, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (i + 1) * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className={`${TYPOGRAPHY.H6} text-slate-900 mb-6`}>{section.title}</h3>
                <ul className="space-y-3.5">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <a
                        href={link.href}
                        className={`${TYPOGRAPHY.BODY_SM} text-slate-600 hover:text-emerald-600 transition-colors duration-300`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Bottom section */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            {/* Copyright */}
            <motion.p 
              className={`${TYPOGRAPHY.BODY_SM} text-slate-600`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              © {currentYear} FrmX. All rights reserved.
            </motion.p>

            {/* Social links */}
            <motion.div 
              className="flex gap-4"
              variants={ANIMATION.staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {socialLinks.map(({ icon: Icon, href, label }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  className={`w-10 h-10 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-600 hover:text-emerald-700 flex items-center justify-center transition-all duration-300`}
                  title={label}
                  variants={ANIMATION.staggerItem}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={`relative z-10 border-t border-slate-200 ${SPACING.SECTION_PX} py-6`}>
        <div className={`${SPACING.CONTAINER_MAX} mx-auto flex flex-col md:flex-row justify-between items-center gap-4`}>
          <span className={`${TYPOGRAPHY.CAPTION} text-slate-600`}>Made with ❤️ for farmers and buyers</span>
          <span className={`${TYPOGRAPHY.CAPTION} text-slate-600`}>FrmX v1.0.0 • Premium Farm Marketplace</span>
        </div>
      </div>
    </footer>
  );
}
