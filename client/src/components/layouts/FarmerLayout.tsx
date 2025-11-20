import { ReactNode, useState } from "react";
import { SidebarFarmer } from "./SidebarFarmer";
import { Header } from "@/components/Header";
import { motion } from "framer-motion";
import { useLocation } from "wouter";

interface FarmerLayoutProps {
  children: ReactNode;
}

/**
 * FarmerLayout - Unified farmer dashboard layout
 * Features: MainNavbar top, collapsible SidebarFarmer, FrmX light theme
 */
export function FarmerLayout({ children }: FarmerLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [location] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="flex pt-16">
        {/* Sidebar */}
        <SidebarFarmer
          isCollapsed={sidebarCollapsed}
          onCollapseChange={setSidebarCollapsed}
        />

        {/* Main Content */}
        <main
          className={`
            flex-1 transition-all duration-300
            ${sidebarCollapsed ? 'ml-20' : 'ml-64'}
            min-h-[calc(100vh-4rem)]
          `}
        >
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 25,
            }}
            className="p-6 md:p-10"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default FarmerLayout;
