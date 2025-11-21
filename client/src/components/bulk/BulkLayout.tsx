import React from "react";
import { Header } from "@/components/Header";

interface BulkLayoutProps {
  children: React.ReactNode;
}

/**
 * BulkLayout - Layout for bulk buyer routes
 * Uses global Header component and site-wide design system
 * Consistent with PublicLayout and BuyerLayout
 */
export function BulkLayout({ children }: BulkLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="pt-16">
        {children}
      </div>
    </div>
  );
}
