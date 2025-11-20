import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  CheckCircle2,
  Settings,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SidebarAdminProps {
  isCollapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
}

/**
 * SidebarAdmin - Clean, role-aware sidebar for admin dashboard
 * Shows: Dashboard, Farmers, Buyers, Batches, Orders, Quality Checks, Settings
 * Logout is handled by MainNavbar
 */
const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
  { icon: Users, label: 'Farmers', href: '/admin/farmers' },
  { icon: ShoppingCart, label: 'Buyers', href: '/admin/buyers' },
  { icon: Package, label: 'Batches', href: '/admin/batches' },
  { icon: ShoppingCart, label: 'Orders', href: '/admin/orders' },
  { icon: CheckCircle2, label: 'Quality Checks', href: '/admin/quality' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
];

export function SidebarAdmin({
  isCollapsed = false,
  onCollapseChange,
}: SidebarAdminProps) {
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

export default SidebarAdmin;
