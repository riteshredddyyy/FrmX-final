import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard,
  ShoppingBag,
  Plus,
  ShoppingCart,
  DollarSign,
  MessageSquare,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarFarmerProps {
  isCollapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
}

/**
 * SidebarFarmer - Clean, role-aware sidebar for farmer dashboard
 * Shows: Dashboard, My Listings, Add Listing, Orders, Payouts, Messages, Settings
 * Logout is handled by MainNavbar
 */
const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/farmer/dashboard' },
  { icon: ShoppingBag, label: 'My Listings', href: '/farmer/listings' },
  { icon: Plus, label: 'Add Listing', href: '/farmer/add-listing' },
  { icon: ShoppingCart, label: 'Orders', href: '/farmer/orders' },
  { icon: DollarSign, label: 'Payouts', href: '/farmer/payouts' },
  { icon: MessageSquare, label: 'Messages', href: '/farmer/messages' },
  { icon: Settings, label: 'Settings', href: '/farmer/settings' },
];

export function SidebarFarmer({
  isCollapsed = false,
  onCollapseChange,
}: SidebarFarmerProps) {
  const [location] = useLocation();

  const handleCollapse = () => {
    onCollapseChange?.(!isCollapsed);
  };

  const isActive = (href: string) => location.startsWith(href);

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 80 : 256 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed left-0 top-16 bottom-0 border-r border-slate-200 shadow-sm bg-[#F7F8F9]"
    >
      <div className="flex flex-col h-full">
        {/* Menu Items */}
        <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link key={item.href} href={item.href}>
                <motion.a
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200 cursor-pointer
                    ${
                      active
                        ? 'bg-gradient-to-r from-emerald-50 to-emerald-100/50 text-emerald-700'
                        : 'text-slate-600 hover:bg-slate-50'
                    }
                  `}
                >
                  <Icon
                    size={20}
                    className={active ? 'text-emerald-600' : 'text-slate-400'}
                  />
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-sm font-semibold whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.a>
              </Link>
            );
          })}
        </nav>

        {/* Collapse Button */}
        <div className="p-3 border-t border-slate-200">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCollapse}
            className="w-full flex items-center justify-center p-3 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight size={20} />
            ) : (
              <ChevronLeft size={20} />
            )}
          </motion.button>
        </div>
      </div>
    </motion.aside>
  );
}

export default SidebarFarmer;
