import { useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";

/**
 * SmartBackButton - Intelligent navigation component
 * 
 * Behavior:
 * 1. If browser history exists, navigate back
 * 2. Otherwise, navigate to role-based home:
 *    - Admin -> /admin/dashboard
 *    - Farmer -> /farmer/dashboard
 *    - Buyer -> /marketplace
 *    - Public -> /
 */
export function SmartBackButton() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  const handleBack = () => {
    // Try to go back in history
    if (window.history.length > 1) {
      window.history.back();
    } else {
      // Fallback to role-based home
      if (user?.role === "admin") {
        setLocation("/admin/dashboard");
      } else if (user?.role === "farmer") {
        setLocation("/farmer/dashboard");
      } else if (user?.role === "buyer") {
        // For bulk buyers, go to /bulk/market; for small buyers go to /marketplace
        setLocation(user.buyerType === "bulk" ? "/bulk/market" : "/marketplace");
      } else {
        setLocation("/");
      }
    }
  };

  return (
    <motion.button
      onClick={handleBack}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      title="Go back"
      className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
    >
      <ArrowLeft className="w-5 h-5 text-slate-600" />
    </motion.button>
  );
}
