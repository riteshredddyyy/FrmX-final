import { ShoppingCart, Bell, MessageSquare, LogOut } from "lucide-react";
import { Link, useLocation } from "wouter";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import type { CartItem } from "@shared/schema";

export function Header() {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();

  const { data: cartItems = [] } = useQuery<CartItem[]>({
    queryKey: ["/api/cart"],
  });

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantityKg, 0);

  const isAdmin = location.startsWith("/admin");
  const isFarmer = location.startsWith("/farmer");

  const handleLogout = () => {
    logout();
    navigate("/signin");
  };

  return (
    <header 
      className="fixed top-0 left-0 right-0 h-18 transition-all duration-300"
      style={{
        background: 'rgba(255, 255, 255, 0.55)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.06), 0 2px 10px -2px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        zIndex: 999
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-14 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" data-testid="link-home">
          <motion.div 
            className="flex items-center gap-2 cursor-pointer select-none"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <BrandLogo size="xl" clickable={false} />
          </motion.div>
        </Link>

        {/* Navigation - Conditional based on route */}
        <div className="flex items-center gap-6 sm:gap-8">
          {/* User Role Indicator */}
          {isAdmin && (
            <motion.div 
              className="text-sm font-semibold text-emerald-700 bg-emerald-100/80 px-4 py-1.5 rounded-full border border-emerald-300/60 glass-premium"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Admin
            </motion.div>
          )}

          {isFarmer && (
            <motion.div 
              className="text-sm font-semibold text-blue-700 bg-blue-100/80 px-4 py-1.5 rounded-full border border-blue-300/60 glass-premium"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              Farmer
            </motion.div>
          )}

          {/* Notifications - Only on customer/farmer pages when logged in */}
          {!isAdmin && user && (
            <>
              <motion.button 
                className="p-2 hover:bg-white/40 rounded-lg transition-all duration-300 relative group"
                whileHover={{ scale: 1.1 }}
              >
                <Bell className="w-5 h-5 text-slate-700" />
                <div className="absolute w-2 h-2 bg-emerald-500 rounded-full top-1 right-1 animate-pulse" />
              </motion.button>

              <motion.button 
                className="p-2 hover:bg-white/40 rounded-lg transition-all duration-300"
                whileHover={{ scale: 1.1 }}
              >
                <MessageSquare className="w-5 h-5 text-slate-700" />
              </motion.button>
            </>
          )}

          {/* Navigation Links - Show on home page when not logged in */}
          {location === "/" && !user && (
            <nav className="hidden md:flex items-center gap-10">
              <a
                href="#hero"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Home
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
              <a
                href="#why-frmx"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Why FrmX
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
              <a
                href="#marketplace"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Marketplace
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
              <a
                href="#bulk-buyers"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Bulk Buyers
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
              <a
                href="#pricing"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Pricing
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
              <a
                href="#contact"
                className="text-sm font-semibold text-navy hover:text-emerald-600 transition-all duration-250 relative group"
                style={{ letterSpacing: '0.03em' }}
              >
                Contact
                <span className="absolute left-0 bottom-[-6px] w-0 h-[2px] bg-emerald-600 group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            </nav>
          )}

          {/* Links - Only show when not logged in or not in admin/farmer dashboards */}
          {!isAdmin && !isFarmer && !user && (
            <>
              <Link href="/signin">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    variant="ghost" 
                    className="text-navy font-semibold hover:bg-white/50 hover:text-emerald-600 transition-all duration-300"
                  >
                    Sign In
                  </Button>
                </motion.div>
              </Link>

              <Link href="/get-started">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    className="bg-emerald-gradient hover:brightness-110 text-white font-semibold rounded-xl shadow-emerald transition-all duration-300"
                    style={{
                      background: 'linear-gradient(135deg, #2ECC71 0%, #1B8F4D 100%)',
                    }}
                  >
                    Get Started
                  </Button>
                </motion.div>
              </Link>
            </>
          )}

          {/* Cart - Show only when logged in */}
          {user && (
            <Link href="/cart">
              <motion.div 
                className="relative flex items-center gap-2 hover:bg-white/40 px-3 py-2 rounded-lg cursor-pointer transition-all duration-300"
                whileHover={{ scale: 1.05 }}
              >
                <ShoppingCart className="w-5 h-5 text-slate-700" />
                <span className="text-sm font-medium text-slate-800 hidden sm:inline">
                  Cart
                </span>

                {cartCount > 0 && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <Badge
                      className="absolute -top-2 -right-2 bg-emerald-gradient text-white min-w-5 h-5 flex items-center justify-center p-0 px-1.5 text-xs font-semibold rounded-full shadow-emerald"
                    >
                      {Math.round(cartCount)}
                    </Badge>
                  </motion.div>
                )}
              </motion.div>
            </Link>
          )}

          {/* User Menu - Show when logged in */}
          {user && (
            <motion.div 
              className="flex items-center gap-3 pl-3 border-l border-white/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex flex-col items-end">
                <p className="text-sm font-bold text-navy">{user.name}</p>
                <p className="text-xs text-slate-600 capitalize">{user.role}</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={handleLogout}
                  className="text-slate-700 hover:text-red-600 hover:bg-red-50/50 transition-all duration-300"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </header>
  );
}